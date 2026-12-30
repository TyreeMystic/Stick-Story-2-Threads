#!/usr/bin/env python3
"""Quick tests for Scars. python3 tools/scars_test/bench.py file.js [columns] [outdir]
The file runs inside the built game with everything in bot.js: arena(), summon(kind, tiles, how many), hold(weapon), fight(), strip(), shot(), st(keys), log.
learn(kind, result) keeps what the bot found out in bot_memory.json; MEM is what it already knew."""
import base64, io, json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
H = Path(__file__).resolve().parent
OUT = Path(sys.argv[3] if len(sys.argv) > 3 else os.environ.get("BENCH_OUT", "/tmp/scars_bench")); OUT.mkdir(parents=True, exist_ok=True)
MEMF = H / "bot_memory.json"
mem = json.loads(MEMF.read_text()) if MEMF.exists() else {}
html = (H.parents[1] / "game/index.html").read_text(encoding="utf-8").replace("const IG=-8080", "window.__e=s=>eval(s);const IG=-8080", 1)
(OUT / "game.html").write_text(html, encoding="utf-8")
PRE = r"""requestAnimationFrame=()=>0;const MEM=__MEM__,LEARNT={},learn=(k,v)=>{LEARNT[k]=v};const out=[],log=[],st=(k=[])=>{Input.prev={...Input.held};Input.held={};for(const q of k)Input.held[q]=true;update()},run=(n,k)=>{for(let i=0;i<n;i++)st(k)},tap=k=>{st([k]);st();st()},shot=(n,d=1)=>{for(let i=0;i<d;i++)draw();out.push([n,cv.toDataURL('image/jpeg',.9)])};G.save.set.p5Gfx='high';fitScreen();G.save.set.scars=1;delete G.save.scars9;menuOpen(null,true);SC5.story(1);run(30);
"""
js = "(()=>{" + PRE.replace("__MEM__", json.dumps(mem)) + (H / "bot.js").read_text() + Path(sys.argv[1]).read_text() + "\n;return {out,log,LEARNT}})()"
cols = int(sys.argv[2]) if len(sys.argv) > 2 else 3
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={"width": 1280, "height": 720}); er = []
    g.on("pageerror", lambda e: er.append(str(e)[:500])); g.goto("file://" + str(OUT / "game.html")); g.wait_for_timeout(2500); g.set_default_timeout(0)
    try: r = g.evaluate("s=>window.__e(s)", js)
    except Exception as e: print("BROKE", str(e)[:1800], er); raise SystemExit(1)
    print("\n".join(map(str, r["log"])), er or "")
    if r["LEARNT"]: mem.update(r["LEARNT"]); MEMF.write_text(json.dumps(mem, indent=0, sort_keys=True))
    F = r["out"]
    if F:
        from PIL import Image
        w = 1920 // cols; h = w * 9 // 16; s = Image.new("RGB", (w * cols, -(-len(F) // cols) * h))
        for i, (n, u) in enumerate(F):
            im = Image.open(io.BytesIO(base64.b64decode(u.split(",")[1]))); im.save(OUT / f"{n}.jpg", quality=92); s.paste(im.resize((w, h)), (i % cols * w, i // cols * h))
        s.save(OUT / "sheet.jpg", quality=90)
    b.close()
