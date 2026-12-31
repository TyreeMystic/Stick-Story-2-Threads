// Stick Story 2's own front door: starting up, updates, and the screen and controls pages in Options.
// ---- updates. the app checks once at the start; a line on the main menu says so when there is one
const UPD=window.S2UPD={st:'idle',t:0},app2=window.stickApp;
const updCheck=()=>{if(!app2||/check|down/.test(UPD.st))return;UPD.st='checking';app2.check().then(r=>{UPD.st=r&&r.build>r.current?'ready':'latest'}).catch(()=>{UPD.st='offline'})};
const updGo=()=>{if(UPD.st!=='ready')return updCheck();UPD.st='downloading';saveGame();app2.apply().then(ok=>{if(!ok)UPD.st='failed'}).catch(()=>{UPD.st='failed'})};
const updWord=()=>({idle:'Check for updates',checking:'Looking…',ready:'Update now',latest:'Up to date',offline:'No internet. Try again',downloading:'Downloading…',failed:'Didn’t work. Try again'})[UPD.st];
if(app2)setTimeout(updCheck,2500);
// top right of the main menu, the way the first game has it: the build number, and under it a button. click it, or press the key shown
const updRect=()=>{ctx.font=`700 17px ${SF}`;const w=ctx.measureText(updWord()).width;return [W-22-w,38,w,24]};
{const s0=menuStep;menuStep=function(){const m=M5;if(app2&&m&&!m.page&&!m.out&&m.t>330){const c=Input.click,q=Input.mouse;let hit=pressed('heal');if(c&&c.fresh){const r=updRect();if(c.x>r[0]-16&&c.x<W&&c.y>r[1]-14&&c.y<r[1]+36){c.fresh=false;hit=true}}if(hit){sfx('select');updGo();return}}return s0.apply(this,arguments)}}
const updDraw=()=>{text(BUILD_LABEL,W-22,26,14,'#a99db0','right',SF,'500');if(!app2)return;UPD.t++;const r=updRect(),go=UPD.st==='ready'||UPD.st==='downloading',c=go?'#7dffa0':/fail|off/.test(UPD.st)?'#ffb08a':'#f0dfcb',a=UPD.st==='ready'?.82+.18*Math.sin(UPD.t*.1):.85;ctx.save();ctx.globalAlpha=a;
 if(UPD.st==='ready'){ctx.fillStyle='#17663a';ctx.beginPath();ctx.roundRect(r[0]-14,r[1]-4,r[2]+28,32,9);ctx.fill();ctx.strokeStyle='#7dffa0';ctx.lineWidth=2;ctx.stroke()}
 text(updWord(),UPD.st==='ready'?W-22:W-22,r[1]+13,17,UPD.st==='ready'?'#fff':c,'right',SF,'700');if(/idle|latest|ready|fail|off/.test(UPD.st))hint(['@heal'],r[0]-(UPD.st==='ready'?44:34),r[1]+12,'left');ctx.restore()};

if(app2&&app2.isFull)app2.isFull().then(v=>{UPD.full=v}).catch(()=>{});
const KEY5=[['jump','Jump'],['attack','Attack'],['dash','Dash'],['tool','Scarf'],['parry','Guard'],['heal','Mend'],['cycle','Gadget'],['swap','Next gadget'],['wswap','Swap weapon'],['quest','Where to go next'],['emote','Emotes, drawing'],['up','Up, talk'],['down','Down'],['left','Left'],['right','Right'],['pause','Pause']];
const binds5=()=>{G.save.binds={kb:{},pad:{}};for(const [a] of KEY5){G.save.binds.kb[a]=KEYMAP[a].slice();G.save.binds.pad[a]=(PADMAP[a]||[]).slice()}saveGame()};
// ---- what's in this computer. a look at the graphics card and a quick go at painting, then the settings to match
const HW5={n:'',c:0,g:'',on:0};
function hwName(){let r='';try{const c=document.createElement('canvas'),g=c.getContext('webgl');if(g){const e=g.getExtension('WEBGL_debug_renderer_info');r=String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'');const l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext()}}catch(_){}
 HW5.g=r;const m=/ANGLE \([^,]*,\s*([^,]+)/.exec(r);HW5.n=(m?m[1]:r).replace(/\(R\)|\(TM\)|\(C\)/gi,'').replace(/Direct3D.*|OpenGL.*|\(0x[^)]*\)|vs_\d.*/gi,'').replace(/\s+/g,' ').trim().slice(0,34)||'Unknown graphics card';HW5.c=navigator.hardwareConcurrency||0}
function hwTime(){const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},b=mk(1280,720),q=b.getContext('2d');const l=q.createLinearGradient(0,0,1280,720);l.addColorStop(0,'rgba(90,30,60,.5)');l.addColorStop(1,'rgba(20,60,90,.2)');q.fillStyle=l;q.fillRect(0,0,1280,720);let t=1e9;for(let k=0;k<3;k++){const g=mk(1280,720).getContext('2d');/* a fresh one each time: reading one back over and over makes the browser stop using the graphics card for it */const s=performance.now();for(let i=0;i<30;i++){g.globalCompositeOperation=i%5===4?'lighter':'source-over';g.drawImage(b,-(i%7),-(i%5),1290,728)}g.getImageData(0,0,1,1);t=Math.min(t,performance.now()-s)}return t}
function detect5(){const st=G.save.set;try{hwName();const t=hwTime(),soft=/swiftshader|llvmpipe|basic render|software/i.test(HW5.g),small=/intel/i.test(HW5.g)&&!/arc/i.test(HW5.g);let i=soft?3:t<9?0:t<20?1:t<42?2:3;if(small)i=Math.max(i,1);if(HW5.c&&HW5.c<=2)i=Math.max(i,2);HW5.t=t;HW5.on=1;st.p5Gfx='auto';st.p5Ag=GL5[i];st.p5Hw=1;ag5.n=ag5.p=ag5.off=0;ag5.w=8}catch(_){st.p5Hw=1}fitScreen();saveGame()}
if(!G.save.set.p5Hw&&!GL5.includes(G.save.set.p5Gfx))setTimeout(detect5,1200);

// ---- Settings: the pages along the top, the way most games have them
const opt5=n=>OPTS.find(q=>q[0]===n),old5R=n=>OLD5.find(q=>q[0]===n),GN5={perf:'Performance',low:'Low',mid:'Medium',high:'High'},cyc5=(k,L)=>(s,d)=>{s[k]=L[(Math.max(0,L.indexOf(s[k]||L[0]))+(d||1)+L.length)%L.length]},onoff=(n,k,d,t)=>({n,v:s=>s[k]==='off'?'Off':'On',go:s=>{s[k]=s[k]==='off'?'on':'off';if(t)t()},d});
const from5=(q,n,d,x={})=>({n,v:q[1],go:q[2],d,...x});
const DS5={go:null};
const SET5=[['Video',[
  {n:'Auto-detect settings',v:()=>HW5.on?GN5[gfx5()]:'Run',btn:1,go:()=>detect5(),d:()=>HW5.on?HW5.n+(HW5.c?', '+HW5.c+' CPU threads':'')+'. Set to '+GN5[gfx5()]+'.':'Checks your graphics card and speed, then picks the best quality for this computer.'},
  {n:'Graphics quality',v:s=>GL5.includes(s.p5Gfx)?GN5[s.p5Gfx]:'Auto ('+GN5[gfx5()]+')',go:(s,d)=>{cyc5('p5Gfx',['auto','perf','low','mid','high'])(s,d);if(s.p5Gfx==='auto'){ag5.n=ag5.p=ag5.off=0;ag5.w=8}fitScreen()},d:'Performance gives the most FPS. Auto turns itself down if the game starts to lag.'},
  {n:'Resolution',v:s=>gfx5()!=='high'?'Set by quality':({low:'Low',max:'Ultra'})[s.res]||'Normal',go:(s,d)=>{if(gfx5()!=='high'){sfx('clang');return}cyc5('res',['auto','max','low'])(s,d);fitScreen()},d:'How sharp the picture is. Only changes on High quality.'},
  {n:'Display mode',v:()=>(app2?UPD.full:document.fullscreenElement)?'Fullscreen':'Windowed',go:()=>{if(app2)app2.full().then(v=>{UPD.full=v});else if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})},d:'You can also press F11.'},
  {n:'Frame rate limit',v:s=>s.fps?s.fps+' FPS':'Unlimited',go:(s,d)=>{const L=[0,30,60,120,144];s.fps=L[(Math.max(0,L.indexOf(s.fps||0))+(d||1)+5)%5]},d:'A lower limit keeps the computer cooler.'},
  {n:'Show FPS',v:s=>s.p5Fps==='on'?'On':'Off',go:s=>{s.p5Fps=s.p5Fps==='on'?'off':'on'},d:'Shows the frame rate in the corner.'},
  onoff('Weather effects','p5Weather','Rain, snow, wind and storms.'),
  from5(opt5('Screen shake'),'Screen shake','Shakes the camera on big hits.')]],
 ['World',[{n:'World effects',v:s=>({all:'Everything',some:'Some',none:'As few as possible'})[s.p5Lw]||'Auto',go:cyc5('p5Lw',['auto','all','some','none']),d:'Auto follows the graphics quality. Pick fewer if the game feels slow.'},
  onoff('Day and night','p5Day','The time of day changes. Off is how it was before.'),
  onoff('Ink Moon','p5Moon','Some nights the moon goes black and enemies get stronger.'),
  onoff('Villagers’ day','p5Flk','They go home at night, hide from rain, chat, and some move house.'),
  onoff('Puddles and reflections','p5Pud','Rain leaves puddles you can see things in.'),
  onoff('Shadows','p5Sun','Shadows move with the sun.'),
  onoff('Footprints, snow and damage','p5Mrk','Marks that stay on the ground.'),
  onoff('Dirt, water and snow on you','p5Dirt','Drops run down your clothes, snow piles up on you, and mud stays till it’s washed off.'),
  onoff('Heat haze','p5Heat','The air wobbles in hot places. Only on High quality.')]],
 ['Audio',[from5(opt5('Music'),'Music volume','How loud the music is.',{bar:s=>s.music}),from5(opt5('Sound effects'),'Effects volume','Hits, steps, weather and everything else.',{bar:s=>s.sfx}),{n:'Creature voices',v:s=>s.p5Vox==='on'?'On':'Off',go:old5R('Creature voices')[2],d:'Enemies make voice sounds.'},onoff('Echo and underwater sound','p5Echo','Caves echo, and everything goes dull under the water.'),onoff('Wind sounds','p5Wnd','Whistles when it’s windy, and blows hard in a storm.'),onoff('Quieter music at night','p5Mn','The music gets softer when it’s dark.')]],
 ['Controls',[{n:'Key bindings',v:()=>'Edit',btn:1,pg:'key',d:'Change the keys and controller buttons.'},{n:'Button icons',v:s=>({xbox:'Xbox',ps:'PlayStation',kb:'Keyboard'})[s.p5Btn]||'Auto',go:cyc5('p5Btn',['auto','xbox','ps','kb']),d:'Which buttons the game shows you. Auto matches what you’re using.'},from5(opt5('Controller rumble'),'Controller vibration','Only for controllers that can vibrate.'),onoff('Show controls','p5Ctl','Shows which buttons do what while you play.')]],
 ['Gameplay',[from5(opt5('Difficulty'),'Difficulty',()=>RU5?'You can’t change it in the middle of Boss Rush.':sv5()?DF5().d:'You pick this when you start a story.'),{...from5(opt5('Words'),'Text speed','How fast people talk.'),v:s=>({slow:'Slow',fast:'Fast',wait:'Wait for button'})[s.p5Words]||'Normal'},onoff('Friends’ drawings','p5Draw','Show what other people draw above their heads.'),onoff('Tutorial tips','p5Hints','Little tips at the bottom of the screen.'),from5(opt5('Blood'),'Blood','Turn blood on or off.'),{n:'Classic options',v:()=>'Open',btn:1,pg:'old',d:'Put new things back to how they used to be.'},
  ...(app2&&app2.discord?[{n:'Show on Discord',v:s=>({off:'Off',nojoin:'No Join button'})[s.p5Disc]||'On',go:(s,d)=>{cyc5('p5Disc',['on','nojoin','off'])(s,d);DS5.go&&DS5.go()},d:'Shows what you’re doing on your Discord profile. Friends can press Join.'}]:[]),
  ...(app2?[{n:'Check for updates',v:()=>updWord(),btn:1,go:()=>updGo(),d:'Looks for a new version of the game.'},{n:'Desktop shortcut',v:()=>UPD.sc||'Create',btn:1,go:()=>app2.shortcut().then(ok=>{UPD.sc=ok?'Done':'Couldn’t'}),d:'Puts the game on your desktop.'}]:[])]],
 ['Credits',[]]];
// a page is what most people come for. everything else on it is behind the last line
const MORE5={Video:['Auto-detect settings','Resolution','Frame rate limit','Weather effects'],World:['Puddles and reflections','Shadows','Footprints, snow and damage','Dirt, water and snow on you','Heat haze'],Audio:['Echo and underwater sound','Wind sounds','Quieter music at night'],Gameplay:['Friends’ drawings','Classic options','Show on Discord','Desktop shortcut','Blood']},LMO={n:'More',v:()=>'Open',btn:1,mr:1,d:'The smaller things.'};
const rows5=o=>{const [n,A]=SET5[o.tb||0],M=MORE5[n];if(!M)return A;return o.mr?A.filter(r=>M.includes(r.n)):[...A.filter(r=>!M.includes(r.n)),LMO]};
const s5X=150,s5W=980,s5Y=i=>240+i*56,s5T=i=>s5X+76+i*165;
{const k0=optStep,O5=()=>G.save.set;
const keys5=(o,ud,lr,cf,bk)=>{// controls: pick one, press the new key or button
 const N=KEY5.length+1,pd=o.kc;if(o.wt){o.wt++;if(o.wt<8){Input.lastTaps={};return}const a=KEY5[o.pi][0],k=Object.keys(Input.lastTaps||{})[0];if(k==='Escape'||o.wt>420){o.wt=0;return}
  if(k&&!pd){for(const [b] of KEY5)if(b!==a)KEYMAP[b]=KEYMAP[b].filter(q=>q!==k);KEYMAP[a]=[k].concat(KEYMAP[a].filter(q=>q!==k)).slice(0,2);binds5();o.wt=0;sfx('bell')}
  else if(pd&&padAny!=null){for(const [b] of KEY5)if(b!==a&&PADMAP[b])PADMAP[b]=PADMAP[b].filter(q=>q!==padAny);PADMAP[a]=[padAny];binds5();o.wt=0;sfx('bell')}return}
 if(bk){o.pg2='';sfx('back');return}if(ud){o.pi=(o.pi+ud+N)%N;sfx('blip')}if(lr){o.kc=o.kc?0:1;sfx('blip');return}if(cf){sfx('select');if(o.pi===KEY5.length){delete G.save.binds;applyBinds();saveGame()}else o.wt=1}};
optStep=function(o,ud,lr,cf,bk){
 if(o.pg2==='key'){keys5(o,ud,lr,cf,bk);return false}
 if(o.pg2==='old'){if(bk){o.pg2='';sfx('back');return false}if(ud){o.oi=((o.oi||0)+ud+OLD5.length)%OLD5.length;sfx('blip')}if(lr||cf){OLD5[o.oi||0][2](O5(),lr||1);saveGame();sfx('select')}return false}
 if(o.tb==null)o.tb=0;const tab=d=>{o.mr=0;o.tb=(o.tb+d+SET5.length)%SET5.length;o.osel=o.osel<0||!SET5[o.tb][1].length?-1:0;sfx('blip')};
 // Physical bumpers navigate tabs even when gameplay actions are rebound.
 if(padAny===4||padAny===5){tab(padAny===4?-1:1);return false}
 // the mouse: point at a line, click to change it
 const M=Input.mouse,ck=takeClick(),q=ck||M;if(q&&(ck||o.mmv!=null&&o.mmv!==M.moved)){const R=rows5(o),i=R.findIndex((_,i)=>Math.abs(q.y-s5Y(i))<27&&q.x>s5X-20&&q.x<s5X+s5W+20);if(i>=0){if(i!==o.osel){o.osel=i;sfx('blip')}if(ck){if(R[i].btn)cf=true;else lr=q.x<s5X+s5W-190&&!R[i].bar?1:q.x<s5X+s5W-150?-1:1}}else if(ck){cf=false;const t=SET5.findIndex((_,i)=>Math.abs(q.x-s5T(i))<80&&Math.abs(q.y-166)<24);if(t>=0){o.tb=t;o.mr=0;o.osel=SET5[t][1].length?0:-1;sfx('blip');return false}}}if(M)o.mmv=M.moved;
 if(bk){sfx('back');if(o.mr){o.mr=0;o.osel=rows5(o).length-1;return false}return true}if(pressed('swap')||pressed('dash')&&!cf){tab(1);return false}if(pressed('cycle')||pressed('heal')&&!cf){tab(-1);return false}
 const R=rows5(o),n=R.length;if(ud){o.osel=n?((o.osel+1+ud+n+1)%(n+1))-1:-1;sfx('blip')}
 if(o.osel<0){if(lr)tab(lr);else if(cf&&n){o.osel=0;sfx('blip')}return false}
 const r=R[o.osel];if(!r){o.osel=n?0:-1;return false}
 if(r.mr){if(cf||lr>0){o.mr=1;o.osel=0;sfx('select')}return false}
 if(r.pg&&(cf||lr>0)){o.pg2=r.pg;o.pi=o.oi=0;o.wt=0;o.kc=pad()?1:0;sfx('select');return false}
 if(r.go&&(r.btn?cf:lr||cf)){sfx('select');r.go(O5(),lr||1);saveGame()}return false};
const base=(t,sub)=>{ctx.fillStyle='rgba(9,6,13,.88)';ctx.fillRect(0,0,W,H);text(t,s5X-20,92,50,'#fff3dc','left',SF,'700');if(sub)text(sub,s5X-18,140,20,'#c9bfd0','left',SF,'italic 500')},
 arrow=(x,y,d,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+d*6,y);ctx.lineTo(x-d*4,y-7);ctx.lineTo(x-d*4,y+7);ctx.fill()},
 val=(r,y,on)=>{const v=r.v(O5()),X=s5X+s5W,c=on?'#ffb056':'#b9adbf';if(r.btn){ctx.font=`600 21px ${SF}`;const w=Math.max(110,ctx.measureText(v).width+36);ctx.fillStyle=on?'#8d1626':'rgba(255,255,255,.08)';ctx.beginPath();ctx.roundRect(X-w,y-17,w,34,8);ctx.fill();text(v,X-w/2,y+1,21,on?'#fff':'#cfc4d6','center',SF,'600');return}
  if(r.bar){const k=r.bar(O5()),w=220,x=X-w-84;ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.roundRect(x,y-4,w,8,4);ctx.fill();if(k>.01){ctx.fillStyle=on?'#e8293f':'#8a5a66';ctx.beginPath();ctx.roundRect(x,y-4,w*k,8,4);ctx.fill()}ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x+w*k,y,8,0,TAU);ctx.fill();text(v,X-14,y+1,22,c,'right',SF,'600');return}
  ctx.font=`600 22px ${SF}`;text(v,X-130,y+1,Math.min(22,22*206/ctx.measureText(v).width),c,'center',SF,'600');if(on){arrow(X-254,y,-1,'#ff6a7a');arrow(X-6,y,1,'#ff6a7a')}};
optDraw=function(o){
 if(o.pg2==='key'){const pd=o.kc;base('Key bindings');['Keyboard','Controller'].forEach((n,i)=>{const on=!!pd===!!i,x=742+i*160;if(on){ctx.fillStyle='#8d1626';ctx.beginPath();ctx.roundRect(x-74,72,148,38,9);ctx.fill()}text(n,x,92,21,on?'#fff':'#9d92a6','center',SF,on?'700':'500')});[...KEY5,['','Reset to default']].forEach(([a,n],i)=>{const on=o.pi===i,x=132+(i>8?510:0),y=182+(i%9)*47;text(n,x+(on?8:0),y,24,on?'#fff':'#9d92a6','left',SF,on?'700':'500');
  if(a)text(on&&o.wt?((o.wt>>4)%2?pd?'Press a button':'Press a key':''):pd?(PADMAP[a]||[]).map(b=>BTN_NAMES[b]||b).join(', ')||'None':KEYMAP[a].map(keyLabel).join(', ')||'None',x+440,y,20,on?'#ffb056':'#9d92a6','right',SF,'600');if(on)under(x,y+18,440)});hint(o.wt?[pd?'press the new button on your controller':'press the new key']:['@up','@down','choose','@confirm','change','@left','@right','keyboard or controller','@back','back'],132,H-46,'left');return}
 if(o.pg2==='old'){base('Classic options','Put any one new thing back to how it used to be.');OLD5.forEach((q,i)=>{const on=(o.oi||0)===i,y=206+i*54;text(q[0],s5X+(on?8:0),y,25,on?'#fff':'#9d92a6','left',SF,on?'700':'500');text(q[1](O5()),s5X+s5W,y,22,on?'#ffb056':'#9d92a6','right',SF,'600');if(on)under(s5X,y+20,s5W)});hint(['@left','@right','change','@back','back'],s5X-18,H-46,'left');return}
 const tb=o.tb||0,R=rows5(o);base('Settings');if(o.mr)text('More '+SET5[tb][0].toLowerCase(),s5X+226,97,24,'#ffb98a','left',SF,'italic 600');ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(s5X-20,192);ctx.lineTo(s5X+s5W+20,192);ctx.stroke();
 SET5.forEach(([n],i)=>{const on=i===tb,x=s5T(i);if(on&&ribbon5){ctx.save();ctx.globalAlpha=o.osel<0?1:.8;ribbon5(ctx,x-74,167,128,19,1,G.t);ctx.restore()}text(n,x,167,23,on?'#fff':'#9d92a6','center',SF,on?'700':'500')});
 R.forEach((r,i)=>{const on=o.osel===i,y=s5Y(i);if(on){const q=ctx.createLinearGradient(s5X-20,0,s5X+s5W+20,0);q.addColorStop(0,'rgba(232,41,63,.42)');q.addColorStop(1,'rgba(232,41,63,.08)');ctx.fillStyle=q;ctx.beginPath();ctx.roundRect(s5X-20,y-25,s5W+40,50,6);ctx.fill();ctx.strokeStyle='rgba(255,214,206,.5)';ctx.lineWidth=1.6;ctx.setLineDash([8,6]);ctx.beginPath();ctx.moveTo(s5X-12,y+20);ctx.lineTo(s5X+s5W+12,y+20);ctx.stroke();ctx.setLineDash([])}text(r.n,s5X,y+1,26,on?'#fff':'#b9adbf','left',SF,on?'700':'500');val(r,y,on)});
 const r=R[o.osel],d=r&&(typeof r.d==='function'?r.d():r.d);if(d)text(d,s5X,H-92,20,'#d9cfe0','left',SF,'italic 500');
 if(!R.length)['Stick Story 2: Threads','A game by TyreeMystic','','','Sounds','“Oculus Audio Pack 01” by Oculus VR, LLC (CC BY 4.0, edited)','Kenney, Ben Burnes, garsipal and the OpenGameArt CC0 packs','','Music','cynicmusic (The Cynic Project), RandomMind, Komiku, Emma_MA, Aureolus_Omicron','VSCO 2 orchestra, Sonatina choir (M. Westlund, CC Sampling Plus)','Karoryfer guitar and drums'].forEach((l,i)=>l&&text(l,s5X,232+i*33,i%4?20:25,i%4?'#c9bfd0':'#ffb056','left',SF,i%4?'500':'700'));
 hint(R.length?['@up','@down','choose',...(r&&r.btn?['@confirm','select']:['@left','@right','change']),'@back','back']:['@left','@right','next page','@back','back'],s5X-18,H-46,'left')}}

// ---- the version, small, in the corner of the main menu only
{const d1=menuDraw;menuDraw=function(){d1.apply(this,arguments);const m=M5;if(m&&m.t>330&&!m.page)updDraw()}}
// frames a second, top right
{const d2=draw;draw=function(){d2.apply(this,arguments);if(G.save.set.p5Fps!=='on')return;const f=Math.min(999,fpsShow),y=G.state==='p5m'?86:20,s=f+' FPS';ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.font=`700 15px ${FONT}`;const w=ctx.measureText(s).width+16;ctx.fillStyle='rgba(8,5,14,.62)';ctx.beginPath();ctx.roundRect(W-14-w,y-12,w,24,7);ctx.fill();text(s,W-22,y+1,15,f>=50?'#8dffa8':f>=30?'#ffd36a':'#ff8a8a','right',FONT,'700');ctx.restore()}}
setTimeout(()=>menuOpen(null),0);
// what he is doing, for his Discord profile. never a name or anything from the save. the room code only goes with it for the Join button, and nothing that gives the end away
const CHN8=['','Low Street','Nearly Done, Tam','The Laughing One','Kind Till He’s Cold','Where the Rain Goes Up','No One','The Marrow'];
const dJ=()=>!!(app2&&app2.joining)&&G.save.set.p5Disc!=='nojoin';
// somebody pressed Join on Discord: put down whatever he is doing, saved, and go in
function joinRoom5(code){if(!/^[A-Z]{5}$/.test(code)||N5.role&&N5.code===code)return;
 if(V5.on)V5.stop(true);if(S)leave();if(N5.role)N5.leave();if(!M5)menuOpen(null,true);
 M5.t=Math.max(M5.t,400);M5.out=0;M5.page='on';M5.vs=0;const o=c5open(M5);o.code=code;c5try(o,'join')}
function disc5(){
 const n=N5.role?Math.min(8,N5.list().length+(N5.list().some(q=>q.slot===N5.me)?0:1)):0,w=(details,state)=>({details,state,...(n>1||n&&dJ()?{party:[n,8]}:{}),...(n&&n<8&&dJ()&&N5.on&&/^[A-Z]{5}$/.test(N5.code)?{join:N5.code}:{})});
 if(V5.on)return w('Versus',n>1?'Fighting friends':'Practising');
 if(!S||G.state!=='p5w')return N5.role?w('Playing online',n>1?'In the lobby':'Waiting for a friend'):w('Threads','In the menu');
 const c=S.sv&&S.sv.ms&&S.sv.ms.c,d=c>=1&&c<=7?'Chapter '+c+': '+CHN8[c]:'Under the ground',e=S.en.find(e=>(e.mb||e.k==='bram'&&S.bs&&S.bs.on)&&e.hp>0&&e.m!=='done');
 if(S.mode==='pause')return w(d,'Paused');
 if(e)return w(d,e.mb==='dad'||e.mb==='under'?'In a big fight':'Fighting '+(e.mb?MB[e.mb].n:'Bram'));
 if(S.pan)return w(d,'Falling through the sky');
 const r=REG[S.reg];return w(d,r?(/^The /.test(r.n)?'In t'+r.n.slice(1):S.reg===11?r.n:'In '+r.n):'Exploring')}
if(app2&&app2.discord){let was='';const go=()=>{let v=null;try{v=G.save.set.p5Disc==='off'?null:disc5()}catch(e){return}const j=JSON.stringify(v);if(j!==was){was=j;app2.discord(v)}};
 DS5.go=go;setInterval(go,3000);
 if(app2.joining)setInterval(()=>{if(M5||S)app2.joining().then(c=>{if(c)joinRoom5(c)}).catch(()=>{})},1000)}
