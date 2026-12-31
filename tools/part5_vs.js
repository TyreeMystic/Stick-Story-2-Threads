
// ================= online: against each other =================
// Everybody runs their own body. Whoever swings decides if it landed, on what they saw. Whoever is hit has the last word on
// guard, parry, dash and being safe, and answers. The lowest slot still here keeps score. Nothing in here touches the story save.
const V5=(()=>{
const AX=434,AY=-193,IW5=44,IH5=24,SX=420,SY5=-205,SW=72,SH5=48; // the room, and the rock round it. nothing else is up here
const ax=x=>(AX+x)*T,ay=y=>(AY+y)*T,COL=['#ffc93a','#5fd6e8','#ff7ab0','#9be870','#ff8a4a','#b79bff','#f1f1ea','#e8515f'],TCOL=['#ffb24a','#6ab8ff'];
// a lump of ground hanging in the air: flat on top, worn away underneath
const isl=(x,y,w,h=4)=>{const L=[];for(let i=0;i<h;i++){const k=i<2?0:Math.min((w-1)>>1,Math.round((i-1)*w*.11+(i%2)*.6));if(w-k*2>0)L.push([x+k,y+i,w-k*2,1])}L[0].i5=h;return L};
const MAPS=[
 {id:'tide',n:'High Water',s:'The ink comes up over the low ground, then goes back down',r:0,
  rock:[...isl(13,15,18,5),...isl(3,18,7,4),...isl(34,18,7,4)],pl:[[8,13,5],[31,13,5],[18,9,8]],rg:[],sp:[[16,15],[27,15],[10,13],[33,13]],it:[[22,9],[22,15],[6,18],[37,18]]},
 {id:'lamps',n:'Lamp Hollow',s:'Three big lamps on three old threads. Hit one and it comes down',r:1,
  rock:[...isl(9,16,26,6)],pl:[[10,11,6],[28,11,6],[18,7,8]],rg:[],lamp:[[13,5],[22,3],[30,5]],sp:[[14,16],[29,16],[12,11],[31,11]],it:[[22,7],[12,11],[31,11],[22,16]]},
 {id:'wind',n:'Turning Wind',s:'It blows one way, then up, then the other way',r:2,
  rock:[...isl(15,16,14,5),...isl(4,13,6,4),...isl(34,13,6,4)],pl:[[19,11,6]],rg:[[13,7],[31,7]],sp:[[17,16],[26,16],[6,13],[37,13]],it:[[22,11],[6,13],[37,13],[22,16]]},
 {id:'wheel',n:'The Wheel',s:'Six gondolas, and a long way down. It hasn’t stopped turning in years',r:8,
  rock:[...isl(2,15,10,5),...isl(32,15,10,5),...isl(17,21,10,3)],pl:[],rg:[],wheel:[22,11.5,7.6],sp:[[5,15],[38,15],[9,15],[34,15]],it:[[4,15],[39,15],[8,15],[35,15]]},
 {id:'rings',n:'Hot Chains',s:'A board on chains, and rings to swing on. Mind the middle',r:4,
  rock:[...isl(4,14,9,5),...isl(31,14,9,5)],pl:[[17,12,10],[5,9,5],[34,9,5]],rg:[[15,6],[29,6],[22,4]],sp:[[7,14],[36,14],[19,12],[25,12]],it:[[22,12],[7,9],[36,9],[10,14]]},
 {id:'palm',n:'Under His Hand',s:'He is asleep. Now and then he pats the ground, to check on somebody',r:10,
  rock:[...isl(6,18,32,5)],pl:[[7,13,6],[31,13,6],[18,10,8]],rg:[],hand:[11,22,33],sp:[[10,18],[33,18],[19,10],[24,10]],it:[[22,10],[9,13],[34,13],[22,18]]},
 {id:'glass',n:'Two Walls',s:'Get between them and you can climb. So can everybody else',r:3,
  rock:[[13,7,2,11],[29,7,2,11],...isl(16,19,12,3)],pl:[[19,14,6],[7,12,6],[31,12,6]],rg:[],sp:[[18,19],[25,19],[9,12],[34,12]],it:[[22,14],[13,7],[30,7],[22,19]]},
 {id:'snow',n:'One Roof',s:'One flat roof and nowhere to hide',r:6,
  rock:[...isl(9,15,26,5)],pl:[],rg:[],sp:[[13,15],[30,15],[18,15],[25,15]],it:[[22,15],[12,15],[31,15],[17,15]]},
 {id:'shelf',n:'Loose Shelves',s:'None of them stay where they were put',r:9,
  rock:[...isl(17,17,10,4)],pl:[[5,14,5],[34,14,5]],mov:[[12,12,4.5,0,3.4,620,0],[32,12,4.5,0,3.4,620,.5],[22,7.5,5,6,0,780,.25]],rg:[],sp:[[18,17],[25,17],[7,14],[36,14]],it:[[22,17],[7,14],[36,14],[20,17]]},
 {id:'above',n:'Nothing Under It',s:'Four small bits of ground. The boards go round without you',r:11,
  rock:[...isl(10,16,7,4),...isl(27,16,7,4),...isl(19,10,6,3)],pl:[],mov:[[22,19,5,8,0,700,0],[6,11,4,0,3.6,560,.3],[38,11,4,0,3.6,560,.8]],rg:[[15,6],[29,6]],sp:[[12,16],[31,16],[20,10],[23,10]],it:[[22,10],[13,16],[30,16],[20,10]]}];
const RULES=[{id:'stocks',n:'Last One Standing',s:'Three lives each. Get knocked out of the arena and one is gone'},{id:'first5',n:'First to Five',s:'No lives to lose. Five knockouts wins it'},
 {id:'king',n:'Keep the Light',s:'Stand in the light on your own. Twenty-five seconds of it wins'},{id:'teams',n:'Two and Two',s:'Three lives each, in pairs. You can’t hurt your own'},
 {id:'sky',n:'Empty Hands',s:'Nobody starts with a weapon. They fall out of the sky. Use them, throw them, or just punch people'},
 {id:'drawer',n:'The Whole Drawer',s:'Every knockout swaps your weapon. Get through eight of them first'},{id:'fuse',n:'Lit Fuse',s:'Somebody’s holding it. Hit people to pass it on before it goes off'},{id:'big',n:'The Big One',s:'One of you is enormous. Knock them out and it’s your turn'}];
const ARMS5={sky:'stocks',drawer:'first5',fuse:'stocks',big:'first5'};
// what each move does to a person. d fray, b push, g push for every point of fray, a angle, s freeze, h stun
const MV={lash1:{d:5,b:3.4,g:.014,a:24,s:5,h:13},lash2:{d:6,b:4.2,g:.02,a:28,s:6,h:14},lash3:{d:7,b:8.6,g:.036,a:80,s:7,h:12},lash4:{d:15,b:8.4,g:.098,a:38,s:12,h:12},beat:{d:12,b:8,g:.08,a:60,s:10,h:12},
 airlash:{d:8,b:5.4,g:.055,a:42,s:7,h:10},top:{d:3,b:4,g:.03,a:70,s:3,h:9},lashU:{d:8,b:8.4,g:.056,a:86,s:7,h:9},lashD:{d:9,b:7.6,g:.062,a:-90,s:8,h:11},slide:{d:7,b:7,g:.042,a:68,s:6,h:10},
 crack:{d:19,b:9.4,g:.112,a:34,s:14,h:12},dive:{d:11,b:7.4,g:.07,a:-90,s:9,h:10},hook:{d:3,b:0,g:0,a:0,s:5,h:20},boom:{d:15,b:9,g:.075,a:62,s:9,h:12},bell:{d:6,b:11,g:.05,a:40,s:6,h:12},
 burst:{d:0,b:9,g:.02,a:40,s:4,h:8},fire:{d:5,b:7.4,g:.03,a:84,s:4,h:8},ink:{d:12,b:14.5,g:.03,a:88,s:5,h:12},slap:{d:20,b:9,g:.08,a:82,s:13,h:14}};
const SPLAT=15,TORN=65,FULL=24,LV=[0,{re:24,go:.55,gd:.16,py:.05,cb:.4,tc:.06,bu:.1,gr:.12,er:34},{re:13,go:.8,gd:.38,py:.2,cb:.75,tc:.35,bu:.5,gr:.3,er:16},{re:6,go:.96,gd:.72,py:.5,cb:.98,tc:.7,bu:.9,gr:.5,er:6}];
let bangs=[],beams=[],F=[],c=null,A=null,M=null,prev=null,old=null,ph='',pt=0,ck=0,sc=null,nid=0,pr=[],items=[],lamps=[],fires=[],words=[],thr=[],plats=[],spans=[],hop=[],hand=null,votes={},pm=null,cd=0,said=null,stats={},readyS=new Set(),winT=-1,sel=0,mapI=0,dbg=null,itN=0,slow=0,miss=0;
const rnd=(a,b)=>H0(c.seed%9973,a,b),online=()=>N5.on&&!c.solo,by=s=>F.find(f=>f.slot===s),mine=()=>N5.on?N5.me:0,me=()=>F.find(f=>f.slot===mine()&&!f.bot);
const refS=()=>{let m=1e9;for(const f of F)if(!f.bot&&!f.gone)m=Math.min(m,f.slot);return m},ref=()=>!online()||refS()===mine(),own=f=>f.bot?ref():f.slot===mine();
const send=(t,d,o)=>{if(online())N5.send('vs:'+t,d,o)},col=f=>c.rules==='teams'?TCOL[f.team]:COL[f.slot%8];
const pos=f=>f.loc?[f.p.x,f.p.y]:f.q?[f.q.x+(f.off?f.off.ox:0),f.q.y+(f.off?f.off.oy:0)]:[f.p.x+(f.off?f.off.ox:0),f.p.y+(f.off?f.off.oy:0)],body=f=>f.loc||!f.q?f.p.b:f.q.b,live5=f=>!f.out&&!f.gone&&!(f.dead>0),foesOf=f=>F.filter(o=>o!==f&&o.team!==f.team&&live5(o));
const say5=(t,x,y,cl,z=20)=>words.push({t,x,y,c:cl||'#fff3dc',l:54,z});
const pingOf=s=>{const q=N5.on&&N5.list().find(q=>q.slot===s);return q?Math.min(400,q.ping||0):0};

// ---- run something as somebody else: the bots fight with exactly the same code Yellow does
function as(f,fn){if(f.p===S.p)return fn();const o=S.p,k=[S.stop,S.shake,S.flash,S.white,S.note,S.late,S.cam.kx,S.cam.ky],h=Input.held,pv=Input.prev,ld=lastDevice,st=G.save.set,rb=st.p5Rumble,had='p5Rumble' in st;
 const c5o=c5in(f);S.p=f.p;Input.held=f.in.h;Input.prev=f.in.p;lastDevice='kb';st.p5Rumble='off';
 try{return fn()}finally{c5out(f,c5o);S.p=o;Input.held=h;Input.prev=pv;lastDevice=ld;if(had)st.p5Rumble=rb;else delete st.p5Rumble;const sh=S.shake;[S.stop,S.shake,S.flash,S.white,S.note,S.late,S.cam.kx,S.cam.ky]=k;S.shake=Math.max(k[1],sh*.5)}}
// a hit is felt in the shove, the shake and the noise. the game itself never stops for it
const KB=()=>M.box?1:1.6,freeze=(f,n,sh=0,x=0)=>{f.wb=Math.max(f.wb||0,n);const k=G.save.set.shake===false?0:1;S.shake=Math.max(S.shake,sh*(f.bot?.6:1)*k);if(!f.bot)S.cam.kx+=x*k};
const bang=(x,y,a,v,c)=>{if(bangs.length<24)bangs.push({x,y,a,v,c:c||'#fff',t:0,m:v>19?17:v>11?12:8,s:R(0,9)})};

// ---- the room
function build(){A={x0:ax(0),x1:ax(IW5),y0:ay(0),y1:ay(IH5),cx:ax(IW5/2),cy:ay(IH5/2)};old={g:[],reg:[],dep:[],hid:[]};hand=null;plats=[];
 const each=fn=>{for(let y=SY5;y<SY5+SH5;y++)for(let x=SX;x<SX+SW;x++)fn(x,y,W5.id(x,y))};
 each((x,y,i)=>{old.g.push(W5.g[i]);old.reg.push(W5.reg[i]);old.dep.push(W5.dep[i]);old.hid.push(W5.HID[i]);const a=x-AX,b=y-AY;W5.g[i]=!M.box||a>=0&&a<IW5&&b>=0&&b<IH5?0:1;W5.reg[i]=M.r;W5.HID[i]=0});
 const put=(x,y,v)=>{W5.g[W5.id(AX+x,AY+y)]=v};
 for(const [x,y,w,h] of M.rock)for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(x+i,y+j,1);for(const [x,y,w] of M.pl)for(let i=0;i<w;i++)put(x+i,y,2);for(const [x,y,w] of M.spk||[])for(let i=0;i<w;i++)put(x+i,y,3);
 // a ragged ceiling, so it is a cave and not a box
 if(M.box)for(let x=0;x<IW5;x++)if(H0(x>>1,M.r,5)>.55&&!(M.lamp||[]).some(l=>Math.abs(l[0]-x)<2)&&!(M.hand||[]).some(l=>Math.abs(l-x)<4))put(x,0,1);
 each((x,y,i)=>{if(W5.g[i]!==1){W5.dep[i]=0;return}let d=7;for(let n=1;n<7&&d===7;n++)for(let k=-n;k<=n;k++)for(const [u,v] of [[k,-n],[k,n],[-n,k],[n,k]])if(x+u>=SX&&x+u<SX+SW&&y+v>=SY5&&y+v<SY5+SH5&&W5.g[W5.id(x+u,y+v)]!==1){d=n;break}W5.dep[i]=d});
 lamps=(M.lamp||[]).map(([x,y],i)=>({i,x:ax(x)+20,y0:ay(M.box?0:-11)-6,y:ay(y),up:1,vy:0,t:0,sw:0}));
 // where a bot can stand, and how to get from one to the next
 spans=[];for(let y=1;y<IH5;y++){let s=null;for(let x=0;x<=IW5;x++){const k=x<IW5?at(AX+x,AY+y):0,ok=(k===1||k===2)&&at(AX+x,AY+y-1)===0&&at(AX+x,AY+y-2)!==1;if(ok&&s&&s.k!==k){spans.push(s);s=null}if(ok){if(!s)s={k,x0:ax(x),y:ay(y),x1:0};s.x1=ax(x+1)}else if(s){spans.push(s);s=null}}}
 if(M.wheel)for(let i=0;i<6;i++)spans.push({k:2,mv:i,x0:0,x1:0,y:0});(M.mov||[]).forEach((q,i)=>spans.push({k:2,mv:20+i,x0:ax(q[0])-q[2]*20,x1:ax(q[0])+q[2]*20,y:ay(q[1])}));route()}
function route(){const n=spans.length,D=[];hop=[];for(let i=0;i<n;i++){D[i]=[];hop[i]=[];for(let j=0;j<n;j++){const a=spans[i],b=spans[j],gap=Math.max(0,b.x0-a.x1,a.x0-b.x1)/T,up=(a.y-b.y)/T,ok=i!==j&&(up>0?up<6.3&&gap<(up>3.4?5.5:7.5):gap<7.5);D[i][j]=i===j?0:ok?1+gap*.2+Math.abs(up)*.12:1e9;hop[i][j]=ok?j:-1}}
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(D[i][k]+D[k][j]<D[i][j]){D[i][j]=D[i][k]+D[k][j];hop[i][j]=hop[i][k]}}
function unbuild(){if(!old)return;let n=0;for(let y=SY5;y<SY5+SH5;y++)for(let x=SX;x<SX+SW;x++,n++){const i=W5.id(x,y);W5.g[i]=old.g[n];W5.reg[i]=old.reg[n];W5.dep[i]=old.dep[n];W5.HID[i]=old.hid[n]}old=null}

// ---- who
// run, jump, speed and reach are already in how they move (part5_crew.js). what is left is how hard, how heavy and how tough
// a hair either way, from a lot of fights between computers
const EVEN={roe:1.14,perrin:1.05,finch:1.06,ida:.97,tully:.94,ansel:1.08,marlo:1.04};
const K1=l=>{const q=crew5Stats(l);return {spd:1,jmp:1,rng:1,pow:Math.pow(q.dmg||1,.55)*(EVEN[l.c]||1),wt:Math.pow(q.weight||1,.6),tgh:Math.pow((q.hp||6)/6,.35)}};
// whatever is only true of the one who is moving now: who they are, and how long until their special is back
const c5in=f=>{const o=[c5me,c5cd,c5cm,c5hot,c5air,c5won],q=f.c5;c5me=f.look;[c5cd,c5cm,c5hot,c5air,c5won]=q;if(S&&S.sv)S.sv.wep=f.w?'kr_'+f.w:f.tw||'none';return o},c5out=(f,o)=>{f.c5=[c5cd,c5cm,c5hot,c5air,c5won];if(o)[c5me,c5cd,c5cm,c5hot,c5air,c5won]=o};
for(const k in C5SP){const m=k==='perrin'?{d:2.8,kx:10,ku:6}:C5SP[k].m,pw=Math.hypot(m.kx,m.ku);MV['c5_'+k]=k==='morrow'?{d:8,b:0,g:0,a:0,s:7,h:20,pull:1}:{d:+(m.d*5.2).toFixed(1),b:k==='roe'?3.6:Math.min(9.4,4+pw*.42),g:k==='roe'?.03:k==='finch'?.05:.05+m.d*.013,a:Math.atan2(m.ku,Math.abs(m.kx)||.1)*57.3,s:k==='roe'?3:Math.round(5+m.d*2),h:11}}
MV.c5_otto={d:2.1,b:5.4,g:.034,a:13,s:3,h:10};
MV.hook.pull=1;for(const k in MV)if(!/ink|slap|fire|burst/.test(k)){MV[k].d=+(MV[k].d*1.5).toFixed(1);MV[k].g*=1.4}const safe5=f=>{const p=f.p,a=p.atk;return f.inv5>0||p.dash>2||!!(a&&a.c==='ansel'&&a.t>5&&a.t<15)};
const newP=(x,y,b)=>({x,y,vx:0,vy:0,f:1,g:false,hp:6,b,inv:0,dash:0,dcd:0,coy:0,buf:0,ab:0,dj:true,atk:null,combo:0,cw:0,th:null,zip:null,guard:0,stun:0,mend:0,safe:[x,y],fall:0,ph:0,glide:0,cling:0,swing:0,gm:1});
const newB=l=>{const b=new Body(1);b.scarf='red';try{crew5Apply(b,l)}catch(e){b.dress(l&&l.fit||'wanderer')}return b};
const botL=P=>{const K=Object.keys(C5CH),L=K.filter(k=>k!=='yellow'&&(k!=='kira'||C5ID.includes('kira'))&&!P.some(q=>q.look&&q.look.c===k)),k=L[Math.random()*L.length|0]||K[0];return crew5Clean({c:k,name:C5CH[k].n})};
const box=()=>({hp:6,max:6,rest:null,rests:[],got:{},ab:{sprint:1,grip:1,drop:1},ch:[],eq:[],slots:3,ink:0,seen:'',fit:'wanderer',fits:['wanderer','xmas','elf','tree'],talk:{},lamps:0,moths:0,kills:0,v2:1,v3:1,pw:1,intro:1,tr:{r2:1,r4:1},pt:0,q:{},gad:[],gs:0,nd:0,sharp:0,pet:0,vw:[],el:[],maps:{},buy:{},wxs:{},rg:[],gbn:2,swn:9});
const nameOf=l=>l&&l.name||'Yellow',look0=()=>crew5Clean(N5.on&&N5.look||c5save().look);
function start(o={}){if(V5.on&&o.seed!=null&&c&&c.seed===o.seed)return;const on=N5.on&&!o.solo,guest=on&&N5.role==='guest'&&!(V5.on&&ref());if(guest&&!o.net&&o.seed==null)return;
 const id=(L,k,d)=>(L.find(q=>q.id===k)||L[+k]||L.find(q=>q.id===d)).id,seed=o.seed!=null?o.seed:(Math.random()*1e9)|0,rules0=id(RULES,o.rules&&o.rules.id||o.rules,'stocks'),arms=ARMS5[rules0]?rules0:o.arms||0,rules=ARMS5[rules0]||rules0;
 let P=Array.isArray(o.players)&&o.players.length&&o.players[0]&&typeof o.players[0]==='object'?o.players.map((q,i)=>({slot:q.slot!=null?q.slot:i,name:q.name,look:q.look,bot:q.bot||0,team:q.team})):null;
 if(!P){P=[{slot:mine(),name:nameOf(look0()),look:look0()}];if(on)for(const q of N5.list())P.push({slot:q.slot,name:q.name,look:q.look,bot:q.mock?o.lv||2:0});for(const q of P)if(q.bot&&!q.look)q.look=botL(P)}
 for(const q of P){const r=on&&N5.list().find(l=>l.slot===q.slot);if(!q.look)q.look=q.slot===mine()&&!q.bot?look0():r&&r.look||crew5Default();q.name=q.name||r&&r.name||nameOf(q.look);if(r&&r.mock&&!q.bot)q.bot=o.lv||2}
 const add=o.net?[]:Array.isArray(o.bots)?o.bots:Array.from({length:o.bots||0},()=>({}));for(const b of add){let s=0;while(P.some(q=>q.slot===s))s++;if(s>7)break;const L=b.look||botL(P);P.push({slot:s,name:b.name||L.name,look:L,bot:b.lv||o.lv||2,team:b.team})}
 P.sort((a,b)=>a.slot-b.slot);P=P.slice(0,8);if(o.teams)for(const q of P)if(o.teams[q.slot]!=null)q.team=o.teams[q.slot];
 P.forEach((q,i)=>{q.team=rules==='teams'?(q.team!=null?q.team&1:i%2):q.slot});if(rules==='teams'&&new Set(P.map(q=>q.team)).size<2)P.forEach((q,i)=>{q.team=i%2});
 const C={seed,rules,arms,map:o.map==='any'||o.map==null?MAPS[seed%MAPS.length].id:id(MAPS,o.map.id||o.map,'tide'),items:o.items!==false,time:o.time!=null?o.time:rules==='king'?120:arms==='drawer'?180:arms==='big'?120:100,lives:o.lives||3,need:o.need||(rules==='stocks'||rules==='teams'?o.rounds||1:1),pts:rules==='king'?25:arms==='drawer'?8:arms==='prac'?1e6:5,players:P,solo:on?0:1,...(o.ring?{ring:1,bet:clamp(o.bet|0,0,500)}:{})};
 if(on&&!guest)N5.send('vs:start',C);begin(C)}
function begin(C){const keep=V5.on?prev:null;if(V5.on)halt5();c=C;M=MAPS.find(m=>m.id===C.map)||MAPS[0];prev=keep||{S,st:G.state,M5};if(!keep)hush();
 S={t:0,sv:box(),en:[],pr:[],fx:[],dec:[],ink:[],stop:0,shake:0,flash:0,cam:{x:ax(22),y:ay(12),z:.8,kx:0,ky:0},title:null,note:null,talk:null,fade:1,seq:null,mode:'',sel:0,wind:0,gust:0,streak:[],mote:[],reg:M.r,old:-1,mix:1,bars:0,ringL:[],white:0,chunks:new Map(),px:0,near:[],no:99,room:.6,op:.6,wx:{k:'calm',p:0},wi:0,wv:[-1,0],vs:1};
 for(let i=0;i<64;i++)S.mote.push([R(0,W),R(0,H),R(.35,1),R(0,TAU),R(.5,1.5)]);
 M5=null;G.state='p5w';build();P5Art.want(M.r);if(!P5Art.ready(M.r))P5Art.work(true);
 S.ringL=S.near=(M.rg||[]).map(([x,y],i)=>({k:'ring',id:'vs'+i,x:ax(x)+20,y:ay(y)}));
 F=C.players.map((q,i)=>{const f={slot:q.slot,name:String(q.name||'').slice(0,14),look:crew5Clean(q.look),c5:[0,1,0,0,0],team:q.team,bot:q.bot||0,k:K1(q.look),fr:0,dead:0,out:false,gone:false,ht:0,hs:0,cmb:0,cmT:0,pend:[],sent:[],hist:[],inv5:0,stale:[],st5:{hit:0,ko:0,fall:0,par:0,blk:0,best:0,dmg:0,tech:0},ch:0,chT:0,in:{h:{},p:{}},ai:{t:R(0,99)|0},item:null};
  const s=M.sp[i%4],b=newB(crew5Clean(q.look));b.onDrop=(x,y,z)=>stain(x,y,2.4+z*2.4);f.p=newP(ax(s[0])+20,ay(s[1]),b);b.update(f.p.x,f.p.y,1,{floor:f.p.y});return f});
 const m=me();S.p=m?m.p:newP(A.cx,A.y0-900,newB(crew5Default()));if(!m)S.p.b.j=null;
 if(N5.on)for(const q of N5.list())if(q.mock)q.gone=1;
 V5.on=true;sc={st:{},pts:{},win:{},rd:0};link();pr=[];items=[];fires=[];words=[];thr=[];bangs=[];beams=[];votes={};stats={};readyS=new Set([mine()]);pm=null;said=null;slow=0;itN=0;sel=0;mapI=MAPS.indexOf(M);phase('wait');send('rdy',{s:mine()})}
// who is run here, and who is shown from the wire
function link(){for(const f of F){f.loc=own(f);const q=online()&&!f.bot&&!f.loc?N5.list().find(q=>q.slot===f.slot):null;if(f.dr&&(!q||f.dr!==q.b))undress(f);f.q=q||null;if(q&&q.b&&f.dr!==q.b)redraw(f)}V5.k=(me()||{k:{}}).k}
const undress=f=>{if(f.dr){delete f.dr.draw;f.dr=null}};
function redraw(f){const b=f.dr=f.q.b,pr0=Object.getPrototypeOf(b).draw;b.draw=function(g,o){if(f.dead>0||f.out)return;const e=f.off,sh=f.sh>0?Math.sin(f.sh*2.6)*f.sh*.5:0;g.save();g.translate((e?e.ox:0)+sh,e?e.oy:0);if(f.fl>0)g.filter='brightness(2.2) saturate(.4)';pr0.call(this,g,o);g.restore()}}
function halt5(){for(const f of F)undress(f);if(N5.on)for(const q of N5.list())if(q.mock)q.gone=0;unbuild();V5.on=false;c5me=null;c5cd=c5hot=c5air=c5won=0;F=[];plats=[];V5.k={}}
function stop(quiet){if(!V5.on)return;const res=c.res||null;if(!quiet&&ref())send('bye',{});halt5();hush();const o=prev;prev=null;S=o.S;G.state=o.st;M5=o.M5;if(M5&&M5.o5){M5.o5.go5=0;c5myrd=false}if(!S&&!M5)menuOpen(null,true);if(typeof V5.done==='function')try{V5.done(res)}catch(e){}}

// ---- the shape of a match: wait, count, play, end, and round again, then the results
function phase(p,o={}){ph=p;pt=0;
 if(p==='count'){sc.rd=o.rd||sc.rd+1;sc.st={};sc.pts={};delete sc.sd;for(const f of F)if(!f.gone){sc.st[f.slot]=c.lives;sc.pts[f.slot]=0}ck=0;cd=0;pr=[];items=[];fires=[];itN=0;for(const l of lamps){l.up=1;l.y=ay(M.lamp[l.i][1]);l.vy=l.t=l.land=0}F.forEach((f,i)=>{f.out=f.gone;f.dead=0;place5(f,M.sp[(i+sc.rd-1)%4],1,i>3?1:0)});S.fade=Math.max(S.fade,.7);cam5(1)}
 if(p==='play'){sfx('bell');snd('twirl',{v:.5})}
 if(p==='end'){winT=o.w;if(o.w>=0)sc.win[o.w]=(sc.win[o.w]||0)+1;sfx('bell');snd('chimes',{v:.7})}
 if(p==='res'){sel=0;votes={};winT=o.w;for(const f of F)if(f.loc){stats[f.slot]=f.st5;send('stat',{s:f.slot,v:f.st5})}c.res={win:o.w,map:c.map,rules:c.rules};const m=me();if(m&&!c.solo&&F.filter(f=>!f.bot).length>1){const q=G.save.p5on||(G.save.p5on={}),v=q.vs||(q.vs={w:0,l:0,ko:0,fall:0,par:0});if(o.w===m.team)v.w++;else v.l++;v.ko+=m.st5.ko;v.fall+=m.st5.fall;v.par+=m.st5.par;saveGame()}}}
function go(p,o={}){phase(p,o);send('ph',{ph,o,sc})}
function place5(f,s,first,sh){f.c5=[0,1,0,0,0];f.fr=0;f.ht=f.hs=f.cmb=f.mnd=0;f.pend=[];f.hist=[];f.off=null;f.item=null;f.last=null;if(V5.dress)V5.dress(f);f.inv5=first?20:110;const p=f.p,x=ax(s[0])+20+(sh?(s[0]<22?46:-46):0),y=ay(s[1]);p.x=x;p.y=y-(first?0:120);p.vx=p.vy=0;p.g=!!first;p.f=x<A.cx?1:-1;p.atk=p.th=p.zip=null;p.stun=p.guard=p.dash=p.dive=p.sprint=p.chg=0;p.dj=true;p.inv=0;p.gm=1;if(first)p.mend=8;p.safe=[x,y];const b=p.b;b.lash=b.trail=b.tether=b.grip=null;b.tilt=0;b.heal();b.play('idle',true);b.warp(p.x-(b.x||p.x),p.y-(b.y||p.y));b.update(p.x,p.y,p.f,{air:!first,floor:first?p.y:1e6});if(f.net)f.net=null}
const farSpot=f=>{let B=M.sp[0],bs=-1;for(const s of M.sp){let d=1e9;for(const o of F)if(o!==f&&live5(o)){const [x,y]=pos(o);d=Math.min(d,Math.hypot(ax(s[0])-x,ay(s[1])-y))}if(ay(s[1])>ink()-60)d*=.2;d*=.9+Math.random()*.2;if(d>bs){bs=d;B=s}}return B};

// ---- hits. the one who swings
function atk(a,m,cx,cy){const f=F.find(q=>q.p===S.p);if(!f||ph!=='play')return;const r=m.r*f.k.rng,p=f.p;f.inv5=0;
 if(f.giant){cx=f.p.x+(cx-f.p.x)*1.35;cy=f.p.y+(cy-f.p.y)*1.3}const R5=r*(f.giant?1.35:1);for(const o of foesOf(f)){if(a.hit.has(o))continue;const [x,y]=pos(o),G5=o.giant?1.4:1;if(Math.abs(x-cx)<R5+14*G5&&Math.abs(y-34*G5-cy)<R5*.8+32*G5){a.hit.add(o);strike(f,o,a.n==='c5s'?'c5_'+a.c:a.m.krw&&MV['k_'+a.m.krw+'_'+a.n]?'k_'+a.m.krw+'_'+a.n:a.m.wp&&MV['w_'+a.m.wp+'_'+a.n]?'w_'+a.m.wp+'_'+a.n:a.n);if(a.n==='lashD')pogo5();else if(!p.g){const h=p.airh||0;p.airh=h+1;if(h<3){p.vy=Math.min(p.vy,[-3,-2,-1][h]);p.bump=6}}}}
 for(const l of lamps)if(l.up===1&&!a.hit.has(l)&&Math.abs(l.x-cx)<r+24&&Math.abs(l.y-cy)<r*.8+34){a.hit.add(l);drop5(l,f.slot);send('ev',{k:'lamp',i:l.i,s:f.slot});freeze(f,4,5)}}
function strike(f,o,n,x0){const m=MV[n]||MV.lash1,[x,y]=pos(o),same=f.stale.filter(q=>q===n).length;f.stale.push(n);if(f.stale.length>6)f.stale.shift();
 const pw=f.k.pow*(f.ans>0?1.45:1);f.ans=0;const h={i:++nid+(f.slot+1)*1e6,s:f.slot,to:o.slot,n,c:ck,d:+(m.d*pw*(1-Math.min(.32,same*.07))).toFixed(2),p:pw,x:Math.round(x),y:Math.round(y),f:x0!=null?(sg(x-x0)||1):n==='slide'||m.pull?f.p.f:Math.abs(x-f.p.x)>30?sg(x-f.p.x):f.p.f};
 f.sent.push({i:h.i,to:o.slot,d:h.d,t:S.t,c:ck,r:null});if(f.sent.length>12)f.sent.shift();
 // at once, on this screen
 const X=(x+f.p.x*.25)/1.25,Y=y-44;if(m.d){freeze(f,m.s,3+m.d*.5,h.f*m.d*.5);S.fx.push({k:'cut',x:X,y:Y,a:Math.atan2(-Math.sin(m.a/57.3),h.f*Math.cos(m.a/57.3))+R(-.3,.3),l:9,m:9,vx:0,vy:0,g:0,r:46+m.d*3});puff(X,Y,6+m.d*.6,['#fff','#ffd0c8','#ff6a72'],5+m.d*.2,{vx:h.f*3});sfx(m.d>10?'heavy':'hit',{x:X,y:Y});if(m.d>10)ring(X,Y,'#fff',90)}
 const V=(m.b+o.fr*m.g)*KB()*pw/o.k.wt;if(m.d){bang(X,Y,Math.atan2(-Math.sin((m.a<0?-80:m.a)/57.3),h.f*Math.cos(m.a/57.3)),V,V>19?'#ff5468':m.wc);if(V>19){S.white=2;snd('boom',{v:.55,r:1.5,x:X,y:Y});snd('whip',{v:.8,r:.6,x:X,y:Y})}else if(V>11)snd('thunk',{v:.7,r:.8,x:X,y:Y})}
 if(o.loc)o.pend.push({h,t:1});else{o.fl=3;o.sh=m.s;const v=(m.b+o.fr*m.g)*KB()*pw/o.k.wt,an=m.a<0?(o.q&&!o.q.g?-86:70):m.a;if(!m.pull)o.off={x,y,ox:o.off?o.off.ox:0,oy:o.off?o.off.oy:0,vx:Math.cos(an/57.3)*v*h.f,vy:-Math.sin(an/57.3)*v,w:1,t:0,hs:m.s,i:h.i};send('hit',h,{to:o.bot?refS():o.slot})}}
// ---- the one who is hit. how old was the picture they swung at?
function judge(f,h,wt=0){const p=f.p,H=f.hist,n=H.length;if(!live5(f)||ph!=='play')return 'miss';if(V5.shield(f,h))return 'block';let ag=0,bd=1e9;for(let i=n-1;i>=0;i--){const d=Math.hypot(H[i].x-h.x,H[i].y-h.y);if(d<bd){bd=d;ag=n-1-i;if(d<16)break}}f.ag=ag;
 const now=Math.hypot(p.x-h.x,p.y-h.y);if(n&&now>95&&(ag>Math.min(18,12+pingOf(h.s)*.06)+wt||bd>(f.ht>0?240:120)))return 'late'; // too long ago, and long gone from there
 let dg=0,py=0,gd=0;for(let i=Math.max(0,n-1-Math.min(ag,15));i<n;i++){const q=H[i];if(q.k&1)dg=1;if(q.k&2)py=1;if(q.k&4)gd=1}if(safe5(f))dg=1;if(dg)return 'dodge';if(h.s>=0){const q=as(f,()=>f.bot?crew5Block(1,h.f):own5b(f,h));if(q)return q}
 if(h.n==='hook')return 'hit';if(py||p.guard&&p.guard<(p.gw||12))return 'parry';if(p.guard||gd&&ag<8)return 'block';
 // both of us at once. the match clock is the same on every screen, so both sides work out the same answer
 const m=f.sent.find(q=>q.to===h.s&&S.t-q.t<=12+pingOf(h.s)*.09&&(q.r==null||q.r==='clash'||q.r==='hit'));if(m&&h.d>0&&h.s>=0&&h.c!=null){const e=h.c-m.c;if(e>5)return 'beat';if(e>=-5)return m.d>=h.d*1.6?'beat':h.d>=m.d*1.6?'hit':'clash'}return 'hit'}
const own5b=(f,h)=>{c5in(f);try{return crew5Block(1,h.f)}finally{c5out(f)}};
function settle5(f){for(const q of f.pend){const p=f.p;q.w=(q.w||0)+1;if(--q.t>0&&!(p.guard===1||p.dash>10))continue;q.x=1;const h=q.h,r=judge(f,h,q.w),z={i:h.i,s:h.s,to:f.slot,n:h.n,r,f:h.f,d:h.d};
  if(r==='hit')as(f,()=>wound(f,h));else if(r==='block')as(f,()=>{p.vx=h.f*(3+h.d*.22);if(p.guard)p.gm-=.1+h.d*.017;p.mend=Math.min(FULL,p.mend+1);if(p.gm<=0){gbreak(h.f*5);z.gb=1}else f.st5.blk++});
  else if(r==='parry')as(f,()=>{p.gm=Math.min(1,p.gm+.3);p.mend=Math.min(FULL,p.mend+7);f.inv5=Math.max(f.inv5,14);f.ans=60;f.st5.par++;p.guard=0;p.glk=0});else if(r==='clash')as(f,()=>{atkOff();p.vx=h.f*6.5;p.vy=Math.min(p.vy,-2);p.stun=7;f.inv5=Math.max(f.inv5,6)});
  z.fr=+f.fr.toFixed(1);z.x=Math.round(p.x);z.y=Math.round(p.y);z.v=[+p.vx.toFixed(1),+p.vy.toFixed(1)];result(z);send('res',z)}f.pend=f.pend.filter(q=>!q.x)}
// what came of it, on every screen
function result(z){const a=by(z.s),o=by(z.to);if(!o)return;const X=z.x,Y=z.y-46,m=MV[z.n]||MV.lash1;if(!o.loc)o.fr=z.fr;V5.landed(z);
 if(a){const q=a.sent.find(q=>q.i===z.i);if(q)q.r=z.r;if(a.loc&&q){const p=a.p;if(z.r==='hit'){a.st5.hit++;a.st5.dmg+=z.d;p.mend=Math.min(FULL,p.mend+1+z.d*.24);a.ch=a.chT>0?a.ch+1:1;a.chT=70;a.st5.best=Math.max(a.st5.best,a.ch)}else if(z.r==='parry')as(a,()=>{atkOff();p.th=null;p.dive=0;p.vx=-z.f*7;p.vy=Math.min(p.vy,-3);p.stun=38;p.b.play('hurt',true);freeze(a,8,8)});else if(z.r==='block')p.vx-=z.f*3.4;else if(z.r==='clash')as(a,()=>{atkOff();p.vx=-z.f*6.5;p.vy=Math.min(p.vy,-2);p.stun=7})}}
 if(o.off&&o.off.i===z.i)o.off.r=z.r==='hit'?1:2;if(!o.loc&&z.r==='hit'){o.fl=3;o.sh=Math.max(o.sh||0,m.s)}
 if(z.r==='parry'){sfx('parry',{x:X,y:Y});ring(X,Y,'#fff',120);ring(X,Y,col(o),80);puff(X-z.f*18,Y,22,['#fff','#ffd0c8'],8);S.shake=Math.max(S.shake,5);say5('Parry',X,Y-74,'#fff',24);if(o.p===S.p){S.white=3;buzz(140,.3,1)}}
 else if(z.r==='block'){sfx('clang',{x:X,y:Y});puff(X-z.f*18,Y,8,['#ffd0c8','#fff'],4);if(z.gb){S.shake=9;ring(X,Y,'#ff4a5e',120);say5('Guard broken',X,Y-74,'#ff7a86')}}
 else if(z.r==='clash'){snd('clang',{v:1,r:1.2,x:X,y:Y});snd('whip',{v:.6});ring(X-z.f*24,Y,'#fff',110);puff(X-z.f*24,Y,20,['#fff','#ffd37a'],8);S.shake=Math.max(S.shake,6);say5('Clash',X-z.f*24,Y-66,'#ffe0a0');for(const q of [a,o])if(q&&q.loc)freeze(q,7,4)}
 else if((z.r==='dodge'||z.r==='late')&&a&&a.p===S.p)say5('Missed',X,Y-60,'#b9c8d8',16);
 else if(z.r==='hit'&&z.d>4){gore(X,Y,.6,6+z.d*.7|0,z.f);if(!(a&&a.loc)){sfx(z.d>10?'heavy':'hit',{x:X,y:Y});const V=Math.hypot(...z.v);bang(X,Y,Math.atan2(z.v[1],z.v[0]),V,V>19?'#ff5468':m.wc);if(V>19){S.white=2;snd('boom',{v:.45,r:1.5,x:X,y:Y})}}if(o.p===S.p){S.cam.kx+=z.v[0]*.8;S.cam.ky+=z.v[1]*.8;S.shake=Math.max(S.shake,4+z.d*.6);S.flash=Math.min(.5,.12+z.d*.02);buzz(80+z.d*10,Math.min(1,z.d/14),.5)}}}
function wound(f,h){const p=f.p,b=p.b,m=MV[h.n]||MV.lash1,air=!p.g;f.cmb=f.ht>0||f.cmT>0?f.cmb+1:1;f.cmT=22;f.mnd=0;const n=f.cmb-1;f.fr=Math.min(300,f.fr+h.d*Math.pow(.92,n)/f.k.tgh);p.mend=Math.min(FULL,p.mend+h.d*.3);
 if(h.s>=0){f.last=h.s;f.lastT=420}
 let v=(m.b+f.fr*m.g)*KB()*h.p/f.k.wt*(1+n*.045),an=m.a;if(an<0)an=air?-86:72;const hs=h.f,mx=moveX(),dy=(held('down')?1:0)-(held('up')?1:0);an-=clamp(mx*hs,-1,1)*(an>0?12:-12)+dy*8; // lean the way you want to fly
 p.vx=Math.cos(an/57.3)*v*hs;p.vy=-Math.sin(an/57.3)*v;if(m.pull){const q=by(h.s),qx=q?pos(q)[0]:p.x-hs*100,d=qx-p.x;p.vx=sg(d)*Math.min(15,Math.abs(d)/13);p.vy=-5.4;p.gm=Math.max(.3,p.gm)}
 f.ht=Math.max(6,Math.round((m.h+v*1.05)*Math.max(.35,1-n*.09)));if(f.cmb>=9){f.inv5=46;f.ht=10;p.vy=-9;p.vx=hs*9}f.tum=v>10.5?1:0;
 p.f=-hs||p.f;p.atk=p.zip=p.th=null;p.stun=p.guard=p.dash=p.dive=p.sprint=p.chg=p.cling=0;p.g=false;p.coy=0;b.lash=b.trail=null;b.play('hurt',true);if(blood()&&h.d>6)b.hit(['coat','coat','aF','lF','lB','head'][Math.random()*6|0],{sev:.4+h.d*.02});if(h.d>12)f.item=null;f.bncT=0;if(V5.hitBy)V5.hitBy(f,h)}

// ---- one frame of somebody who lives on this machine
function sim(f){const p=f.p;if(!f.bot){c5in(f);try{sim1(f)}finally{c5out(f)}}else sim1(f)}
function sim1(f){const p=f.p;if(f.out||f.gone)return;if(f.dead>0){if(ph==='play'&&--f.dead===0){place5(f,farSpot(f));ring(p.x,p.y-46,col(f),120);sfx('bell',{v:.6});send('up',{s:f.slot})}return}
 p.hp=S.sv.max;if(f.inv5>0)f.inv5--;if(f.ans>0)f.ans--;if(f.lastT>0&&--f.lastT===0)f.last=null;if(f.chT>0)f.chT--;f.tcT=pressed('parry')?11:Math.max(0,(f.tcT||0)-1);if(ph==='play'&&S.t%50===0)p.mend=Math.min(FULL,p.mend+1);
 if(f.ht>0)fly(f);else{if(f.cmT>0)f.cmT--;else f.cmb=0;V5.k=f.k;p.inv=0;if(f.item&&pressed('swap')&&!p.stun){use(f);Input.prev.swap=true}control();p.inv=0;V5.k=(me()||{k:{}}).k;extra(f);if(f.w)V5.arm(f);if(p.atk&&p.atk!==f.la){f.la=p.atk;send('sw',{s:f.slot,n:p.atk.n,f:p.f},{fast:true})}}
 if(!f.dead){if(ph==='play')hazards(f);if(!f.dead){const o=outOf(f);if(o)ko(f,o)}}
 f.hist.push({x:p.x,y:p.y,k:(safe5(f)?1:0)|(p.guard&&p.guard<(p.gw||12)?2:0)|(p.guard?4:0)});if(f.hist.length>40)f.hist.shift()}
function fly(f){const p=f.p,b=p.b,mx=moveX();f.ht--;p.vx=p.vx*.986+mx*.15;p.vy=Math.min(17,p.vy+.44);const vx=p.vx,vy=p.vy,s=Math.hypot(vx,vy);move(p,10,64);if(f.bncT>0)f.bncT--;
 const roof=vy<-4&&p.vy===0&&!p.g,wall=p.wall&&Math.abs(vx)>5,fl=p.g&&vy>4.5;
 if((wall||roof||fl)&&!f.bncT){if(f.tcT>0){f.ht=0;f.inv5=20;p.vx=wall?-sg(vx)*2:mx*6;p.vy=wall?-7:0;f.st5.tech++;ring(p.x,p.y-40,'#fff',70);sfx('dash');b.play('flip',true);say5('Caught it',p.x,p.y-110,'#dff4ff',16)}
  else if(M.box&&s>=SPLAT&&f.fr>=TORN&&ph==='play'){ko(f,wall?'wall':roof?'roof':'floor');return}
  else{f.bncT=8;f.fr+=2;if(wall)p.vx=-vx*.6;if(roof)p.vy=-vy*.5;if(fl){p.vy=-vy*.52;p.g=false}f.ht=Math.max(f.ht,9);const X=wall?p.x+sg(vx)*12:p.x,Y=wall?p.y-34:roof?p.y-66:p.y;puff(X,Y,12,['#c4cfc6','#8ea39e'],4+s*.2);snd('thunk',{v:Math.min(1,s*.06),x:X,y:Y});freeze(f,3,s*.4)}}
 else if(p.g&&vy>1)p.vx*=.8;
 if(pressed('heal')&&p.mend>=FULL-.01){p.mend=0;f.ht=0;f.inv5=26;p.vy=-6;p.dj=true;b.tilt=0;b.play('flip',true);cut5(f);send('ev',{k:'cut',s:f.slot});for(const o of foesOf(f)){const [x,y]=pos(o);if(Math.hypot(x-p.x,y-p.y)<150)strike(f,o,'burst',p.x)}return}
 if(f.tum)b.tilt=(b.tilt||0)+clamp(s*1.1,6,20)*-p.f;b.tether=b.grip=null;b.update(p.x,p.y,p.f,{air:!p.g,wind:-p.vx*.1,floor:p.g?p.y:1e6});
 if(f.ht<=0){p.dj=true;p.airn=p.airh=0;b.tilt=0;b.play(p.g?'stance':'air')}}
const cut5=f=>{const [x,y]=pos(f);ring(x,y-46,'#fff',170);ring(x,y-46,'#ff5468',120);puff(x,y-46,34,['#ff5468','#ffd0c8','#fff'],9);snd('tear',{v:.8});snd('whoosh',{v:.7});S.shake=Math.max(S.shake,6);say5('Cut loose',x,y-124,'#ffd0c8',18)};
// the bits only this mode has: the grab, the held swing, the dive, the mend, what he is carrying
function extra(f){const p=f.p,b=p.b,t=p.th;{const a=p.atk;if(a&&a.m.sp&&a.m.sp!==1)b.t+=1/a.m.sp-1}if(V5.swung)V5.swung(f);
 if(t&&t.st==='out'&&ph==='play')for(const o of foesOf(f)){const [x,y]=pos(o);if(Math.hypot(x-t.x,y-46-t.y)<46){t.st='back';strike(f,o,'hook');sfx('tool',{x,y});ring(x,y-46,'#ffd0c8',50);break}}
 if(held('attack')&&!p.chL&&!p.guard&&!p.dive&&!p.dash&&!p.zip&&!p.stun){p.chg=(p.chg||0)+1;if(p.chg===34){snd('anvil',{v:.4,r:1.8});ring(p.x,p.y-46,'#fff',60)}if(p.chg>12&&p.chg<34&&S.t%3===0){const a=R(0,TAU);puff(p.x+Math.cos(a)*40,p.y-46+Math.sin(a)*40,1,'#ff8a8f',1,{vx:-Math.cos(a)*3,vy:-Math.sin(a)*3,g:0})}}
 else{if(p.chg>=34&&!p.guard&&!p.stun&&!p.zip&&!p.dash){p.atk=null;swing('crack');freeze(f,3,6);snd('whip',{v:1,r:.7})}p.chg=0}
 if(p.dive&&p.vy>0)for(const o of foesOf(f)){const [x,y]=pos(o);if(Math.abs(x-p.x)<30&&p.y>y-84&&p.y-40<y){strike(f,o,'dive');p.dive=0;p.dj=true;p.vy=-11;p.vx=sg(p.x-x||1)*3;p.dvc=24;b.play('flip',true);break}}
 if(f.mnd>0){if(!p.g)f.mnd=0;else if(--f.mnd===0){f.fr=Math.max(0,f.fr-30);p.mend=0;b.heal(3);ring(p.x,p.y-46,'#ff9ccf',110);sfx('heal');say5('-30',p.x,p.y-116,'#ffb6d0');send('hp',{s:f.slot,fr:f.fr})}}
 else if(pressed('heal')&&p.g&&!p.atk&&!p.stun&&f.fr>0){if(p.mend>=FULL-.01){f.mnd=42;b.play('mend',true);p.stun=43;sfx('tool')}else sfx('clang')}}

// ---- losing one
// how far out is out. straight up only counts if somebody sent you there
const OUT=()=>M.box?{l:A.x0-400,r:A.x1+400,t:A.y0-1200,b:A.y1+30}:{l:A.x0-170,r:A.x1+170,t:A.y0-300,b:A.y1+190};
const outOf=f=>{const p=f.p,o=OUT();return p.y>o.b?'fall':p.x<o.l||p.x>o.r?'side':p.y<o.t&&(f.ht>0||M.box)?'top':''};
function ko(f,how){if(f.dead>0||f.out||ph!=='play')return;const p=f.p,z={s:f.slot,by:f.last!=null&&f.last!==f.slot?f.last:-1,how,x:Math.round(clamp(p.x,OUT().l,OUT().r)),y:Math.round(clamp(p.y,OUT().t,OUT().b)),vx:p.vx,vy:p.vy};p.th=p.zip=p.atk=null;koAll(z);send('ko',z)}
function koAll(z){const f=by(z.s);if(!f||f.dead>0)return;const a=by(z.by);f.dead=100;f.off=null;f.pend=[];f.item=null;f.ht=0;if(f.loc)f.st5.fall++;if(a&&a!==f&&a.loc)a.st5.ko++;f.p.b.j=null;f.p.b.tether=null;
 const x=z.x,y=z.y-40,an=/side|top|fall/.test(z.how)&&!M.box?Math.atan2(A.cy-y,A.cx-x):Math.atan2(-z.vy||-1,-z.vx||0);if(!M.box)beams.push({x,y,a:an,c:col(f),t:0});for(let i=0;i<9;i++)thr.push({x,y,a:an+R(-.7,.7),v:R(5,15),l:R(60,110)|0,t:0,s:R(0,9),c:i%3?'#e8293f':col(f),n:R(26,60),P:[]});
 puff(x,y,46,['#e8293f','#ffd0c8',col(f)],13);gore(x,y,1.2,30,sg(-z.vx)||1);ring(x,y,'#fff',260);ring(x,y,col(f),170);S.shake=Math.max(S.shake,20);S.white=3;S.cam.kx-=Math.cos(an)*26;S.cam.ky-=Math.sin(an)*20;snd('tear',{v:1});snd('boom',{v:.7,r:1.1});sfx('die');if(f.p===S.p){S.flash=.6;buzz(400,1,.8)}else if(a&&a.p===S.p){buzz(200,.6,.6)}
 say5({wall:'Torn on the wall',roof:'Torn on the roof',floor:'Torn on the floor',ink:'The ink took them',pit:'Fell',fall:'Fell',side:'Out',top:'Out the top',slap:'Flattened',fuse:'Boom'}[z.how]||'Torn',clamp(x,A.x0+140,A.x1-140),clamp(y-40,A.y0+90,A.y1-60),col(f),26);
 if(c.rules==='stocks'||c.rules==='teams'){sc.st[z.s]=Math.max(0,(sc.st[z.s]||0)-1);if(!sc.st[z.s]||sd())f.out=true}else if(c.rules==='first5'){if(a)sc.pts[a.slot]=(sc.pts[a.slot]||0)+V5.worth(z,a);else sc.pts[z.s]=Math.max(0,(sc.pts[z.s]||0)-1);if(sd())f.out=true}else if(sd())f.out=true;V5.koed(z)}
const left=()=>c.time?Math.max(0,c.time-ck/60):-1,sd=()=>sc&&sc.sd!=null;
// only one of us does this
function judgeAll(){if(ph==='wait'){if(F.every(f=>f.bot||f.gone||readyS.has(f.slot))&&pt>30||pt>480)go('count',{rd:1});return}
 if(ph==='count'){if(pt>=170)go('play');return}
 if(ph==='end'){if(pt>=170){const w=winT;if(w<0||(sc.win[w]||0)<c.need&&sc.rd<9)go('count');else go('res',{w})}return}
 if(ph!=='play')return;const tm=[...new Set(F.filter(f=>!f.gone).map(f=>f.team))],up=tm.filter(t=>F.some(f=>f.team===t&&!f.out&&!f.gone)),of=t=>F.filter(f=>f.team===t&&!f.gone),pts=t=>of(t).reduce((n,f)=>n+(sc.pts[f.slot]||0),0),st=t=>of(t).reduce((n,f)=>n+(sc.st[f.slot]||0),0);
 if(tm.length<2&&c.players.length>1||up.length<2){if(++miss>24){miss=0;go('end',{w:up.length?up[0]:-1})}return}miss=0;
 if(c.rules==='king'&&!sd()&&ck%60===30){const q=light(),In=[...new Set(F.filter(f=>{if(!live5(f))return false;const [x,y]=pos(f);return Math.abs(x-q.x)<118&&y>q.y-190&&y<q.y+24}).map(f=>f.team))];if(In.length===1){const f=F.find(f=>f.team===In[0]&&!f.gone);sc.pts[f.slot]=(sc.pts[f.slot]||0)+1;send('sc',sc);tickL(f.slot)}}
 if(c.rules==='king'||c.rules==='first5'){const w=tm.find(t=>pts(t)>=c.pts);if(w!=null){go('end',{w});return}}
 if(c.time&&!sd()&&left()<=0){const v=c.rules==='king'||c.rules==='first5'?pts:st,B=Math.max(...tm.map(v)),L=tm.filter(t=>v(t)===B);if(L.length===1)go('end',{w:L[0]});else{sc.sd=ck;for(const f of F)if(!L.includes(f.team))f.out=true;send('ph',{ph:'sd',sc,out:F.filter(f=>f.out).map(f=>f.slot)});sudden()}return}
 if(c.items&&!sd()&&ck>300&&ck%60===0&&items.length<2&&rnd(ck,3)<.13){const s=M.it[rnd(ck,4)*M.it.length|0],k=V5.BITS[rnd(ck,5)*V5.BITS.length|0],i={i:++itN,k,x:ax(s[0])+20,y:ay(s[1]),t:0};if(!items.some(q=>q.x===i.x&&q.y===i.y)&&i.y<ink()-30){items.push(i);send('it',i)}}}
function sudden(){for(const f of F)if(!f.out){f.fr=Math.max(f.fr,100);if(f.dead>0&&f.loc)f.dead=Math.min(f.dead,20)}said={t:0,a:'Last thread',b:'One more and it’s over. The ink is coming up'};snd('thunder',{v:.8});S.shake=10}
const tickL=s=>{const f=by(s);if(f&&live5(f)){const [x,y]=pos(f);say5('+1',x,y-120,col(f));snd('tick',{v:.5,r:1.4})}};

// ---- the ideas the rooms are made of. all of it comes from the match clock, so it is the same on every screen
function ink(){let y=1e9;if(M.id==='tide'){const u=(ck%1500)/1500,k=u<.34?0:u<.52?ez5((u-.34)/.18):u<.74?1:u<.92?1-ez5((u-.74)/.18):0;y=lerpn(ay(21.4),ay(16.7),k)}if(sd()){const u=clamp((ck-sc.sd-60)/960,0,1);y=Math.min(y,lerpn(A.y1+40,ay(6),u))}return y}
const WD5=[[-1,0],[0,-1],[1,0],[0,-1]],windNow=()=>{if(M.id!=='wind')return [0,0,0];const n=Math.floor(ck/540),u=ck%540,k=Math.min(1,u/50,(540-u)/50),d=WD5[n%4];return [d[0]*k,d[1]*k,u>450?1:0,WD5[(n+1)%4]]};
function light(){const n=Math.floor(ck/900),L=M.it,s=L[(Math.floor(rnd(1,8)*4)+n)%L.length];return {x:ax(s[0])+20,y:ay(s[1]),u:ck%900}}
function moveRoom(){plats=[];if(M.wheel){const [wx,wy,r]=M.wheel;for(let i=0;i<6;i++){const a=ck*.0042+i*TAU/6,b=a-.0042,X=ax(wx)+Math.cos(a)*r*T,Y=ay(wy)+Math.sin(a)*r*T,mv=ph==='play'?1:0;plats.push({i,x:X,y:Y,w:150,dx:mv*(X-ax(wx)-Math.cos(b)*r*T),dy:mv*(Y-ay(wy)-Math.sin(b)*r*T)});const s=spans.find(s=>s.mv===i);s.x0=X-75;s.x1=X+75;s.y=Y}if(pt%40===1)route()}
 if(M.mov){const mv=ph==='play'?1:0;M.mov.forEach((q,i)=>{const at5=k=>{const a=(k/q[5]+q[6])*TAU;return [ax(q[0])+Math.sin(a)*q[3]*T,ay(q[1])+Math.sin(a)*q[4]*T]},[X,Y]=at5(ck),[x,y]=at5(ck-1);plats.push({i:20+i,x:X,y:Y,w:q[2]*T,dx:mv*(X-x),dy:mv*(Y-y)});const s=spans.find(s=>s.mv===20+i);s.x0=X-q[2]*20;s.x1=X+q[2]*20;s.y=Y});if(pt%40===1)route()}
 if(M.hand){const n=Math.floor(ck/720),u=ck%720,x=ax(M.hand[Math.floor(rnd(n,2)*3)])+20,F0=ay(18),go5=ph==='play';hand={x,u,y:u<430?-1e5:u<560?ay(-1)+Math.sin(u*.4)*2:u<570?lerpn(ay(-1),F0-62,(u-560)/10):u<670?F0-62:lerpn(F0-62,ay(-6),ez5((u-670)/50)),f:F0};if(go5){if(u===430){snd('rock',{v:.8,r:.6});snd('drone',{v:.6})}if(u>430&&u<560&&u%5===0)puff(x+R(-100,100),ay(1),1,'#c98a86',2,{vy:3});if(u===570){S.shake=Math.max(S.shake,18);snd('boom',{v:1,r:.8});sfx('heavy');puff(x-90,F0,18,['#ff9d9c','#c4cfc6'],8,{vx:-6,vy:-3});puff(x+90,F0,18,['#ff9d9c','#c4cfc6'],8,{vx:6,vy:-3});ring(x,F0-10,'#ffd9cc',240)}}if(u>=572&&u<690)plats.push({i:9,x,y:hand.y,w:236,dx:0,dy:0})}
 for(const l of lamps){l.sw=Math.sin(ck*.03+l.i*2)*.04;if(l.up){if(l.up<1)l.up=Math.min(1,l.up+.02)}else{l.t++;if(!l.land){l.vy=Math.min(20,l.vy+.9);l.y+=l.vy;if(solidAt(l.x,l.y+16)||at(Math.floor(l.x/T),Math.floor((l.y+16)/T))===2){l.land=1;boom(l.x,l.y,150,l.s);fires.push({x:l.x,y:floorY(l.x,l.y-10,4)||l.y+16,l:170,w:80,s:l.s});snd('glass',{v:1,r:.7,x:l.x,y:l.y})}}if(l.t>780){l.up=.02;l.land=l.t=l.vy=0;l.y=ay(M.lamp[l.i][1])}}}
 for(const f of fires)f.l--;fires=fires.filter(f=>f.l>0);
 if(M.id==='wind'){const w=windNow();S.wind=w[0]?w[0]*3.6:S.wind*.96;S.windY=w[1]*3;if(w[0]||w[1])S.wv=[w[0]||.01,w[1]];if(ck%540===460&&ph==='play')snd('whoosh',{v:.9,r:.6})}}
const drop5=(l,s)=>{if(l.up!==1)return;l.up=0;l.t=0;l.vy=1;l.land=0;l.s=s;snd('whip',{v:.7,r:1.3,x:l.x,y:l.y});snd('creak',{v:.8,x:l.x,y:l.y})};
function boom(x,y,r,s){sfx('boom',{x,y});S.shake=Math.max(S.shake,14);ring(x,y,'#ffd37a',r);ring(x,y,'#ff7a2a',r*.7);puff(x,y,44,['#ffd37a','#ff7a28','#fff6dc'],11,{g:-.03});for(const f of F)if(f.loc&&live5(f)&&Math.hypot(f.p.x-x,f.p.y-34-y)<r*.8+14)hurt5(f,'boom',x,s)}
// something in the room hit somebody who lives here
function hurt5(f,n,x,s){const own5=s===f.slot,m=MV[n],a=by(s);if(a&&a!==f&&a.team===f.team)return;f.pend.push({h:{i:++nid+9e6,s:s==null?-1:s,to:f.slot,n,d:m.d*(own5?.6:1),p:1,x:f.p.x,y:f.p.y,f:sg(f.p.x-x)||1},t:1})}
function hazards(f){const p=f.p,I=ink(),w=windNow();if(f.hzT>0)f.hzT--;
 if(p.y>I+12&&!f.hzT){f.hzT=26;for(let i=0;i<3;i++)puff(p.x,I,12,['#0b0810','#2a1e3e','#6a4ab0'],8,{vy:-5});snd('ink',{v:1,r:.6,x:p.x,y:p.y});if(sd()||f.fr>=TORN){ko(f,'ink');return}f.inv5=0;p.dash=p.guard=0;f.hist=[];hurt5(f,'ink',p.x-p.f,f.last)}
 if(w[0]||w[1]){const g=p.g?.09:.21;p.vx+=w[0]*g;if(!p.g&&w[1]&&!(p.th&&p.th.st==='on'))p.vy+=.27*w[1]}
 for(const q of fires)if(!f.hzT&&f.inv5<=0&&Math.abs(p.x-q.x)<q.w&&p.y>q.y-26&&p.y<q.y+10&&f.ht<=0){f.hzT=40;hurt5(f,'fire',q.x,q.s)}
 if(hand&&hand.u>=562&&hand.u<=571&&!f.hzT&&Math.abs(p.x-hand.x)<124&&p.y>hand.y-20){f.hzT=60;if(f.fr>=TORN+25&&!(p.dash>2)&&!f.inv5){ko(f,'slap');return}hurt5(f,'slap',hand.x,null)}}
function pit(){const f=F.find(q=>q.p===S.p);if(f&&ph==='play')ko(f,'pit');else if(f)place5(f,M.sp[f.slot%4],1)}
// standing on something that moves
function plat(o,dr){if(!plats.length)return;if(dr||o.vy<0||o.g){o.pl=null;return}for(const P of plats){if(Math.abs(o.x-P.x)>P.w/2+8)continue;const st=o.pl===P.i,y0=o.y-o.vy;if(st&&Math.abs(o.y-P.y)<26||y0<=P.y-P.dy+5&&o.y>=P.y-3){o.y=P.y;o.vy=0;o.g=true;o.on=2;o.pl=P.i;o.x+=P.dx;return}}o.pl=null}

// ---- things to pick up. one at a time
function pickups(){for(const i of items){i.t++;const w5=i.k[1]===':';if(w5&&i.t<48)continue;for(const f of F)if(f.loc&&live5(f)&&(w5?f.tw==='fist':!f.item)&&!i.gone&&!(f.ht>0)&&Math.abs(f.p.x-i.x)<34&&Math.abs(f.p.y-i.y)<50){took(i.i,f.slot);send('tk',{i:i.i,s:f.slot})}}items=items.filter(i=>!i.gone&&i.t<1500)}
function took(n,s){const i=items.find(q=>q.i===n),f=by(s);if(!i||!f||i.gone)return;i.gone=1;sfx('tool',{x:i.x,y:i.y});if(i.k[1]===':'){V5.take(f,i.k.slice(2));return}ring(i.x,i.y-26,'#ffe28a',70);if(i.k==='spool'){f.fr=Math.max(0,f.fr-35);if(f.loc){f.p.b.heal(3);sfx('heal')}say5('-35',i.x,i.y-90,'#ffb6d0')}else if(V5.wear(f,i.k,i.x,i.y)){}else{f.item=i.k;f.itN=n}}
function use(f){const p=f.p,k=f.item;f.item=null;const up=held('up'),z={s:f.slot,x:Math.round(p.x+p.f*22),y:Math.round(p.y-60),vx:up?p.f*3:p.f*11+p.vx*.4,vy:up?-13:-5,w:k};if(k==='drum'||k==='snare'){f.item=k;Object.assign(z,V5.putAt(f));f.item=null}p.b.play('toss',true);used(z);send('ev',{...z,k:'use'})}
function used(z){if(V5.put(z))return;if(z.w==='lantern'){pr.push({s:z.s,x:z.x,y:z.y,vx:z.vx,vy:z.vy,t:0});snd('whoosh',{v:.7,x:z.x,y:z.y})}else{const x=z.x,y=z.y;ring(x,y,'#ffe28a',210);ring(x,y,'#fff',140);sfx('bell');snd('boom',{v:.4,r:1.6});S.shake=Math.max(S.shake,7);for(const f of F)if(f.loc&&live5(f)&&f.slot!==z.s&&Math.hypot(f.p.x-x,f.p.y-40-y)<215)hurt5(f,'bell',x,z.s)}}
function shots5(){for(const q of pr){q.t++;q.vy+=.42;q.x+=q.vx;q.y+=q.vy;q.r=(q.r||0)+q.vx*.02;if(q.t%2)puff(q.x,q.y,1,['#ffd37a','#ff8a30'],1.4,{g:-.05});const a=by(q.s),hit=F.some(f=>{if(!live5(f)||a&&f.team===a.team)return false;const [x,y]=pos(f);return Math.abs(x-q.x)<26&&q.y>y-90&&q.y<y+4});if(hit||solidAt(q.x,q.y)||q.vy>0&&at(Math.floor(q.x/T),Math.floor(q.y/T))===2){q.d=1;boom(q.x,q.y-6,125,q.s)}if(q.y>A.y1+100)q.d=1}pr=pr.filter(q=>!q.d)}
const fxs5=()=>{for(const q of bangs)q.t++;bangs=bangs.filter(q=>q.t<q.m);for(const q of beams)q.t++;beams=beams.filter(q=>q.t<46);for(const f of F)if(f.wb>0)f.wb--};

// ---- somebody to practise on. three sorts: slow, decent, and annoying
const under5=(x,y)=>{let b=-1,bd=1e9;spans.forEach((s,i)=>{if(x>s.x0-12&&x<s.x1+12&&s.y>=y-6&&s.y-y<bd){bd=s.y-y;b=i}});return b};
// how to get back on: try it in the head first. each try is letters, j a jump and a a dash, and the fewest that land win
const WAYS=['','j','a','aj','ja'];
function wayBack(f,N,I){const p=f.p,top=6*(crew5Stats(f.look).run||1)*(f.k.spd||1),ju=11.3*(crew5Stats(f.look).jump||1)*(f.k.jmp||1),dash=!p.dcd&&!(p.ad>0);let best=null,bd=1e9;
 for(const s of spans){if(s.y>I-20)continue;const far=Math.abs(clamp(p.x,s.x0,s.x1)-p.x);if(far>760)continue;
  for(const k of WAYS){if(k.includes('j')&&!p.dj||k.includes('a')&&!dash)continue;let x=p.x,y=p.y,vx=p.vx,vy=p.vy,i=0,da=0,dd=0,ok=0,t=0;
   for(;t<95;t++){const q=clamp(x,s.x0+16,s.x1-16)-x,d=Math.abs(q)>5?sg(q):0;if(i<k.length&&!da&&(i===0||k[i-1]==='a'||vy>2)){if(k[i]==='j')vy=-ju;else{da=13;dd=d||p.f}i++}
    if(da){da--;x+=dd*12.8;vy=0;vx=dd*6}else{vx+=(d*top-vx)*(d?.11:.03);vy=Math.min(15.5,vy+(vy<0?.5:.62));x+=vx;const y0=y;y+=vy;if(vy>=0&&y0<=s.y+2&&y>=s.y&&x>s.x0-6&&x<s.x1+6){ok=1;break}
     if(d&&y>s.y+8&&solidAt(x+d*14,y-30)){ok=vy>-3?1:0;break}if(vy<0&&solidAt(x,y-64))vy=0}
    if(y>s.y+(vy<0?900:260)||y>OUT().b-20)break}
   if(ok){const c=k.length*160+t+(s===N?0:60)+far*.05;if(c<bd){bd=c;best={s,k}}break}}}
 if(best)return best;let d=1e9;for(const s of spans){if(s.y>I-20)continue;const q=Math.abs(clamp(p.x,s.x0+20,s.x1-20)-p.x)+Math.max(0,p.y-s.y)*.6;if(q<d){d=q;best={s,k:'',lost:1}}}return best}
function brain(f){const dm=V5.dummy(f);if(dm){f.in.p=f.in.h;f.in.h=ph==='play'?dm:{};return}const p=f.p,B=f.ai,L=LV[f.bot]||LV[2],h={},rn=Math.random,done=()=>{f.in.p=f.in.h;f.in.h=h};B.t++;B.cd=Math.max(0,(B.cd||0)-1);const tap=k=>{if(!f.in.h[k])h[k]=true},dir=d=>{if(d>0)h.right=true;else if(d<0)h.left=true};
 if(ph!=='play'||f.dead>0){done();return}
 if(f.ht>0){dir(p.x<A.cx?1:-1);if(p.vy<0)h.down=true;if(B.tq!==f.cmb){B.tq=f.cmb;B.tech=rn()<L.tc;B.bur=rn()<L.bu*.5}if(B.tech){const s=sg(p.vx),nx=p.x+p.vx*5,ny=p.y+p.vy*5;if(solidAt(nx+s*12,p.y-30)||solidAt(p.x,ny+4)||p.vy>3&&at(Math.floor(p.x/T),Math.floor(ny/T))===2)tap('parry')}if(B.bur&&f.cmb>2&&p.mend>=FULL&&f.fr>40)tap('heal');done();return}
 const E=foesOf(f),far=q=>{const [x,y]=pos(q);return Math.hypot(x-p.x,(y-p.y)*1.5)+((q.slot+f.slot)*31%7)*12};if(B.t%36===0||!B.o||!E.includes(B.o))B.o=V5.pick5(f,E)||E.sort((a,b)=>far(a)-far(b))[0];
 const o=B.o;let gx=A.cx,gy=ay(12),ox=gx,oy=gy,ob=null;if(o){[ox,oy]=pos(o);ob=body(o);gx=ox;gy=oy}const dx=ox-p.x,dy=oy-p.y,ad=Math.abs(dx),I=ink();
 // what it wants
 if(B.t%L.re===0||B.go==null){B.go=rn()<L.go;B.side=rn()<.5?-1:1}let near=0,want=0;
 if(o){if(!B.go&&ad<420&&f.fr<90){gx=ox-sg(dx||1)*230;gy=p.y}if(o.loc&&o.inv5>40||f.fr>105&&p.mend>=FULL-.01){gx=ox<p.x?A.x1-160:A.x0+160}if(c.rules==='king'&&!sd()){const q=light();if(Math.abs(p.x-q.x)>100||Math.abs(p.y-q.y)>120||ad>200){gx=q.x+B.side*30;gy=q.y;want=1}}else if(items.length&&!f.item&&f.bot>1){const i=items.find(i=>i.k[1]!==':'&&Math.hypot(i.x-p.x,i.y-p.y)<460);if(i&&ad>120){gx=i.x;gy=i.y;want=1}}if(f.tw==='fist'&&items.length){let i=null,bd=f.bot>1?760:420;for(const q of items){if(q.k[1]!==':'||q.t<20)continue;const d=Math.hypot(q.x-p.x,(q.y-p.y)*1.4);if(d<bd){bd=d;i=q}}if(i&&(ad>90||bd<120)){gx=i.x;gy=i.y;want=1}}}
 if(o){const w=V5.want5(f,o);if(w){gx=w[0];gy=w[1];if(w[2])want=1}}
 if(I<1e8&&(gy>I-50||p.y>I-90)){let s=null,d=1e9;for(const q of spans){if(q.y>I-60)continue;const w=Math.abs(clamp(p.x,q.x0,q.x1)-p.x)+Math.abs(q.y-p.y)*2;if(w<d){d=w;s=q}}if(s){gx=clamp(gx,s.x0+20,s.x1-20);gy=s.y;want=1}}
 if(hand&&hand.u>470&&hand.u<572&&Math.abs(p.x-hand.x)<150&&f.bot>1){gx=hand.x+(p.x<hand.x?-210:210);gy=p.y;want=1}
 for(const l of lamps)if(!l.up&&!l.land&&Math.abs(l.x-p.x)<130&&l.y<p.y&&f.bot>1){gx=l.x+(p.x<l.x?-230:230);gy=p.y}
 // getting there
 if(p.g){const a=under5(p.x,p.y-4);if(a>=0)B.a=a}let b5=under5(gx,gy-8);if(b5<0){let d=1e9;spans.forEach((s,i)=>{const q=Math.abs(clamp(gx,s.x0,s.x1)-gx)+Math.abs(s.y-gy);if(q<d){d=q;b5=i}})}
 let nx=B.a!=null&&b5>=0&&B.a!==b5?(hop[B.a]||[])[b5]:b5;if(nx==null||nx<0)nx=b5;const N=spans[nx],Cu=spans[B.a],tx=N?clamp(gx,Math.min(N.x0+22,N.x1-22),Math.max(N.x0+22,N.x1-22)):gx,ex=tx-p.x;
 let mv=Math.abs(ex)>(o&&nx===b5&&!want?62:16)?sg(ex):0;
 if(p.g){if(N&&Cu&&nx!==B.a){const up=Cu.y-N.y;if(up>10){const gp=Math.max(0,N.x0-p.x,p.x-N.x1);if(N.k===1&&gp<12&&p.x>N.x0&&p.x<N.x1)mv=p.x-N.x0<N.x1-p.x?-1:1;else if(gp<190||gp<330&&(mv>0?Cu.x1-p.x:p.x-Cu.x0)<40)tap('jump')}else if(Cu.k===2&&p.x>N.x0-10&&p.x<N.x1+10&&N.y>Cu.y+10){h.down=true;tap('jump')}else{const e=mv>0?Cu.x1-p.x:p.x-Cu.x0,gap=Math.max(0,N.x0-Cu.x1,Cu.x0-N.x1);if(gap>30&&e<46)tap('jump')}}
  else if(Cu&&mv){const e=mv>0?Cu.x1-p.x:p.x-Cu.x0;if(e<44&&under5(p.x+mv*70,p.y)<0)mv=0}}
 else{const un=under5(p.x,p.y-10),bad=un<0||spans[un].y>I;let R0=N;
  if(bad){if(B.pl==null||B.t-B.pt>=[0,15,7,2][f.bot]||B.pl.k&&B.pl.k!=='j'&&p.dash){B.pl=wayBack(f,N,I);B.pt=B.t}const w=B.pl,s=w&&w.s;
   if(s){const q=clamp(p.x,s.x0+16,s.x1-16)-p.x;mv=Math.abs(q)>7?sg(q):0;const k=w.k&&w.k[0];if(p.cling){mv=p.cling;if(p.vy>.4)tap('jump')}else if(k==='j'&&p.dj){tap('jump');B.pl=null}else if(k==='a'&&!p.dcd){dir(sg(q)||p.f);tap('dash');B.pl=null}
    else if(w.lost){if(p.dj&&p.vy>1)tap('jump');else if(!p.dcd&&!(p.ad>0)&&Math.abs(q)>30){dir(sg(q));tap('dash')}else if(!p.th&&S.ringL.length&&B.t%14===0){h.up=true;h.tool=true}else if(f.bot>1&&f.c5[0]<=0&&!p.atk&&/finch|ansel|otto/.test(f.look.c)){h[f.look.c==='otto'?'down':'up']=true;tap('swap')}}}}
  else{B.pl=null;if(R0&&p.vy>1&&p.dj&&p.y>R0.y-20&&R0.y<(Cu?Cu.y:1e9)-10)tap('jump')}
  if(p.vy<0&&f.in.h.jump)h.jump=true;if(p.th&&p.th.st==='on'){h.tool=true;if(p.vy<-1&&Math.abs(p.vx)>4||p.th.n>70)tap('jump')}
  if(bad&&!p.stun){const [q,z]=o?[Math.abs(dx),Math.abs(dy)]:[999,999];if(B.eg>0&&q<100&&z<64&&!p.atk&&!B.cd){tap('attack');B.cd=22}B.eg=Math.max(0,(B.eg||0)-1);if(mv&&!h.left&&!h.right)dir(mv);done();return}}
 // somebody is out there trying to get back. go and meet them, if there is a way home afterwards
 if(p.g&&o&&f.bot>1&&Cu&&!p.stun&&!p.atk&&under5(ox,oy-10)<0&&ad<300&&dy>-150&&dy<150){const s=sg(dx),e=s>0?Cu.x1-p.x:p.x-Cu.x0;if(e>34)mv=s;else{mv=0;if(ad<(f.bot>2?210:130)&&p.dj&&!p.dcd&&rn()<.03*f.bot*L.go){dir(s);tap('jump');B.eg=40}}}
 // fighting
 if(o&&!p.stun){const nm=ob?ob.name:'',fac=ob&&ob.f===-sg(dx||1),sw=/^(kr_|lash|airlash|slide|crack|top|beat|c5s)/.test(nm),gd=nm==='guard',hurtO=o.loc?o.ht>4:nm==='hurt';
  if(sw&&!B.sw){B.sw=1;const q=rn();B.df=ad<170&&fac&&Math.abs(dy)<110?(q<L.gd?(rn()<L.py?'parry':'guard'):q<L.gd+.09*f.bot?'dash':''):'';B.dt=B.df==='parry'?1:L.re*.3|0;B.dl=16}else if(!sw)B.sw=0;
  if(B.df&&!p.atk){if(B.dt-->0){}else if(B.df==='dash'){if(!p.dcd){dir(rn()<.6?-sg(dx):sg(dx));tap('dash')}B.df=''}else{h.parry=true;mv=0;near=1;if(!sw&&--B.dl<0||B.df==='parry'&&p.guard>13||p.guard>46)B.df=''}}
  if(!h.parry&&!B.cd){if(B.hold>0){if(--B.hold)h.attack=true}
   else if(gd&&ad<260&&ad>40&&Math.abs(dy)<70&&rn()<L.gr*.2){dir(dx);tap('tool');B.cd=30;near=1}
   else if(ad<(p.atk?112:96)&&dy>-70&&dy<56&&(p.g||(p.airn||0)<2)){if(hurtO?rn()<L.cb:rn()<[0,.2,.3,.46][f.bot]){mv=sg(dx);if(!p.g&&dy>30&&ad<44&&p.vy>-2)h.down=true;tap('attack');near=1;if(!hurtO&&p.combo%4===3)B.cd=L.er}else near=ad<70}
   else if(ad<74&&dy<=-56&&dy>-190){if(rn()<(hurtO?L.cb:.2)){h.up=true;if(p.g&&dy<-120)tap('jump');else tap('attack')}}
   else if(!p.g&&ad<50&&dy>40&&dy<150&&p.vy>-3){if(rn()<.3+L.go*.3){h.down=true;tap('attack')}}
   else if(p.g&&ad>130&&ad<270&&Math.abs(dy)<50&&!p.dcd&&rn()<.02*f.bot){mv=sg(dx);dir(mv);tap('dash');B.sl=8}
   else if(f.bot>1&&p.g&&(o.fr||0)>70&&ad>90&&ad<250&&Math.abs(dy)<60&&!sw&&rn()<(hurtO||nm==='land'||nm==='heavyland'?.12:.02)*(f.bot-1)){dir(dx);h.attack=true;B.hold=36}
   else if(f.bot>2&&p.g&&sw&&ob.t>12&&ad>100&&ad<250&&Math.abs(dy)<50&&!p.dcd&&rn()<.3){mv=sg(dx);dir(mv);tap('dash');B.sl=8}
   else if(p.g&&ad>120&&ad<240&&rn()<(hurtO?.05:f.tw&&f.tw!=='none'&&f.tw!=='fist'?.014:0)*f.bot){h.attack=true;B.hold=36}
   if(B.sl>0&&--B.sl<4)tap('attack')}
  if(f.item?ad<360&&ad>90&&Math.abs(dy)<150&&rn()<.05:f.c5[0]<=0&&!p.atk&&!h.parry&&(f.look.c==='perrin'?sw&&ad<150:ad<(f.look.c==='morrow'?230:/tully|ansel|otto/.test(f.look.c)?210:105))&&Math.abs(dy)<70&&rn()<.026*f.bot+(f.look.c==='perrin'?.05:0)){dir(dx);tap('swap')}
  if(p.mend>=FULL-.01&&f.fr>45&&p.g&&ad>300&&f.bot>1&&rn()<.06)tap('heal');
  if(near&&ad<60&&p.g&&!p.atk)mv=0}
 if(mv&&!h.left&&!h.right)dir(mv);if(p.g&&mv&&Math.abs(ex)>420&&f.bot>1&&!p.dcd&&rn()<.05)tap('dash');done()}

// ---- bots, on the screens of people who do not run them
function botOut(){const L=F.filter(f=>f.bot&&f.loc&&!f.gone).map(f=>{const p=f.p,b=p.b;return [f.slot,Math.round(p.x),Math.round(p.y),+p.vx.toFixed(1),+p.vy.toFixed(1),p.f,p.g?1:0,b.name,Math.round(b.t),+b.ph.toFixed(2),b.tether?[Math.round(b.tether.x),Math.round(b.tether.y),b.tether.ring]:0,Math.round(b.tilt||0)]});if(L.length)send('bot',L,{fast:true})}
function puppet(f){const p=f.p,b=p.b,w=f.net;if(!w||f.dead>0||f.out)return;const g=S.t-w.t,x=w.x+w.vx*Math.min(g,8),y=w.g?w.y:w.y+w.vy*Math.min(g,8);if(Math.hypot(x-p.x,y-p.y)>420){p.x=x;p.y=y;b.warp(x-(b.x||x),y-(b.y||y))}p.x+=(x-p.x)*.34;p.y+=(y-p.y)*.4;p.vx=w.vx;p.vy=w.vy;p.f=w.f;p.g=!!w.g;if(b.name!==w.c){b.play(w.c,true);const m=MOVES[w.c];b.lash=m&&m.l?{t:w.bt,from:m.l[0],to:m.l[1],hold:m.l[1]+3,a0:m.l[2],a1:m.l[3],len:m.l[4],tail:m.both?'both':0}:null}b.vy=p.vy;b.tilt=w.tl;b.tether=w.th?{x:w.th[0],y:w.th[1],tail:0,wave:0,ring:w.th[2],slack:0}:null;b.ph=w.ph;b.update(p.x,p.y,p.f,{air:!p.g,wind:-p.vx*.07,floor:p.g?p.y:1e6})}
// where somebody far away is going, until their own word for it gets here
function guess(f){const e=f.off;if(f.fl>0)f.fl--;if(f.sh>0)f.sh--;if(!e)return;e.t++;const bx=f.q?f.q.x:f.p.x,by5=f.q?f.q.y:f.p.y;
 // they blocked it, or were never there. ease them home from wherever the guess had got to, never a snap
 if(e.r===2){e.bk=(e.bk||0)+1;const m=Math.hypot(e.ox,e.oy),k=m>0?Math.max(0,1-Math.max(Math.min(.2,.05*e.bk),1.2/m)):0;e.ox*=k;e.oy*=k;if(m<1.5)f.off=null;return}
 if(e.t>e.hs){const o={x:e.x,y:e.y,vx:e.vx,vy:e.vy+.44,g:false,wall:0};move(o,10,64);e.x=o.x;e.y=o.y;e.vx=o.wall?-e.vx*.6:e.vx*.986;e.vy=o.g?0:o.vy}if(e.r===1){e.rt=(e.rt||0)+1;if(e.rt>Math.max(3,Math.min(14,((f.q&&f.q.dl||60)/16.7)|0)))e.w*=.86}else if(e.t>50)e.w*=.84;e.ox=(e.x-bx)*e.w;e.oy=(e.y-by5)*e.w;if(e.w<.02)f.off=null}

// ---- every frame. step is the one who sits here, tick is everything else
function neutral(fn){const h=Input.held,p=Input.prev;Input.held={};Input.prev={};S.mvx=0;try{return fn()}finally{Input.held=h;Input.prev=p;if(S)S.mvx=null}}
function step5(){S.t++;S.no=99;S.mvx=null;S.sv.max=6;music();const fr=c.solo&&pm;if(S.flash>0)S.flash-=.05;if(S.white>0)S.white--;S.shake*=.86;S.cam.kx*=.8;S.cam.ky*=.8;if(S.fade>0)S.fade=Math.max(0,S.fade-.03);
 if(ph==='res'){resStep();if(!V5.on||ph!=='res')return}else if(pressed('pause')){pm=pm?null:{i:0};sfx('select')}else if(pm){const ud=(pressed('down')?1:0)-(pressed('up')?1:0);if(ud){const n=V5.pauseL().length;pm.i=(pm.i+ud+n)%n;sfx('blip')}if(pressed('back'))pm=null;else if(pressed('confirm')||pressed('jump')){sfx('select');const q=V5.pauseL()[pm.i];if(q&&q[1]===0){quit();return}if(q&&q[1])q[1]();if(!q||!q[2])pm=null}}
 if(fr)return;if(M.id!=='wind')blow();const f=me();
 if(f&&!(slow&&S.t%3)&&ph!=='res'){if(V5.auto){f.in=f.au||f.in;f.bot=V5.auto;brain(f);f.bot=0;f.au=f.in;Input.held=f.in.h;Input.prev=f.in.p}f.in={h:Input.held,p:Input.prev};if(S.stop>0){S.stop--;for(const a of ['jump','dash','attack','tool','heal','parry'])if(pressed(a))(S.late||(S.late={}))[a]=1}else{const h=Input.held,p=Input.prev;if(S.late){Input.held={...h};Input.prev={...p};for(const a in S.late){Input.held[a]=true;Input.prev[a]=false}S.late=null}f.in={h:Input.held,p:Input.prev};if((ph==='play'||ph==='end')&&!pm)sim(f);else if(!f.dead&&!f.out&&ph!=='count')neutral(()=>sim(f))}}
 if(!slow||S.t%3===0)fxTick();cam5();if(S.t%40===0)P5Art.want(M.r);P5Art.work(false)}
function fxTick(){fxs5();for(const f of S.fx){f.x+=f.vx;f.y+=f.vy;f.vy+=f.g;f.l--;if(f.k==='d'){f.vx*=.95;f.vy*=.97}if(f.k==='chip'){f.a+=f.va;const y=floorY(f.x,f.y-8,2);if(y!=null&&f.y>y-2&&f.vy>0){f.y=y-2;f.vy*=-.3;f.vx*=.6}}if(f.k==='gore'&&f.vy>0&&solidAt(f.x,f.y)){if(f.s>1.9)stain(f.x,f.y-8,f.s*1.9);f.l=0}}S.fx=S.fx.filter(f=>f.l>0).slice(-420);
 for(const q of thr){q.t++;q.v*=.95;q.x+=Math.cos(q.a)*q.v;q.y+=Math.sin(q.a)*q.v+q.t*.05;q.a+=Math.sin(q.t*.14+q.s)*.12;q.P.push([q.x,q.y]);if(q.P.length>14)q.P.shift()}thr=thr.filter(q=>q.t<q.l);for(const w of words){w.l--;w.y-=.5}words=words.filter(w=>w.l>0);
 if(Math.random()<Math.hypot(S.wind,S.windY||0)*.05+.012)S.streak.push({a:Math.atan2(S.windY||0,S.wind),x:S.cam.x-S.wv[0]*R(200,620)+S.wv[1]*R(-300,300),y:S.cam.y-S.wv[1]*R(100,360)+R(-240,200),t:0,l:R(70,120),v:R(.7,1.3),c:Math.random()<.5?1:0,h:R(16,34)});for(const w of S.streak)w.t++;S.streak=S.streak.filter(w=>w.t<w.l)}
function cam5(now){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,n=0;for(const f of F){if(f.out||f.gone)continue;if(f.dead>0&&f!==me())continue;const q=f.dead>0?[A.cx,A.cy]:pos(f),O=OUT(),x=M.box?q[0]:clamp(q[0],O.l+120,O.r-120),y=M.box?q[1]:clamp(q[1],O.t+120,O.b-60);n++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}if(!n){x0=A.x0+300;x1=A.x1-300;y0=A.y0+200;y1=A.y1-100}
 const w=x1-x0+560,h=y1-y0+430,z=clamp(Math.min(W/w,H/h),M.box?.7:.6,1.22),C=S.cam,k=now?1:.075;let tx=(x0+x1)/2,ty=(y0+y1)/2+(M.box?-54:14);const mx=W/2/z,my=H/2/z,b=M.box?70:430;tx=A.x1-A.x0+b*2<mx*2?A.cx:clamp(tx,A.x0-b+mx,A.x1+b-mx);ty=A.y1-A.y0+b*2<my*2?A.cy:clamp(ty,A.y0-b+my,A.y1+b-my);C.x+=(tx-C.x)*k;C.y+=(ty-C.y)*k;C.z+=(z-C.z)*(now?1:z<C.z?.09:.035)}
function tick(){if(!V5.on||c.solo&&pm)return;pt++;if(S.t%30===0)link();if(slow>0){slow--;if(S.t%3)return}
 if(ph==='play'){ck+=cd>1?2:cd<-1?0:1;if(cd>1)cd--;else if(cd<-1)cd++}moveRoom();
 if(ph==='count')for(const f of F)if(f.loc&&!f.gone&&f.p.b.j){const p=f.p,o=crew5Enter(p.b,f.look,pt)||{};if(o.done&&p.b.name!=='stance')p.b.play('stance');p.b.update(p.x+(o.done?0:o.dx||0),p.y+(o.done?0:o.dy||0),p.f,{air:!o.done&&o.air,floor:p.y})}
 for(const f of F){if(f.gone)continue;if(f.loc){if(f.bot&&ph!=='res'&&ph!=='count'){if(f.hs>0)f.hs--;else as(f,()=>{brain(f);Input.held=f.in.h;Input.prev=f.in.p;sim(f)})}if(f.pend.length)settle5(f)}else{if(f.bot)puppet(f);guess(f);if(f.dead>1)f.dead--}if(f.tel>0)f.tel--}
 if(ph==='play'){pickups();shots5()}if(said&&++said.t>150)said=null;
 if(online()&&ref()){if(S.t%2===0)botOut();if(S.t%60===0)send('ck',{c:ck,ph},{fast:true})}
 if(ref())judgeAll();if(dbg)dbg()}

// ---- the wire
const on5=(t,fn)=>N5.onMsg('vs:'+t,(from,d)=>{if(d&&(t==='start'||V5.on&&c&&!c.solo))fn(from,d)});
on5('start',(from,C)=>{if(V5.on&&c&&c.seed===C.seed)return;start({...C,net:1})});
on5('rdy',(from,d)=>{readyS.add(d.s);if(ref()&&ph!=='wait')N5.send('vs:sync',{ph,pt,ck,sc,fr:F.map(f=>[f.slot,f.fr,f.out?1:0,f.dead>0?1:0])},{to:from})});
on5('sync',(from,d)=>{if(ph!=='wait')return;if(d.ph==='res'){phase('res',{w:-1});sc=d.sc;return}phase('count',{rd:d.sc.rd});ph=d.ph;pt=d.pt;ck=d.ck;sc=d.sc;for(const [s,fr,o,x] of d.fr||[]){const f=by(s);if(f){f.fr=f.loc?0:fr;f.out=!!o;if(x&&!f.loc)f.dead=1}}});
on5('ph',(from,d)=>{if(d.ph==='sd'){sc=d.sc;for(const f of F)if(d.out.includes(f.slot))f.out=true;sudden();return}phase(d.ph,d.o||{});sc=d.sc});
on5('sc',(from,d)=>{if(c.rules==='king')for(const k in d.pts)if(d.pts[k]>(sc.pts[k]||0))tickL(+k);sc=d});
on5('ck',(from,d)=>{if(ph!==d.ph)return;const e=d.c+Math.round(pingOf(from)*.03)-ck;if(Math.abs(e)>120)ck+=e;else cd=e});
on5('hit',(from,h)=>{const f=by(h.to);if(f&&f.loc)f.pend.push({h,t:clamp(2+Math.round(pingOf(from)*.018),2,5)})});
on5('res',(from,z)=>result(z));on5('ko',(from,z)=>{const f=by(z.s);if(f&&!f.loc)koAll(z)});on5('up',(from,d)=>{const f=by(d.s);if(f&&!f.loc){f.dead=0;f.fr=0;f.off=null}});
on5('hp',(from,d)=>{const f=by(d.s);if(f)f.fr=d.fr});on5('sw',(from,d)=>{const f=by(d.s);if(f){f.tel=9;f.telf=d.f}});
on5('ev',(from,d)=>{if(d.k==='lamp'){const l=lamps[d.i];if(l)drop5(l,d.s)}else if(d.k==='cut'){const f=by(d.s);if(f)cut5(f)}else if(d.k==='ar')V5.shot(d);else if(d.k==='use'){const f=by(d.s);if(f)f.item=null;used(d)}});
on5('it',(from,i)=>{if(!items.some(q=>q.i===i.i))items.push({...i,t:0});itN=Math.max(itN,i.i)});on5('tk',(from,d)=>{if(items.some(q=>q.i===d.i&&!q.gone))took(d.i,d.s);else{const m=me();if(m&&m.item&&d.s<m.slot&&m.itN===d.i)m.item=null}});
on5('stat',(from,d)=>{stats[d.s]=d.v});on5('vote',(from,d)=>{votes[d.s]=d.v});on5('bye',()=>stop(true));
on5('bot',(from,L)=>{for(const [s,x,y,vx,vy,f,g,cl,bt,p,th,tl] of L){const q=by(s);if(q&&!q.loc)q.net={x,y,vx,vy,f,g,c:cl,bt,ph:p,th,tl,t:S.t}}});
const slotOf=q=>typeof q==='number'?q:q&&q.slot;
N5.onMsg('leave',(a,b)=>{const s=slotOf(a)!=null?slotOf(a):slotOf(b);if(!V5.on||c.solo)return;const f=by(s);if(!f||f.bot||f.gone||s===mine())return;f.gone=f.out=true;undress(f);said={t:0,a:f.name+' left',b:'The rest of you, carry on'};link()});
N5.onMsg('join',(a,b)=>{const s=slotOf(a)!=null?slotOf(a):slotOf(b);if(!V5.on||c.solo||s===mine())return;const f=by(s);if(f&&f.gone){f.gone=false;f.out=(sc.st[s]||0)<=0&&(c.rules==='stocks'||c.rules==='teams');link()}if(ref())N5.send('vs:start',c,{to:s})});
function quit(){if(c.solo)stop(true);else if(ref()&&F.filter(f=>!f.bot&&!f.gone).length===2){send('bye',{});stop(true)}else{stop(true);if(N5.leave)N5.leave()}}

// ---- afterwards
const OPT=()=>['Again','Another arena: '+MAPS[mapI].n,c.solo?'Back':'Back to the lobby'];
function resStep(){const ud=(pressed('down')?1:0)-(pressed('up')?1:0),lr=(pressed('right')?1:0)-(pressed('left')?1:0);if(pt<40)return;if(ud){sel=(sel+ud+3)%3;sfx('blip')}if(lr&&sel===1){mapI=(mapI+lr+MAPS.length)%MAPS.length;sfx('blip')}
 if(pressed('confirm')||pressed('jump')){sfx('select');votes[mine()]=sel;send('vote',{s:mine(),v:sel});if(ref()){if(sel===2){send('bye',{});stop(true);return}start({map:sel===1?MAPS[mapI].id:c.map,rules:c.rules,arms:c.arms,items:c.items,time:c.time,lives:c.lives,rounds:c.need,solo:c.solo,ring:c.ring,bet:c.bet,players:c.players.filter(q=>{const f=by(q.slot);return !f||!f.gone})})}}}

return {on:false,MAPS,RULES,start,stop:q=>stop(q),k:{},done:null,step:step5,tick,atk,pit,plat,LV,MV,draw(){},hud(){},back(){},ground(){},pageStep(){},pageDraw(){},bg:(v,k)=>{const r=M?REG[M.r].r:[0,0,0,0];return k?(r[1]+r[3])*20+(v-A.cy)*.5:(r[0]+r[2])*20+v-A.cx},
 get s(){return {ph,pt,ck,sc,F,c,A,M,items,lamps,fires,pr,plats,spans,hand,stats,votes,sel,mapI,pm,said,words,thr,winT,bangs,beams}},set dbg(f){dbg=f},
 _:{wound,hurt5,OUT,bang,boom,strike,foesOf,send,own,pos,body,col,live5,by,me,windNow,ink,light,sd,left,ref,OPT,as,ko,COL,TCOL,ax,ay,FULL,TORN,newB,rnd,online}};
})();

// ---- what it looks like
{const A5=P5Art,V=V5._,{ax,ay,pos,body,col,live5,COL}=V,ln=(c,w,P)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();P.forEach((q,i)=>i?(q.length>2?ctx.quadraticCurveTo(...q):ctx.lineTo(...q)):ctx.moveTo(...q));ctx.stroke()},el=(c,x,y,a,b=a,r=0)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,TAU);ctx.fill()};
const chain=(x,y0,y1,c,d)=>{ln(d,4,[[x,y0],[x,y1]]);ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();for(let y=y0+5,i=0;y<y1-3;y+=9,i++){ctx.moveTo(x+(i%2?1.4:3.6),y);ctx.ellipse(x,y,i%2?1.4:3.6,5,0,0,TAU)}ctx.stroke()};
// what holds up a ledge: legs if there is ground under it, something to hang from if there isn't
let SUPT={};function supOf(M,i){const k=M.id+i;if(SUPT[k])return SUPT[k];const [x,y,w]=M.pl[i],dn=X=>{for(let r=y+1;r<24;r++){const q=at(Math.floor(X/T),Math.floor(ay(r)/T));if(q===1)return ay(r);if(q===3)return null}return null},up=X=>{for(let r=y-1;r>=-1;r--)if(at(Math.floor(X/T),Math.floor(ay(r)/T))===1)return ay(r+1);return ay(M.box?0:-12)},a=ax(x)+16,b=ax(x+w)-16,A=dn(a),B=dn(b);return SUPT[k]=A!=null&&B!=null&&Math.max(A,B)-ay(y)<=9*T?{leg:1,a,b,A,B,y:ay(y)}:{leg:0,a,b,A:up(a),B:up(b),y:ay(y)}}
const STY={0:['#2a3b46','#0b1a24','#5a8a8e'],1:['#3a4a26','#101c12','#7f9a48'],2:['#4d6699','#17233f','#b9cdf0'],8:['#8c2f2a','#170f12','#efdcae'],4:['#4a3030','#120708','#8a5a48'],10:['#7a3340','#22070f','#d98a8c'],3:['#3f6a63','#0f2428','#a8e6d4'],6:['#5a6f88','#1a2534','#e4f1fb'],9:['#6a4a2c','#1c110a','#e0b070'],11:['#6a6490','#1c1a30','#e8e0ff']};
// ---- the ground up here, painted once for each place. the tiles are still under it, this is only what they look like
const DEC={0:'beam',1:'root',2:'root',3:'ice',4:'chain',6:'ice',8:'beam',9:'root',10:'root',11:'beam'};
let GND=null;const GX=ax(0)-80,GY=ay(0)-60,GW5=1920,GH5=1300;
function ground5(M){if(GND&&GND.m===M)return GND.c;const q=1.25,cv5=P5FX.mk(GW5*q|0,GH5*q|0),G=cv5.getContext('2d'),[c5,d5,e5]=STY[M.r],Q=REG[M.r],m=(a,b,k)=>A5.mix(a,b,k),h=(a,b)=>H0(a+M.r*31,b,4451),kd=DEC[M.r];G.scale(q,q);G.translate(-GX,-GY);
 const lay=(P,x0,y0,x1,y1,n)=>{const w=x1-x0,b=y1-y0,c=P5FX.mk((w+80)*q|0,(b+80)*q|0),g=c.getContext('2d');g.scale(q,q);g.translate(40-x0,40-y0);g.fillStyle=d5;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.globalCompositeOperation='source-atop';
  let u=g.createLinearGradient(0,y0,0,y1);u.addColorStop(0,m(c5,e5,.2));u.addColorStop(.22,c5);u.addColorStop(1,m(d5,'#05030a',.45));g.fillStyle=u;g.fillRect(x0-40,y0-40,w+80,b+80);const N=Math.min(520,w*b/420|0);
  for(let i=0;i<N;i++){const X=x0+h(i,n)*w,v=Math.pow(h(i,n+1),1.3),Y=y0+v*b;A5.dab(g,X,Y,30+h(i,n+2)*64,9+h(i,n+3)*15,(h(i,n+4)-.5)*.9+(X<(x0+x1)/2?.5:-.5)*v,[c5,m(c5,e5,.35),d5,m(c5,d5,.5),m(d5,'#05030a',.4)][(i+(v*3|0))%5],.42,i)}
  // cracks, going down
  g.strokeStyle=m(d5,'#05030a',.6);g.lineCap='round';for(let i=0;i<w/90;i++){let X=x0+30+h(i,n+9)*(w-60),Y=y0+24;g.lineWidth=2.6;g.beginPath();g.moveTo(X,Y);for(let j=0;j<4;j++){X+=(h(i*5+j,n+10)-.5)*30;Y+=12+h(i*5+j,n+11)*24;g.lineTo(X,Y)}g.stroke()}
  // light off the sky down both sides
  g.lineJoin='round';g.lineWidth=7;g.strokeStyle=m(e5,c5,.35);g.globalAlpha=.5;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.stroke();g.globalAlpha=1;G.drawImage(c,x0-40,y0-40,w+80,b+80)};
 const cap=(x0,x1,y,n)=>{G.lineCap='round';G.fillStyle=m(d5,'#05030a',.3);G.beginPath();G.moveTo(x0-7,y+2);for(let X=x0-7;X<=x1+7;X+=9)G.lineTo(X,y+13+h(X|0,n)*13);G.lineTo(x1+7,y+2);G.fill();G.fillStyle=Q.cap;G.beginPath();G.moveTo(x0-8,y+4);G.quadraticCurveTo(x0-8,y-2,x0,y-2);G.lineTo(x1,y-2);G.quadraticCurveTo(x1+8,y-2,x1+8,y+4);for(let X=x1+7;X>=x0-7;X-=8)G.lineTo(X,y+7+h(X|0,n+1)*9);G.fill();G.fillStyle=m(Q.cap,'#ffffff',.45);G.fillRect(x0-4,y-2,x1-x0+8,2.6);
  if(kd==='root')for(let i=0;i<(x1-x0)/13;i++){const X=x0+h(i,n+4)*(x1-x0),l=5+h(i,n+5)*9;G.strokeStyle=i%3?Q.cap:m(Q.cap,d5,.4);G.lineWidth=2;G.beginPath();G.moveTo(X,y);G.quadraticCurveTo(X+2,y-l*.6,X+(h(i,n+6)-.5)*9,y-l);G.stroke()}};
 const hang=(X,Y,l,i)=>{G.lineCap=G.lineJoin='round';if(kd==='ice'){const w=5+l*.09;G.fillStyle=m(e5,c5,.25);G.beginPath();G.moveTo(X-w,Y-8);G.lineTo(X+w,Y-8);G.lineTo(X+(h(i,3)-.5)*4,Y+l);G.fill();G.fillStyle='rgba(255,255,255,.55)';G.beginPath();G.moveTo(X-w*.5,Y-8);G.lineTo(X-w*.1,Y-8);G.lineTo(X,Y+l*.8);G.fill();return}
  if(kd==='beam'){const a=(h(i,5)-.5)*.5;G.save();G.translate(X,Y-14);G.rotate(a);G.fillStyle='#0b0810';G.fillRect(-7,0,14,l+14);G.fillStyle=m(c5,d5,.35);G.fillRect(-4.5,0,9,l+11);G.fillStyle=m(e5,c5,.5);G.fillRect(-4.5,0,2,l+11);G.restore();return}
  if(kd==='chain'){for(let j=0;j<l/11;j++){G.strokeStyle='#0b0810';G.lineWidth=5;G.beginPath();G.ellipse(X,Y+j*11,j%2?2:5,7,0,0,TAU);G.stroke();G.strokeStyle=m(e5,c5,.4);G.lineWidth=2.4;G.stroke()}return}
  const sw=(h(i,6)-.5)*44;for(const [k,w] of [[m(d5,'#05030a',.5),8],[m(c5,d5,.4),4.4]]){G.strokeStyle=k;G.lineWidth=w;G.beginPath();G.moveTo(X,Y-14);G.bezierCurveTo(X,Y+l*.4,X+sw,Y+l*.5,X+sw*.7,Y+l);G.stroke()}};
 M.rock.forEach((r,n)=>{const y0=ay(r[1]);if(r.i5){const x0=ax(r[0]),x1=x0+r[2]*T,w=x1-x0,H5=r.i5*T,E=.11*w,P=[[x0-3,y0]],B=[];P.push([x1+3,y0]);const N=Math.max(10,w/26|0);for(let i=N;i>=0;i--){const u=i/N,X=x0+w*u,k=Math.min(X-x0,x1-X),dp=Math.min(H5,74+k/E*T)+Math.sin(u*Math.PI)*46+h(i,n*7)*34*Math.min(1,k/40+.2);P.push([X+(i===N?3:i?0:-3)+(i&&i<N?(h(i,n*7+1)-.5)*12:0),y0+dp]);B.push([X,y0+dp])}
   for(let i=0;i<Math.max(2,w/110);i++){const b=B[1+(h(i,n+60)*(B.length-2)|0)];hang(b[0],b[1],kd==='ice'?26+h(i,n+61)*54:34+h(i,n+61)*70,i+n*9)}
   lay(P,x0-6,y0,x1+6,y0+H5+90,n*13+3);cap(x0,x1,y0,n*5)}
  else if(!r[3]){const x0=ax(r[0]),x1=x0+r[2]*T,y1=y0+(r[3]||1)*T;lay([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],x0,y0,x1,y1,n*13+3)}
  else if(r[3]>1){const x0=ax(r[0]),x1=x0+r[2]*T,y1=y0+r[3]*T,P=[[x0-2,y0],[x1+2,y0]];for(let Y=y0+40;Y<y1;Y+=44)P.push([x1+(h(Y|0,n)-.5)*7,Y]);P.push([x1-6,y1+10],[(x0+x1)/2+12,y1+74],[(x0+x1)/2-10,y1+58],[x0+6,y1+14]);for(let Y=y1-40;Y>y0;Y-=44)P.push([x0+(h(Y|0,n+1)-.5)*7,Y]);hang((x0+x1)/2,y1+40,60,n);lay(P,x0-4,y0,x1+4,y1+80,n*13+3);cap(x0,x1,y0,n*5)}});
 M.pl.forEach((p,i)=>plank(G,M,ax(p[0]),ax(p[0]+p[2]),ay(p[1]),i));GND={m:M,c:cv5};return cv5}
// a board, hanging on nothing. it's sewn to the air at both ends
function plank(g,M,x0,x1,y,i){const [c5,d5,e5]=STY[M.r],Q=REG[M.r],h=(a,b)=>H0(a+i*17,b,771);g.save();g.lineJoin=g.lineCap='round';g.fillStyle='#0b0810';g.beginPath();g.roundRect(x0-5,y-3,x1-x0+10,23,8);g.fill();g.beginPath();g.moveTo(x0+16,y+18);g.quadraticCurveTo((x0+x1)/2,y+44,x1-16,y+18);g.fill();
 const u=g.createLinearGradient(0,y,0,y+18);u.addColorStop(0,A5.mix(c5,e5,.3));u.addColorStop(1,d5);g.fillStyle=u;g.beginPath();g.roundRect(x0-2,y,x1-x0+4,17,6);g.fill();g.fillStyle=A5.mix(d5,c5,.35);g.beginPath();g.moveTo(x0+22,y+18);g.quadraticCurveTo((x0+x1)/2,y+38,x1-22,y+18);g.fill();
 g.strokeStyle='rgba(8,4,12,.45)';g.lineWidth=2;for(let X=x0+34+h(1,1)*14;X<x1-14;X+=38+h(X|0,2)*22){g.beginPath();g.moveTo(X,y+4);g.lineTo(X-2,y+15);g.stroke()}g.fillStyle=Q.cap;g.beginPath();g.roundRect(x0-3,y-2,x1-x0+6,6,3);g.fill();g.fillStyle=A5.mix(Q.cap,'#ffffff',.5);g.fillRect(x0,y-2,x1-x0,2);
 for(const X of [x0+8,x1-8])for(const [k,w] of [['#0b0810',6],['#e8293f',3]]){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(X-5,y+3);g.lineTo(X+5,y+13);g.moveTo(X+5,y+3);g.lineTo(X-5,y+13);g.stroke()}g.restore()}
V5.ground=()=>{const s=V5.s,M=s.M;if(!M||M.box)return false;ctx.drawImage(ground5(M),GX,GY,GW5,GH5);return true};
function props(M,t){const [c,d,e]=STY[M.r];M.pl.forEach((p,i)=>{const q=supOf(M,i),y=q.y+8;
  if(q.leg){for(const [x,Y] of [[q.a,q.A],[q.b,q.B]]){if(M.r===1){for(let k=-1;k<2;k++)ln(k?d:c,k?7:5,[[x+k*5,y],[x+k*11+Math.sin(x+k)*8,(y+Y)/2,x+k*7,Y+3]]);continue}ln(d,M.r===2?17:11,[[x,y],[x,Y+4]]);ln(c,M.r===2?12:7,[[x,y],[x,Y+4]]);if(M.r===8){ctx.fillStyle=e;for(let k=y+6;k<Y-8;k+=22)ctx.fillRect(x-3.5,k,7,10)}else ln(e,1.4,[[x-(M.r===2?4:2),y+6],[x-(M.r===2?4:2),Y-4]]);ctx.fillStyle=d;ctx.fillRect(x-13,Y-5,26,7)}
   if(M.r!==1&&q.A===q.B&&q.A-q.y>70){const h=Math.min(q.A,q.y+150);ln(d,6,[[q.a,y+8],[q.b,h-8]]);ln(d,6,[[q.b,y+8],[q.a,h-8]]);ln(c,2.6,[[q.a,y+8],[q.b,h-8]]);ln(c,2.6,[[q.b,y+8],[q.a,h-8]])}}
  else for(const [x,Y] of [[q.a,q.A],[q.b,q.B]]){if(M.r===1||M.r===10){ln(d,9,[[x,Y-4],[x+Math.sin(x)*14,(y+Y)/2,x,y]]);ln(c,5,[[x,Y-4],[x+Math.sin(x)*14,(y+Y)/2,x,y]]);ln(e,1.4,[[x-1,Y],[x+Math.sin(x)*14-1,(y+Y)/2,x-1,y]])}else if(M.r===0||M.r===8){ln(d,6,[[x,Y-4],[x,y]]);ln(e,2.4,[[x,Y-4],[x,y]])}else chain(x,Y-4,y,e,d);el(d,x,y,7,5)}})}
const lampPic=(x,y,k,L,sx,sy,z,on=1)=>{ctx.save();ctx.translate(x,y);ctx.rotate(k);poly(ctx,[[-26,-20],[26,-20],[20,26],[-20,26]],'#0b0810');poly(ctx,[[-22,-16],[22,-16],[17,22],[-17,22]],on?'#ffb45a':'#4a3a30');poly(ctx,[[-10,-16],[8,-16],[6,22],[-8,22]],on?'#fff1c0':'#5a4a3c');for(const q of [-14,0,14])ln('#1c1f2a',3,[[q*1.3,-18],[q,24]]);poly(ctx,[[-34,-18],[34,-18],[16,-36],[-16,-36]],'#2a2330');ln('#1c1f2a',5,[[-24,25],[24,25]]);ln('#c4182e',3,[[-7,-38],[0,-44],[7,-38]]);ctx.restore();if(on)L.push([sx(x),sy(y),330*z,'#ffb866',1])};
const itemPic=(k,x,y,t,s=1)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(/^(boots|big|thimble|drum|snare)$/.test(k))V5.bitPic(k);else if(k==='spool'){poly(ctx,[[-13,0],[13,0],[11,-6],[-11,-6]],'#e8c68c');poly(ctx,[[-10,-6],[10,-6],[10,-26],[-10,-26]],'#d8243c');for(let i=0;i<4;i++)ln('#ff8d95',1.6,[[-10,-10-i*4],[10,-12-i*4]]);poly(ctx,[[-11,-25],[11,-25],[13,-31],[-13,-31]],'#e8c68c')}else if(k==='lantern'){poly(ctx,[[-11,0],[11,0],[11,-5],[-11,-5]],'#241b2a');poly(ctx,[[-9,-5],[9,-5],[8,-26],[-8,-26]],'#ff9a30');poly(ctx,[[-4,-5],[4,-5],[3,-24],[-3,-24]],'#fff1c0');poly(ctx,[[-12,-25],[12,-25],[5,-33],[-5,-33]],'#241b2a');ln('#e8c68c',2.4,[[-6,-32],[0,-44],[6,-32]])}else{ctx.fillStyle='#0b0810';ctx.beginPath();ctx.moveTo(-16,0);ctx.quadraticCurveTo(-11,-9,-10,-20);ctx.quadraticCurveTo(-8,-32,0,-32);ctx.quadraticCurveTo(8,-32,10,-20);ctx.quadraticCurveTo(11,-9,16,0);ctx.fill();ctx.fillStyle='#ffd75a';ctx.beginPath();ctx.moveTo(-12,-3);ctx.quadraticCurveTo(-8,-10,-7,-20);ctx.quadraticCurveTo(-5,-29,0,-29);ctx.quadraticCurveTo(5,-29,7,-20);ctx.quadraticCurveTo(8,-10,12,-3);ctx.fill();el('#c98f34',0,0,4)}ctx.restore()};
V5.back=(L,sx,sy,z)=>{const s=V5.s,{M,A,ck,lamps,fires,items,hand,plats,c}=s,t=S.t;if(!M)return;const wh=M.wheel;
 if(wh){const X=ax(wh[0]),Y=ay(wh[1])-96,r=wh[2]*T,b=ay(21),a0=ck*.0042;for(const q of [-1,1]){ln('#170f12',20,[[X,Y],[X+q*62,b+6]]);ln('#6e2622',13,[[X,Y],[X+q*62,b+6]]);for(let i=1;i<9;i++){const u=i/9;ln('#efdcae',3,[[X+q*62*u-6,Y+(b-Y)*u],[X+q*62*u+6,Y+(b-Y)*u-4]])}}ln('#170f12',9,[[X-34,b-150],[X+34,b-150]]);
  for(const [w,k] of [[13,'#170f12'],[6,'#c9a45a']]){ctx.strokeStyle=k;ctx.lineWidth=w;ctx.beginPath();ctx.arc(X,Y,r,0,TAU);ctx.stroke();ctx.lineWidth=w*.6;ctx.beginPath();ctx.arc(X,Y,r*.55,0,TAU);ctx.stroke()}for(let i=0;i<12;i++){const a=a0+i*TAU/12;ln('#170f12',i%2?4:8,[[X,Y],[X+Math.cos(a)*r,Y+Math.sin(a)*r]]);if(!(i%2))ln('#8c2f2a',4,[[X,Y],[X+Math.cos(a)*r,Y+Math.sin(a)*r]]);const x=X+Math.cos(a+.26)*r,y=Y+Math.sin(a+.26)*r,on=(t/9+i|0)%3;el(on?'#ffdf7a':'#7a5a34',x,y,5);if(on&&i%2)L.push([sx(x),sy(y),110*z,'#ffcf7a',.7])}el('#170f12',X,Y,30);el('#c23a30',X,Y,24);el('#ffdf7a',X,Y,9);
  plats.forEach((P,i)=>{const x=P.x,y=P.y,w=P.w/2,K=['#c23a30','#3f8f6a','#d0983a','#4a6ab0','#b0508a','#c23a30'][i%6];ln('#170f12',5,[[x,y-96],[x-w+8,y+2]]);ln('#170f12',5,[[x,y-96],[x+w-8,y+2]]);ln('#c9a45a',2,[[x,y-96],[x-w+8,y+2]]);ln('#c9a45a',2,[[x,y-96],[x+w-8,y+2]]);el('#ffdf7a',x,y-96,7);poly(ctx,[[-w-4,0],[w+4,0],[w-14,34],[-w+14,34]].map(q=>[q[0]+x,q[1]+y]),'#170f12');poly(ctx,[[-w+2,4],[w-2,4],[w-17,30],[-w+17,30]].map(q=>[q[0]+x,q[1]+y]),K);for(let k=-1;k<2;k++)poly(ctx,[[k*40-9,4],[k*40+9,4],[k*35+7,30],[k*35-7,30]].map(q=>[q[0]+x,q[1]+y]),'#efdcae');ctx.fillStyle='#fff2c8';ctx.fillRect(x-w-5,y-2,P.w+10,5);L.push([sx(x),sy(y),150*z,'#ffe0a0',.6])})}
 if(M.box)props(M,t);
 if(c.rules==='king'&&s.ph!=='res'&&!V.sd()){const q=V.light(),x=q.x,k=Math.min(1,q.u/30,(900-q.u)/30),w=118,top=ay(0),g=ctx.createLinearGradient(0,top,0,q.y);g.addColorStop(0,`rgba(255,232,170,${.05*k})`);g.addColorStop(1,`rgba(255,226,150,${.36*k})`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-22,top);ctx.lineTo(x+22,top);ctx.lineTo(x+w,q.y);ctx.lineTo(x-w,q.y);ctx.fill();ctx.globalAlpha=k*(.7+.3*Math.sin(t*.1));el('#ffe9a8',x,q.y,w,9);ctx.globalAlpha=1;L.push([sx(x),sy(q.y-60),300*z,'#ffe2a0',1]);if(q.u>780&&t%16<8){ctx.globalAlpha=.5;ln('#fff',3,[[x-w,q.y+2],[x+w,q.y+2]]);ctx.globalAlpha=1}}
 if(M.mov)for(const P of plats)if(P.i>=20)plank(ctx,M,P.x-P.w/2,P.x+P.w/2,P.y,P.i);
 for(const l of lamps){const x=l.x,k=l.sw;if(l.up){const X=x+Math.sin(k)*(l.y-l.y0),Y=l.y0+(l.y-l.y0)*(l.up<1?l.up:1);ln('#0b0810',5,[[x,l.y0],[X,Y-44]]);ln('#c4182e',2.4,[[x,l.y0],[X,Y-44]]);lampPic(X,Y,k,L,sx,sy,z)}else{ln('#0b0810',4,[[x,l.y0],[x+Math.sin(t*.2)*Math.max(0,20-l.t*.3),l.y0+50]]);ln('#c4182e',2,[[x,l.y0],[x+Math.sin(t*.2)*Math.max(0,20-l.t*.3),l.y0+50]]);if(!l.land)lampPic(x,l.y,l.t*.03,L,sx,sy,z);else if(l.t<240){ctx.globalAlpha=clamp((240-l.t)/60,0,1);for(let i=0;i<5;i++)poly(ctx,[[x-30+i*14,l.y+16],[x-22+i*14,l.y+14-i%3*5],[x-16+i*14,l.y+16]],i%2?'#2a2330':'#6a4a34');ctx.globalAlpha=1}}}
 for(const q of fires){const k=Math.min(1,q.l/30,(171-q.l)/8);for(let i=-1;i<2;i++)flames(q.x+i*q.w*.55,q.y+2,30,(50+i*i*-10)*k,t,i*3);L.push([sx(q.x),sy(q.y-24),260*z*k,'#ff9a45',1])}
 if(hand&&hand.u>=430){const u=hand.u,x=hand.x,F0=hand.f,y=hand.y;if(u<570){const k=clamp((u-430)/120,0,1);ctx.globalAlpha=.24+.4*k*(t%10<6?1:.6);el('#2a0610',x,F0+2,124*(.5+.5*k),11);ctx.globalAlpha=1;ln('#ff8a90',2.4,[[x-124,F0+1],[x-124,F0-12]]);ln('#ff8a90',2.4,[[x+124,F0+1],[x+124,F0-12]])}
  const D='#22070f',C='#8a4650',E='#b86c70',H2='#e0a09a',up=ay(-3);if(y>ay(-3)){for(const [w,q] of [[104,D],[92,C]])poly(ctx,[[x-w*.42,up],[x+w*.42,up],[x+w*.5,y+6],[x-w*.5,y+6]],q);for(let i=0;i<3;i++)ln(E,3,[[x-26+i*22,up],[x-32+i*26,(up+y)/2,x-28+i*26,y-6]]);
   ctx.fillStyle=D;ctx.beginPath();ctx.roundRect(x-122,y-6,244,72,[34,34,20,20]);ctx.fill();ctx.fillStyle=C;ctx.beginPath();ctx.roundRect(x-116,y,232,60,[30,30,16,16]);ctx.fill();for(let i=0;i<4;i++){const X=x-88+i*59;ctx.fillStyle=E;ctx.beginPath();ctx.roundRect(X-25,y+20,50,42,[18,18,12,12]);ctx.fill();ctx.fillStyle=H2;ctx.beginPath();ctx.roundRect(X-12,y+44,24,14,6);ctx.fill();if(i)ln(D,3,[[X-29.5,y+22],[X-29.5,y+60]])}ln(H2,4,[[x-92,y+2],[x+92,y+2]]);for(let i=0;i<3;i++)ln(D,2,[[x-40+i*36,y+10],[x-30+i*36,y+14,x-20+i*36,y+10]])}}
 for(const i of items){if(i.k[1]===':'){V5.fell(i,L,sx,sy,z);continue}itemPic(i.k,i.x,i.y,t);if(i.t<14)ring(i.x,i.y-16,'#ffe28a',20);if(i.t>1380&&t%10<5)continue;ctx.globalAlpha=.35+.25*Math.sin(t*.1);el('#ffe9a8',i.x,i.y+1,26,4);ctx.globalAlpha=1;L.push([sx(i.x),sy(i.y-16),120*z,'#ffe2a0',.9])}};
const tag=(f,x,y,z,mine)=>{const k=1/z,cl=col(f);ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.font=`700 17px ${SF}`;ctx.lineJoin='round';ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='rgba(8,5,12,.85)';ctx.strokeText(f.name,0,0);ctx.fillStyle=cl;ctx.fillText(f.name,0,0);if(mine){poly(ctx,[[-9,8],[9,8],[0,19]],'rgba(8,5,12,.85)');poly(ctx,[[-6,9.5],[6,9.5],[0,16.5]],cl)}ctx.restore()};
const dwn=(f,g,q)=>{const b=f.p.b,sh=f.wb>0?Math.sin(S.t*2.6)*Math.min(6,f.wb):0;ctx.save();ctx.translate(sh+(f.off?f.off.ox:0),f.off?f.off.oy:0);if(f.fl>0||f.wb>4&&f.ht>0&&S.t%4<2)ctx.filter='brightness(2) saturate(.5)';b.draw(ctx,q);ctx.restore()};
V5.draw=(L,sx,sy,z)=>{const s=V5.s,{F,pr,thr,ph}=s,t=S.t;if(!s.M||ph==='res')return;const Q={rim:REG[S.reg].rim,rd:1.1},m=V.me(),TG=[];
 for(const f of F){if(!live5(f))continue;const [x,y]=pos(f),b=body(f);if(!b||!b.j)continue;const fl=floorY(x,y-6,7);if(fl!=null){ctx.globalAlpha=.55*clamp(1-(fl-y)/260,.15,1);ctx.strokeStyle=col(f);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,fl+1,24,5,0,0,TAU);ctx.stroke();ctx.globalAlpha=1}}
 for(const f of F){if(!live5(f))continue;if(f.p!==S.p&&(f.bot||!f.q)&&f.p.b.j){dwn(f,ctx,Q);if(f.loc&&f.bot)V.as(f,guardDraw)}const [x,y]=pos(f);L.push([sx(x),sy(y-46),170*z,'#ffe9c4',.75]);if(f.inv5>2&&ph==='play'){ctx.globalAlpha=Math.min(.8,f.inv5/20);ctx.strokeStyle=col(f);ctx.lineWidth=2.4;ctx.setLineDash([9,7]);ctx.lineDashOffset=-t;ctx.beginPath();ctx.ellipse(x,y-44,40,56,0,0,TAU);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
  if(f.tel>0){const k=f.tel/9;ctx.save();ctx.translate(x-f.telf*20,y-66);ctx.rotate(t*.3);ctx.globalAlpha=k;poly(ctx,[[-16*k-6,0],[0,-2.4],[16*k+6,0],[0,2.4]],'#fff');poly(ctx,[[0,-16*k-6],[-2.4,0],[0,16*k+6],[2.4,0]],'#fff');ctx.restore();ctx.globalAlpha=1}
  if(f.item)itemPic(f.item,x-body(f).f*22,y-30,t,.62);if(f.ans>0&&t%6<4){ctx.globalAlpha=.7;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y-46,30+f.ans*.2,0,TAU);ctx.stroke();ctx.globalAlpha=1}
  if(f.fr>=V.TORN&&t%3===0)puff(x+R(-12,12),y-R(20,80),1,['#ff5468','#ffd0c8'],1.4,{g:-.04});let ty=y-116-(f===m?10/z:0);const tw=f.name.length*4.8+6;for(let n=0;n<8;n++){const q=TG.find(q=>Math.abs(q[0]-x)*z<q[2]+tw&&Math.abs(q[1]-ty)*z<17);if(!q)break;ty=q[1]-17.5/z}TG.push([x,ty,tw]);if(ph!=='count'||s.pt>=78)tag(f,x,ty,z,f===m)}
 for(const q of pr){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.r||0);itemPic('lantern',0,16,t,.9);ctx.restore();L.push([sx(q.x),sy(q.y),200*z,'#ffb04a',1])}
 for(const f of F){const P=f.tq||(f.tq=[]);if(live5(f)){const [x,y]=pos(f),l=P[P.length-1],v=l?Math.hypot(x-l[0],y-46-l[1]):0;if(v>90)P.length=0;P.push([x,y-46,v,t]);while(P.length>16||P.length&&t-P[0][3]>18)P.shift()}else P.length=0;const fly=f.loc?f.ht>0:f.off||body(f)&&body(f).name==='hurt';if(!fly||P.length<3)continue;ctx.lineCap='round';for(let i=1;i<P.length;i++)if(P[i][2]>11){const u=i/P.length;for(const [w,cl,a] of [[34,'#0b0810',.22],[24,'#fff',.2],[11,col(f),.75]]){ctx.globalAlpha=a*u;ctx.strokeStyle=cl;ctx.lineWidth=w*u;ctx.beginPath();ctx.moveTo(P[i-1][0],P[i-1][1]);ctx.lineTo(P[i][0],P[i][1]);ctx.stroke()}}ctx.globalAlpha=1}
 for(const q of s.bangs){const u=q.t/q.m,e=1-(1-u)*(1-u),r=(26+q.v*4.4)*(.5+e*.7),a=1-u;ctx.save();ctx.translate(q.x,q.y);ctx.globalAlpha=Math.min(1,a*1.6);const n=q.v>19?9:q.v>11?7:5;for(const [k,cl] of [[1.16,'#0b0810'],[1,q.c],[.62,'#fff']]){ctx.fillStyle=cl;ctx.beginPath();for(let i=0;i<n*2;i++){const A=q.a+i*Math.PI/n,len=(i%2?.26+u*.1:(i===0?1.7:.8+((i*7+q.s*3|0)%5)*.11))*r*k*(i%2?1:.55+a*.45);ctx.lineTo(Math.cos(A)*len*(i%2?a:1),Math.sin(A)*len*(i%2?a:1))}ctx.closePath();ctx.fill()}ctx.restore();ctx.globalAlpha=1;L.push([sx(q.x),sy(q.y),(200+q.v*16)*z*a,q.c==='#fff'?'#ffe0c0':q.c,1])}
 for(const q of s.beams){const u=q.t/46,a=Math.min(1,(1-u)*1.8),l=lerpn(200,1500,Math.min(1,q.t/9)),w=(150*(1-u)+16)*Math.min(1,q.t/3);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a);for(const [k,cl,al] of [[1.35,'#0b0810',.4],[1,q.c,.85],[.45,'#fff',1]]){ctx.globalAlpha=al*a;ctx.fillStyle=cl;ctx.beginPath();ctx.moveTo(-60,-w*k*.5);ctx.quadraticCurveTo(l*.4,-w*k*.42,l*k*.8,0);ctx.quadraticCurveTo(l*.4,w*k*.42,-60,w*k*.5);ctx.fill()}ctx.restore();ctx.globalAlpha=1;L.push([sx(q.x),sy(q.y),700*z*a,q.c,1])}
 for(const q of thr)if(q.P.length>1){const a=Math.min(1,(q.l-q.t)/24);ctx.globalAlpha=a;ln('#0b0810',6,q.P);ln(q.c,3.2,q.P);ctx.globalAlpha=1}
 for(const w of s.words){const a=Math.min(1,w.l/16),k=1/z*(1+Math.max(0,w.l-48)*.08);ctx.save();ctx.translate(w.x,w.y);ctx.scale(k,k);ctx.globalAlpha=a;ctx.font=`italic 700 ${w.z}px ${SF}`;ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(8,5,12,.85)';ctx.strokeText(w.t,0,0);ctx.fillStyle=w.c;ctx.fillText(w.t,0,0);ctx.restore()}};
// ink in front of everybody
function inkFront(sx,sy,z){const s=V5.s,y0=V.ink();if(y0>1e8)return;const y=sy(y0),t=S.t;if(y>H+30)return;ctx.save();const G=ctx.createLinearGradient(0,y,0,Math.max(y+60,H));G.addColorStop(0,'rgba(16,10,30,.84)');G.addColorStop(.3,'rgba(8,5,16,.95)');G.addColorStop(1,'#04020a');ctx.fillStyle=G;ctx.beginPath();ctx.moveTo(-10,H+10);for(let X=-10;X<=W+10;X+=20)ctx.lineTo(X,y+Math.sin(X*.018/z+t*.05)*5*z+Math.sin(X*.041/z-t*.032)*3*z);ctx.lineTo(W+10,H+10);ctx.fill();ctx.lineCap='round';for(let i=0;i<4;i++){ctx.strokeStyle=`rgba(150,120,255,${.34-i*.07})`;ctx.lineWidth=2.4;ctx.beginPath();for(let X=-10;X<=W+10;X+=28)ctx.lineTo(X,y+i*17*z+Math.sin(X*.018/z+t*.05+i)*5*z+Math.sin(X*.041/z-t*.032+i*2)*3*z);ctx.stroke()}ctx.restore()}
const knot=(x,y,on,c)=>{for(const [k,w] of [['#0d0a14',8],[on?c:'#3d3340',4]]){ctx.strokeStyle=k;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-5,y-5);ctx.lineTo(x+5,y+5);ctx.moveTo(x+5,y-5);ctx.lineTo(x-5,y+5);ctx.stroke()}};
const mix5=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join(''),frC=v=>v<60?mix5('#fff3dc','#ffc56a',v/60):v<120?mix5('#ffc56a','#ff4a5e',(v-60)/60):'#ff2a4a';
function cards(s){const {F,sc,c}=s,n=F.length,tn=n>4,w=tn?146:226,g=tn?8:16,x0=W/2-(n*w+(n-1)*g)/2,y=H-78;F.forEach((f,i)=>{const x=x0+i*(w+g),cl=col(f),o=f.out||f.gone;ctx.save();if(o)ctx.globalAlpha=.42;f.frS=lerpn(f.frS||0,f.fr,.25);const jt=f.fr-f.frS>2?R(-2,2):0;tornBox(x,y,w,62,'rgba(12,8,18,.86)',f.slot*9+3);ctx.fillStyle=cl;ctx.fillRect(x+4,y+58,w-8,3);
  ctx.strokeStyle='#0d0a14';ctx.lineWidth=11;ctx.beginPath();ctx.arc(x+30,y+30,14,0,TAU);ctx.stroke();ctx.strokeStyle=cl;ctx.lineWidth=6;ctx.beginPath();ctx.arc(x+30,y+30,14,0,TAU);ctx.stroke();
  text(f.name,x+58,y+16,tn?13:15,cl,'left',SF,'700');if(f.gone)text('left',x+w-14,y+38,20,'#b9adbf','right',SF,'italic 600');else if(o)text('out',x+w-14,y+38,20,'#b9adbf','right',SF,'italic 600');else if(f.dead>0)text('…',x+w-14,y+34,26,'#b9adbf','right',SF,'700');else text(Math.round(f.frS)+'%',x+w-(tn?10:14)+jt,y+(tn?39:34)+jt,tn?19:34,frC(f.frS),'right',SF,'700');
  if((c.rules==='stocks'||c.rules==='teams')&&tn&&c.lives>3){knot(x+61,y+44,1,cl);text('× '+(sc.st[f.slot]||0),x+72,y+44,14,'#fff3dc','left',SF,'700')}else if(c.rules==='stocks'||c.rules==='teams')for(let k=0;k<c.lives;k++)knot(x+(tn?59:66)+k*(tn?Math.min(12,36/c.lives):20),y+(tn?44:40),k<(sc.st[f.slot]||0),cl);else{const T5=c.rules==='king'?c.pts:c.pts,v=sc.pts[f.slot]||0;if(c.arms==='prac'){}else if(c.rules==='first5'&&c.pts<6)for(let k=0;k<c.pts;k++)knot(x+(tn?60:66)+k*(tn?9:11),y+40,k<v,cl);else{ctx.fillStyle='#0d0a14';ctx.fillRect(x+58,y+36,tn?34:92,9);ctx.fillStyle=cl;ctx.fillRect(x+60,y+38,(tn?30:88)*Math.min(1,v/T5),5)}}
  if(f.loc&&!f.bot){const k=f.p.mend/V.FULL;ctx.strokeStyle=k>=.999?(S.t%12<6?'#fff':'#ff5468'):'#c4182e';ctx.lineWidth=3.4;ctx.lineCap='round';if(k>.02){ctx.beginPath();ctx.arc(x+30,y+30,22,-1.57,-1.57+TAU*Math.min(1,k));ctx.stroke()}}ctx.restore()})}
function marks(s,sx,sy){for(const f of s.F){if(!live5(f))continue;const [x,y]=pos(f),X=sx(x),Y=sy(y-46),m=34;if(X>-10&&X<W+10&&Y>-20&&Y<H-60)continue;const a=clamp(X,m,W-m),b=clamp(Y,m+20,H-120),an=Math.atan2(Y-b,X-a);ctx.save();ctx.translate(a,b);el('rgba(12,8,18,.9)',0,0,25);ctx.strokeStyle=col(f);ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,11,0,TAU);ctx.stroke();ctx.rotate(an);poly(ctx,[[23,-10],[38,0],[23,10]],col(f));ctx.restore();text(f.name,a,b+(b>H/2?-36:38),14,col(f),'center',SF,'700')}}
const big=(a,b,k,y=H*.36)=>{ctx.save();ctx.globalAlpha=k;ctx.shadowColor='#000';ctx.shadowBlur=18;text(a,W/2,y,64,'#fff8e8','center',SF,'700');if(b)text(b,W/2,y+52,22,'#f3ead8','center',SF,'italic 500');ctx.restore();ctx.strokeStyle='#e8293f';ctx.lineWidth=4;ctx.lineCap='round';ctx.globalAlpha=k;ctx.beginPath();ctx.moveTo(W/2-150*k,y+82);ctx.quadraticCurveTo(W/2,y+90,W/2+150*k,y+80);ctx.stroke();ctx.globalAlpha=1};
const nameT=(s,w)=>{const L=s.F.filter(f=>f.team===w);return L.map(f=>f.name).join(' and ')||'Nobody'};let WB=null;
V5.hud=(sx,sy)=>{const s=V5.s,{ph,pt,F,c,M,sc,said,pm,ck}=s,t=S.t,z=S.cam.z;if(!M)return;inkFront(sx,sy,z);if(ph!=='res'){if(!pm){marks(s,sx,sy);cards(s)}
  if(ph==='play'){const l=V.left();if(V.sd())text('Last thread',W/2,40,24,t%30<15?'#ff7a86':'#fff3dc','center',SF,'italic 700');else if(l>=0){const q=Math.ceil(l);ctx.save();ctx.shadowColor='#000';ctx.shadowBlur=8;text((q/60|0)+':'+String(q%60).padStart(2,'0'),W/2,38,l<=10?38:30,l<=10&&t%20<10?'#ff7a86':'#fff3dc','center',SF,'700');ctx.restore()}
   const w=V.windNow();if(M.id==='wind'){const n=w[2]?w[3]:w,a=Math.atan2(n[1],n[0]),bl=w[2]&&t%16<8;ctx.save();ctx.translate(W/2,78);ctx.rotate(a);ctx.globalAlpha=bl?.3:.9;poly(ctx,[[-20,-4],[6,-4],[6,-11],[22,0],[6,11],[6,4],[-20,4]],w[2]?'#ff9aa0':'#eaf4ff');ctx.restore()}}
  if(c.need>1)for(const f of F)if(F.find(q=>q.team===f.team)===f)for(let i=0;i<c.need;i++){const x=W/2+((f.team%2?1:-1)*(80+i*20+(f.team>1?90:0)));el('#0d0a14',x,38,8);el(i<(sc.win[f.team]||0)?col(f):'#3d3340',x,38,5)}
  if(ph==='wait')big(M.n,F.length>1?'Waiting for everybody':'',Math.min(1,pt/20));
  if(ph==='count'&&!pm){if(pt<78)big(c.need>1?'Round '+sc.rd:M.n,c.need>1?M.n:M.s,Math.min(1,pt/12,(78-pt)/10));else{const n=3-((pt-78)/30|0),u=((pt-78)%30)/30;if(n>0){ctx.save();ctx.translate(W/2,H*.38);ctx.scale(1.5-u*.5,1.5-u*.5);ctx.globalAlpha=1-u*u*.7;ctx.shadowColor='#000';ctx.shadowBlur=18;text(String(n),0,0,110,'#fff8e8','center',SF,'700');ctx.restore();ctx.globalAlpha=1}}}
  if(ph==='play'&&pt<46&&!pm)big('Go','',Math.min(1,(46-pt)/20));if(ph==='end'&&pt>14){const w=s.winT;big(w<0?'Nobody':nameT(s,w),w<0?'All of you at once. Again':c.need>1&&(sc.win[w]||0)<c.need?'takes the round':'wins',Math.min(1,(pt-14)/14))}
  if(said){const k=Math.min(1,said.t/12,(150-said.t)/20);if(k>0)big(said.a,said.b,k,H*.25)}
  if(pm){ctx.fillStyle='rgba(8,5,12,.8)';ctx.fillRect(0,0,W,H);text(c.solo?'Paused':'Threads',W/2,240,46,'#fff3dc','center',SF,'700');if(!c.solo)text('The others are still going',W/2,286,18,'#ff9aa0','center',SF,'italic 500');const PQ=V5.pauseL(),pz=PQ.length>2?40:54,py=PQ.length>2?300:350;PQ.forEach(([q],i)=>{const on=pm.i===i;text(q,W/2,py+i*pz,PQ.length>2?25:30,on?'#fff':'#9d92a6','center',SF,on?'700':'500');if(on)under(W/2-90,py+20+i*pz,180)});const K=[['@attack','fight, hold for the big one'],['@parry','guard, tap to parry, catch a wall'],['@tool',c.arms==='sky'?'throw your weapon':'grab somebody, or swing'],['@heal','full thread: mend, or cut loose'],['@swap','your own move, or throw what you hold']];K.forEach((q,i)=>hint(q,W/2-150,(PQ.length>2?560:480)+i*(PQ.length>2?28:34),'left','#d8cddf',16))}
  else if(c.solo&&ph==='count')hint(['@attack','fight','@parry','guard','@tool',c.arms==='sky'?'throw':'grab','@swap','your own move','@heal','full thread: cut loose'],W/2,84,'center','#e9dcc4',16)}
 else{ctx.fillStyle=`rgba(10,7,14,${Math.min(.9,pt/24)})`;ctx.fillRect(0,0,W,H);const w=s.winT,WF=F.filter(f=>f.team===w),wf=WF[0],k=Math.min(1,pt/30);ctx.globalAlpha=k;if(wf){if(!WB||WB.f!==wf){WB={f:wf,b:V.newB(wf.look)};}const b=WB.b;crew5Win(b,wf.look);b.update(0,0,1,{floor:0,wind:-.5});X.add(250,400,330,col(wf),.22);ctx.save();ctx.translate(250,560);ctx.scale(3.7,3.7);b.draw(ctx,{rim:'#ffe9c4'});ctx.restore()}
  const ARMS9={sky:1,drawer:1,fuse:1,big:1};text(w<0?'Nobody won that':WF.map(f=>f.name).join(' and ')+(WF.length>1?' win':' wins'),470,96,46,'#fff3dc','left',SF,'700');text(M.n+'  ·  '+V5.RULES.find(r=>r.id===(ARMS9[c.arms]?c.arms:c.rules)).n,472,142,19,'#ff9aa0','left',SF,'italic 600');
  const C5=[['Knockouts','ko'],['Falls','fall'],['Hits','hit'],['Fray dealt','dmg'],['Parries','par'],['Best run','best']];C5.forEach((q,i)=>text(q[0],640+i*98,196,15,'#b9adbf','center',SF,'600'));F.slice().sort((a,b)=>(b.team===w)-(a.team===w)||((s.stats[b.slot]||b.st5).ko-(s.stats[a.slot]||a.st5).ko)).forEach((f,i)=>{const rh=F.length>4?29:46,y=(rh<40?222:234)+i*rh,v=s.stats[f.slot]||f.st5;tornBox(464,y-rh*.41,770,rh*.82,f.team===w?'rgba(232,41,63,.2)':'rgba(255,255,255,.05)',i+5);text(f.name,480,y,rh<40?17:20,col(f),'left',SF,'700');C5.forEach((q,j)=>text(String(Math.round(v[q[1]]||0)),640+j*98,y,rh<40?17:20,'#fff3dc','center',SF,'600'))});
  V.OPT().forEach((q,i)=>{const on=s.sel===i,y=474+i*52;text(q,480+(on?8:0),y,28,on?'#fff':'#9d92a6','left',SF,on?'700':'500');if(on)under(480,y+20,q.length*13+16);let n=0;for(const f of F)if(s.votes[f.slot]===i)el(col(f),960+n++*22,y,7)});if(!V.ref())text('The host picks. Yours shows them what you want.',480,640,16,'#b9adbf','left',SF,'italic 500');hint(['@up','@down','choose'].concat(s.sel===1?['@left','@right','arena']:[],['@confirm','select']),480,H-40,'left');ctx.globalAlpha=1}
 if(S.fade>0){ctx.fillStyle=`rgba(4,3,8,${S.fade})`;ctx.fillRect(0,0,W,H)}};
// ---- on your own: a page to set up a fight with somebody who isn't there
const small=(M,x,y,k)=>{ctx.fillStyle='#0b0810';ctx.fillRect(x-4,y-4,44*k+8,24*k+8);ctx.fillStyle=mix5(REG[M.r].edge,REG[M.r].cap,.18);ctx.fillRect(x,y,44*k,24*k);ctx.fillStyle=REG[M.r].deep;for(const r of M.rock)ctx.fillRect(x+r[0]*k,y+r[1]*k,r[2]*k,r[3]*k);ctx.fillStyle=REG[M.r].cap;for(const r of M.rock)ctx.fillRect(x+r[0]*k,y+r[1]*k,r[2]*k,2);for(const r of M.pl)ctx.fillRect(x+r[0]*k,y+r[1]*k,r[2]*k,3);ctx.fillStyle='#e8293f';for(const r of M.spk||[])ctx.fillRect(x+r[0]*k,y+r[1]*k,r[2]*k,k);for(const [a,b] of M.rg||[])ln('#ffd7a0',2,[[x+a*k,y],[x+a*k,y+b*k]]);for(const [a,b] of M.lamp||[])el('#ffc56a',x+a*k,y+b*k,4);if(M.wheel){ctx.strokeStyle='#ffd7a0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x+M.wheel[0]*k,y+M.wheel[1]*k,M.wheel[2]*k,0,TAU);ctx.stroke()}};
V5.small=small;const PM=()=>V5.MAPS.filter(q=>!q.box),PG={map:0,rule:0,n:1,lv:2,it:1,i:0},ROW=[['Arena',()=>PM()[PG.map].n,d=>PG.map=(PG.map+d+PM().length)%PM().length],['Rules',()=>V5.RULES[PG.rule].n,d=>PG.rule=(PG.rule+d+V5.RULES.length)%V5.RULES.length],['Against',()=>PG.n+(PG.n>1?' of them':' of them').replace('1 of them','one'),d=>PG.n=(PG.n-1+d+7)%7+1],['How good',()=>['','Slow','Decent','Annoying'][PG.lv],d=>PG.lv=(PG.lv-1+d+3)%3+1],['Things to pick up',()=>PG.it?'On':'Off',()=>PG.it^=1],['Fight',()=>'',null]];
V5.pageStep=(m,ud,lr,cf,bk)=>{if(ud){PG.i=(PG.i+ud+6)%6;sfx('blip')}const r=ROW[PG.i];if((lr||cf)&&r[2]){r[2](lr||1);sfx('blip')}else if(cf){sfx('select');V5.start({map:PM()[PG.map].id,rules:V5.RULES[PG.rule].id,bots:V5.RULES[PG.rule].id==='teams'?Math.max(3,PG.n|1):PG.n,lv:PG.lv,items:!!PG.it,solo:1})}if(bk){m.vs=0;m.page=''}};
V5.pageDraw=m=>{const M=PM()[PG.map];text('Practice fight',130,116,50,'#fff3dc','left',SF,'700');text('Just you, and somebody who hits back.',132,162,19,'#ff9aa0','left',SF,'italic 500');ROW.forEach((r,i)=>{const on=PG.i===i,y=238+i*58;text(r[0],132+(on?8:0),y,27,on?'#fff':'#9d92a6','left',SF,on?'700':'500');text(i===2?(V5.RULES[PG.rule].id==='teams'?(PG.n>5?'Four, and three with you':PG.n>3?'Three, and two with you':'Two, and one with you'):['','One','Two','Three','Four','Five','Six','Seven'][PG.n]):r[1](),640,y,24,on?'#ffb056':'#9d92a6','right',SF,'600');if(on)under(132,y+20,508)});small(M,720,214,11);text(M.n,720,524,28,'#fff3dc','left',SF,'700');text(M.s,720,558,16.5,'#d8cddf','left',SF,'italic 500');text(V5.RULES[PG.rule].s,720,588,16.5,'#ffb98a','left',SF,'italic 500');hint(['@up','@down','choose','@left','@right','change','@confirm','select','@back','back'],132,H-46,'left')};
}
