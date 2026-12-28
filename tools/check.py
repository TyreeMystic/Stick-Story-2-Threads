# One command for every check. Prints one line per step, and detail only when a step fails.
#   python tools/check.py           syntax, build, all runtime tests (before a push)
#   python tools/check.py --quick   syntax and build only
import glob, os, pathlib, shutil, subprocess, sys, time

ROOT = pathlib.Path(__file__).resolve().parent.parent


def chrome():
    home = pathlib.Path.home()
    found = [os.environ.get("CHROME_PATH")]
    found += [shutil.which(n) for n in ("google-chrome", "chromium", "chromium-browser", "chrome")]
    found += [r"C:\Program Files\Google\Chrome\Application\chrome.exe"]
    for base in (os.environ.get("PLAYWRIGHT_BROWSERS_PATH"), home / ".cache/ms-playwright"):
        if base:
            found += sorted(glob.glob(str(pathlib.Path(base) / "chromium-*/chrome-linux*/chrome")))
    return next((p for p in found if p and os.path.isfile(p)), None)


def step(name, cmd, env):
    t = time.time()
    try:
        r = subprocess.run(cmd, cwd=ROOT, env=env, capture_output=True, text=True,
                           encoding="utf-8", errors="replace", timeout=600)
        ok, out = r.returncode == 0, r.stdout + r.stderr
    except subprocess.TimeoutExpired:
        ok, out = False, "timed out after 600s"
    print(f"{'ok  ' if ok else 'FAIL'} {name} ({time.time() - t:.0f}s)", flush=True)
    if not ok:
        print("\n".join(line[:300] for line in out.strip().splitlines()[-12:]))
        sys.exit(1)


env = dict(os.environ)
py = sys.executable
step("syntax", [py, "tools/build_game.py", "--check"], env)
step("build", [py, "tools/build_game.py"], env)
if "--quick" not in sys.argv:
    path = chrome()
    if not path:
        sys.exit("FAIL no Chrome found. Set CHROME_PATH.")
    env["CHROME_PATH"] = path
    step("discord", ["node", "tools/test_discord.cjs"], env)
    step("smoke", ["node", "tools/smoke.cjs"], env)
    step("online", ["node", "tools/sim/online.cjs", "quick"], env)
