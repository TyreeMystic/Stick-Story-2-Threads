# out/version.json: which build this is, and the checksums the app looks at before it trusts a download
import json, hashlib, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "out"
h = lambda f: hashlib.sha256((out / f).read_bytes()).hexdigest()
b = json.loads((root / "app" / "build.json").read_text())
b["sha256"] = h("index.html")
b["files"] = {f: h(f) for f in ("StickStory2.exe", "StickStory2-Setup.exe")}
(out / "version.json").write_text(json.dumps(b))
print(b)
