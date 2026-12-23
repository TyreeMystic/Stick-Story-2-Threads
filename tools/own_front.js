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
 ...(app2?[['Updates',()=>updWord(),()=>updGo()],['Shortcut on the desktop',()=>UPD.sc||'Make one',()=>app2.shortcut().then(ok=>{UPD.sc=ok?'Done':'Couldn’t'})]]:[])];
if(app2&&app2.isFull)app2.isFull().then(v=>{UPD.full=v}).catch(()=>{});
const KEY5=[['jump','Jump'],['attack','Attack'],['dash','Dash'],['tool','Scarf'],['parry','Guard'],['heal','Mend'],['cycle','Gadget'],['swap','Next gadget'],['up','Up, talk'],['down','Down'],['left','Left'],['right','Right'],['pause','Pause']];
const binds5=()=>{G.save.binds={kb:{},pad:{}};for(const [a] of KEY5){G.save.binds.kb[a]=KEYMAP[a].slice();G.save.binds.pad[a]=(PADMAP[a]||[]).slice()}saveGame()};
const PGN5={scr:'Screen',key:'Controls'};
OPTS.push(['Screen',()=>'Open',()=>{}],['Controls',()=>'Open',()=>{}]);
{const s0=optStep;optStep=function(o,ud,lr,cf,bk){const n=OPTS[o.osel][0];if(!o.pg2){if((n==='Screen'||n==='Controls')&&!o.old5&&(cf||lr>0)&&!ud){o.pg2=n==='Screen'?'scr':'key';o.pi=0;o.wt=0;sfx('select');return false}return s0(o,ud,lr,cf,bk)}
 if(o.pg2==='scr'){if(bk){o.pg2='';sfx('blip');return false}if(ud){o.pi=(o.pi+ud+SCR5.length)%SCR5.length;sfx('blip')}if(lr||cf){SCR5[o.pi][2](G.save.set,lr||1);saveGame();sfx('select')}return false}
 // controls: pick one, press the new key or button
 const N=KEY5.length+1,pd=pad();if(o.wt){o.wt++;if(o.wt<8){Input.lastTaps={};return false}const a=KEY5[o.pi][0],k=Object.keys(Input.lastTaps||{})[0];if(k==='Escape'||o.wt>420){o.wt=0;return false}
  if(k&&!pd){for(const [b] of KEY5)if(b!==a)KEYMAP[b]=KEYMAP[b].filter(q=>q!==k);KEYMAP[a]=[k].concat(KEYMAP[a].filter(q=>q!==k)).slice(0,2);binds5();o.wt=0;sfx('bell')}
  else if(pd&&padAny!=null){for(const [b] of KEY5)if(b!==a&&PADMAP[b])PADMAP[b]=PADMAP[b].filter(q=>q!==padAny);PADMAP[a]=[padAny];binds5();o.wt=0;sfx('bell')}return false}
 if(bk){o.pg2='';sfx('blip');return false}if(ud){o.pi=(o.pi+ud+N)%N;sfx('blip')}if(cf){sfx('select');if(o.pi===KEY5.length){delete G.save.binds;applyBinds();saveGame()}else o.wt=1}return false}}
{const d0=optDraw;optDraw=function(o){if(!o.pg2)return d0.apply(this,arguments);ctx.fillStyle='rgba(10,7,14,.88)';ctx.fillRect(100,86,892,560);text(PGN5[o.pg2],130,130,50,'#fff3dc','left',SF,'700');
 if(o.pg2==='scr'){SCR5.forEach((q,i)=>{const on=o.pi===i,y=230+i*58;text(q[0],132+(on?8:0),y,27,on?'#fff':'#9d92a6','left',SF,on?'700':'500');text(q[1](G.save.set),960,y,24,on?'#ffb056':'#9d92a6','right',SF,'600');if(on)under(132,y+20,830)});hint(['@left','@right','change','@back','back'],132,H-46,'left');return}
 const pd=pad();text(pd?'Your controller':'Your keyboard',132,180,20,'#c9bfd0','left',SF,'italic 500');[...KEY5,['','Put them all back']].forEach(([a,n],i)=>{const on=o.pi===i,x=132+(i>6?450:0),y=228+(i%7)*54;text(n,x+(on?8:0),y,24,on?'#fff':'#9d92a6','left',SF,on?'700':'500');
  if(a)text(on&&o.wt?((o.wt>>4)%2?'Press it':''):pd?(PADMAP[a]||[]).map(b=>BTN_NAMES[b]||b).join(', ')||'None':KEYMAP[a].map(keyLabel).join(', ')||'None',x+390,y,20,on?'#ffb056':'#9d92a6','right',SF,'600');if(on)under(x,y+18,390)});hint(o.wt?['press the new one']:['@up','@down','choose','@confirm','change','@back','back'],132,H-46,'left')}}

// ---- the version, small, in the corner of the main menu only
{const d1=menuDraw;menuDraw=function(){d1.apply(this,arguments);const m=M5;if(m&&m.t>330&&!m.page)updDraw()}}
setTimeout(()=>menuOpen(null),0);
