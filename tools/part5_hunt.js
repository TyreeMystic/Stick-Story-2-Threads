// ================= hunts: one big thing in every place, and the marks it leaves =================
// what they are and how they look is in part5_hunt2.js. this is where they go, how they run, and what you get
const HUN=[],HUT=40,huS=()=>S.sv.hu||(S.sv.hu={}),huR=r=>{const h=huS();return h[r]||(h[r]={})},
 // where it walks about, in tiles: three rooms, and then the nest. (nothing lower than row 17 in the Undertow: that's under the ink)
 HUST=[[[55,15],[91,15],[152,15],[126,15]],[[-34,14],[-151,-19],[-52,-35],[-95,-36]],[[62,-106],[91,-106],[41,-50],[77,-32]],[[236,-17],[288,12],[225,24],[298,-45]],
  [[-90,70],[-127,98],[48,68],[20,102]],[[112,87],[187,44],[87,77],[260,88]],[[-92,-145],[-147,-96],[-35,-70],[-65,-91]],[[478,51],[485,111],[400,80],[420,105]],
  [[494,14],[380,8],[382,28],[437,7]],[[151,-88],[316,-92],[176,-138],[211,-88]],[[94,168],[80,199],[-12,198],[37,168]]];
FT.hunt={hp:100,w:60,h:120,ty:'boss',heavy:1,v:2,R:150};
const huClear=c=>c===0||c===2,huOk=()=>!!S&&!S.in&&!RU5&&!V5.on&&S.sv.ms&&S.sv.ms.c>=2&&!S.lair&&!S.hr&&!S.pan&&!S.cl7&&!S.fs7&&!S.mem&&!S.snk&&!S.chim&&!S.fir&&!S.thr&&!(N5.on&&N5.mode==='vs'),
 huNow=()=>N5.on&&N5.time?N5.time():Date.now(),huN=r=>{let n=0,t=(huS()[r]||{}).t|0;for(;t;t>>=1)n+=t&1;return n},huDone=(r,sv=S.sv)=>!!(sv.hu&&sv.hu[r]&&sv.hu[r].d);
// ---- the room it is in: how far it can walk each way before the floor or the roof stops it
const HUBD={};
function huRoom(r,i){const k=r+'_'+i;if(HUBD[k])return HUBD[k];const [cx,cy]=HUST[r][i],D=HUN[r]||{},need=D.clr||5,fl=(x,y)=>{for(const d of [0,-1,1,-2,2]){const c=at(x,y+d);if((c===1||c===2&&d>=0||c===4)&&huClear(at(x,y+d-1))){let q=1;for(let j=1;j<=need;j++)if(!huClear(at(x,y+d-j)))q=0;if(q)return y+d}}return null};
 let y0=null;for(let d=0;d<8&&y0==null;d++)for(const s of [0,d,-d])if(y0==null){const y=fl(cx,cy+s);if(y!=null)y0=y}if(y0==null)y0=cy;
 const go=s=>{let x=cx,y=y0,n=0;while(n<23){const q=fl(x+s,y);if(q==null)break;x+=s;y=q;n++}return x};const a=go(-1),b=go(1);let top=y0-1;while(top>y0-40&&huClear(at(cx,top)))top--;
 return HUBD[k]={r,i,x0:(a+.6)*T,x1:(b+.4)*T,x:(cx+.5)*T,y:y0*T,top:(top+1)*T,w:(b-a)*T}}
// the floor it would stand on: rock up to two steps higher than it is, but never a thin ledge above its feet
const huGf=(x,y,u=90,m=9)=>{const c=Math.floor(x/T);for(let r=Math.floor((y-u)/T),n=0;n<m;r++,n++){const k=at(c,r);if((k===1||k===4||k===7||k===8)||k===2&&r*T>=y-14)return r*T}return null},huF=(x,y)=>{const f=huGf(x,y);return f==null?y:f};
const huCl=(x,y,m=640)=>{let v=y-70;while(v>y-m&&!solidAt(x,v))v-=20;return solidAt(x,v)?(Math.floor(v/T)+1)*T:null};
// ---- the way from one room to another, through the holes a person could get through, away from the walls where there's room
const HUPT={};
function huPath(r,a,b){const k=r+'_'+a+'_'+b;if(HUPT[k])return HUPT[k];const A0=huRoom(r,a),B0=huRoom(r,b),D=HUN[r]||{},hc=D.fly?3:2,sx=Math.floor(A0.x/T),sy=Math.floor(A0.y/T)-hc,ex=Math.floor(B0.x/T),ey=Math.floor(B0.y/T)-hc,
  x0=Math.min(sx,ex)-70,x1=Math.max(sx,ex)+70,y0=Math.min(sy,ey)-60,y1=Math.max(sy,ey)+60,w=x1-x0+1,h=y1-y0+1,N=w*h,g=new Float32Array(N).fill(1e9),fr=new Int32Array(N).fill(-1),id=(x,y)=>(y-y0)*w+x-x0,free=(x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&huClear(at(x,y)),
  tight=(x,y)=>{let c=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(!huClear(at(x+i,y+j)))c++;return c?1+c*.45:free(x+2,y)&&free(x-2,y)?0:.5};
 const Q=[[]],push=(i,c)=>{const q=Math.round(c*2);(Q[q]||(Q[q]=[])).push(i)};const s=id(sx,sy),E=id(ex,ey);g[s]=0;push(s,0);
 out:for(let q=0;q<Q.length;q++)for(let n=0;Q[q]&&n<Q[q].length;n++){const i=Q[q][n],x=i%w+x0,y=(i/w|0)+y0;if(g[i]<q/2-1)continue;if(i===E)break out;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const X=x+dx,Y=y+dy;if(!free(X,Y)||dx&&dy&&(!free(X,y)||!free(x,Y)))continue;const j=id(X,Y),c=g[i]+(dx&&dy?1.41:1)+tight(X,Y);if(c<g[j]-.01){g[j]=c;fr[j]=i;push(j,c)}}}
 let P=[];if(fr[E]<0)P=[[A0.x,A0.y-hc*T],[B0.x,B0.y-hc*T]];else for(let i=E;i>=0;i=fr[i])P.unshift([(i%w+x0+.5)*T,((i/w|0)+y0+.5)*T]);
 // even steps, then the floor if there is one near, then the corners rubbed off
 const sm5=(L,n)=>{for(let q=0;q<n;q++)L=L.map((p,i)=>i&&i<L.length-1?[(L[i-1][0]+p[0]*2+L[i+1][0])/4,(L[i-1][1]+p[1]*2+L[i+1][1])/4]:p);return L},st=L=>{const o=[L[0]];let c=0;for(let i=1;i<L.length;i++){let [ax,ay]=L[i-1];const [bx,by]=L[i];let d=Math.hypot(bx-ax,by-ay);while(c+d>=20){const u=(20-c)/d;ax+=(bx-ax)*u;ay+=(by-ay)*u;o.push([ax,ay]);d=Math.hypot(bx-ax,by-ay);c=0}c+=d}o.push(L[L.length-1]);return o};
 P=st(sm5(P,3));const ft=P.map(([x,y])=>{const f=floorY(x,y,5);return D.fly?y+70:f!=null&&f-y<190?f:y+64});let F=P.map((p,i)=>[p[0],ft[i]]);F=sm5(F,5);F[0]=[A0.x,A0.y];F[F.length-1]=[B0.x,B0.y];
 F=st(F);F.gr=F.map(([x,y])=>{if(D.fly){const f=floorY(x,y-70,12);return f}const f=floorY(x,y-30,3);return f!=null&&Math.abs(f-y)<44?f:null});return HUPT[k]=F}
// where the marks are: along the ways it walks. any three of the five will do
const HUTS={};
function huSpots(r){if(HUTS[r])return HUTS[r];const o=[],add=(a,b,u)=>{const P=huPath(r,a,b),n=P.length;for(let d=0;d<n;d++)for(const s of [1,-1]){const i=Math.round(u*n)+d*s;if(i<6||i>n-6)continue;const f=P.gr[i];if(f==null||P.gr[i-3]!==f||P.gr[i+3]!==f||at(Math.floor(P[i][0]/T),Math.round(f/T)-1)!==0)continue;if(o.some(q=>Math.hypot(q.x-P[i][0],q.y-f)<340))continue;o.push({i:o.length,x:P[i][0],y:f,a,b,n:i,f:sg(P[Math.min(n-1,i+8)][0]-P[i][0])||1});return}};
 add(2,1,.12);add(2,1,.6);add(1,0,.1);add(1,0,.45);add(1,0,.8);return HUTS[r]=o}
// ---- making one
const HUHP=[100,104,106,112,118,120,122,126,130,132,140];
function huMake(r){const q=huR(r),D=HUN[r],st=q.h|0,tr=huN(r)>=3,i=st===2?3:st===1?1:tr?0:Math.floor(huNow()/150000)%3,m=huRoom(r,i),e=foe('hunt',m.x,D.fly?m.y-(D.up||150):m.y),k=N5.on&&N5.mode==='coop'?1+.5*Math.pow([...N5.pl.values()].filter(q=>!q.gone).length,.75):1;
 e.r=r;e.fly=1;e.w=D.w;e.h=D.h;e.max=Math.round(HUHP[r]*1.6*(1+.09*IK())*k);e.hp=e.max*[1,.6,.3][st];e.ph=st;e.st5=i;e.m='pace';e.s=0;e.k5=0;e.mv='';e.tn=0;e.po=0;e.f=1;e.ff=1;e.va=0;e.P={};e.Z={};e.t=0;e.hid=0;e.lx=e.x;e.ly=e.y;e.hu={ow:-1,ep:0,buf:[],me:0,dm:{},sent:0,rx:0,lh:-999};if(D.mk)D.mk(e);return e}
const huE=()=>S&&S.en.find(e=>e.k==='hunt'),huHN=e=>[.6,.3,0][e.ph],huTop=e=>e.max*[1,.6,.3][e.ph];
// ---- the owner decides. everybody else is shown it
const huPl=()=>{const o=S.dead||S.seq?[]:[{x:S.p.x,y:S.p.y,me:1,p:S.p}];if(N5.on&&N5.mode==='coop')for(const q of N5.pl.values())if(q.on&&!q.gone&&!q.dead&&!q.down)o.push({x:q.x,y:q.y,q});return o};
const huTg=e=>{let b=null,bd=1e9;for(const p of huPl()){const d=Math.hypot(p.x-e.x,(p.y-e.y)*1.2);if(d<bd){bd=d;b=p}}e.td=bd;return b};
const huSt=(e,m,s=0)=>{e.m=m;e.s=s;e.k5=0;e.hid=0;e.air=0};
const huSay=(a,b)=>{S.note=null;note(a,b);S.note.long=1};
function huThink(e){if(e.cd==null)e.cd=30;const D=HUN[e.r],q=huR(e.r),t=huTg(e),near=t&&e.td<(D.see||480),R0=huRoom(e.r,e.st5);e.R0=R0;e.s++;e.k5++;
 if(t){e.tx=t.x;e.ty=t.y}
 if(e.m==='pace'){if(near&&Math.abs(e.ty-e.y)<300&&e.s>30&&!S.ar){if(e.ph===0&&huN(e.r)<3){e.m='spook';e.s=0;return}huSt(e,'see');return}
  e.hp=Math.min(huTop(e),e.hp+.05);const u=e.s%420;if(!D.fly){const w=u<230&&R0.w>300;const dst=R0.x+Math.sin((e.t+e.r*90)*.0023)*Math.min(300,(R0.x1-R0.x0)*.32);e.wv=w&&Math.abs(dst-e.x)>30?sg(dst-e.x)*(D.wk||1.1):0;if(e.wv)e.f=sg(e.wv)}else e.wv=0;
  if(e.ph===0&&huN(e.r)<3&&e.td>1500){const i=Math.floor(huNow()/150000)%3;if(i!==e.st5)huRun(e,i,1)}return}
 if(e.m==='spook'){if(e.s>34){const i=(e.st5+1)%3;if(!(q.sp>2)){q.sp=(q.sp|0)+1}huRun(e,i,0)}return}
 if(e.m==='see'){if(e.s>(e.ph===2?58:66)){huSt(e,'idle',0);e.cd=20}return}
 if(e.m==='run'){huRunT(e);return}
 if(e.m==='die')return;
 if(!t||e.td>1500){e.lost=(e.lost|0)+1;if(e.lost>260){e.lost=0;huSt(e,'pace');return}}else e.lost=0;if(S.ar){huSt(e,'pace');return}
 if(e.m==='idle'){if(!t){e.wv=0;return}if(D.idle)D.idle(e,R0);else{e.f=e.tx>e.x?1:-1;const d=Math.abs(e.tx-e.x),k=D.kp||170;e.wv=d>k+50?e.f*(D.wk||1.1)*2.1:d<k-70?-e.f*(D.wk||1.1)*1.5:0}
  if(e.s>e.cd&&t&&e.td<1050){e.mv=huPick(e);e.last=e.mv;(e.us||(e.us={}))[e.mv]=(e.us[e.mv]|0)+1;e.tn++;huSt(e,'tell');e.wv=0;const M=D.mv[e.mv];if(M.on)M.on(e,R0)}return}
 if(e.m==='tell'){const M=D.mv[e.mv];if(M.aim!==0&&e.s<(M.tell*.7))e.f=e.tx>e.x?1:-1;if(e.s>=M.tell*[1,.92,.84][e.ph]){huSt(e,'act');e.k5=-1;e.ax=e.x;e.ay=e.y;e.gx=clamp(e.tx,R0.x0,R0.x1);e.gy=e.ty}return}
 if(e.m==='act'){const M=D.mv[e.mv];if(e.k5>=M.len){huSt(e,'rec');e.cd=M.rec||46}return}
 if(e.m==='rec'){e.wv=0;if(e.s>e.cd){huSt(e,'idle');e.cd=[34,24,14][e.ph]+(H0(e.tn,3,e.r)*26|0)}return}
 if(e.m==='knee'){e.wv=0;if(e.s>96){huSt(e,'idle');e.cd=16}return}
 if(e.m==='hurt'){e.wv=0;if(e.s>44)huRun(e,e.ph===0?1:3,0)}}
const huPick=e=>{const D=HUN[e.r],L=(e.ph===2?D.mvs.concat(D.fin,D.fin):D.mvs).filter(k=>!D.mv[k].ok||D.mv[k].ok(e)).map(k=>[k,(D.mv[k].w?D.mv[k].w(Math.abs(e.tx-e.x)):1)*(k===e.last?.12:1)/(1+((e.us||{})[k]|0)*1.4)]);if(e.ph===2&&!e.fn5){e.fn5=1;return D.fin}let r=H0(e.tn,Math.round(e.hp),e.r+40)*L.reduce((a,b)=>a+b[1],0);for(const q of L)if((r-=q[1])<=0)return q[0];return L[0][0]};
function huRun(e,to,slow){e.fr=e.st5;e.to=to;e.pu=0;e.slow=slow?1:0;huSt(e,'run');const P=huPath(e.r,e.fr,e.to);let b=0,bd=1e9;for(let i=0;i<Math.min(P.length,40);i++){const d=Math.hypot(P[i][0]-e.x,P[i][1]-e.y);if(d<bd){bd=d;b=i}}e.pu=b;e.rx=e.x-P[b][0];e.ry=e.y-P[b][1]}
function huRunT(e){const P=huPath(e.r,e.fr,e.to),n=P.length-1;let v=e.slow?2.2:clamp(11.5-(e.td-240)/70,4.6,11.5);if(!e.slow&&e.td>1100)v=Math.max(v,5.6);if(e.td>2300)v=26;v*=Math.min(1,e.s/16);e.pv=lerpn(e.pv||0,v,.12);e.pu=Math.min(n,e.pu+e.pv/20);const k=.9;e.rx=(e.rx||0)*k;e.ry=(e.ry||0)*k;
 const i=Math.floor(e.pu),u=e.pu-i,a=P[i],b=P[Math.min(n,i+1)];e.x=lerpn(a[0],b[0],u)+e.rx;e.y=lerpn(a[1],b[1],u)+e.ry;const c=P[Math.min(n,i+5)];if(Math.abs(c[0]-e.x)>14)e.f=sg(c[0]-e.x);
 if(e.pu>=n){e.st5=e.to;const q=huR(e.r);if(!(e.ph===0&&(e.to===2||huN(e.r)<3||e.hp>e.max*.601))){e.ph=e.to===3?2:1;q.h=Math.max(q.h|0,e.ph);e.hp=Math.min(e.hp,huTop(e));e.hp=Math.max(e.hp,huTop(e)*.9);saveGame()}huSt(e,'pace')}}
// ---- everything it does to the world and to me, on every screen
const huBx=(e,x0,x1,y0,y1,n=1,kx=7)=>{const p=S.p;if(S.dead||S.seq||e.hd5===e.tn&&S.t-(e.hdt||0)<40)return 0;const a=Math.min(x0,x1),b=Math.max(x0,x1);if(p.x>a-9&&p.x<b+9&&p.y>y0&&p.y-66<y1){const h=hurt(n,(sg(p.x-(a+b)/2)||e.f)*kx);if(h==='parry'){e.hdt=S.t;e.hd5=e.tn;ring((p.x+e.x)/2,p.y-50,'#fff',120);huHurt(e,0,14)}else if(h){e.hdt=S.t;e.hd5=e.tn}return h}return 0};
const huC=(e,x,y,r,n=1)=>{const p=S.p,X=clamp(x,p.x-10,p.x+10),Y=clamp(y,p.y-64,p.y-6);return Math.hypot(x-X,y-Y)<r?huBx(e,p.x-1,p.x+1,p.y-70,p.y+2,n):0};
const huShot=o=>{(S.hup||(S.hup=[])).push({t:0,l:200,r:15,d:0,...o})};
const huSnd=(e,k,v=1,r=1)=>snd(k,{v,r,x:e.x,y:e.y-60});
const huThud=(x,y,k=1,c)=>{const d=Math.hypot(x-S.p.x,y-S.p.y);if(d<900){punch(0,3+7*k*clamp(1-d/900,0,1),0,5*k);snd('soft',{v:.8*k,r:.5,x,y});snd('rock',{v:.4*k,r:.7,x,y})}puff(x,y-2,6+10*k|0,c||HUN[S.reg]&&HUN[S.reg].du||['#c4cfc6','#8ea39e'],3+3*k,{vy:-2})};
function huShots(){if(!S.hup)return;const p=S.p,a=p.atk;for(const q of S.hup){if(q.d>0){q.d--;continue}q.t++;q.l--;
  if(q.k==='spk'){q.u=q.l>24?Math.min(1,(q.u||0)+.26):Math.max(0,q.u-.07);if(q.t===1){snd('rock',{v:.5,x:q.x,y:q.y});puff(q.x,q.y,7,q.c,4,{vy:-3})}if(q.u>.5&&q.l>18&&Math.abs(p.x-q.x)<(q.w||20)&&p.y>q.y-(q.h||90)*q.u&&p.y<q.y+20)hurt(1,sg(p.x-q.x||1)*5);continue}
  if(q.k==='wave'){q.x+=q.vx;const f=floorY(q.x,q.y-50,4);if(f==null||solidAt(q.x,f-12)){q.l=0;puff(q.x,q.y,8,q.c,4,{vy:-3});continue}q.y=f;if(S.t%2===0)puff(q.x,q.y,2,q.c,3,{vy:-3});if(Math.abs(q.x-p.x)<20&&p.y>q.y-(q.h||34)&&p.y<q.y+16)hurt(1,sg(q.vx)*6);continue}
  if(q.k==='ring'){q.R+=q.v||6;const d=Math.hypot(p.x-q.x,p.y-46-q.y);if(Math.abs(d-q.R)<14&&!q.hit){if(p.dash>0)q.hit=1;else if(hurt(1,sg(p.x-q.x||1)*6))q.hit=1}if(q.R>(q.max||560))q.l=0;continue}
  if(q.k==='line'){if(q.t===q.w5){snd(q.sn||'tear',{v:.8,r:1.2,x:q.x,y:q.y});punch(2,5);const X=p.x-q.x,Y=p.y-46-q.y,al=X*Math.cos(q.a)+Y*Math.sin(q.a),ac=Math.abs(-X*Math.sin(q.a)+Y*Math.cos(q.a));if(Math.abs(al)<q.R&&ac<(q.th||28))hurt(1,sg(X||1)*4)}continue}
  if(q.k==='burn'){if(q.t%5===0&&q.l>14)S.fx.push({k:'d',x:q.x+R(-22,22),y:q.y-3,vx:R(-.3,.3),vy:R(-2.6,-1),l:20,m:20,c:q.c?q.c[S.t%q.c.length]:Math.random()<.5?'#ff8a30':'#ffd37a',s:R(3,6),g:-.03});if(q.l>20&&p.g&&Math.abs(p.x-q.x)<26&&Math.abs(p.y-q.y)<14)hurt(1,0);continue}
  q.vy=(q.vy||0)+(q.ay||0);q.vx+=q.ax||0;q.x+=q.vx||0;q.y+=q.vy;q.an=(q.an||0)+(q.va||0);const f=floorY(q.x,q.y-20,1);
  if(!q.th5&&(solidAt(q.x,q.y)||q.vy>0&&f!=null&&q.y>=f-4)){q.l=0;const y=f==null?q.y:f;puff(q.x,Math.min(q.y,y),9,q.c,4,{vy:-2});snd(q.sn||'glass',{v:.4,r:1.2,x:q.x,y:q.y});if(q.fire)huShot({k:'burn',x:q.x,y,l:150});if(q.brk)q.brk(q,y);continue}
  if(a&&!q.hard&&a.t>=a.m.a&&a.t<=a.m.b&&Math.hypot(q.x-p.x-p.f*a.m.ox,q.y-p.y-a.m.oy)<a.m.r+6){q.l=0;if(a.n==='lashD')pogo5();puff(q.x,q.y,10,q.c,4);snd('clang',{v:.4,r:1.4});p.mend=Math.min(MX(),p.mend+.5);continue}
  if(Math.hypot(q.x-p.x,q.y-p.y+44)<q.r+15){const h=hurt(1,sg(q.vx||p.x-q.x)*5);if(h&&!q.hard){q.l=0;puff(q.x,q.y,8,q.c,3)}}}
 S.hup=S.hup.filter(q=>q.l>0||q.d>0).slice(-90)}
// one tick of a thing's body: what the pose wants, how fast, and where the feet are
const huLerp=(e,To,k)=>{for(const i in To){const c=e.P[i];e.P[i]=c==null?To[i]:c+(To[i]-c)*k}};
// a weight on a spring. for everything that swings after the rest has stopped
const huSp=(e,k,to,st=.12,dm=.82)=>{const q=e.Z[k]||(e.Z[k]={x:to,v:0});q.v=(q.v+(to-q.x)*st)*dm;q.x+=q.v;return q.x};
function huAct(e){const D=HUN[e.r];
 if(e.m==='act'){const M=D.mv[e.mv];if(e.act5!==e.tn){e.act5=e.tn;e.dk=-1;e.ax=e.ax==null?e.x:e.ax;e.sd=1+e.tn*7+e.r*131}const to=Math.min(M.len,e.k5);let g=0;while(e.dk<to&&g++<14){e.dk++;M.go(e,e.dk,e.R0||huRoom(e.r,e.st5))}}
 if(e.m!==e.pm){const was=e.pm;e.pm=e.m;if(e.m==='see'){S.note=null;S.hucd={t:0,n:D.n,s:D.s,c:D.c};snd('gong',{v:.5,r:.8});huSnd(e,D.cry[0],.9,D.cry[1])}
  if(e.m==='tell'){const M=D.mv[e.mv];if(N5.on&&e.hu.ow!==N5.me&&M&&M.on)M.on(e,e.R0||huRoom(e.r,e.st5));huSnd(e,(D.mv[e.mv]||{}).sn||D.cry[0],.8,(D.mv[e.mv]||{}).sr||D.cry[1])}
  if(e.m==='spook'){huSnd(e,D.cry[0],.7,D.cry[1]*1.2);if(!S.note){note('It saw you first','It won’t get far without leaving something');}}
  if(e.m==='hurt'){S.stop=16;S.white=4;punch(9,16);huSnd(e,'rock',1,.5);huSnd(e,D.cry[0],1,D.cry[1]*.8);ring(e.x,e.y-e.h*.5,D.c,300);if(D.crk)D.crk(e);S.hup=[]}
  if(e.m==='run'&&was==='hurt'){S.note=null;note('It’s running',e.ph===0?'':'It’s going home')}
  if(e.m==='knee'){huSnd(e,'v_big',.9,1);ring(e.x,e.y-e.h*.5,'#fff',160);punch(6,10)}
  if(e.m==='die'){S.stop=30;S.white=7;punch(12,20);S.hup=[];huSnd(e,'boom',1,.6);huSnd(e,D.cry[0],1,D.cry[1]*.6);if(S.p.th&&S.p.th.t&&S.p.th.t.e===e)S.p.th.st='back'}}
 if(e.m==='run'&&!e.slow&&e.t%7===0){const f=floorY(e.x,e.y-20,4);puff(e.x-e.f*30,(f||e.y)-R(4,60),2,[D.bl||'#120d18',D.c],3,{g:.3})}
 if(e.m==='die'){if(e.s%9===0&&e.s<150)puff(e.x+R(-e.w,e.w),e.y-R(0,e.h),4,[D.c,'#fff','#d9b8ff'],2.4,{g:-.05});if(e.s===160&&!e.won){e.won=1;huWon(e)}if(e.s>210)e.dead=1}}
// ---- hitting it
function huHurt(e,d,po=0){const hu=e.hu;hu.lh=S.t;if(d>0){hu.me+=d;e.hp-=d}hu.po=(hu.po||0)+po+d;e.hit=6}
function huHit(e,d,kx,kind){if(e.part){e=e.part;d*=.7}if(S.ar||/pace|spook|die|hurt|see/.test(e.m)&&!(e.m==='pace'&&huN(e.r)>=3)||e.hid)return;const p=S.p;if(p.atk&&/lash|top|beat|slide|c5s/.test(kind||'')){if(e.la5===p.atk&&S.t-e.lat<5)return;e.la5=p.atk;e.lat=S.t}
 d*=1+S.sv.sharp*.2;if(has('Coffin Nail'))d*=1.15;if(has('Last Thread')&&p.hp===1)d*=1.8;if(has('Split Stitch')&&(S.nh=(S.nh||0)+1)%5===0)d*=2;if(e.m==='knee')d*=1.6;if(e.m==='run')d*=.5;
 huHurt(e,d,e.m==='rec'?d*.5:0);if(kind!=='bind')p.mend=Math.min(MX(),p.mend+(has('A Warm Plate')?1.9:1.2));huFx(e,d,kx)}
function huFx(e,d,kx,x,y){const p=S.p,D=HUN[e.r];x=x==null?clamp(p.x+sg(e.x-p.x)*34,e.x-e.w,e.x+e.w):x;y=y==null?clamp(p.y-50,e.y-e.h,e.y-20):y;e.hit=7;e.kx=(kx>=0?1:-1)*Math.min(1,.4+d*.2);S.fx.push({k:'cut',x,y,a:R(-.7,.7)+(kx>=0?0:Math.PI),l:8,m:8,vx:0,vy:0,g:0,r:50+d*12});for(let i=0;i<4+d*2;i++)S.fx.push({k:'chip',x,y,vx:R(-5,5)+sg(kx)*2,vy:R(-7,-1),g:.4,l:50,m:50,a:R(0,6),va:R(-.3,.3),s:R(2,6),c:D.ch[i%D.ch.length]});gore(x,y,.4+d*.08,4+d*2|0,sg(kx)||1,D.bl||'#120d18');snd(d>2?'hard':'hit',{v:.9,x,y});snd(D.ht||'wood',{v:.5,r:1,x,y});punch(d>2?6:4,d>2?8:4,kx*1.2)}
const hitFoe5u=hitFoe;hitFoe=function(e,d,kx,ku,kind){if(S&&S.p&&/^(lash|air|top|beat|slide|dive|c5s)/.test(kind||'')){if(!S.p.g&&huHas(8))d*=1.18;if(/lash4|beat/.test(kind)&&huHas(9))d*=1.3}if(e.k==='hunt'){if(S)huHit(e,d,kx,kind);return}return hitFoe5u(e,d,kx,ku,kind)};
const foes5u=foes;foes=function(){const L=S.en,H5=L.filter(e=>e.k==='hunt');if(!H5.length)return foes5u();S.en=L.filter(e=>e.k!=='hunt');const M=S.en;try{foes5u()}finally{if(S){S.en=S.en.concat(H5)}}};
// ---- what the owner does about how hurt it is
function huCheck(e){const hu=e.hu;if(hu.po>0){e.po+=hu.po;hu.po=0}if(e.po>0)e.po-=.03;if(/pace|spook|see|hurt|die/.test(e.m)){if(e.m==='pace'&&e.hp<huTop(e)-2&&huN(e.r)>=3)huSt(e,'idle'),e.cd=10;return}const th=e.max*huHN(e);
 if(e.m==='run'){e.hp=Math.max(e.hp,e.max*Math.max(.04,huHN(e)-.08));return}
 if(e.ph===2&&e.hp<=0){e.hp=.5;huSt(e,'die');return}if(e.ph<2&&e.hp<=th){e.hp=Math.max(e.hp,th-e.max*.02);e.po=0;huSt(e,'hurt');return}
 if(e.po>=58*(N5.on?1.4:1)&&e.m!=='knee'&&!(HUN[e.r].mv[e.mv]&&e.m==='act'&&HUN[e.r].mv[e.mv].arm)){e.po=0;huSt(e,'knee')}}
// ---- the bit where it moves, for things with feet
function huPhys(e){const D=HUN[e.r],R0=e.R0||huRoom(e.r,e.st5);if(e.m==='run')return;if(D.move){D.move(e,R0);return}if(e.m!=='act'){e.vx=lerpn(e.vx,e.wv||0,.1);e.x+=e.vx}e.x=clamp(e.x,R0.x0+e.w*.5,R0.x1-e.w*.5);if(!D.fly&&!e.air){let f=huGf(e.x,e.y);if(f==null||Math.abs(f-R0.y)>420)f=huF(e.x,R0.y);e.y=Math.abs(f-e.y)>90?f:lerpn(e.y,f,.22)}}
// ---- online. one of us runs it, says where it is, and the rest add up what they've done to it
const huNear=(x,y)=>Math.hypot(S.p.x-x,S.p.y-y)<2500;
function huNet(e){const hu=e.hu;if(!(N5.on&&N5.mode==='coop'&&N5.play)){hu.ow=N5.on?N5.me:-1;return true}const me=N5.me,now=N5.time(),fit=!S.dead&&!S.seq&&!S.mode&&!N5.dn&&!document.hidden;huIn();
 if(hu.me!==hu.sent){N5._out('_hh',[e.r,n5R(hu.me,100),n5R(hu.po||0,10),e.hu.life||0]);hu.sent=hu.me;if(hu.ow!==me)hu.po=0}
 const alone=![...N5.pl.values()].some(q=>q.on&&!q.gone&&Math.hypot(q.x-e.x,q.y-e.y)<2600);
 const far=Math.hypot(e.x-S.p.x,e.y-S.p.y)>2300;if(hu.ow===me){if((!fit||far)&&!alone){if(!hu.off){hu.off=1;N5._out('_ho',[e.r,hu.ep])}hu.ow=-1;hu.rx=S.t+25;return false}hu.off=0}else if(S.t-hu.rx>30+me*8&&(fit&&!far||alone)&&(e.td==null||e.td<2600)){hu.ow=me;hu.ep++;hu.off=0}
 return hu.ow===me}
function huOut(e){if(S.t%3||!N5.on)return;const o=[e.r,e.hu.ep,Math.round(N5.time()),n5R(e.x,10),n5R(e.y,10),e.f,e.m,e.mv,e.s,e.k5,e.ph,n5R(e.hp,100),e.st5,e.tn,n5R(e.gx||0,1),n5R(e.gy||0,1),n5R(e.tx||0,1),n5R(e.ty||0,1),n5R(e.va||0,100),n5R(e.pu||0,10),e.fr|0,e.to|0,n5R(e.ax||0,1),n5R(e.ay||0,1),e.max,e.slow|0,[0,1,2,3,4,5,6,7].map(i=>n5R(e.hu.dm[i]||0,100))];N5._out('_hu',o,null,1)}
function huIn(){if(!N5._msg||N5._msg._hu)return;const E=r=>{const e=huE();return e&&e.r===r?e:null},ok=d=>S&&Array.isArray(d)&&Number.isInteger(d[0])&&d[0]>=0&&d[0]<11;
 N5._msg._hu=(d,f)=>{if(!ok(d)||d.length<26||!d.slice(1,6).every(v=>typeof v==='number'&&isFinite(v))||!/^(pace|spook|see|idle|tell|act|rec|knee|hurt|run|die)$/.test(d[6]))return;S.huh={r:d[0],t:S.t,x:d[3],y:d[4],m:d[6]};const D=HUN[d[0]],e=E(d[0]);if(!e||d[7]&&!Object.prototype.hasOwnProperty.call(D.mv,d[7]))return;const hu=e.hu;if(d[1]<hu.ep||d[1]===hu.ep&&hu.ow>=0&&hu.ow!==f&&hu.ow<f)return;if(hu.ow!==f){hu.ow=f;hu.buf=[]}hu.ep=d[1];hu.rx=S.t;hu.dl=lerpn(hu.dl==null?N5.time()-d[2]+70:hu.dl,Math.max(50,N5.time()-d[2]+70),.05);hu.buf.push(d);if(hu.buf.length>20)hu.buf.shift()};
 N5._msg._hh=(d,f)=>{if(!ok(d)||typeof d[1]!=='number'||!isFinite(d[1]))return;const e=E(d[0]);if(!e)return;const hu=e.hu,was=hu.dm[f]||0,dl=clamp(d[1]-was,0,200);hu.dm[f]=d[1];if(!dl&&!(d[2]>0))return;if(hu.ow===N5.me){e.hp-=dl;hu.po=(hu.po||0)+clamp(+d[2]||0,0,60)}if(dl&&Math.hypot(e.x-S.p.x,e.y-S.p.y)<900)huFx(e,Math.min(3,dl),1,e.x+R(-30,30),e.y-e.h*.5)};
 N5._msg._ho=(d,f)=>{if(!ok(d))return;const e=E(d[0]);if(e&&e.hu.ow===f){e.hu.ow=-1;e.hu.rx=S.t-26}}}
function huGhost(e){const hu=e.hu,B=hu.buf;if(!B.length)return;const now=N5.time()-hu.dl;while(B.length>2&&B[1][2]<=now)B.shift();const a=B[0],b=B[1],u=b?clamp((now-a[2])/Math.max(1,b[2]-a[2]),0,1):0,far=b&&Math.hypot(b[3]-a[3],b[4]-a[4])>260,age=clamp(Math.round((now-a[2])/16.667),0,12),X=b&&!far?lerpn(a[3],b[3],u):a[3],Y=b&&!far?lerpn(a[4],b[4],u):a[4];
 const px=e.x,py=e.y;if(Math.hypot(X-e.x,Y-e.y)>300){e.x=X;e.y=Y}else{e.x=lerpn(e.x,X,.55);e.y=lerpn(e.y,Y,.55)}e.vx=e.x-px;e.vy=e.y-py;e.f=a[5]<0?-1:1;if(e.m!==a[6]||e.tn!==a[13]){e.k5=0}e.m=a[6];e.mv=a[7];e.s=a[8]+age;e.k5=a[9]+age;e.ph=clamp(a[10]|0,0,2);{const k=B[B.length-1],ak=Array.isArray(k[26])&&+k[26][N5.me]||0;e.hp=k[11]-clamp(hu.me-ak,0,80)}e.st5=clamp(a[12]|0,0,3);e.tn=a[13];e.gx=a[14];e.gy=a[15];e.tx=a[16];e.ty=a[17];e.va=a[18];e.pu=a[19];e.fr=clamp(a[20]|0,0,3);e.to=clamp(a[21]|0,0,3);e.ax=a[22];e.ay=a[23];e.max=a[24];e.slow=a[25];e.R0=huRoom(e.r,e.st5)}
// ---- finding the marks
function huTracks(r){const q=huR(r),p=S.p;if(q.d||q.h||huN(r)>=3||!p.g||S.seq||S.talk)return;for(const o of huSpots(r))if(!(q.t>>o.i&1)&&Math.hypot(o.x-p.x,o.y-p.y)<64){q.t=(q.t|0)|1<<o.i;const n=huN(r),D=HUN[r];snd('scrape',{v:.5,r:.7});huFar(D,.7);puff(o.x,o.y,12,[D.c,'#fff'],3,{vy:-2,g:-.01});ring(o.x,o.y-6,D.c,70);S.note=null;note(D.tk[n-1][0],D.tk[n-1][1]);S.note.long=1;saveGame();return}}
const huFar=(D,v)=>{for(const [k,r] of D.far)snd(k,{v:v*.55,r,lp:900})};
function huListen(e,r){if(S.t%60||S.seq||S.talk)return;if(huDone(r))return;S.huQ=(S.huQ||0)-1;if(S.huQ>0)return;S.huQ=14+(Math.random()*12|0);const x=e?e.x:huRoom(r,0).x,y=e?e.y:huRoom(r,0).y,d=Math.hypot(x-S.p.x,y-S.p.y);if(d>650&&!(e&&/idle|act|tell|rec/.test(e.m)))huFar(HUN[r],clamp(1.1-d/9000,.3,.9))}
// ---- when it's over
const HURW=[['Return Ticket','Spikes and long drops cost you nothing, once every half a minute'],['Shed Antler','Land from high up and whatever’s near you feels it'],['Clothes Peg','You jump a bit higher'],['The Scarf Slingshot','On a ring, hold down and pull back. Let go'],['Furnace Door','Go twenty seconds without a scratch and the next hit does nothing'],['Curtain Hook','Dash through a hit and it fills your thread a little'],['Somebody’s Lamp','Mending takes a little less thread'],['The Short Hand','When you’re hurt, everything else slows down for a second'],['Brass Ring','What you do in the air hurts more'],['Bookmark','The last hit of a combo is a lot harder'],['Wishbone','Every twelfth thing you beat gives you a stitch back']],huHas=i=>!(S&&S.kr&&i!==2)&&!!(S&&S.sv.hu&&S.sv.hu[i]&&S.sv.hu[i].d);
function huWon(e){const D=HUN[e.r],q=huR(e.r),sv=S.sv,rw=HURW[e.r],first=!q.pd;q.d=1;q.h=2;sv.ink+=0;S.white=5;snd('chimes',{v:.8});snd('magic',{v:.6,r:.8});dropInk(e.x,e.y-60,26);sv.ink+=D.ink;S.inkT=30;S.p.hp=Math.min(sv.max,S.p.hp+3);huSay(rw[0],rw[1]);(S.noteQ||(S.noteQ=[])).push([90,()=>{note(D.n,D.ink+' ink. '+Object.values(sv.hu).filter(h=>h&&h.d).length+' of 11');S.note.long=1}]);if(D.bye)(S.noteQ).push([60,()=>{if(!S.talk&&!S.seq&&!S.en.some(e=>e.on&&e.hp>0&&Math.abs(e.x-S.p.x)<400))say(D.bye)}]);ring(e.x,e.y-60,'#fff',260);ring(e.x,e.y-60,D.c,180);saveGame()}
// ---- every tick
function huTick(){if(!S||!S.p)return;huIn();huShots();const old=huE();if(!huOk()){if(old)S.en=S.en.filter(e=>e.k!=='hunt'),S.hup=[];S.huf=0;return}
 let r=S.reg;if(old&&(old.m==='run'||old.m==='die'))r=old.r;if(!HUN[r]||huDone(r)&&!old){if(old)S.en=S.en.filter(e=>e.k!=='hunt');S.huf=0;return}
 let e=old;if(e&&e.r!==r&&!(Math.hypot(e.x-S.p.x,e.y-S.p.y)<1300&&!/pace/.test(e.m))){S.en=S.en.filter(q=>q.k!=='hunt');e=null}if(!e){e=huMake(r);S.en.push(e)}else if(!S.en.includes(e))S.en.push(e);
 if(huDone(e.r)&&e.m!=='die'&&!e.won){if(e.hu.me>0||e.td<1600)huSt(e,'die',90);else e.dead=1}if(e.dead){S.en=S.en.filter(q=>q.k!=='hunt');return}
 huTracks(e.r);const mine=huNet(e);e.t++;if(e.hit>0)e.hit--;e.stun=0;
 if(S.dead===1&&e.hu.ow<0||mine&&S.dead&&![...N5.pl.values()].some(q=>q.on&&!q.gone&&!q.dead&&!q.down)){if(!/pace|run|die/.test(e.m)){huSt(e,'pace')}if(e.m!=='run')e.hp=huTop(e)}
 const px=e.x,py=e.y;if(mine){huThink(e);huPhys(e)}else huGhost(e);if(!isFinite(e.x+e.y)){const q=huRoom(e.r,e.st5);e.x=q.x;e.y=HUN[e.r].fly?q.y-150:q.y;e.vx=e.vy=0}const D=HUN[e.r];huTg(e);
 if(mine)huCheck(e);
 if(/see|idle|tell|act/.test(e.m)&&S.t%20===0&&e.td<900&&!S.ar)for(const o of S.en)if(o.on&&o.hp>0&&!o.boss&&!o.el&&!o.ad&&o.k!=='hunt'&&(!N5.on||N5.mine(o))&&Math.hypot(o.x-e.x,o.y-e.y)<760){o.hp=0;puff(o.x,o.y-o.h*.5,14,['#120d18','#5a4a5e'],4,{vy:-2});if(!S.huSc){S.huSc=1;note('Everybody else has cleared off','Which tells you something')}} // the small ones don't stay to watch
 const nr=Math.hypot(e.x-S.p.x,e.y-S.p.y)<1700;e.on=nr;e.lx=px;e.ly=py;
 if(nr||e.m==='act'){huAct(e);if(e.m==='act'&&mine&&!D.own&&D.fly!==1&&!e.air){const f=huF(e.x,e.y);if(Math.abs(f-e.y)<90)e.y=lerpn(e.y,f,.3)}
  const tgf=e.f;e.ff+=(tgf-e.ff)*.18;if(Math.abs(e.ff-tgf)<.02)e.ff=tgf;e.dx=e.x-px;e.dy=e.y-py;if(Math.hypot(e.dx,e.dy)>200)e.dx=e.dy=0;D.tick(e)}
 if(mine)huOut(e);huListen(e,e.r);
 const F=/idle|tell|act|rec|knee|see|hurt|die/.test(e.m)&&e.td<1100;S.huf=lerpn(S.huf||0,F?1:e.m==='run'&&e.td<1300&&!e.slow?.6:0,.04)}
const huCam=(tx,ty,tz)=>{const e=huE(),k=S.huf||0;if(!e||k<.03||S.talk||S.seq)return [tx,ty,tz];const D=HUN[e.r],X=lerpn(S.p.x+S.p.f*40,e.x,.34),Y=lerpn(S.p.y-120,e.y-e.h*.5,.24)-20;return [lerpn(tx,clamp(X,S.p.x-300,S.p.x+300),k),lerpn(ty,clamp(Y,S.p.y-260,S.p.y+110),k),lerpn(tz,D.zm||1.1,k)]};
// ---- what each of them leaves you with. small things, always on
const huTicket=()=>{if(!huHas(0)||S.huT0>S.t)return false;S.huT0=S.t+1800;snd('bell',{v:.7,r:1.3});ring(S.p.x,S.p.y-40,'#ffcf7a',70);if(!S.note)note('Return Ticket','On the house');return true};
const hurt5u=hurt;hurt=function(n,kx,force,...a){const p=S&&S.p;if(!p)return hurt5u(n,kx,force,...a);if(!force&&huHas(4)&&!p.guard&&!(p.inv>0)&&!S.dead&&S.t-(S.huL||0)>1200){S.huL=S.t;p.inv=46;p.vx=(kx||0)*.6;snd('clang',{v:1,r:.6});snd('gong',{v:.4,r:1.2});ring(p.x,p.y-46,'#ff9a4a',110);puff(p.x,p.y-46,16,['#5a5d68','#ff8a30'],5);punch(4,8);return 'block'}
 if(huHas(5)&&p.inv>0&&p.dash>0&&!force){const k=S.t-(13-p.dash);if(Math.abs((S.huC||0)-k)>6){S.huC=k;p.mend=Math.min(MX(),p.mend+2.4);ring(p.x,p.y-46,'#ff6a78',70);snd('cloth',{v:.7,r:1.5})}}
 const h=p.hp,r=hurt5u(n,kx,force,...a);if(S&&S.p.hp<h){S.huL=S.t;if(huHas(7)&&S.p.hp>0&&!(S.slowT>0)){S.slowT=56;snd('clock',{v:.8,r:.6})}}return r};
const die5u=die;die=function(e,kx){die5u(e,kx);if(S&&huHas(10)&&!e.boss){S.huK=(S.huK||0)+1;if(S.huK>=12){S.huK=0;const p=S.p;if(p.hp<HM()){p.hp=Math.min(HM(),p.hp+1);p.b.heal();snd('magic',{v:.5,r:1.4});snd('bone',{v:.5,r:1.4});ring(p.x,p.y-46,'#ff8a98',80)}}}};
function huPerks(){const p=S.p;if(huHas(1)){if(p.g&&!S.hug&&S.huvy>12.5&&!p.dive&&!S.seq){snd('soft',{v:.9,r:.6});snd('bone',{v:.6,r:.8});punch(3,8,0,6);ring(p.x,p.y-6,'#d9bf95',130);puff(p.x,p.y,18,['#d9bf95','#94714a','#6fa03a'],5,{vy:-3});near10(p.x,p.y-30,120,e=>hitFoe(e,2.2,sg(e.x-p.x||1)*7,6,'land5'))}S.hug=p.g;if(!p.g)S.huvy=p.vy}}
// ---- the scarf slingshot. hang on a ring, pull back, let go
const SGM=190,sgV=l=>7+16*Math.min(1,l/SGM),SGG=.46,sgWk=(x,y)=>{for(const c of SEC)if(c.kind==='weak'&&!S.sv.got['weak_'+c.id]&&Math.abs((c.gx+1)*T-x)<74&&y>(c.y-1)*T&&y<(c.y+c.h+1)*T)return c;return null};
function sgSim(x,y,vx,vy){const o=[];for(let i=0;i<110;i++){vy+=SGG;x+=vx;y+=vy;if(solidAt(x,y-30)&&at(Math.floor(x/T),Math.floor((y-30)/T))!==7||vy>0&&solidAt(x,y))break;if(i%4===3)o.push([x,y-42])}return o}
function huSling(){const p=S.p,b=p.b,t=p.th;
 if(p.fl5){const q=p.fl5;q.n++;if(p.stun>0||S.dead){p.fl5=null;return false}if(p.inv<4)p.inv=4;if(p.dcd>0)p.dcd--;p.vy=q.vy=Math.min(19,q.vy+SGG);p.vx=q.vx;p.ad=0;p.dj=true;p.coy=0;p.cling=0;
  const wk=sgWk(p.x+sg(q.vx)*30,p.y-40);if(wk){openWeak(wk);S.stop=Math.max(S.stop,8);q.vx*=.86}for(const [dx,dy] of [[sg(q.vx)*22,-30],[0,-86],[0,14]]){const c=Math.floor((p.x+dx)/T),r=Math.floor((p.y+dy)/T);if(at(c,r)===4&&Math.hypot(q.vx,q.vy)>9){crack(c,r);q.vy*=.9}}
  const X=p.x,Y=p.y;move(p,10,58,false,true);near10(p.x,p.y-44,46,e=>{if(q.hit.has(e))return;q.hit.add(e);hitFoe(e,3+Math.hypot(q.vx,q.vy)*.16,sg(q.vx||1)*9,7,'sling5');arm5(e,2);S.stop=Math.max(S.stop,6);punch(6,11);ring(e.x,e.y-e.h*.5,'#ff5a6e',90)});for(const o of S.near||[])if(o.k==='pot'&&!S.sv.got[o.id]&&!o.brk&&Math.hypot(o.x-p.x,o.y-p.y+20)<54)smash(o);
  if(q.n%2===0){S.fx.push({k:'d',x:p.x-q.vx*.6,y:p.y-44,vx:0,vy:0,l:20,m:20,c:q.n%4?'#ff5a6e':'#ffd0c8',s:4.6,g:0})}b.play(q.n<16?'zip':'air');b.tilt=0;b.vy=q.vy;p.f=q.vx>=0?1:-1;b.update(p.x,p.y,p.f,{air:!p.g,floor:p.g?p.y:1e6,wind:-p.f*2.2,gale:1.6});tether();
  const go=p.g||p.wall||q.n>10&&(pressed('jump')||pressed('dash')||pressed('attack')||pressed('tool'))||q.n>150||q.vy<-1&&Math.abs(p.y-Y)<.5;if(go){p.fl5=null;p.vx=clamp(p.g?q.vx*.6:p.wall?-sg(q.vx)*3:q.vx,-MOM,MOM);if(p.wall){punch(5,9);snd('soft',{v:.9,r:.7});puff(p.x+sg(q.vx)*10,p.y-40,14,['#c4cfc6','#8ea39e'],5)}if(p.g){b.land(q.vy);puff(p.x,p.y,16,['#c4cfc6','#8ea39e'],5,{vy:-1})}else momOn(p,2);if(pressed('jump')||pressed('dash')||pressed('attack')||pressed('tool'))return false}return true}
 const on=t&&t.st==='on'&&t.t.k==='ring'&&huHas(3)&&!S.pan&&!t.t.r&&!p.zip&&!p.stun&&!p.atk&&!S.talk&&!S.seq&&!S.dead;if(!on){p.sg5=null;return false}
 let q=p.sg5;if(!q){if(!held('tool')||!held('down')){p.sgw=0;return false}p.sgw=(p.sgw||0)+1;if(p.sgw<5)return false;const a=Math.atan2(p.y-48-t.y,p.x-t.x);q=p.sg5={n:0,l:Math.min(130,Math.hypot(p.x-t.x,p.y-48-t.y)),a:clamp(a<-1.57?Math.PI:a<0?0:a,.12,Math.PI-.12),s:0};snd('creak',{v:.6,r:1.3})}
 q.n++;p.sgw=0;const mx=moveX(),[ax,ay]=aimv(),dn=held('down')||ay>.5;let to=Math.abs(mx)>.3?(dn?(mx>0?.72:Math.PI-.72):(mx>0?.2:Math.PI-.2)):dn?Math.PI/2:q.a;if(!dn&&Math.abs(mx)<.3)q.rl=(q.rl||0)+1;else q.rl=0;q.a+=clamp(to-q.a,-.055,.055);
 const Lw=q.l;q.l=Math.min(SGM,q.l+Math.max(1.2,(SGM-q.l)*.09));const X=t.x+Math.cos(q.a)*q.l,Y=t.y+Math.sin(q.a)*q.l+48,ok=(x,y)=>!solidAt(x-11,y-4)&&!solidAt(x+11,y-4)&&!solidAt(x-11,y-60)&&!solidAt(x+11,y-60)&&!solidAt(x,y-32);let mv=0;for(let i=8;i>0;i--){const x=lerpn(p.x,X,i/8*.34),y=lerpn(p.y,Y,i/8*.34);if(ok(x,y)){p.x=x;p.y=y;mv=1;break}}const D=Math.hypot(p.x-t.x,p.y-48-t.y);if(D<q.l-24)q.l=Math.max(60,D+24);
 q.s=lerpn(q.s,clamp((D-50)/(SGM-50),0,1),.3);t.len=D;t.x=t.t.x;t.y=t.t.y;p.vx=p.vy=0;p.g=false;p.dj=true;p.ad=0;p.dash=p.sprint=p.dive=0;if(p.inv>0)p.inv--;if(q.n%9===0)snd('creak',{v:.25+.4*q.s,r:.8+q.s*.9});p.f=t.x>=p.x?1:-1;const S5=D>40;
 q.v=S5?sgV(D):0;const c=[(t.x-p.x)/(D||1),(t.y-p.y+48)/(D||1)];q.vx=c[0]*q.v;q.vy=c[1]*q.v;b.play('swing');const an=Math.atan2(p.x-t.x,p.y-48-t.y);b.tilt=lerpn(b.tilt||0,clamp(-an*57.3*p.f*.8,-70,70),.3);b.update(p.x+(q.s>.9?R(-.7,.7):0),p.y,p.f,{air:true,ph:clamp(.5+an*p.f*.62,0,1),wind:-p.f*.4,floor:1e6});tether();
 if(pressed('jump')||pressed('dash')){p.sg5=null;return false}if(!held('tool')||q.rl>9){p.sg5=null;if(!S5){return false}p.th.st='back';p.fl5={n:0,vx:q.vx,vy:q.vy,hit:new Set()};p.vx=q.vx;p.vy=q.vy;p.g=false;b.play('zip',true);snd('whip',{v:1,r:.8});snd('whoosh',{v:1,r:.9+q.s*.4});snd('boom',{v:.3+q.s*.4,r:1.5});ring(t.x,t.y,'#ffd0c8',60+80*q.s);punch(3,5+q.s*7,-q.vx,-q.vy);buzz(120,.4,.8)}
 return true}
const control5u=control;control=function(){if((S.p.sg5||S.p.fl5||S.p.th&&huHas(3))&&!(N5.on&&N5.dn)&&huSling()){if(N5.on||V5.on)crew5Tick();return}return control5u()};
function sgDraw(L,sx,sy,z){const p=S.p,q=p.sg5,g=ctx;if(!q||!q.v)return;const L5p=sgSim(p.x,p.y,q.vx,q.vy);g.save();L5p.forEach(([x,y],i)=>{const r=Math.max(1.6,5.4-i*.13),a=clamp(1-i/30,.15,1)*(.75+.25*Math.sin(S.t*.25-i*.7));g.globalAlpha=a;huE5(g,INK,x,y,r+2);huE5(g,i%2?'#ffd0c8':'#ff5a6e',x,y,r);if(i%2===0)L.push([sx(x),sy(y),60*z*.7,'#ffd0c8',.8*a])});const e=L5p[L5p.length-1];if(e){g.globalAlpha=.9;for(const [c,w] of [[INK,6],['#ffd0c8',2.6]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(e[0],e[1],11+Math.sin(S.t*.2)*2,0,TAU);g.stroke()}}g.restore()}
const wDraw5u=wDraw;wDraw=function(L,sx,sy,z){wDraw5u(L,sx,sy,z);sgDraw(L,sx,sy,z)};
const wTick5u=wTick;wTick=function(){wTick5u();if(S){huPerks();huTick()}};
// ---- the marks, painted on the floor
const huFootP=(g,D,x,y,f,a,i)=>{g.save();g.translate(x,y);g.globalAlpha=a;D.ft(g,f,i);g.restore()};
function huMarks(P,a,b,D,vis,al,fr){const g=ctx;let k=0;for(let i=Math.max(2,Math.ceil(a/4)*4);i<Math.min(P.length-2,b);i+=4){k++;const [x]=P[i],f=P.gr[i];if(!vis(x,P[i][1],120))continue;if(f!=null){if(at(Math.floor(x/T),Math.round(f/T)-1)===3)continue;const d=sg(P[Math.min(P.length-1,i+5)][0]-P[Math.max(0,i-3)][0])||1;huFootP(g,D,x,f,d,al*(.75+.25*H0(i,2,3)),i/4|0)}
  else{for(const s of [-1,1]){let X=x,n=0;while(n<5&&!solidAt(X,P[i][1]-40)){X+=s*20;n++}if(n<5){X=s>0?Math.floor(X/T)*T:(Math.floor(X/T)+1)*T;g.save();g.globalAlpha=al*.8;g.lineCap='round';for(const [c,w,o] of [['#07060b',5,0],[D.c,1.4,-1.4]]){g.strokeStyle=c;g.lineWidth=w;for(let q=0;q<3;q++){g.beginPath();g.moveTo(X+s*(4+o),P[i][1]-60+q*13);g.lineTo(X+s*(9+o),P[i][1]-38+q*13);g.stroke()}}g.restore();break}}}
  if(fr&&i%8===0&&f!=null){g.globalAlpha=al*.9;E5(g,D.bl||'#120d18',x+14*(H0(i,4,4)-.5),f+1.5,4+5*H0(i,5,5),2);g.globalAlpha=1}}}
function huUnder(vis,L,sx,sy,z){if(!huOk())return;const r=S.reg;if(!HUN[r]||huDone(r))return;const q=huR(r),D=HUN[r],e=huE(),t=S.t;
 if(!q.h){const n=huN(r);for(const o of huSpots(r)){const P=huPath(r,o.a,o.b),fd=q.t>>o.i&1;if(!vis(o.x,o.y,1400))continue;huMarks(P,o.n-(fd?0:6),fd?o.n+70:o.n+10,D,vis,fd?.95:.8);
   if(n<3&&!fd&&vis(o.x,o.y,60)){const u=(t+o.i*50)%170/170;if(u<.3){const a=Math.sin(u/.3*Math.PI),g=ctx;g.save();g.globalAlpha=a;g.translate(o.x+18,o.y-12);L5(g,'#fff6dc',2,[[-8,0],[8,0]]);L5(g,'#fff6dc',2,[[0,-8],[0,8]]);g.restore()}L.push([sx(o.x),sy(o.y-10),110*z*.7,D.c,.55])}}
  if(n>=3){const P=huPath(r,1,0);huMarks(P,P.length*.55,P.length,D,vis,.95)}}
 const legs=[];if(e&&e.r===r&&e.m==='run'&&!e.slow&&!(e.ph===0&&huN(r)<3))legs.push([e.fr,e.to,e.pu]);else if(q.h===1)legs.push([0,1,1e9]);else if(q.h===2)legs.push([1,3,1e9]);
 for(const [a,b,u] of legs)huMarks(huPath(r,a,b),0,u,D,vis,.95,1)}
// a run goes behind the rock, so nothing of it ever sticks out in front of a wall
function huPaint(e,L,sx,sy,z,vis){
 // Only skip the body. Attacks, independent effects and long trains of
 // segments can reach the camera even when the main anchor is far away.
 if(vis&&e.r!==0&&e.r!==9&&/^(idle|pace|rec|see|knee|hurt)$/.test(e.m)&&!vis(e.x,e.y,720))return;
 const D=HUN[e.r];if(e.m==='die'&&e.s>=196)return;const g=ctx;g.save();g.lineCap=g.lineJoin='round';huF5=e.hit>3?(e.hit-3)/4:0;huK5=e;if(e.m==='die')g.globalAlpha=clamp((200-e.s)/40,0,1);try{D.draw(e,g,L,sx,sy,z)}finally{g.restore();huF5=0}}
function huBack(L,sx,sy,z,vis){const e=huE();if(e&&e.on&&(e.m==='run'||HUN[e.r].back))huPaint(e,L,sx,sy,z,vis)}
function huFront(L,sx,sy,z,vis){const e=huE();if(e&&e.on&&e.m!=='run'&&!HUN[e.r].back)huPaint(e,L,sx,sy,z,vis);if(e&&e.on&&HUN[e.r].front)HUN[e.r].front(e,ctx,L,sx,sy,z);
 if(e&&e.m==='knee')for(let i=0;i<4;i++){const a=S.t*.12+i*1.6;ctx.fillStyle='#ffe0a0';ctx.fillRect(e.x+Math.cos(a)*34,e.y-e.h-20+Math.sin(a)*8,5,5)}huShotsD(L,sx,sy,z)}
const drawFoe5u=drawFoe;drawFoe=function(e,...a){if(e.k==='hunt')return;return drawFoe5u(e,...a)};
function huShotsD(L,sx,sy,z){const g=ctx,t=S.t;for(const q of S.hup||[]){g.save();const al=Math.min(1,q.l/12);
  if(q.k==='spk'){if(q.d>0){g.globalAlpha=.45+.4*Math.sin(t*.5);E5(g,q.c[0],q.x,q.y,(q.w||18)*(1.1-.1*Math.sin(t*.4)),3.4)}else{g.beginPath();g.rect(q.x-120,q.y-400,240,402);g.clip();g.translate(q.x,q.y);HUSK5[q.s](g,q,q.u*(q.h||90))}g.restore();continue}
  if(q.d>0){if(q.mk){const k=1-q.d/(q.d0||34);g.globalAlpha=.25+.5*k;E5(g,q.c[0],q.x,q.fy,20*(1.5-k*.7),3.6);g.globalAlpha=.10+.2*k;g.fillStyle=q.c[0];g.fillRect(q.x-1.5-7*(1-k),q.y,3+14*(1-k),q.fy-q.y)}g.restore();continue}
  if(q.k==='ring'){for(const [w,c] of [[13,INK],[7,q.c[0]],[2,'#fff']]){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=clamp(((q.max||560)-q.R)/160,0,1);g.beginPath();g.arc(q.x,q.y,q.R,0,TAU);g.stroke()}g.restore();continue}
  if(q.k==='line'){const c=Math.cos(q.a),s=Math.sin(q.a),R5=q.R;if(q.t<q.w5){const u=Math.min(1,q.t/14);g.globalAlpha=.85;g.strokeStyle=q.t>q.w5-10&&q.t%4<2?'#fff':q.c[0];g.lineWidth=2.4;g.setLineDash([12,9]);g.lineDashOffset=-t;g.beginPath();g.moveTo(q.x-c*R5,q.y-s*R5);g.lineTo(q.x+c*R5*(u*2-1),q.y+s*R5*(u*2-1));g.stroke()}else{const v=clamp(1-(q.t-q.w5)/16,0,1);if(v>0)for(const [w,k] of [[26,INK],[12,q.c[0]],[4,'#fff']]){g.strokeStyle=k;g.lineWidth=w*v+.1;g.lineCap='round';g.beginPath();g.moveTo(q.x-c*R5,q.y-s*R5);g.lineTo(q.x+c*R5,q.y+s*R5);g.stroke()}L.push([sx(q.x),sy(q.y),300*z*.7,q.c[0],v])}g.restore();continue}
  if(q.k==='burn'){L.push([sx(q.x),sy(q.y-10),120*z*.7,q.c?q.c[0]:'#ff8a30',.7*al]);g.restore();continue}
  if(q.k==='wave'){g.translate(q.x,q.y);g.scale(sg(q.vx),1);const h=(q.h||34)*Math.min(1,q.t/4)*Math.min(1,q.l/8);for(const [e,c] of [[3,INK],[0,q.c[0]]])P5(g,c,[[-24-e,2],[-8,-h*.4,6,-h-e],[20+e,-h*.5,13+e,2]]);L5(g,'#fff',2,[[-6,-h*.3],[4,-h*.62,7,-h+4]]);g.restore();continue}
  g.translate(q.x,q.y);HUSK5[q.s](g,q,q.t);g.restore();if(q.lt)L.push([sx(q.x),sy(q.y),q.lt*z*.7,q.c[0],.9])}}
// ---- its name, and how much of it is left
function huHud(){if(!S||S.mode)return;const c=S.hucd,g=ctx;if(c){c.t++;const q=c.t,a=clamp(Math.min(q/14,(120-q)/24),0,1);if(q>120)S.hucd=null;g.save();g.globalAlpha=a;g.shadowColor='#000';g.shadowBlur=18;text(c.n,W/2,H-176,60,'#fff3dc','center',SF,'700');text(c.s,W/2,H-124,22,c.c,'center',SF,'italic 600');g.restore()}
 const e=huE();if(!e||!e.on||S.talk||S.seq||S.dead||/pace|spook|die|see/.test(e.m)||S.hucd)return;e.bar=lerpn(e.bar==null?0:e.bar,e.hp/e.max,.12);const w=520,x=W/2-w/2,y=H-54;g.save();g.globalAlpha=.94;g.fillStyle='#0b0810';g.beginPath();g.moveTo(x-10,y-5);for(let i=0;i<=20;i++)g.lineTo(x-10+i*27,y-6+(i%2?2.4:0));for(let i=20;i>=0;i--)g.lineTo(x-10+i*27,y+15+(i%3?2.4:0));g.fill();g.fillStyle='#3a2a35';g.fillRect(x,y,w,9);g.fillStyle='#fff';g.fillRect(x,y,w*clamp(e.bar,0,1),9);g.fillStyle=HUN[e.r].c;g.fillRect(x,y,w*clamp(e.hp/e.max,0,1),9);for(const u of [.6,.3]){g.fillStyle='#0b0810';g.fillRect(x+w*u-1.5,y-3,3,15)}g.shadowColor='#000';g.shadowBlur=6;text(e.m==='run'?HUN[e.r].n+'. It’s running':HUN[e.r].n,W/2,y-20,18,'#fff3dc','center',SF,'600');g.restore()}
