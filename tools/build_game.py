# Makes game/index.html: the small engine + the peer library + every game file, in one page.
import argparse
import re
import subprocess
import json
import os
import pathlib
from game_sources import CORE, FILES, INSERTS

parser = argparse.ArgumentParser(description="Assemble Threads in its original script order")
parser.add_argument("--check", action="store_true", help="validate source and JS syntax without writing the game or reading media bundles")
args = parser.parse_args()
root = pathlib.Path(__file__).resolve().parent.parent
T = root / "tools"
rd = lambda f: (T / f).read_text(encoding="utf-8")
src = rd("engine.html")
if not args.check:
    peer = rd("vendor/peerjs-1.5.4.min.js").split("//# sourceMappingURL=")[0]
    assert "</script" not in peer.lower()
    src = src.replace("</head>", "<script>" + peer + "</script></head>", 1)
ver = rd("version.txt").strip()
assert src.count("const GAME_VERSION='0';") == 1
src = src.replace("const GAME_VERSION='0';", "const GAME_VERSION='" + ver + "';")
# Embed the shipped page's build so the label is correct offline and after an update.
metadata = root / "app" / "build.json"
build = os.environ.get("GITHUB_RUN_NUMBER")
if not build and metadata.is_file():
    build = json.loads(metadata.read_text(encoding="utf-8-sig")).get("build")
label = f"Build {int(build)}" if build and int(build) > 0 else "Local build"
src = src.replace("const GAME_VERSION=", f"const BUILD_LABEL={json.dumps(label)};\nconst GAME_VERSION=", 1)

# Every insert belongs to exactly one slot inside Part5. Read each source once.
names = FILES + [name for group in INSERTS.values() for name in group]
if len(names) != len(set(names)):
    raise SystemExit("Duplicate source in game_sources.py")
unlisted = sorted(p.relative_to(T).as_posix() for p in (T / "core").rglob("*.js")
                  if p.relative_to(T).as_posix() not in CORE)
if unlisted:
    raise SystemExit("Add to CORE in game_sources.py: " + ", ".join(unlisted))

def pieces(name):
    if args.check and name in ("part5_sounds.js", "part5_music.js"):
        return
    source = rd(name)
    if name != "part5_game.js":
        yield name, 1, source
        return
    for key in INSERTS:
        if source.count(f"/*{key}*/") != 1:
            raise SystemExit(f"Expected exactly one /*{key}*/ in {name}")
    offset, line = 0, 1
    for slot in re.finditer(r"/\*([A-Z0-9]+)\*/", source):
        key = slot.group(1)
        if key not in INSERTS:
            continue
        block = source[offset:slot.start()]
        yield name, line, block
        line += block.count("\n")
        for child in INSERTS[key]:
            yield child, 1, rd(child)
        offset = slot.end()
    yield name, line, source[offset:]


blocks = []
locations = []
line = src.split("/*GAME*/")[0].rsplit("<script>", 1)[1].count("\n") + 1
for index, name in enumerate(FILES):
    if index:
        blocks.append("\n")
        line += 1
    for path, first, block in pieces(name):
        if args.check and block:
            locations.append((line, path, first))
            line += block.count("\n")
        blocks.append(block)
patch = "".join(blocks)
end_line = line
if src.count("/*GAME*/") != 1 or "</script" in patch.lower():
    raise SystemExit("Invalid script boundary in game sources")
src = src.replace("/*GAME*/", patch)

if args.check:
    scripts = re.findall(r"<script>(.*?)</script>", src, re.S)
    if not scripts:
        raise SystemExit("No inline scripts in engine.html")
    for index, script in enumerate(scripts):
        result = subprocess.run(["node", "--check"], input=script.encode("utf-8"),
                                stderr=subprocess.PIPE)
        if result.returncode:
            error = result.stderr.decode("utf-8", "replace")
            match = re.search(r"\[stdin\]:(\d+)", error)
            if match and index == 0:
                number = int(match.group(1))
                if number <= end_line:
                    for start, path, first in reversed(locations):
                        if number >= start:
                            print(f"Check tools/{path}:{first + number - start}", flush=True)
                            break
            # Bound diagnostics even if Node prints a whole minified line.
            raise SystemExit("\n".join(line[:220] for line in error.splitlines()[:9]))
    print(f"Source order and JavaScript syntax OK ({len(CORE)} core files)")
else:
    (root / "game").mkdir(exist_ok=True)
    (root / "game" / "index.html").write_text(src, encoding="utf-8")
    print("game/index.html built")
