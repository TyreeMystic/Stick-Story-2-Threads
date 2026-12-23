// Opens the real page in Chrome, starts the game, visits every chapter and fails on any error. CHROME_PATH says where Chrome is.
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path'),{pathToFileURL}=require('url');
const chrome=process.env.CHROME_PATH||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',prof=fs.mkdtempSync(path.join(os.tmpdir(),'ss2-')),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pr=spawn(chrome,['--headless=new','--disable-gpu','--no-sandbox','--mute-audio','--no-first-run','--remote-debugging-port=0','--user-data-dir='+prof,'about:blank'],{stdio:'ignore'});
(async()=>{let port;for(let i=0;i<80&&!port;i++){await sleep(250);try{port=fs.readFileSync(path.join(prof,'DevToolsActivePort'),'utf8').split('\n')[0]}catch(e){}}
 const pg=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==='page'),ws=new WebSocket(pg.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const wait={},errs=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait[m.id]){wait[m.id](m);delete wait[m.id]}if(m.method==='Runtime.exceptionThrown')errs.push((m.params.exceptionDetails.exception||{}).description||m.params.exceptionDetails.text)};
 const send=(method,params={})=>new Promise(r=>{const n=++id;wait[n]=r;ws.send(JSON.stringify({id:n,method,params}))}),ev=async x=>{const r=await send('Runtime.evaluate',{expression:x,returnByValue:true});if(r.result.exceptionDetails)errs.push(x.slice(0,80)+' '+(r.result.exceptionDetails.exception||{}).description);return r.result.result&&r.result.result.value};
 await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url:pathToFileURL(path.join(__dirname,'..','game','index.html')).href});await sleep(4000);
 await ev("requestAnimationFrame=()=>0;window.RUN=n=>{for(let i=0;i<n;i++){pollInput();update();if(i%40===0)draw()}return 1};1");
 await ev('RUN(420)');const menu=await ev("G.state+' '+!!Part5.m");await ev("Part5.start(null);RUN(300)");const first=await ev("G.state+' '+!!Part5.s");
 for(let c=1;c<8;c++)await ev(`G.save.p5W2=Object.assign({hp:6,max:6,rest:'rest_10_15',rests:['rest_10_15'],got:{},ab:{},ch:[],ink:0,seen:'',fit:'wanderer',fits:['wanderer'],talk:{},lamps:0,moths:0,kills:0,v2:1,v3:1,pw:1,intro:1},{ms:{c:${c},s:1}});Part5.start(null);RUN(260)`);
 await ev("Part5.menu({});Part5.V5.start({bots:3,solo:1,lv:2});RUN(600);Part5.V5.stop();RUN(60)");
 console.log(JSON.stringify({menu,first,errors:errs.slice(0,6)}));ws.close();pr.kill();process.exit(errs.length||menu!=='p5m true'||first!=='p5w true'?1:0)})().catch(e=>{console.error(e);pr.kill();process.exit(1)});
