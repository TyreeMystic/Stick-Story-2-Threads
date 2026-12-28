// Run code inside the built game, so nobody has to write a new test harness to look at a bug.
//   python tools/check.py --quick
//   node tools/probe.cjs "play(120,['right']); ST().p.x" --shot out.png
// Starts in the world, controls free, with the intro done (--new for a brand new game). Sees every Part5 internal.
// Helpers: ST() is the game state, play(frames, heldKeys) runs the game, then draws once.
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path'),{pathToFileURL}=require('url');
const args=process.argv.slice(2),flag=n=>{const i=args.indexOf(n);return i<0?null:args.splice(i,n==='--shot'?2:1).pop()};
const shot=flag('--shot'),fresh=flag('--new'),code=args[0]||'ST().p.x';
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'game','index.html'),'utf8'),mark='const IG=-8080';
if(!html.includes(mark)){console.error('probe: cannot find the hook point ('+mark+') in core/intro.js');process.exit(1)}
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'probe-')),page=path.join(prof,'game.html');
fs.writeFileSync(page,html.replace(mark,()=>'window.__e=s=>eval(s);'+mark));
const chrome=process.env.CHROME_PATH||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pr=spawn(chrome,['--headless=new','--disable-gpu','--no-sandbox','--mute-audio','--no-first-run','--window-size=1280,800','--remote-debugging-port=0','--user-data-dir='+prof,'about:blank'],{stdio:'ignore'});
const done=c=>{pr.kill();process.exit(c)};
(async()=>{let port;for(let i=0;i<80&&!port;i++){await sleep(250);try{port=fs.readFileSync(path.join(prof,'DevToolsActivePort'),'utf8').split('\n')[0]}catch(e){}}
 const pg=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==='page'),ws=new WebSocket(pg.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const wait={},errs=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait[m.id]){wait[m.id](m);delete wait[m.id]}if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)};
 const send=(method,params={})=>new Promise(r=>{const n=++id;wait[n]=r;ws.send(JSON.stringify({id:n,method,params}))});
 const ev=async x=>{const r=(await send('Runtime.evaluate',{expression:x,returnByValue:true})).result;if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url:pathToFileURL(page).href});
 for(let i=0;i<80;i++){await sleep(250);if(await ev('!!(window.__e&&window.S2OK)').catch(()=>0))break}
 await ev('requestAnimationFrame=f=>{window.__frame=f;return 1}');await sleep(300);
 const inside=s=>ev('window.__e('+JSON.stringify(s)+')');
 await inside((fresh?'delete G.save.p5W2;':'G.save.p5W2={intro:1,v2:1,talk:{},lamps:0,moths:0,kills:0,tr:{}};')+'start(null,{x:230,y:600});Part5.start(null);start(null,{x:230,y:600});'
  +'window.ST=()=>Part5.s;window.play=(n=1,keys=[])=>{for(let i=0;i<n;i++){Input.prev={...Input.held};Input.held={};for(const k of keys)Input.held[k]=true;update()}draw();return n};play(30);ST().seq=ST().talk=null;ST().mode="";play(1);1');
 const out=await inside(code);console.log(String(JSON.stringify(out)).slice(0,3000));
 if(shot){const url=await ev("window.__frame&&window.__frame(performance.now()+100);document.querySelector('canvas').toDataURL('image/png')");fs.writeFileSync(shot,Buffer.from(url.split(',')[1],'base64'));console.log('shot: '+shot)}
 if(errs.length)console.log('errors: '+errs.slice(0,4).map(e=>e.slice(0,400)).join('\n'));
 done(errs.length?1:0)})().catch(e=>{console.error(String(e.message||e).slice(0,800));done(1)});
