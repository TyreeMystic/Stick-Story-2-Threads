// ================= what each of them is like to use. time it and it flows, hammer it and it doesn't. hold and let go. then what she learns with it, and what's tied on the end =================
{
const {X,Y,K5,F5,INKW}=SC5.H,Lz=SC5.L,{RED,HOTP,T5r}=SC5.kit,{MVK,TK,CT,hand,ST,AR,EASY,BD}=SC5.WK,MV=SC5.MV,k9=()=>S.sv.k9,R9=(a,b)=>a+Math.random()*(b-a),PALE='#ffe0e4';
const wk=()=>{const k=wepOf();return k.startsWith('kr_')?k.slice(3):''},on=()=>!!(S&&S.p&&S.kr&&SC5.world()&&!(SC5.X.bare&&SC5.X.bare())),bossy=e=>e.boss&&e.mb!=='lan9',hvy=e=>bossy(e)||!!(e.lt&&Lz.FT[e.lt].heavy);
const near=(x,y,r,f)=>{for(const e of S.en.slice())if(e.on&&e.hp>0&&!e.gon&&Math.hypot(e.x-x,e.y-e.h*.5-y)<r+e.w)f(e)},mid=e=>[e.x,e.y-e.h*.5],cut=(x,y,a,r=90)=>S.fx.push({k:'cut',x,y,a,l:10,m:10,vx:0,vy:0,g:0,r}),wave=(x,y,f,d)=>(S.wav||(S.wav=[])).push({x,y,f,l:26,d,c:'#ff8a8f',hit:new Set()});
// ---- how well she knows each of them. only hits that were timed count
const HOLD=30,AT={top9:10,five9:25,big9:50,more:90},EAT=[15,35,70],st=k=>{const a=k9().fw||(k9().fw={});return a[k]||(a[k]={x:0,e:0})},knows=(k,n)=>st(k).x>=AT[n],cap=k=>st(k).x>=AT.more?5:4;
// n: how many in a row. ch: how long it's been held
const F={n:0,at:-999,a:null,ch:0,hit:0,big:0,Q:[]};
// ---- on the end. d: how hard. w: how forgiving the timing is. h: what it does to whoever it hits, n is the swing
const heavy9=n=>/lash[34]|five|hold|big/.test(n),lift=(e,v,vx)=>{if(!hvy(e))MV.lift(e,v,vx)},later=(t,f)=>F.Q.push({t:-t,go:f});
const E9={
 hook:{n:'The Hook',d:.9,w:0,c:'#e8ecf4',say:'The big hits pick people up and bring them back to her',h:(e,n)=>{if(heavy9(n))lift(e,8.6,sg(S.p.x-e.x)*3.4)}},
 weight:{n:'The Weight',d:1.28,w:-3,c:'#8d949c',say:'Hits harder, and the big ones shake the floor. The timing’s tighter',h:(e,n)=>{if(!heavy9(n)||F.sh===F.a)return;F.sh=F.a;const x=e.x,y=e.y;puff(x,y-4,16,['#d9c8ee','#94828a'],5);ring(x,y-6,'#d9c8ee',120);punch(0,8);snd('rock',{v:.8,r:.8,x,y});near(x,y-30,110,o=>{if(o!==e)hurt9(o,1,'wave')})}},
 razor:{n:'The Razor',d:.82,w:0,c:'#ff5a6e',say:'They bleed. More, the better she’s flowing',h:e=>bleed5(e,1+(F.n>>1))},
 spring:{n:'The Spring',d:.92,w:1,c:'#ffd37a',say:'A timed hit gives her the dash and the jump back',h:()=>{if(F.n>0){S.p.dcd=0;S.p.ad=0;S.p.dj=true}}},
 thirst:{n:'The Leech',d:.86,w:0,c:'#b0304a',say:'Fills her ring faster while she’s flowing',h:()=>{S.p.mend=Math.min(MX(),S.p.mend+.5*F.n)}},
 split:{n:'The Splinter',d:.84,w:0,c:'#ffc3cc',say:'Whatever it hits, two more come out of the other side',h:(e,n)=>{if(/^s/.test(n))return;const [x,y]=mid(e),f=sg(x-S.p.x)||1;for(const s of [-1,1])arrow(x+f*(e.w+16),y,Math.atan2(s*.34,f),19,.45,'sp9')}},
 ember:{n:'The Ember',d:.85,w:0,c:'#ff9a3c',say:'It’s still hot. They burn',h:e=>ign5(e,150)},
 line:{n:'The Line',d:.9,w:0,c:'#cfd8e4',say:'There’s string on it. They come towards her',h:e=>{if(!hvy(e))e.vx=sg(S.p.x-e.x)*7}},
 frost:{n:'The Cold One',d:.88,w:0,c:'#9fe0ff',say:'Five hits and they freeze. Then break them',h:e=>{if(e.fz9>0)return;e.fc9=(S.t-(e.ft9||-999)>200?0:e.fc9||0)+1;e.ft9=S.t;if(e.fc9>=(bossy(e)?12:5)){e.fc9=0;MV.freeze(e,bossy(e)?30:80)}}},
 echo:{n:'The Echo',d:.8,w:0,c:'#c9b0ff',say:'Everything lands again, a moment later',h:(e,n,d)=>later(13,()=>{if(e.hp>0&&S.en.includes(e)){const [x,y]=mid(e);cut(x,y,R9(-.7,.7),70);ring(x,y,'#c9b0ff',44);snd('glass',{v:.25,r:1.5,x,y});hurt9(e,d*.45,'wave')}})}};
const WE={chain:['hook','weight','razor'],knife:['razor','spring','thirst'],bow:['split','ember','line'],daggers:['frost','razor','echo'],scythe:['thirst','ember','hook'],sword:['weight','echo','frost']};
const endOf=k=>{const L=WE[k],i=L&&k9()?st(k).e:0;return i>0&&st(k).x>=EAT[i-1]?E9[L[i-1]]:null};
let IN=0;const hurt9=(e,d,kind,kx=0,ku=0)=>{IN++;try{hitFoe(e,d,kx,ku,kind)}finally{IN--}};
const arrow=(x,y,a,v,d,n,big)=>S.karr.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,d,big,n,f:Math.cos(a)<0?-1:1,kx:big?6:2,ku:0,l:46,hit:new Set()});
// ---- the moves. NW: what they're called. each starts from one of hers, and does the rest itself
const NW={chain:{hold9:['The Crack','Hold, let go. It goes twice as far'],top9:['Spinning Top','A second strike in the air goes round and round'],five9:['Fifth Beat','One more on the end. It rolls along the floor both ways'],big9:['All the Way Round','Flowing, keep hold. Nobody gets near her']},
 knife:{hold9:['Straight Through','Hold, let go. She comes out behind them'],top9:['Off Their Heads','A second strike in the air. Land it and she can jump again'],five9:['Again and Again','One more on the end. It’s about nine, really'],big9:['Didn’t See It','Flowing, keep hold. Everyone close by, one after another']},
 bow:{hold9:['Long Draw','Hold, let go. It goes through all of them'],top9:['Out of the Air','A second strike in the air. Five, straight down'],five9:['Handful','One more on the end. She lets go of the lot'],big9:['Weather','Flowing, keep hold. It comes down on everybody']},
 daggers:{hold9:['There and Back','Hold, let go. She throws them, and they come home'],top9:['Drill','A second strike in the air. Faster, and it doesn’t stop'],five9:['Crossed','One more on the end. Both at once, twice'],big9:['Knives Out','Flowing, keep hold. They go round her and she carries on']},
 scythe:{hold9:['Let It Go','Hold, let go. It drags them back with it'],top9:['Over Again','A second strike in the air. Another turn, wider'],five9:['Up You Come','One more on the end. It takes them off the floor'],big9:['Harvest','Flowing, keep hold. One swing. Worse the more they’re hurt']},
 sword:{hold9:['Split the Floor','Hold, let go. It carries on without her'],top9:['Drop','A second strike in the air comes down harder'],five9:['Get Up','One more on the end. Everybody goes up'],big9:['Enough','Flowing, keep hold. Three times, and each one’s bigger']}};
const mk=(k,n,from,o)=>{MVK[k][n]={...MVK[k][from],re:null,fin:0,...o};if(TK[k][from])TK[k][n]=TK[k][from];if(k==='chain')CT[n]=CT[from]};
for(const n of ['hold9','top9','five9','big9'])MOVES[n]={...MOVES[n==='top9'?'airlash':'lash4']};
mk('chain','hold9','lash4',{d:3,r:104,ox:150,oy:-42,kx:7,ku:3});mk('chain','five9','lash4',{d:2.4,r:96,ox:50});
mk('chain','top9','airlash',{a:5,b:32,n:35,re:[10,15,20,25,30],d:.6,r:118,E:32});CT.top9=[[4,200],[8,500],[16,1010],[24,1520],[32,2010],[42,2060]];
{const L=[];for(let i=0;i<=8;i++)L.push([i*10,ST(EASY,{py:-13,lean:i&1?-4:6,tw:i&1?-34:34,fx:24,bx:-22}),[i&1?196:158,1,i&1?-50:40,.9]]);L.push([88,ST(EASY,{}),[46,.75,55,.7]]);mk('chain','big9','lash4',{c:'kr_chain_big9'});hand('chain','big9',{a:8,b:76,n:80,E:76,re:[16,24,32,40,48,56,64,72],d:.85,r:150,ox:0,oy:-50,kx:5,ku:2},L);CT.big9=[[6,230],[12,470],[76,2950],[88,3000]]}
mk('knife','hold9','lash4',{a:3,b:15,n:22,d:2.4,r:60,ox:10});mk('knife','top9','airlash',{d:.7});mk('knife','five9','lash3',{a:3,b:29,n:33,re:[6,9,12,15,18,21,24,27],d:.55,r:68,long:1});mk('knife','big9','lash4',{a:999,b:999,n:58,long:1});
mk('bow','hold9','lash4',{a:999,b:999});mk('bow','top9','airlash',{a:999,b:999});mk('bow','five9','lash4',{a:999,b:999});mk('bow','big9','lash4',{a:999,b:999,n:46,long:1});
mk('daggers','hold9','lash4',{a:999,b:999,n:24});mk('daggers','top9','airlash',{re:[5,7,9,11,13,15,17],d:.34,r:98});mk('daggers','five9','lash4',{re:[12,15,18],d:.75,r:78});mk('daggers','big9','lash4',{a:999,b:999,n:22});
mk('scythe','hold9','lash4',{a:999,b:999,n:30});mk('scythe','top9','airlash',{re:[11,17],d:1.05,r:132});mk('scythe','five9','lash3',{d:2,r:110});mk('scythe','big9','lash4',{d:.01,r:10});
mk('sword','hold9','lash4',{d:3.2});mk('sword','top9','airlash',{d:3});mk('sword','five9','lash3',{d:2.4,r:104});mk('sword','big9','lash4',{d:2.4,r:104});
const near1=(r,skip)=>S.en.filter(e=>e.on&&e.hp>0&&!e.gon&&!(skip&&skip.has(e))&&Math.hypot(e.x-S.p.x,e.y-e.h*.5-S.p.y+46)<r).sort((a,b)=>Math.abs(a.x-S.p.x)-Math.abs(b.x-S.p.x));
// what happens on which tick. u: how good it is
const DO={
 chain:{hold9(a,p,t){S.kr.xl=t<a.m.n-6?2:1.3;if(t===a.m.a){const x=p.x+p.f*200;ring(x,p.y-40,'#fff',90);punch(p.f*7,5);snd('whip',{v:1,r:.75});snd('w_chain_H',{v:1.1});puff(x,p.y-40,10,[RED,HOTP],5)}},five9(a,p,t){if(t===a.m.a+2)for(const f of [-1,1])wave(p.x+f*20,p.y,f,1.7);if(t===a.m.a+2){punch(0,9);snd('w_chain_H',{v:1,r:.8})}},
  big9(a,p,t){S.kr.xl=t<74?1.55:1.1;p.vx*=.8;if(p.g)p.vx+=moveX()*.8;if(t%8===0){snd('w_chain_S',{v:.7,r:.9+t*.004,gap:0});ring(p.x,p.y-50,RED,150)}if(t===74){punch(0,8);near(p.x,p.y-46,190,e=>lift(e,7,sg(e.x-p.x)*8))}}},
 knife:{hold9(a,p,t){if(t<14){p.vx=p.f*21;p.vy=Math.min(p.vy,0);p.inv=Math.max(p.inv,5);if(t%2)ghost()}else if(t===14){p.vx=p.f*3;p.f*=near1(240).some(e=>sg(e.x-p.x)===-p.f)?-1:1}if(t===2)snd('whoosh',{v:.9,r:1.3})},top9(a,p,t){if(a.hit.size&&!a.dj9){a.dj9=1;p.dj=true;p.ad=0;p.vy=-7;ring(p.x,p.y,'#fff',50)}},five9(a,p,t){if(t%3===0)cut(p.x+p.f*R9(40,80),p.y-R9(24,66),R9(-.5,.5),50);p.vx=p.f*1.6},
  big9(a,p,t){p.vx*=.7;p.inv=Math.max(p.inv,4);if(t%5===2&&t<48){const e=near1(330,a.s9||(a.s9=new Set()))[0]||(a.s9.clear(),near1(330)[0]);if(e){a.s9.add(e);const [x,y]=mid(e);p.f=sg(e.x-p.x)||p.f;ghost();cut(x,y,R9(-1,1),110);K9(p.x,p.y-46,x,y);snd('w_daggers_S',{v:.7,r:1.2+t*.01,gap:0,x,y});hurt9(e,1.15,'wave');b9(e,'big9',1.15)}}}},
 bow:{hold9(a,p,t){if(t===8){arrow(p.x+p.f*30,p.y-52,p.f>0?0:Math.PI,30,3.1,'hold9',1);S.karr[S.karr.length-1].l=60;shot(1.3,.7);p.vx=-p.f*7}},top9(a,p,t){if(t===6){for(let i=-2;i<3;i++)arrow(p.x,p.y-40,Math.PI/2-p.f*(.35+i*.17),24,.62,'top9');shot(1,1.1);p.vy=Math.min(p.vy,-7)}},five9(a,p,t){if(t===12){for(let i=-2;i<3;i++)arrow(p.x+p.f*26,p.y-52,(p.f>0?0:Math.PI)+i*.13,25,.75,'five9');shot(1.2,.85);p.vx=-p.f*5}},
  big9(a,p,t){p.vx*=.8;if(t===10){for(let i=-1;i<2;i++)arrow(p.x,p.y-70,-Math.PI/2+i*.12,28,.1,'sp9');shot(1.3,.7)}if(t===24)for(let i=0;i<18;i++)later(i*4,()=>{const L=near1(520),e=L[i%Math.max(1,L.length)],x=e?e.x+e.vx*8+R9(-16,16):S.p.x+R9(-260,260),y=(e?e.y:S.p.y)-300;let v=y;for(let q=0;q<8&&solidAt(x,v);q++)v+=36;arrow(x,v,Math.PI/2,26,.85,'big9');if(i%3===0)snd('w_bow_s',{v:.5,r:1.2,gap:0,x,y})})}},
 daggers:{hold9(a,p,t){if(t===9){snd('w_daggers_H',{v:1});for(const s of [0,1])F.Q.push({t:0,k:'daggers',x:p.x+p.f*24,y:p.y-52+s*18,f:p.f,s,hit:new Set(),up:thrown(17,16,.95)})}},five9(a,p,t){if(t===a.m.a||t===15){const x=p.x+p.f*54,y=p.y-46;cut(x,y,.8,130);cut(x,y,-.8,130);snd('w_daggers_S',{v:.8,r:1.1,gap:0})}},
  big9(a,p,t){if(t===8){snd('tri_ping',{v:.8,r:.8});for(let i=0;i<6;i++)F.Q.push({t:0,k:'daggers',i,up:orbit})}}},
 scythe:{hold9(a,p,t){if(t===17){snd('w_sword_H',{v:.7,r:1.4});F.Q.push({t:0,k:'scythe',x:p.x+p.f*40,y:p.y-46,f:p.f,s:0,hit:new Set(),drag:1,up:thrown(16,20,2)})}if(t>17){S.kr.on=0;S.kr.v=0}},top9(a,p,t){if(t===2)p.vy=Math.min(p.vy,-3)},five9(a,p,t){if(a.hit.size&&!a.l9){a.l9=1;for(const e of a.hit)lift(e,11,p.f*1.5);punch(0,7)}},
  big9(a,p,t){p.vx*=.8;if(t===a.m.a){const x=p.x,y=p.y-50;snd('w_sword_H',{v:1.3,r:.8});snd('whoosh',{v:1,r:.5});punch(p.f*8,8);S.white=2;ring(x,y,RED,250);ring(x,y,'#fff',210);for(let i=0;i<4;i++)cut(x+Math.cos(i*1.57)*130,y+Math.sin(i*1.57)*60,i*1.57+1.57,190);near(x,y,240,e=>{const d=2.6*(2-clamp(e.hp/(e.max||e.hp),0,1));hurt9(e,d,'lash4',sg(e.x-x)*-6,4);b9(e,'big9',d)})}}},
 sword:{hold9(a,p,t){if(t===a.m.E){const x=p.x+p.f*70;for(let i=0;i<3;i++)later(i*5,()=>wave(x+p.f*i*10,p.y,p.f,i?1:1.8));punch(p.f*5,11);snd('w_sword_H',{v:1.2,r:.8});snd('rock',{v:1,r:.6});puff(x,p.y-3,24,['#d9c8ee','#94828a',RED],7)}},top9(a,p,t){if(p.g&&!a.l9&&t>10){a.l9=1;for(const f of [-1,1])wave(p.x+f*30,p.y,f,1.4)}},five9(a,p,t){if(a.hit.size&&!a.l9){a.l9=1;for(const e of a.hit)lift(e,12.5,p.f*2);punch(0,10);snd('w_sword_H',{v:.9,r:1.2})}},
  big9(a,p,t){p.vx*=.7;p.inv=Math.max(p.inv,2);if(t===a.m.E){const i=a.i9=F.big;const r=130+i*60,x=p.x+p.f*50;punch(0,8+i*4);snd('w_sword_H',{v:1.2,r:.9-i*.13});snd('rock',{v:1,r:.8-i*.12});ring(x,p.y-6,RED,r);ring(x,p.y-6,'#fff',r*.7);puff(x,p.y-4,20+i*10,['#d9c8ee','#94828a',RED],6+i*2);near(x,p.y-40,r,e=>{hurt9(e,.8+i*.5,'lash4',sg(e.x-x)*5,6);b9(e,'big9',1);if(i===2)lift(e,10,sg(e.x-x)*5)})}if(t===a.m.E+5&&F.big<2){F.big++;p.atk=null;go('big9',1)}}}};
const K9=(x,y,u,v)=>F.Q.push({t:0,x,y,u,v,line:1}),shot=(v,r)=>{snd('w_bow_r',{v,r,gap:0});ring(S.p.x+S.p.f*24,S.p.y-52,RED,46);punch(-5*S.p.f,0)},b9=(e,n,d)=>{const o=endOf(wk());if(o&&e.hp>0)o.h(e,n,d)};
// out as far as it goes, then back to her hand. it cuts on the way out and again on the way home
const thrown=(v,n,d)=>q=>{const p=S.p,back=q.t>n;if(q.t===n+1)q.hit.clear();if(!back){const k=1-q.t/n*.8;if(solidAt(q.x+q.f*v*k,q.y))q.t=n;else q.x+=q.f*v*k}else{const dx=p.x-q.x,dy=p.y-48-q.y,D=Math.hypot(dx,dy)||1,w=Math.min(26,6+(q.t-n)*1.5);q.x+=dx/D*w;q.y+=dy/D*w;if(D<30||q.t>120){snd('chain',{v:.4,r:1.6});ring(p.x,p.y-48,RED,36);return true}}near(q.x,q.y,q.drag?56:26,e=>{if(q.drag&&back&&!hvy(e)&&q.hit.has(e))e.x=clamp(e.x+(p.x+q.f*60-e.x)*.12,e.A==null?-1e9:e.A,e.B==null?1e9:e.B);if(q.hit.has(e))return;q.hit.add(e);hurt9(e,d*(1+.1*F.n),'lash2',q.f*2);b9(e,'hold9',d);cut(...mid(e),R9(-.6,.6),70)});if(q.t%4===0)snd('swish',{v:.35,r:q.drag?.8:1.5,x:q.x,y:q.y})};
const orbit=q=>{const p=S.p,a=q.t*.16+q.i*TAU/6,r=Math.min(104,q.t*7)*(q.t>150?Math.max(0,1-(q.t-150)/14):1);q.x=p.x+Math.cos(a)*r;q.y=p.y-48+Math.sin(a)*r*.6;q.a=a+Math.PI/2;near(q.x,q.y,20,e=>{if(S.t-(e.ob9||-99)<9)return;e.ob9=S.t;hurt9(e,.55,'wave',sg(e.x-p.x)*2);b9(e,'orb',.55);snd('w_daggers_s',{v:.4,r:1.3,x:q.x,y:q.y})});return q.t>164||S.dead};
// ---- starting one
const go=(n,more)=>{const p=S.p,k=wk();WMC['kr_'+k+n]=MVK[k][n];if(p.atk)p.atk=null;p.combo=0;p.cw=46;if(n==='big9'&&!more)F.big=0;swing(n)};
{const s0=swing;swing=function(n){if(on()&&NW[wk()]&&k9()){const p=S.p,k=wk(),A=F.a;
  if(n==='lash1'&&A&&A.n==='lash4'&&F.n>=2&&knows(k,'five9')&&S.t-F.at<A.m.n+24){n='five9';p.combo=0}
  else if(n==='airlash'&&(p.airn||0)>=1&&!p.tp9&&knows(k,'top9')){n='top9';p.tp9=1}
  if(n.endsWith('9'))WMC['kr_'+k+n]=MVK[k][n];const r=s0.call(this,n);if(p.atk&&p.atk!==A){F.a=p.atk;F.at=S.t;F.hit=0;F.dn=0;F.k=k}return r}
 return s0.call(this,n)}}
// ---- a hit. the flow makes it harder, and the end of it does what it does
{const h0=hitFoe;hitFoe=function(e,d,kx,ku,kind){if(IN||!on()||!NW[wk()]||!/^(lash|airlash|hold9|top9|five9|big9)/.test(kind||''))return h0.call(this,e,d,kx,ku,kind);const k=wk(),o=endOf(k);d*=(1+.1*F.n)*(o?o.d:1)*(F.pf&&kind==='hold9'?1.35:1);
  if(!F.hit){F.hit=1;if(F.n>0){const q=st(k),was=q.x;q.x++;learn(k,was,q.x)}}F.lt=S.t;
  IN++;let r;try{r=h0.call(this,e,d,kx,ku,kind)}finally{IN--}if(o&&e.hp>0)o.h(e,kind,d);return r}}
{const h0=hurt;hurt=function(...q){const r=h0.apply(this,q);if(r&&r!=='parry'&&r!=='block'&&on()){F.n=0;F.ch=0}return r}}
const learn=(k,a,c)=>{const T=(n,d)=>{note(n,d);S.note.kr=1;S.note.long=1;snd('chimes',{v:.7});snd('tri_ping',{v:.6,r:.8});ring(S.p.x,S.p.y-46,RED,130);SC5.keep()};for(const n of ['top9','five9','big9'])if(a<AT[n]&&c>=AT[n])T(...NW[k][n]);EAT.forEach((v,i)=>{if(a<v&&c>=v){const o=E9[WE[k][i]];T(o.n,'For '+MV.NM[k][0].replace(/^The /,'the ').replace(/^Her /,'her ')+'. Tie it on in What you carry')}});if(a<AT.more&&c>=AT.more)T('Second Nature','She can flow for one longer')};
// ---- every tick
const free=p=>!S.talk&&!S.seq&&!S.dead&&!S.mode&&!p.stun&&!p.guard&&!p.dash&&!p.zip&&!p.th&&!p.bz9&&!p.dive&&!p.cling&&!p.glide;
{const c0=control;control=function(){if(!on()||!NW[wk()]||!k9()){F.n=F.ch=0;F.Q.length=0;return c0()}const p=S.p,k=wk(),A=F.a,o=endOf(k),u=S.t-F.at,N=A?A.m.n:0,w=5+(o?o.w:0)+(F.n?0:2);
  if(F.k!==k){F.k=k;F.ch=0}if(p.g)p.tp9=0;
  // the end of one swing is where the next one goes. too soon and it's gone
  if(A&&F.hit&&u===N-w&&free(p)){const h=p.b.j.aF[2];ring(h[0],h[1],PALE,24);snd('tri_ping',{v:.1,r:1.2+F.n*.14,gap:0})}
  if(pressed('attack')&&A&&!F.dn&&free(p)){if(u<N-w){if(u>2){F.dn=1;F.n=0}}else if(u<=N+9){F.dn=1;if(F.hit){F.n=Math.min(cap(k),F.n+1);const h=p.b.j.aF[2];ring(h[0],h[1],F.n>=4?RED:'#fff',34+F.n*8);snd('tri_ping',{v:.26,r:1+F.n*.12,gap:0});if(p.atk===A&&A.t>A.m.b)p.atk=null}}}
  if(F.n&&S.t-Math.max(F.lt||0,F.at)>130)F.n=0;
  // hold it, and let go
  const h9=held('attack')&&free(p)&&!(p.atk&&/9$/.test(p.atk.n))&&!(!p.g&&held('down'));if(h9){F.ch++;const j=p.b.j.aF[2];if(F.ch>10&&F.ch<HOLD&&S.t%3===0){const a=R9(0,TAU);puff(j[0]+Math.cos(a)*34,j[1]+Math.sin(a)*34,1,HOTP,1,{vx:-Math.cos(a)*3,vy:-Math.sin(a)*3,g:0})}if(F.ch===HOLD){ring(j[0],j[1],'#fff',56);snd('anvil',{v:.35,r:1.8});buzz(70,.2,.5)}if(F.ch===62&&F.n>=4&&knows(k,'big9')){F.ch=-999;S.white=2;ring(p.x,p.y-46,RED,170);snd('magic',{v:.8,r:.7});go('big9');F.n=0}}
  else{const c=F.ch;F.ch=0;if(c>=HOLD&&!held('attack')&&free(p)){F.pf=c<HOLD+13?1:0;if(F.pf){F.n=Math.min(cap(k),F.n+1);ring(p.x,p.y-46,'#fff',90);snd('tri_ping',{v:.5,r:1.5})}p.ab=0;go('hold9')}}
  if(!/hold9|big9/.test(p.atk?p.atk.n:''))S.kr.xl=lerpn(S.kr.xl||1,1,.2);
  const r=c0(),a=p.atk;if(a&&/9$/.test(a.n)&&DO[k][a.n])DO[k][a.n](a,p,a.t);
  for(const q of F.Q.splice(0)){q.t++;if(q.go){if(q.t>=0)q.go();else F.Q.push(q)}else if(q.line){if(q.t<9)F.Q.push(q)}else if(!q.up(q))F.Q.push(q)}return r}}
// ---- what's in the air, what's on the end of it, and how well she's doing
{const d0=wDraw;wDraw=function(L,sx,sy,z){d0(L,sx,sy,z);if(!on()||S.dead||!NW[wk()]||!k9())return;const g=ctx,p=S.p,k=wk(),o=endOf(k);
  for(const q of F.Q){if(q.go)continue;g.save();if(q.line){const a=1-q.t/9;g.globalAlpha=a;K5(g,RED,5*a+1,[[q.x,q.y],[q.u,q.v]]);K5(g,'#fff',1.6*a+.4,[[q.x,q.y],[q.u,q.v]])}else if(q.x!=null){g.translate(q.x,q.y);g.rotate(q.a!=null?q.a:q.t*(q.k==='scythe'?.55:.7)*q.f);const s=q.k==='scythe'?.92:1;g.scale(s,s);SC5.kit.wput(g,q.k);L.push([sx(q.x),sy(q.y),110*z*.7,RED,.6])}g.restore()}
  if(o&&S.kr.v>.4&&p.b.j){let h=p.b.j.aF[2];if(k==='chain'){const P=S.kr.rp;h=P[P.length-1]}g.save();g.globalAlpha=S.kr.v;g.translate(h[0],h[1]);if(k!=='chain'){g.rotate(Math.sin(S.t*.09)*.3-clamp(p.vx*.06,-.7,.7));K5(g,INKW,2.6,[[0,0],[0,9]]);g.translate(0,13)}const s=k==='chain'?6.4:4;F5(g,INKW,[[0,-s-2],[s+2,0],[0,s+2],[-s-2,0]]);F5(g,o.c,[[0,-s],[s,0],[0,s],[-s,0]]);g.restore()}}}
{const h0=hud;hud=function(...q){const r=h0(...q);if(!on()||!NW[wk()]||!k9()||S.mode||S.seq||S.talk)return r;if(!(F.n>0)&&!(F.ch>=10))return r;const g=ctx,c=cap(wk());g.save();for(let i=0;i<c;i++){const t=T5r(36+i*21,194,i<F.n?9+(F.n===c?Math.sin(S.t*.3+i):0):6);if(i<F.n){K5(g,'#12080e',5,t,1);F5(g,F.n>=4?RED:HOTP,t);K5(g,PALE,1.2,t,1)}else K5(g,'rgba(255,190,200,.4)',1.6,t,1)}g.restore();return r}}
// ---- the page
SC5.FW={F,st,NW,E9,WE,AT,EAT,go,endOf,next(k){const L=WE[k];if(!L)return;const q=st(k);let i=q.e;do i=(i+1)%4;while(i&&q.x<EAT[i-1]);q.e=i;snd('chain',{v:.6,r:1.2+i*.1});SC5.keep()},
 page(g,k){const N=NW[k];if(!N)return;const q=st(k),o=endOf(k);let y=112;for(const n of ['hold9','top9','five9','big9']){const ok=n==='hold9'||knows(k,n);text(ok?N[n][0]:'Not yet',64,y,18,ok?'#ffe0a8':'#7d6a75','left',SF,'italic 700');text(ok?N[n][1]:AT[n]-q.x+' more timed hits',64,y+20,15,ok?'#d9c6cd':'#7d6a75','left',SF,'500');y+=48}
  text('On the end',64,574,16,'#a48c98','left',SF,'500');text(o?o.n:'Nothing',150,574,21,o?o.c:'#c9b6bd','left',SF,'italic 700');const nx=EAT.findIndex(v=>q.x<v);text(o?o.say:nx===0?'She’ll find something. '+(EAT[0]-q.x)+' more timed hits':'Just the way it is',64,598,15,'#d9c6cd','left',SF,'500');WE[k].forEach((e,i)=>{const h=q.x>=EAT[i],x=72+i*26,s=q.e===i+1?9:6;F5(g,h?E9[e].c:'#3a2430',[[x,624-s],[x+s,624],[x,624+s],[x-s,624]])})}};
}
