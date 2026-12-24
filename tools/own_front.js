// Stick Story 2's own front door: starting up, updates, and the screen and controls pages in Options.
// ---- updates. the app checks once at the start; a line on the main menu says so when there is one
const UPD=window.S2UPD={st:'idle',t:0},app2=window.stickApp;
const updCheck=()=>{if(!app2||/check|down/.test(UPD.st))return;UPD.st='checking';app2.check().then(r=>{UPD.st=r&&r.build>r.current?'ready':'latest'}).catch(()=>{UPD.st='offline'})};
const updGo=()=>{if(UPD.st!=='ready')return updCheck();UPD.st='downloading';saveGame();app2.apply().then(ok=>{if(!ok)UPD.st='failed'}).catch(()=>{UPD.st='failed'})};
const updWord=()=>({idle:'Check for updates',checking:'Looking…',ready:'Update now',latest:'Up to date',offline:'No internet. Try again',downloading:'Downloading…',failed:'Didn’t work. Try again'})[UPD.st];
if(app2)setTimeout(updCheck,2500);
// top right of the main menu, the way the first game has it: the version, and under it a button. click it, or press the key shown
const updRect=()=>{ctx.font=`700 17px ${SF}`;const w=ctx.measureText(updWord()).width;return [W-22-w,38,w,24]};
{const s0=menuStep;menuStep=function(){const m=M5;if(app2&&m&&!m.page&&!m.out&&m.t>330){const c=Input.click,q=Input.mouse;let hit=pressed('heal');if(c&&c.fresh){const r=updRect();if(c.x>r[0]-16&&c.x<W&&c.y>r[1]-14&&c.y<r[1]+36){c.fresh=false;hit=true}}if(hit){sfx('select');updGo();return}}return s0.apply(this,arguments)}}
const updDraw=()=>{text('Version '+GAME_VERSION,W-22,26,14,'#a99db0','right',SF,'500');if(!app2)return;UPD.t++;const r=updRect(),go=UPD.st==='ready'||UPD.st==='downloading',c=go?'#7dffa0':/fail|off/.test(UPD.st)?'#ffb08a':'#f0dfcb',a=UPD.st==='ready'?.82+.18*Math.sin(UPD.t*.1):.85;ctx.save();ctx.globalAlpha=a;
 if(UPD.st==='ready'){ctx.fillStyle='#17663a';ctx.beginPath();ctx.roundRect(r[0]-14,r[1]-4,r[2]+28,32,9);ctx.fill();ctx.strokeStyle='#7dffa0';ctx.lineWidth=2;ctx.stroke()}
 text(updWord(),UPD.st==='ready'?W-22:W-22,r[1]+13,17,UPD.st==='ready'?'#fff':c,'right',SF,'700');if(/idle|latest|ready|fail|off/.test(UPD.st))hint(['@heal'],r[0]-(UPD.st==='ready'?44:34),r[1]+12,'left');ctx.restore()};

// ---- Options: two more pages
const SCR5=[['Full screen',()=>app2?(UPD.full?'On':'Off'):document.fullscreenElement?'On':'Off',()=>{if(app2)app2.full().then(v=>{UPD.full=v});else if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}],
 ['Sharpness',s=>({low:'Low, for slow computers',max:'Highest'})[s.res]||'Normal',(s,d)=>{const L=['low','auto','max'];s.res=L[(Math.max(0,L.indexOf(s.res||'auto'))+(d||1)+3)%3];fitScreen()}],
 ['Frames a second',s=>s.fps?s.fps+'':'As many as the screen shows',(s,d)=>{const L=[0,30,60,120,144];s.fps=L[(Math.max(0,L.indexOf(s.fps||0))+(d||1)+5)%5]}],
 ['Graphics',s=>({low:'Low, fastest',mid:'Medium'})[s.p5Gfx]||'High',(s,d)=>{const L=['low','mid','high'];s.p5Gfx=L[(Math.max(0,L.indexOf(s.p5Gfx||'high'))+(d||1)+3)%3];fitScreen()}],
 ['FPS counter',s=>s.p5Fps==='on'?'On':'Off',s=>{s.p5Fps=s.p5Fps==='on'?'off':'on'}],
 ['Hints along the bottom',s=>s.p5Hints==='off'?'Hidden':'Shown',s=>{s.p5Hints=s.p5Hints==='off'?'on':'off'}],
 ['Controls on the screen',s=>s.p5Ctl==='off'?'Hidden':'Shown',s=>{s.p5Ctl=s.p5Ctl==='off'?'on':'off'}],
 ['Buttons to show',s=>({xbox:'Xbox',ps:'PlayStation',kb:'Keyboard'})[s.p5Btn]||'Whatever you’re using',(s,d)=>{const L=['auto','xbox','ps','kb'];s.p5Btn=L[(Math.max(0,L.indexOf(s.p5Btn||'auto'))+(d||1)+4)%4]}],
 ...(app2?[['Updates',()=>updWord(),()=>updGo()],['Shortcut on the desktop',()=>UPD.sc||'Make one',()=>app2.shortcut().then(ok=>{UPD.sc=ok?'Done':'Couldn’t'})]]:[])];
if(app2&&app2.isFull)app2.isFull().then(v=>{UPD.full=v}).catch(()=>{});
const KEY5=[['jump','Jump'],['attack','Attack'],['dash','Dash'],['tool','Scarf'],['parry','Guard'],['heal','Mend'],['cycle','Gadget'],['swap','Next gadget'],['quest','Where to go next'],['up','Up, talk'],['down','Down'],['left','Left'],['right','Right'],['pause','Pause']];
const binds5=()=>{G.save.binds={kb:{},pad:{}};for(const [a] of KEY5){G.save.binds.kb[a]=KEYMAP[a].slice();G.save.binds.pad[a]=(PADMAP[a]||[]).slice()}saveGame()};
const PGN5={scr:'Screen and hints',key:'Change controls'};
OPTS.push(['Screen and hints',()=>'Open',()=>{}],['Change controls',()=>'Open',()=>{}]);
{const s0=optStep;optStep=function(o,ud,lr,cf,bk){const n=OPTS[o.osel][0];if(!o.pg2){if((n==='Screen and hints'||n==='Change controls')&&!o.old5&&(cf||lr>0)&&!ud){o.pg2=n==='Screen and hints'?'scr':'key';o.pi=0;o.wt=0;o.kc=pad()?1:0;sfx('select');return false}return s0(o,ud,lr,cf,bk)}
 if(o.pg2==='scr'){if(bk){o.pg2='';sfx('blip');return false}if(ud){o.pi=(o.pi+ud+SCR5.length)%SCR5.length;sfx('blip')}if(lr||cf){SCR5[o.pi][2](G.save.set,lr||1);saveGame();sfx('select')}return false}
 // controls: pick one, press the new key or button
 const N=KEY5.length+1,pd=o.kc;if(o.wt){o.wt++;if(o.wt<8){Input.lastTaps={};return false}const a=KEY5[o.pi][0],k=Object.keys(Input.lastTaps||{})[0];if(k==='Escape'||o.wt>420){o.wt=0;return false}
  if(k&&!pd){for(const [b] of KEY5)if(b!==a)KEYMAP[b]=KEYMAP[b].filter(q=>q!==k);KEYMAP[a]=[k].concat(KEYMAP[a].filter(q=>q!==k)).slice(0,2);binds5();o.wt=0;sfx('bell')}
  else if(pd&&padAny!=null){for(const [b] of KEY5)if(b!==a&&PADMAP[b])PADMAP[b]=PADMAP[b].filter(q=>q!==padAny);PADMAP[a]=[padAny];binds5();o.wt=0;sfx('bell')}return false}
 if(bk){o.pg2='';sfx('blip');return false}if(ud){o.pi=(o.pi+ud+N)%N;sfx('blip')}if(lr){o.kc=o.kc?0:1;sfx('blip');return false}if(cf){sfx('select');if(o.pi===KEY5.length){delete G.save.binds;applyBinds();saveGame()}else o.wt=1}return false}}
{const d0=optDraw;optDraw=function(o){if(!o.pg2)return d0.apply(this,arguments);ctx.fillStyle='rgba(10,7,14,.88)';ctx.fillRect(100,86,892,560);text(PGN5[o.pg2],130,130,50,'#fff3dc','left',SF,'700');
 if(o.pg2==='scr'){SCR5.forEach((q,i)=>{const on=o.pi===i,y=206+i*Math.min(43,406/(SCR5.length-1));text(q[0],132+(on?8:0),y,27,on?'#fff':'#9d92a6','left',SF,on?'700':'500');text(q[1](G.save.set),960,y,24,on?'#ffb056':'#9d92a6','right',SF,'600');if(on)under(132,y+18,830)});hint(['@left','@right','change','@back','back'],132,H-46,'left');return}
 const pd=o.kc;['Keyboard','Controller'].forEach((n,i)=>{const on=!!pd===!!i,x=742+i*160;if(on){ctx.fillStyle='#8d1626';ctx.beginPath();ctx.roundRect(x-74,112,148,38,9);ctx.fill()}text(n,x,132,21,on?'#fff':'#9d92a6','center',SF,on?'700':'500')});[...KEY5,['','Put them all back']].forEach(([a,n],i)=>{const on=o.pi===i,x=132+(i>7?450:0),y=214+(i%8)*50;text(n,x+(on?8:0),y,24,on?'#fff':'#9d92a6','left',SF,on?'700':'500');
  if(a)text(on&&o.wt?((o.wt>>4)%2?pd?'Press a button':'Press a key':''):pd?(PADMAP[a]||[]).map(b=>BTN_NAMES[b]||b).join(', ')||'None':KEYMAP[a].map(keyLabel).join(', ')||'None',x+390,y,20,on?'#ffb056':'#9d92a6','right',SF,'600');if(on)under(x,y+18,390)});hint(o.wt?[pd?'press the new button on your controller':'press the new key']:['@up','@down','choose','@confirm','change','@left','@right','keyboard or controller','@back','back'],132,H-46,'left')}}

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
 SCR5.push(['Show on Discord',s=>({off:'Off',nojoin:'On, but no Join button'})[s.p5Disc]||'On, friends can join',(s,d)=>{const L=['on','nojoin','off'];s.p5Disc=L[(Math.max(0,L.indexOf(s.p5Disc||'on'))+(d||1)+3)%3];go()}]);setInterval(go,3000);
 if(app2.joining)setInterval(()=>{if(M5||S)app2.joining().then(c=>{if(c)joinRoom5(c)}).catch(()=>{})},1000)}
