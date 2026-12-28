import sys,json,base64
from playwright.sync_api import sync_playwright
h=open('game/index.html',encoding='utf-8').read()
h=h.replace('const IG=-8080','window.__e=s=>eval(s);const IG=-8080',1)
a='const oldMenu=menu,oldMenus=menus;';assert h.count(a)==1
h=h.replace(a,'window.__K={costume,cuts,polyK,line,dot};'+a);open(sys.argv[2]+'.html','w',encoding='utf-8').write(h)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1600,'height':900});g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.goto('file://'+sys.argv[2]+'.html');g.wait_for_timeout(4000)
    r=g.evaluate("s=>{requestAnimationFrame=()=>0;return window.__e(s)}",open(sys.argv[1]).read())
    if isinstance(r,str) and r.startswith('data:'):open(sys.argv[2],'wb').write(base64.b64decode(r.split(',')[1]))
    elif isinstance(r,list):
        import os
        d=sys.argv[2]+'_f';os.makedirs(d,exist_ok=True)
        for i,f in enumerate(r):open(d+'/%04d.jpg'%i,'wb').write(base64.b64decode(f.split(',')[1]))
        print(len(r),'frames')
    else:print(json.dumps(r)[:3000])
    b.close()
