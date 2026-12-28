"""Print compact source locations for a change. No build or network required."""
import argparse
import re
from pathlib import Path

from game_sources import FILES, INSERTS

TOOLS = Path(__file__).resolve().parent
BUNDLES = {"part5_music.js", "part5_sounds.js"}


def sources():
    yield "engine.html"
    for name in FILES:
        if name not in BUNDLES:
            yield name
        if name == "part5_game.js":
            for group in INSERTS.values():
                yield from group


def matches(query, scope):
    pattern = re.compile(re.escape(query), re.I)
    definition = re.compile(
        r"(?:\b(?:function|class)\s+|\b(?:let|var|const)\s+)" +
        re.escape(query) + r"\b|(?<![\w.])" + re.escape(query) + r"\s*=(?!=)", re.I)
    for name in sources():
        if scope and scope.lower() not in name.lower():
            continue
        for number, line in enumerate((TOOLS / name).read_text(encoding="utf-8").splitlines(), 1):
            if line.startswith("const AUDIO_DATA="):
                continue
            match = definition.search(line)
            rank = 0 if match else 1
            match = match or pattern.search(line)
            if not match:
                continue
            start = max(0, match.start() - 42)
            end = start + 146
            excerpt = ("..." if start else "") + line[start:end].strip()
            if end < len(line):
                excerpt += "..."
            yield rank, name, number, excerpt


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query", help="literal text, function or property")
    parser.add_argument("-f", "--file", help="filter source paths by substring")
    parser.add_argument("-n", "--limit", type=int, default=8)
    parser.add_argument("--files", action="store_true", help="one line per matching file")
    args = parser.parse_args()
    if args.limit < 1 or not args.query.strip():
        parser.error("Use a nonempty query and a positive limit")
    rows = sorted(matches(args.query, args.file), key=lambda row: row[0])
    if args.files:
        by_file = {}
        for _, name, number, _ in rows:
            by_file.setdefault(name, []).append(str(number))
        results = [f"tools/{name} {len(numbers)} matching lines ({', '.join(numbers[:5])})"
                   for name, numbers in by_file.items()]
    else:
        results = [f"tools/{name}:{number} {snippet}" for _, name, number, snippet in rows]
    for result in results[:args.limit]:
        print(result)
    if len(results) > args.limit:
        print(f"{len(results)-args.limit} more. Narrow with -f or increase -n.")
    if not results:
        print("No matching game source. Try another term or check app/ and build scripts.")


if __name__ == "__main__":
    main()
