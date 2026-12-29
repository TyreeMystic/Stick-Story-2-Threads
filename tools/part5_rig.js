// Part V body: joint-angle animation with weight, plus simulated 3D cloth for the scarf and every outfit.
const P5Rig=(()=>{
const D=Math.PI/180,THIGH=17.5,SHIN=17.5,SPINE=25,UP=13,FORE=13.5,HEAD=11.4;
const KEYS=['lean','curve','head','sF','eF','sB','eB','hF','kF','hB','kB','dx','dy','rot','st'];
const BASE={lean:0,curve:0,head:0,sF:8,eF:14,sB:-8,eB:12,hF:8,kF:4,hB:-9,kB:3,dx:0,dy:0,rot:0,st:1};
const pose=(o,b)=>Object.assign({},b||BASE,o);
const mixP=(a,b,t)=>{const o={};for(const k of KEYS)o[k]=a[k]+(b[k]-a[k])*t;return o};
// periodic smooth curve through evenly spaced keys
function cyc(a,ph){const n=a.length,x=((ph%1)+1)%1*n,i=x|0,t=x-i,p=a[(i+n-1)%n],q=a[i],r=a[(i+1)%n],s=a[(i+2)%n];
 return .5*(2*q+(r-p)*t+(2*p-5*q+4*r-s)*t*t+(3*q-p-3*r+s)*t*t*t)}
const EASE={l:t=>t,o:t=>1-Math.pow(1-t,3),i:t=>t*t*t,io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,s:t=>1-Math.pow(1-t,6),b:t=>{const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}};

// contact, down, passing, up, back contact, lift, pass, reach
const WALK={h:[25,20,4,-10,-23,-15,14,30],k:[3,18,7,3,13,48,60,33]};
const RUN={h:[36,20,-6,-32,-36,-10,32,58],k:[16,42,30,10,52,108,104,56]};
const TIRED={h:[17,14,3,-8,-17,-11,10,20],k:[4,14,8,4,12,36,42,24]};
function gait(c,ph,o){
 const s=Math.sin(ph*Math.PI*2),q=(ph*2)%1,p=pose({hF:cyc(c.h,ph),kF:cyc(c.k,ph),hB:cyc(c.h,ph+.5),kB:cyc(c.k,ph+.5)});
 const lag=Math.cos((ph-.06)*Math.PI*2);
 p.sF=o.a0-o.arm*lag;p.sB=o.a0+o.arm*lag;p.eF=o.el+o.elv*-lag;p.eB=o.el+o.elv*lag;
 p.lean=o.lean+Math.cos(q*Math.PI*2)*o.bob;p.curve=o.curve+Math.sin(q*Math.PI*2)*o.bob;p.head=o.head-Math.cos((q-.12)*Math.PI*2)*o.bob*1.2;
 p.dy=o.fly&&q>.68?-o.fly*Math.sin((q-.68)/.32*Math.PI):0;return p}
const OLDLOOP={
 idle:t=>{const b=Math.sin(t*.045),c=Math.sin(t*.045-.7);return pose({lean:3+b*1.1,curve:5+b*3,head:-3-c*2,sF:10+c*2,eF:20+c*4,sB:-9-c*2,eB:17+c*3,hF:12,kF:6+b*1.2,hB:-12,kB:4+b*1.2})},
 tired:t=>{const b=Math.sin(t*.03),c=Math.sin(t*.03-.8);return pose({lean:10+b*1.4,curve:15+b*3,head:17-c*3,sF:4+c*2,eF:8+c*2,sB:-3+c*2,eB:7,hF:7,kF:9+b,hB:-8,kB:7+b})},
 walk:(t,ph)=>gait(WALK,ph,{lean:5,bob:1.6,curve:3,head:-2,arm:25,a0:1,el:22,elv:10}),
 trudge:(t,ph)=>gait(TIRED,ph,{lean:12,bob:2,curve:14,head:15,arm:10,a0:2,el:10,elv:4}),
 run:(t,ph)=>gait(RUN,ph,{lean:19,bob:3,curve:2,head:-11,arm:58,a0:-8,el:82,elv:22,fly:7}),
 rise:t=>pose({lean:9,curve:-6,head:-12,sF:-38,eF:28,sB:-62,eB:22,hF:58,kF:86,hB:-16,kB:26,st:1.07}),
 apex:t=>pose({lean:15,curve:9,head:-6,sF:52,eF:42,sB:-58,eB:38,hF:62,kF:92,hB:8,kB:62}),
 fall:t=>{const w=Math.sin(t*.42)*6;return pose({lean:6,curve:-9,head:9,sF:128+w,eF:22,sB:-122-w,eB:-24,hF:34+w*.5,kF:44,hB:-14,kB:36-w*.5,st:1.03})},
 dash:t=>pose({lean:62,curve:-5,head:-42,sF:-68,eF:12,sB:-84,eB:8,hF:18,kF:62,hB:-52,kB:16,st:1.05}),
 zip:t=>pose({lean:74,curve:-8,head:-52,sF:88,eF:4,sB:-66,eB:22,hF:-46,kF:22,hB:-66,kB:12,st:1.12}),
 swing:(t,ph)=>pose({lean:-8+ph*18,curve:-8+ph*10,head:-14+ph*8,sF:172,eF:6,sB:-28-ph*22,eB:34,hF:26+ph*34,kF:36-ph*18,hB:-8+ph*36,kB:40-ph*10}),
 pull:t=>pose({lean:-20+Math.sin(t*.7),curve:10,head:14,sF:82,eF:12,sB:66,eB:46,hF:32,kF:10,hB:-24,kB:36}),
 guard:t=>pose({lean:-7,curve:10,head:9,sF:78,eF:88,sB:52,eB:98,hF:22,kF:30,hB:-24,kB:28}),
 skid:t=>pose({lean:-19,curve:9,head:15,sF:42,eF:26,sB:-52,eB:42,hF:44,kF:9,hB:2,kB:48})
};
// one-shot clips: [frame,pose changes,ease into it]
const OLDCLIP={
 land:[[0,{lean:30,curve:18,head:-6,sF:-28,eF:36,sB:-46,eB:30,hF:58,kF:98,hB:26,kB:92,st:.94},'l'],[4,{lean:35,curve:22,hF:66,kF:112,hB:30,kB:104,sF:-48,sB:-64},'o'],[17,{...BASE,lean:3,curve:5},'io']],
 flip:[[0,{lean:16,curve:26,head:22,sF:58,eF:88,sB:46,eB:92,hF:104,kF:128,hB:88,kB:122,rot:20},'l'],[15,{rot:330},'l'],[20,{lean:6,curve:-4,head:-6,sF:96,eF:12,sB:-92,eB:-10,hF:46,kF:52,hB:-12,kB:28,rot:360},'o']],
 lash1:[[0,{lean:-16,curve:-8,head:12,sF:-112,eF:48,sB:44,eB:44,hF:26,kF:48,hB:-16,kB:26},'l'],[4,{lean:-23,sF:-136,eF:62},'o'],[7,{lean:34,curve:12,head:-20,sF:92,eF:2,sB:-72,eB:22,hF:52,kF:42,hB:-42,kB:8,dx:7},'s'],[13,{lean:37,sF:72,dx:8},'o'],[23,{...BASE},'io']],
 lash2:[[0,{lean:30,curve:12,head:-14,sF:22,eF:36,sB:-46,eB:36,hF:36,kF:46,hB:-26,kB:22},'l'],[4,{lean:14,curve:18,head:4,sF:38,eF:78,sB:22,eB:92,hF:12,kF:26,hB:36,kB:102},'o'],[8,{lean:-34,curve:-6,head:28,sF:-58,eF:22,sB:118,eB:8,hF:-6,kF:8,hB:98,kB:4,dx:6},'s'],[14,{lean:-38,hB:102,sB:104},'o'],[21,{lean:8,curve:10,hB:26,kB:52,hF:-10,kF:14,sB:16,sF:-20,head:0},'io'],[27,{...BASE},'io']],
 lash3:[[0,{lean:10,curve:24,head:10,sF:32,eF:62,sB:10,eB:62,hF:52,kF:92,hB:36,kB:88},'l'],[4,{lean:4,curve:-12,head:-12,sF:166,eF:14,sB:152,eB:16,hF:20,kF:26,hB:-20,kB:18,st:1.08,dy:-10,rot:0},'o'],[13,{curve:22,hF:96,kF:116,hB:76,kB:106,rot:305,dy:-46,st:1},'l'],[16,{lean:58,curve:26,head:-22,sF:58,eF:2,sB:46,eB:4,hF:84,kF:102,hB:-26,kB:72,rot:360,dy:0},'s'],[26,{lean:62,rot:360},'o'],[37,{...BASE,rot:360},'io']],
 airlash:[[0,{lean:-10,curve:14,head:8,sF:-92,eF:40,sB:70,eB:50,hF:58,kF:96,hB:16,kB:84,rot:-22},'l'],[4,{rot:-32},'o'],[14,{lean:22,curve:-8,sF:102,eF:4,sB:-98,eB:6,hF:38,kF:26,hB:-46,kB:32,rot:360},'o'],[21,{...OLDLOOP.fall(0),rot:360},'io']],
 toss:[[0,{lean:-14,curve:-9,head:12,sF:-96,eF:92,sB:72,eB:14,hF:28,kF:30,hB:-14,kB:22},'l'],[3,{lean:-20,sF:-118},'o'],[6,{lean:26,curve:10,head:-18,sF:96,eF:0,sB:-62,eB:34,hF:46,kF:34,hB:-36,kB:10,dx:5},'s'],[12,{lean:28,sF:90},'o'],[20,{...BASE},'io']],
 yank:[[0,{lean:22,curve:8,head:-10,sF:92,eF:4,sB:78,eB:14,hF:40,kF:36,hB:-30,kB:12},'l'],[4,{lean:28,sF:98},'o'],[9,{lean:-36,curve:-10,head:22,sF:-38,eF:98,sB:-52,eB:96,hF:36,kF:8,hB:-20,kB:54,dx:-7},'s'],[17,{lean:-32},'o'],[27,{...BASE},'io']],
 bind:[[0,{lean:16,curve:10,head:-6,sF:78,eF:28,sB:62,eB:36,hF:30,kF:42,hB:-22,kB:30},'l'],[5,{lean:20,curve:16,sF:126,eF:12,sB:-118,eB:-10,head:-14},'o'],[9,{lean:-6,curve:20,head:14,sF:44,eF:118,sB:34,eB:122,hF:22,kF:26,hB:-24,kB:26,st:.96},'s'],[21,{lean:-4},'o'],[31,{...BASE},'io']],
 kick:[[0,{lean:12,curve:16,sF:40,eF:70,sB:20,eB:70,hF:92,kF:118,hB:40,kB:96},'l'],[4,{lean:-58,curve:-12,head:44,sF:-52,eF:20,sB:-88,eB:14,hF:94,kF:0,hB:58,kB:92,st:1.08},'s'],[14,{lean:-52},'o'],[21,{...OLDLOOP.apex(0)},'io']],
 hurt:[[0,{lean:-42,curve:-22,head:-26,sF:72,eF:26,sB:-76,eB:20,hF:44,kF:16,hB:22,kB:26},'l'],[7,{lean:-32,curve:-10,head:22,sF:98,sB:-94},'o'],[22,{...BASE},'io']],
 // acting
 sigh:[[0,{},'l'],[26,{lean:-3,curve:-7,head:-16,sF:0,sB:-10,st:1.03},'io'],[52,{lean:15,curve:21,head:28,sF:6,eF:5,sB:0,eB:5,kF:12,kB:9,st:.98},'io'],[84,{...OLDLOOP.tired(0)},'io']],
 pick:[[0,{},'l'],[7,{lean:-3,curve:3,head:12},'o'],[22,{lean:66,curve:20,head:14,sF:30,eF:10,sB:-30,eB:18,hF:32,kF:44,hB:-26,kB:22},'io'],[29,{lean:69,sF:24},'o'],[46,{lean:6,curve:8,head:16,sF:36,eF:88,sB:-10,eB:14,hF:10,kF:8,hB:-10,kB:6},'io'],[66,{...OLDLOOP.tired(0)},'io']],
 kneel:[[0,{},'l'],[9,{lean:-3,curve:2,head:9},'o'],[34,{lean:15,curve:15,head:25,sF:26,eF:32,sB:16,eB:28,hF:84,kF:88,hB:-6,kB:88},'io']],
 reach:[[0,{lean:15,curve:15,head:25,sF:26,eF:32,sB:16,eB:28,hF:84,kF:88,hB:-6,kB:88},'l'],[26,{lean:35,curve:15,head:9,sF:64,eF:9,sB:48,eB:20},'io'],[38,{sF:58,eF:16},'io'],[52,{sF:66,eF:6},'io']],
 lift:[[0,{lean:35,curve:15,head:9,sF:66,eF:6,sB:48,eB:20,hF:84,kF:88,hB:-6,kB:88},'l'],[30,{lean:7,curve:19,head:28,sF:33,eF:92,sB:26,eB:94},'io']],
 rise2:[[0,{lean:7,curve:19,head:28,sF:33,eF:92,sB:26,eB:94,hF:84,kF:88,hB:-6,kB:88},'l'],[13,{lean:32,curve:14,head:10},'io'],[36,{lean:4,curve:8,head:21,hF:9,kF:6,hB:-10,kB:5},'io']],
 wrap:[[0,{lean:4,curve:8,head:21,sF:33,eF:92,sB:26,eB:94,hF:9,kF:6,hB:-10,kB:5},'l'],[15,{lean:-4,curve:-2,head:7,sF:104,eF:98,sB:86,eB:106},'io'],[31,{head:-9,sF:138,eF:118,sB:92,eB:94},'io'],[45,{head:13,sF:92,eF:122,sB:62,eB:132},'io'],[56,{lean:7,curve:11,head:19,sF:40,eF:122,sB:34,eB:126},'s'],[92,{lean:10,curve:14,head:27},'io']],
 turnlook:[[0,{},'l'],[4,{lean:3,curve:8,head:-20,sF:20,eF:36,sB:-28,eB:36,hF:20,kF:18,hB:-20,kB:16,st:1.03},'s'],[34,{lean:6,head:-16},'o']],
 brace:[[0,{},'l'],[8,{lean:-12,curve:-4,head:12,sF:-26,eF:46,sB:-46,eB:42},'o'],[17,{lean:23,curve:9,head:-14,sF:30,eF:68,sB:-34,eB:56,hF:42,kF:54,hB:-36,kB:36},'s'],[60,{lean:21},'o']],
 blast:[[0,{lean:-52,curve:-26,head:-24,sF:98,eF:14,sB:-108,eB:14,hF:66,kF:36,hB:26,kB:54,rot:-14},'s'],[18,{lean:-32,curve:9,head:22,rot:-44,hF:86,kF:62,hB:56,kB:78},'o'],[28,{lean:42,curve:19,head:-20,sF:48,eF:8,sB:-62,eB:28,hF:76,kF:118,hB:-32,kB:72,rot:0},'o'],[50,{lean:46},'o'],[80,{lean:9,curve:12,head:6,sF:10,eF:20,sB:-10,eB:18,hF:10,kF:7,hB:-10,kB:6},'io']]
};
for(const k in OLDCLIP){let prev=BASE;OLDCLIP[k]=OLDCLIP[k].map(([f,p,e])=>[f,prev=pose(p,prev),e])}

// ================= the new body =================
// Hips, chest and head turn separately, shoulders and hips have width and rotate in depth, hands travel on arcs, feet are placed on the floor.
const HIPH=33,AL=UP+FORE;
const NK=['px','py','lean','bend','tw','hd','aF','xF','aB','xB','fx','fy','tx','bx','by','tb','rot','st'];
const S0={px:0,py:-.6,lean:3,bend:4,tw:12,hd:0,aF:12,xF:.94,aB:-6,xB:.94,fx:6,fy:0,tx:0,bx:-8,by:0,tb:0,rot:0,st:1};
const G0={...S0,py:-5,lean:11,bend:9,tw:-22,hd:-9,aF:66,xF:.6,aB:58,xB:.52,fx:14,bx:-16,tb:-14};
const np=(o,b)=>Object.assign({},b||S0,o);
function conv(p){
 const v=(a,b,A,B)=>[Math.sin(a*D)*A+Math.sin(b*D)*B,Math.cos(a*D)*A+Math.cos(b*D)*B];
 const arm=(q,e)=>{const h=v(q,q+e,UP,FORE),m=q+e/2;let a=Math.atan2(h[0],h[1])/D;while(a-m>180)a-=360;while(a-m<-180)a+=360;return [a,Math.hypot(...h)/AL]};
 const F=v(p.hF,p.hF-p.kF,THIGH,SHIN),B=v(p.hB,p.hB-p.kB,THIGH,SHIN),low=Math.max(F[1],B[1]),h=low-p.dy,a=arm(p.sF,p.eF),b=arm(p.sB,p.eB);
 return {px:p.dx,py:h-HIPH,lean:p.lean,bend:p.curve*1.1,tw:12,hd:p.head,aF:a[0],xF:a[1],aB:b[0],xB:b[1],fx:p.dx+F[0],fy:h-F[1],tx:h-F[1]>3?-25:0,bx:p.dx+B[0],by:h-B[1],tb:h-B[1]>3?-35:0,rot:p.rot,st:p.st}}
const sm=t=>t*t*(3-2*t);
// feet are driven by distance travelled, so they never skate
const GAIT={run:{R:24,st:.35,H:21},walk:{R:15.5,st:.6,H:6},trudge:{R:11,st:.64,H:3.5}};
const DIST={};for(const k in GAIT)DIST[k]=2*GAIT[k].R/GAIT[k].st;
function foot(G,u){u=((u%1)+1)%1;if(u<G.st){const k=u/G.st;return [G.R*(1-2*k),0,k<.22?22*(1-k/.22):k>.62?-52*(k-.62)/.38:0]}
 const k=(u-G.st)/(1-G.st),e=sm(k);return [-G.R+2*G.R*e+(G.H>12?Math.sin(k*Math.PI)*5:0),G.H*Math.pow(Math.sin(Math.PI*Math.pow(k,.78)),.9),-52+k*74]}
function gaitN(n,ph,o){const G=GAIT[n],F=foot(G,ph),B=foot(G,ph+.5),c=Math.cos((ph-.05)*TAU),c2=Math.cos((ph-.09)*TAU),b=Math.cos((ph-G.st/2)*2*TAU);
 return {px:o.px||0,py:o.h-o.bob*b,lean:o.lean+b*o.nod,bend:o.bend-b*o.nod,tw:-o.tw*c,hd:o.hd-b*o.nod*.8,aF:o.a0-o.arm*c2,xF:o.x-o.xv*c2,aB:o.a0+o.arm*c2,xB:o.x+o.xv*c2,fx:F[0],fy:F[1],tx:F[2],bx:B[0],by:B[1],tb:B[2],rot:0,st:1}}
const mixN=(a,b,t)=>{const o={};for(const k of NK)o[k]=a[k]+(b[k]-a[k])*t;return o};
const AIR={rise:np({px:1,lean:8,bend:-7,tw:26,hd:-12,aF:128,xF:.86,aB:-52,xB:.84,fx:11,fy:17,tx:-18,bx:-9,by:0,tb:-58,st:1.04}),
 apex:np({lean:15,bend:13,tw:0,hd:-8,aF:74,xF:.78,aB:-66,xB:.8,fx:13,fy:19,tx:-10,bx:-5,by:11,tb:-46}),
 fall:np({lean:3,bend:-9,tw:-16,hd:14,aF:134,xF:.92,aB:-128,xB:.92,fx:10,fy:10,tx:14,bx:-7,by:3,tb:-6,st:1.02})};
const L2={
 idle:t=>{const b=Math.sin(t*.042),c=Math.sin(t*.042-.8),w=Math.sin(t*.011);return np({px:w*2.2,py:-1.1+b*.5,lean:3+b*.9-w,bend:5+b*2.6,tw:12+w*7,hd:-2-c*2.2,aF:11+c*2.4,xF:.93,aB:-7-c*2,xB:.93,fx:7,bx:-9})},
 stance:t=>{const b=Math.sin(t*.085),c=Math.sin(t*.085-.7);return np({px:b*1.6,py:-5.5+b*1.3,lean:11+c*1.4,bend:9+b*2,tw:-22+c*5,aF:66+c*6,xF:.6+b*.02,aB:58-b*5,xB:.52,tb:-14-b*7},G0)},
 walk:(t,ph)=>gaitN('walk',ph,{h:-1.8,bob:1.3,lean:5,nod:.9,bend:3,tw:17,hd:-2,a0:4,arm:27,x:.92,xv:.03}),
 trudge:(t,ph)=>gaitN('trudge',ph,{h:-2.4,bob:1,lean:12,nod:1.4,bend:13,tw:9,hd:13,a0:6,arm:10,x:.95,xv:.01}),
 run:(t,ph)=>gaitN('run',ph,{px:3,h:-3.2,bob:3.4,lean:19,nod:2.4,bend:6,tw:34,hd:-13,a0:14,arm:62,x:.66,xv:.1}),
 air:(t,ph,b)=>{const v=b.vy||0,p=v<0?mixN(AIR.apex,AIR.rise,sm(clamp(-v/8,0,1))):mixN(AIR.apex,AIR.fall,sm(clamp(v/8,0,1)));const w=Math.sin(t*.5)*clamp(v/9,0,1);p.aF+=w*9;p.aB-=w*9;p.fx+=w*2;p.bx-=w*2;return p},
 dash:(t,ph,b)=>{const k=(b&&b.dk)||0,g=!b||b.dg,o=clamp((k-.62)/.38,0,1),e=o*o*(3-2*o);
  const L=g?{px:9,py:-12,lean:40,bend:4,tw:20,hd:-20,aF:-62,xF:.96,aB:-96,xB:.98,fx:29,fy:1,tx:4,bx:-33,by:3,tb:-52,st:1.05}:{px:8,py:2,lean:52,bend:2,tw:18,hd:-28,aF:-74,xF:1,aB:-100,xB:1,fx:12,fy:25,tx:-38,bx:-34,by:19,tb:-82,st:1.07};
  return mixN(np(L),g?gaitN('run',.02,{px:3,h:-3.2,bob:3.4,lean:19,nod:2.4,bend:6,tw:34,hd:-13,a0:14,arm:62,x:.66,xv:.1}):AIR.apex,e*.7)},
 zip:t=>np({px:10,py:0,lean:78,bend:-6,tw:55,hd:-56,aF:100,xF:1,aB:-84,xB:.9,fx:-20,fy:20,tx:-80,bx:-27,by:29,tb:-90,st:1.12}),
 swing:(t,ph)=>np({lean:-14+ph*30,bend:-10+ph*16,tw:30,hd:-14+ph*8,aF:178,xF:1,aB:150+ph*24,xB:.86,fx:-6+ph*30,fy:2+ph*12,tx:-40+ph*40,bx:-15+ph*30,by:8+ph*3,tb:-60+ph*40}),
 guard:t=>np({px:-3,py:-10,lean:-4,bend:16,tw:-48,hd:9,aF:92,xF:.52,aB:112,xB:.5,fx:15,bx:-19,tb:-10}),
 skid:t=>np({px:-7,py:-9,lean:-20,bend:12,tw:-34,hd:14,aF:58,xF:.8,aB:-58,xB:.84,fx:21,tx:22,bx:-12,by:0,tb:-20}),
 wall:t=>np({px:1,py:-6,lean:-7,bend:7,tw:30,hd:-22,aF:148,xF:.82,aB:82,xB:.55,fx:13,fy:9,tx:55,bx:10,by:-2,tb:50}),
 glide:t=>{const b=Math.sin(t*.09);return np({lean:12+b*3,bend:-9,tw:8+b*8,hd:-14,aF:152,xF:.98,aB:206,xB:.98,fx:-4+b*4,fy:6,tx:-45,bx:-14+b*5,by:9,tb:-60})},
 dive:t=>np({px:-4,py:2,lean:-26,bend:-10,tw:44,hd:22,aF:-128,xF:.9,aB:-158,xB:.92,fx:13,fy:-1,tx:-45,bx:-4,by:22,tb:-60,st:1.08}),
 slide:t=>np({px:-8,py:-21,lean:-36,bend:20,tw:-30,hd:26,aF:62,xF:.7,aB:-58,xB:.98,fx:26,fy:2,tx:24,bx:6,by:3,tb:20}),
 pull:t=>np({px:-8,py:-12,lean:-26+Math.sin(t*.7),bend:12,tw:20,hd:16,aF:88,xF:.8,aB:72,xB:.62,fx:19,bx:-17})
};
L2.rise=L2.apex=L2.fall=L2.air;
const C2={
 // straight step-in: back heel, hips, chest, shoulder, then the cloth
 lash1:[[0,{},'l'],[4,{px:-7,py:-9,lean:-11,bend:-6,tw:-66,hd:9,aF:-98,xF:.82,aB:80,xB:.72,fx:13,tb:0,bx:-16},'o'],[5.5,{px:1,py:-9,lean:4,bend:2,tw:-34,aF:-30,xF:.72,fx:21,fy:5,tx:14,tb:-24},'i'],[7,{px:12,py:-11,lean:31,bend:12,tw:66,hd:-20,aF:98,xF:1,aB:-74,xB:.72,fx:29,fy:0,tx:0,tb:-55},'l'],[12,{px:15,py:-12,lean:35,bend:15,tw:72,aF:86,aB:-88},'o'],[25,{...G0},'io']],
 // spinning heel kick: the whole body goes round, chest falls away from the leg
 lash2:[[0,{},'l'],[4,{px:3,py:-10,lean:19,bend:14,tw:76,hd:4,aF:42,xF:.5,aB:66,xB:.5,fx:12,bx:-9,by:3,tb:-60},'o'],[7,{px:5,py:-4,lean:2,bend:4,tw:172,hd:12,aF:4,xF:.72,aB:20,xB:.8,fx:7,bx:2,by:19,tb:-40},'l'],[9,{px:4,py:1,lean:-36,bend:-16,tw:286,hd:34,aF:-58,xF:.95,aB:-104,xB:.92,fx:3,bx:34,by:43,tb:24},'l'],[14,{lean:-41,bend:-18,bx:36,by:41,tw:296},'o'],[20,{px:7,py:-6,lean:6,bend:10,tw:334,hd:0,aF:40,xF:.7,aB:30,xB:.7,bx:15,by:15,tb:10},'io'],[28,{...G0,tw:338,fx:14,bx:-16},'io']],
 // rising elbow and knee: sinks first, then the legs throw everything up
 lash3:[[0,{},'l'],[5,{px:-3,py:-19,lean:39,bend:18,tw:-64,hd:-8,aF:-34,xF:.74,aB:58,xB:.55,fx:15,bx:-18,tb:-34},'o'],[8,{px:9,py:5,lean:-13,bend:-15,tw:74,hd:-26,aF:166,xF:1,aB:-44,xB:.8,fx:11,tx:-34,bx:14,by:19,tb:-28,st:1.07},'s'],[14,{py:4,lean:-18,aF:176,by:18},'o'],[27,{...G0},'io']],
 // front flip into a falling axe: lands wide and low, one hand down
 lash4:[[0,{},'l'],[4,{px:-2,py:-17,lean:31,bend:15,tw:-20,aF:-76,xF:.94,aB:-92,xB:.94,fx:12,bx:-13,tb:-20},'o'],[7,{px:3,py:14,lean:-6,bend:-12,tw:10,hd:-18,aF:164,xF:1,aB:150,xB:1,fx:8,fy:12,tx:-60,bx:-9,by:8,tb:-70,st:1.08},'s'],[11,{py:31,lean:26,bend:32,hd:22,aF:62,xF:.62,aB:48,xB:.6,fx:12,fy:44,bx:8,by:40,rot:175,st:.98},'l'],[15,{py:22,lean:20,bend:10,aF:158,xF:1,aB:146,xB:1,fx:26,fy:46,tx:10,bx:-6,by:22,rot:345},'l'],[17,{px:7,py:-21,lean:55,bend:20,tw:40,hd:-36,aF:48,xF:1,aB:-118,xB:.95,fx:29,fy:0,tx:0,bx:-26,by:0,tb:-62,rot:360},'l'],[27,{py:-22,lean:57,aB:-128},'o'],[41,{...G0,rot:360},'io']],
 lashU:[[0,{},'l'],[4,{px:-2,py:-13,lean:24,bend:13,tw:-54,aF:-42,xF:.8,aB:52,xB:.6},'o'],[7,{px:3,py:3,lean:-14,bend:-17,tw:58,hd:-30,aF:176,xF:1,aB:-34,xB:.9,fx:9,tx:-28,bx:-11,tb:-34},'s'],[13,{lean:-19,aF:196},'o'],[23,{...G0},'io']],
 lashD:[[0,{},'l'],[3,{px:0,py:-1,lean:-10,bend:12,tw:-50,hd:18,aF:128,xF:.8,aB:-70,xB:.7,fx:13,fy:26,tx:20,bx:-9,by:20,tb:-20},'o'],[7,{px:2,py:2,lean:20,bend:12,tw:70,hd:24,aF:6,xF:1,aB:-138,xB:.92,fx:12,fy:31,tx:34,bx:-15,by:27,tb:-6},'s'],[13,{lean:17,aF:-22},'o'],[20,{lean:6,bend:2,tw:10,hd:4,aF:40,xF:.8,aB:-50,xB:.8,fx:8,fy:14,tx:0,bx:-8,by:14,tb:-20},'io']],
 airlash:[[0,{},'l'],[3,{lean:-14,bend:16,tw:-72,hd:12,aF:-104,xF:.8,aB:74,xB:.7,fx:13,fy:21,bx:-3,by:15},'o'],[7,{lean:42,bend:8,tw:150,hd:-20,aF:70,xF:.95,aB:-60,xB:.9,fx:-13,fy:19,tx:-60,bx:26,by:24,tb:0},'l'],[11,{lean:12,bend:-8,tw:330,hd:0,aF:104,xF:1,aB:-112,xB:.95,fx:22,fy:18,tx:0,bx:-20,by:14,tb:-70},'o'],[22,{...AIR.fall,tw:344},'io']],
 kick:[[0,{lean:16,bend:22,aF:52,xF:.6,aB:44,xB:.6,fx:12,fy:24,bx:6,by:16},'l'],[4,{px:-5,py:4,lean:-62,bend:-14,tw:-40,hd:46,aF:-58,xF:.95,aB:-98,xB:.95,fx:32,fy:34,tx:30,bx:4,by:15,tb:-30,st:1.08},'s'],[14,{lean:-54,fx:30},'o'],[22,{...AIR.apex},'io']],
 // thread
 toss:[[0,{},'l'],[4,{px:-9,py:-6,lean:-19,bend:-9,tw:-70,hd:12,aF:-128,xF:.78,aB:88,xB:.9,fx:9,fy:11,tx:20,bx:-14},'o'],[7,{px:9,py:-9,lean:29,bend:11,tw:68,hd:-18,aF:98,xF:1,aB:-62,xB:.8,fx:25,fy:0,tx:0,bx:-18,tb:-52},'s'],[13,{px:11,lean:31,aF:92},'o'],[23,{...G0},'io']],
 yank:[[0,{px:7,py:-9,lean:24,bend:8,tw:52,hd:-14,aF:94,xF:1,aB:86,xB:.92,fx:20,bx:-14},'l'],[4,{px:10,py:-12,lean:32,fx:22},'o'],[9,{px:-13,py:-15,lean:-37,bend:-9,tw:-58,hd:26,aF:28,xF:.52,aB:-14,xB:.55,fx:16,tx:24,bx:-21,tb:0},'s'],[18,{px:-11,lean:-32},'o'],[29,{...G0},'io']],
 bind:[[0,{},'l'],[5,{px:3,py:-8,lean:20,bend:18,tw:18,hd:-14,aF:112,xF:.96,aB:-108,xB:.96,fx:19,bx:-18},'o'],[9,{px:-2,py:-14,lean:-5,bend:27,tw:-42,hd:19,aF:72,xF:.38,aB:58,xB:.36,fx:17,bx:-19},'s'],[22,{py:-13},'o'],[32,{...G0},'io']],
 hurt:[[0,{px:-7,py:-4,lean:-44,bend:-24,tw:-56,hd:-34,aF:74,xF:.9,aB:-84,xB:.92,fx:14,fy:8,tx:20,bx:-8,by:2},'l'],[7,{lean:-30,bend:-6,hd:28,aF:104,aB:-104,fy:12,by:6},'o'],[24,{...G0},'io']],
 // only for long drops; small ones are handled by the landing spring
 heavyland:[[0,{px:4,py:-23,lean:48,bend:19,tw:34,hd:-34,aF:33,xF:1,aB:-112,xB:.95,fx:20,bx:-21,tb:-58},'l'],[7,{py:-24,aB:-126},'o'],[24,{...S0},'io']],
 flip:[[0,{lean:12,bend:20,aF:128,xF:.9,aB:110,xB:.9,fx:9,fy:12,bx:-3,by:7,rot:0},'l'],[5,{lean:20,bend:36,hd:26,aF:52,xF:.55,aB:44,xB:.55,fx:13,fy:30,bx:8,by:27,rot:110},'o'],[14,{rot:318,fx:14,fy:24,bx:4,by:20},'l'],[21,{...AIR.apex,rot:360},'o']],
 mend:[[0,{},'l'],[10,{py:-15,lean:14,bend:18,hd:24,aF:64,xF:.4,aB:58,xB:.4,fx:14,bx:-14,tb:-30},'io'],[26,{},'l'],[38,{...S0},'io']],
 pray:[[0,{},'l'],[26,{py:-17,px:-2,lean:9,bend:14,hd:22,aF:48,xF:.5,aB:42,xB:.48,fx:11,bx:-20,tb:-62},'io']]
};
for(const k in C2){let prev=/air/.test(k)?AIR.apex:G0;C2[k]=C2[k].map(([f,p,e])=>[f,prev=np(p,prev),e])}
const LOOP=new Proxy(L2,{get:(t,k)=>t[k]||(OLDLOOP[k]&&((a,b)=>conv(OLDLOOP[k](a,b))))}),CLIP={...C2};
for(const k in OLDCLIP)if(!CLIP[k])CLIP[k]=OLDCLIP[k].map(([f,p,e])=>[f,conv(p),e]);
function clipAt(name,t){const c=CLIP[name];if(t>=c[c.length-1][0])return c[c.length-1][1];let i=1;while(c[i][0]<=t)i++;const a=c[i-1],b=c[i];return mixN(a[1],b[1],EASE[b[2]](clamp((t-a[0])/(b[0]-a[0]),0,1)))}
const clipLen=n=>CLIP[n][CLIP[n].length-1][0];

// ---- cloth ----
const norm=(v,m)=>{const d=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/d*m,v[1]/d*m,v[2]/d*m]};
class Cloth{
 constructor(cols,rows){this.c=cols;this.r=rows;const n=cols*rows;this.p=new Float32Array(n*3);this.o=new Float32Array(n*3);this.t=new Float32Array(n*3);this.w=new Float32Array(n);this.links=null;this.fresh=true}
 id(c,r){return r*this.c+c}
 target(c,r,x,y,z,w){const i=this.id(c,r);this.t[i*3]=x;this.t[i*3+1]=y;this.t[i*3+2]=z;this.w[i]=w}
 link(){ // rest lengths come from the tailored shape
  const L=[],add=(a,b,k)=>{const i=a*3,j=b*3,t=this.t;L.push(a,b,Math.hypot(t[i]-t[j],t[i+1]-t[j+1],t[i+2]-t[j+2])*(k<.5?1:1.01),k)};
  for(let r=0;r<this.r;r++)for(let c=0;c<this.c;c++){if(c+1<this.c)add(this.id(c,r),this.id(c+1,r),.9);if(r+1<this.r)add(this.id(c,r),this.id(c,r+1),1);
   if(c+1<this.c&&r+1<this.r){add(this.id(c,r),this.id(c+1,r+1),.3);add(this.id(c+1,r),this.id(c,r+1),.3)}
   if(r+2<this.r)add(this.id(c,r),this.id(c,r+2),this.r>12?.05:.1);if(c+2<this.c)add(this.id(c,r),this.id(c+2,r),.1)}
  // Preserve full rest length precision and solver order in a contiguous buffer.
  this.links=new Float64Array(L);
 }
 reset(){this.p.set(this.t);this.o.set(this.t);this.fresh=false}
 // fl: how hard the air is moving. gusts travel down the cloth from where it is held to its loose end
 step(g,wind,damp,hit,ph,fl=0){
  if(!this.links)this.link();
  const p=this.p,o=this.o,t=this.t,n=this.w.length;
  if(this.fresh||Math.hypot(p[0]-t[0],p[1]-t[1])>170)this.reset();
  // Reuse wind terms shared by every point in a row.
  const a=[0,0,0],flutter=.05+Math.abs(wind)*.35,lift=this.lift||0;
  const gust=Math.min(1.6,fl),drop=Math.min(.3,fl*.09)*g,twist=Math.min(1.4,fl)*.32;
  let row=-1,q=0,sway=0,rise=0;
  for(let i=0;i<n;i++){const j=i*3,w=this.w[i];
   if(w>=1){for(let k=0;k<3;k++){o[j+k]=p[j+k];p[j+k]=t[j+k]}continue}
   const col=i%this.c,r=(i/this.c)|0,f=col*.9+r*.55;
   a[0]=wind*(.7+.5*Math.sin(ph*.11+f));
   a[1]=g+lift*(.75+.35*Math.sin(ph*.09+f));
   a[2]=Math.sin(ph*.083+f*1.3)*flutter;
   if(fl){
    const v=r/(this.r-1);
    if(row!==r){
     row=r;q=ph*(.2+fl*.055)-v*6.2;
     sway=1+.38*Math.sin(ph*.071-v*2.4)+.22*Math.sin(ph*.19-v*4);
     rise=Math.sin(q)*.34;
    }
    a[0]*=sway;
    a[1]+=(rise+Math.sin(q*1.73+col*.5)*.13)*gust*v*(this.sc||1)-drop*v;
    a[2]+=Math.sin(q+1.2+col*.7)*twist*v;
   }
   // the side facing the wind gets pushed onto him. the far side is sheltered, then fills up and streams
   let hold=w;if(this.out&&this.aero){const v=((i/this.c)|0)/(this.r-1),F=-this.out[i%this.c]*Math.sign(this.aero),A=Math.min(1,Math.abs(this.aero)*1.4);if(F>0){a[0]*=1+.55*F*A;a[1]+=.1*F*A*v;a[2]*=1-.6*F*A;hold=w*(1-.75*F*A*(w<.1?1:.25))}else{const sh=(.62+.5*v)*(1+.34*Math.sin(ph*.16-v*3.4+(i%this.c)*.6)*A);const cl=this.cling||0;a[0]*=(1+(sh-1)*A)*(1-cl*.82);a[1]-=(.12+Math.max(0,Math.abs(this.aero)-.6)*.34)*-F*A*v*(1-cl);a[2]-=(p[j+2]-(this.mz||0))*.03*cl;hold=w*(1-.7*-F*A*(w<.1?1:.2))+cl*.055*(1-v*.35)}}
   for(let k=0;k<3;k++){const v=(p[j+k]-o[j+k])*damp;o[j+k]=p[j+k];p[j+k]+=clamp(v,-26,26)+a[k];if(hold>0)p[j+k]+=(t[j+k]-p[j+k])*hold}
  }
  const links=this.links,weights=this.w,sqrt=Math.sqrt;
  for(let q=0;q<5;q++){
   for(let l=0;l<links.length;l+=4){
    const a=links[l]|0,b=links[l+1]|0,wa=weights[a]>=1?0:1,wb=weights[b]>=1?0:1,s=wa+wb;
    if(!s)continue;
    const rest=links[l+2],k=links[l+3],i=a*3,j=b*3,dx=p[j]-p[i],dy=p[j+1]-p[i+1],dz=p[j+2]-p[i+2],d=sqrt(dx*dx+dy*dy+dz*dz)||.01;
    const e=(d-rest)/d*k/s;if(wa){p[i]+=dx*e;p[i+1]+=dy*e;p[i+2]+=dz*e}if(wb){p[j]-=dx*e;p[j+1]-=dy*e;p[j+2]-=dz*e}}
   if(hit&&q>2)for(let i=0;i<n;i++)if(this.w[i]<1){const h=hit(p,i*3);if(h&&this.fric&&q===4)for(let k=0;k<3;k++){const j=i*3+k;o[j]+=(p[j]-o[j])*this.fric}}
  }
 }
 // smooth surface, cel-shaded by its real normal
 draw(g,o){
  const n=o.sub||2,C=(this.c-1)*n+1,Rw=(this.r-1)*n+1,V=new Array(C*Rw),P=this.p,cc=this.c,rr=this.r;
  const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  const row=[];
  for(let r=0;r<rr;r++){const q=row[r]=[];for(let i=0;i<C;i++){const c=Math.min(cc-2,(i/n)|0),t=i/n-c,a=(r*cc+Math.max(0,c-1))*3,b=(r*cc+c)*3,d=(r*cc+c+1)*3,e=(r*cc+Math.min(cc-1,c+2))*3;q.push([0,1,2].map(k=>cr(P[a+k],P[b+k],P[d+k],P[e+k],t)))}}
  for(let j=0;j<Rw;j++){const r=Math.min(rr-2,(j/n)|0),t=j/n-r;for(let i=0;i<C;i++){const a=row[Math.max(0,r-1)][i],b=row[r][i],c=row[r+1][i],d=row[Math.min(rr-1,r+2)][i];V[j*C+i]=[cr(a[0],b[0],c[0],d[0],t),cr(a[1],b[1],c[1],d[1],t),cr(a[2],b[2],c[2],d[2],t)]}}
  const bins={},sil=[];
  for(let j=0;j<Rw-1;j++)for(let i=0;i<C-1;i++){
   const a=V[j*C+i],b=V[j*C+i+1],c=V[(j+1)*C+i+1],d=V[(j+1)*C+i],z=(a[2]+b[2]+c[2]+d[2])/4;if(o.side>0?z<0:o.side<0?z>=0:false)continue;
   const ux=c[0]-a[0],uy=c[1]-a[1],uz=c[2]-a[2],vx=d[0]-b[0],vy=d[1]-b[1],vz=d[2]-b[2];
   let N=norm([uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx],1);const inner=(o.flip?-N[2]:N[2])<0;if(N[2]<0)N=[-N[0],-N[1],-N[2]];
   const l=clamp(-N[0]*(o.lx||.42)-N[1]*.52+N[2]*.66,0,1),tone=l<.3?0:l<.42?4:l<.56?1:l<.68?5:l<.82?2:l<.92?6:3;
   const v=j/(Rw-1),u=i/(C-1),m=inner&&o.inner?'in':o.mat?o.mat(u,v,i,j,C-1,Rw-1):'main',key=m+'|'+tone;(bins[key]||(bins[key]=[])).push(a,b,c,d);sil.push(a,b,c,d)}
  const path=q=>{g.beginPath();for(let i=0;i<q.length;i+=4){g.moveTo(q[i][0],q[i][1]);g.lineTo(q[i+1][0],q[i+1][1]);g.lineTo(q[i+2][0],q[i+2][1]);g.lineTo(q[i+3][0],q[i+3][1]);g.closePath()}};
  g.lineJoin='round';if(o.line){path(sil);g.strokeStyle=o.line==='dark'?shade(o.cols.main[0],-.2):o.line;g.lineWidth=o.lw||2.4;g.stroke()}
  for(const k in bins){const [m,t]=k.split('|'),col=o.cols[m][t];path(bins[k]);g.fillStyle=g.strokeStyle=col;g.lineWidth=.55;g.fill();g.stroke()}
 }
}
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const shade=(c,k,tint='#1a1236')=>{const a=hex(c),b=k<0?hex(tint):[255,240,215],q=Math.abs(k);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*q).toString(16).padStart(2,'0')).join('')};
const dye=c=>[shade(c,-.5),shade(c,-.25),c,shade(c,.2),shade(c,-.38),shade(c,-.12),shade(c,.1)];

// ---- outfits: every one is cut from simulated panels ----
// body:[arc start,arc end,length below shoulder,hem radius,rows,how far down it is fitted]
const FITS={
 jumper:{flat:{coat:'#d8c49c',shade:'#a98f70',inner:'#6f5a50',trim:'#8c6f58',sleeve:'#d8c49c',arm:.5,cuff:7.6,leg:'#51618a',len:.86,flare:9.5,shirt:'#d8c49c'},shirt:'#8f8370',name:'Home jumper',how:'What he fell asleep in',body:[0,360,27,8.8,6,.9],cols:{main:dye('#b9ab92'),rib:dye('#8f8370'),in:dye('#75694f')},mat:(u,v)=>v>.86?'rib':'main',sleeve:['#b9ab92','#8f8370',4.4],
  legs:{c:'#6d7383',trim:'#59606f',w:6.4,len:.93}},
 wanderer:{flat:{coat:'#2f3f73',shade:'#1f2852',inner:'#7c2744',trim:'#f0a23c',edge:0,sleeve:'#2f3f73',arm:-.12,cuff:9.4,leg:'#262038',len:.42,flare:10,shoe:'#1b1526',shirt:'#f3e2bd'},shirt:'#d8cdb4',name:'Reservoir jacket',how:'Bought from Lark',body:[30,330,31,14.5,8,.4],cols:{main:dye('#31425c'),trim:dye('#c9964a'),in:dye('#8c3a3c')},mat:(u,v)=>v>.93||u<.05||u>.95?'trim':'main',sleeve:['#31425c','#c9964a',4.5],
  legs:{c:'#4b4a52',trim:'#3a3942',w:6.8,len:.7},boots:'#5a3b2a',gloves:'#5a3b2a',belt:'#7a4e30'},
 raincoat:{flat:{coat:'#c9702f',shade:'#8f4428',inner:'#3b2338',trim:'#5b2a2c',sleeve:'#c9702f',arm:.55,cuff:9.6,leg:'#33243a',len:.6,shoe:'#1b1526',boot:1,shirt:'#c9702f'},shirt:'#c9b48c',name:'Lamplighter coat',how:'Light every street lamp',body:[22,338,53,20,12,.3],cols:{main:dye('#7a5440'),trim:dye('#4a332b'),in:dye('#c08a4e')},mat:(u,v)=>v>.95||u<.04||u>.96?'trim':v>.4&&v<.45?'trim':'main',sleeve:['#7a5440','#4a332b',4.7],
  legs:{c:'#3d3b47',trim:'#2e2c36',w:5.6,len:.66},boots:'#2b2528',gloves:'#d0b283',hat:['#4a332b','#c9964a',17,8]},
 cloak:{flat:{coat:'#ece0bb',shade:'#b9a583',inner:'#7a3550',trim:'#c4453d',band:9,leg:'#4a3f35',len:.62,flare:11,shoe:'#2a2024',shirt:'#8a7a5e'},shirt:'#cfc3a0',name:'Moth cloak',how:'Return six paper moths',body:[48,312,48,23,12,.1],wide:11.5,cols:{main:dye('#5d6f62'),trim:dye('#d8cda6'),in:dye('#a4563e')},mat:(u,v)=>v>.94?'trim':v>.8&&v<.85?'trim':'main',
  legs:{c:'#6b5d4c',trim:'#d8cda6',w:8.4,len:.82},boots:'#40362e',belt:'#3b2f28',wraps:'#d8cda6'},
 robe:{flat:{coat:'#e6f0ea',shade:'#93bcc0',inner:'#1f5560',trim:'#1f7d86',edge:1,sleeve:'#e6f0ea',arm:.3,cuff:10,leg:'#1f5560',len:.75,flare:12,shoe:'#12313a',shirt:'#1f7d86'},shirt:'#3c7e88',name:'Tideglass robe',how:'Beat the Tidekeeper',body:[14,346,53,17,12,.42],cols:{main:dye('#d9d5cb'),trim:dye('#3c7e88'),in:dye('#285058')},mat:(u,v)=>v>.88||u<.07||u>.93?'trim':v>.4&&v<.5?'trim':'main',sleeve:['#d9d5cb','#3c7e88',4.5],hang:17,
  legs:{c:'#2f5d66',trim:'#d9d5cb',w:9,len:.86},boots:'#22383c',hat:['#c6a568','#8d6c3c',24,9]},
 mourning:{flat:{coat:'#201a2c',shade:'#130f1c',inner:'#b3203f',trim:'#201a2c',sleeve:'#201a2c',arm:.72,cuff:7,leg:'#17121f',len:.95,flare:7.6,shoe:'#0f0c14',shirt:'#f3ecdc'},shirt:'#e6dfd0',name:'Mourning suit',how:'Finish Part V',body:[22,338,45,14,10,.4],cols:{main:dye('#322d3c'),trim:dye('#574b67'),in:dye('#7b2136')},mat:(u,v)=>u<.09||u>.91?'trim':'main',sleeve:['#322d3c','#e6dfd0',4.3],
  legs:{c:'#2a2632',trim:'#2a2632',w:5.8,len:.95},boots:'#141118',gloves:'#e6dfd0'}
};
const more=(id,name,how,body,flat,extra)=>{const q={name,how,shirt:flat.shirt,body,cols:FITS.raincoat.cols,flat};Object.assign(q,extra||{});FITS[id]=q};
more('violet','Violet\u2019s cardigan','Find what survived the fire',[20,340,35,11.5,8,.6],{coat:'#8d6cc9',shade:'#5d3f97',inner:'#3b2560',trim:'#d9c6ff',sleeve:'#8d6cc9',arm:.68,cuff:8.8,leg:'#3a3350',len:.8,flare:9,shoe:'#221a30',shirt:'#f1e8d8'});
more('butcher','Slaughter apron','Kill the Tailor',[120,300,46,14,10,.3],{coat:'#e8dcc4',shade:'#b39d82',inner:'#6e0a1c',trim:'#9c1230',sleeve:'#4a2430',arm:-.05,cuff:9,leg:'#2a1c28',len:.7,flare:9,shoe:'#160e16',boot:1,shirt:'#4a2430'});
more('ink','Ink-eaten coat','Let the ink win once',[24,336,58,23,13,.25],{coat:'#17121f',shade:'#0a070f',inner:'#a00f2c',trim:'#17121f',sleeve:'#17121f',arm:.5,cuff:11,leg:'#0d0a12',len:.75,flare:9,shoe:'#08060c',boot:1,shirt:'#2a2036'});
more('vest','Stolen vestment','Beat all five Stained',[10,350,57,18,12,.35],{coat:'#efe9dc',shade:'#b7ad9c',inner:'#0c0a10',trim:'#0c0a10',band:7,edge:1,sleeve:'#efe9dc',arm:.35,cuff:13,leg:'#16121c',len:.8,flare:9,shoe:'#0c0a10',shirt:'#efe9dc'},{hang:19});
more('grave','Gravedigger','Bury the eleven',[26,334,50,17,11,.35],{coat:'#46532f',shade:'#2a341d',inner:'#2b1a14',trim:'#231a14',sleeve:'#46532f',arm:.5,cuff:9.6,leg:'#2c241c',len:.62,flare:9.6,shoe:'#1a130e',boot:1,shirt:'#8b7a55'},{hat:['#2b2118','#8b3a2a',21,7]});
more('diver','Drowned diver','Reach the bottom of the Undertow',[4,356,30,13.5,8,.5],{coat:'#c08a3c',shade:'#80551f',inner:'#3c2a16',trim:'#e8d9a8',sleeve:'#c08a3c',arm:.66,cuff:10.4,leg:'#a0702c',len:.9,flare:11,shoe:'#5a4632',boot:1,shirt:'#c08a3c'});
const RED={main:dye('#c9243b'),trim:dye('#f0d9b8'),in:dye('#8f1530')},BLUE={main:dye('#3a4a92'),trim:dye('#7a7f9c'),in:dye('#232c62')};

const n2=(a,b)=>{const x=Math.sin(a*127.1+b*311.7+1.3)*43758.5453;return x-Math.floor(x)};
const PRE=[['coat',.5,.5,.8,.35],['lF',.62,.7,1.1],['aF',1.4,.45,.5],['head'],['coat',.74,.72,.55,-.6],['lB',.8,.55,.9],['coat',.28,.3,.5,.9],['aB',.5,.5,.6]];
// a dangling piece on a hat: ask for it by name while drawing and get back where it is, in hat space
let hatB=null;
// things that hang off the front of him. they live in the world, not on the coat, so they swing because he moved and not because somebody said so
const mv5=b=>{const c=b.cs5;if(!c)return null;let m=b.mv5;if(!m||Math.hypot(c.x-m.x,c.y-m.y)>160)m=b.mv5={x:c.x,y:c.y,vx:0,vy:0,ax:0,ay:0,k:b.clock,st:0};if(m.k!==b.clock){const d=Math.max(1,Math.min(4,b.clock-m.k)),vx=(c.x-m.x)/d,vy=(c.y-m.y)/d;m.ax=vx-m.vx;m.ay=vy-m.vy;m.vx=vx;m.vy=vy;m.x=c.x;m.y=c.y;m.k=b.clock;m.st=d}return m},
 pend=(key,ax,ay,len,n=4,o={})=>{const b=hatB,m=b&&mv5(b),still=()=>Array.from({length:n},(_,i)=>[ax,ay+i*len/(n-1)]);if(!m)return still();const c=b.cs5,ca=Math.cos(c.a),sa=Math.sin(c.a),W=(x,y)=>[c.x+(x*c.f*ca-y*sa)*c.s,c.y+(x*c.f*sa+y*ca)*c.s],L=b.pn5||(b.pn5={}),A=W(ax,ay),sg=len/(n-1)*c.s;let q=L[key];
  if(!q||Math.hypot(q.p[0][0]-A[0],q.p[0][1]-A[1])>160)q=L[key]={k:b.clock,p:Array.from({length:n},(_,i)=>[A[0],A[1]+i*sg,A[0],A[1]+i*sg])};
  let d=Math.max(0,Math.min(4,b.clock-q.k));q.k=b.clock;const hv=o.heavy||1;for(;d>0;d--){for(let i=1;i<n;i++){const p=q.p[i],vx=(p[0]-p[2])*(o.drag||.94),vy=(p[1]-p[3])*(o.drag||.94);p[2]=p[0];p[3]=p[1];p[0]+=vx+(b.wind||0)*.05/hv*(1+.5*Math.sin(b.clock*.13+i));p[1]+=vy+.42*hv}
   for(let r=0;r<5;r++){q.p[0][0]=A[0];q.p[0][1]=A[1];for(let i=1;i<n;i++){const a=q.p[i-1],p=q.p[i],dx=p[0]-a[0],dy=p[1]-a[1],l=Math.hypot(dx,dy)||1,e=(l-sg)/l;if(i===1){p[0]-=dx*e;p[1]-=dy*e}else{p[0]-=dx*e*.5;p[1]-=dy*e*.5;a[0]+=dx*e*.5;a[1]+=dy*e*.5}}}}
  q.p[0][0]=A[0];q.p[0][1]=A[1];return q.p.map(p=>{const x=(p[0]-c.x)/c.s,y=(p[1]-c.y)/c.s;return [(x*ca+y*sa)*c.f,-x*sa+y*ca]})},
 // one number on a spring, pushed about by how he moves
 boing=(key,k=.16,dmp=.84,kx=0,ky=1)=>{const b=hatB,m=b&&mv5(b);if(!m)return 0;const L=b.bo5||(b.bo5={}),q=L[key]||(L[key]={x:0,v:0,k:b.clock});let d=Math.max(0,Math.min(4,b.clock-q.k));q.k=b.clock;if(d){q.v-=(m.ax*kx*b.cs5.f+m.ay*ky)/b.cs5.s;for(;d>0;d--){q.v=(q.v-q.x*k)*dmp;q.x+=q.v}}return q.x};
const chain=(k,ax,ay,len,n=6,o={})=>{const b=hatB,H=b&&(b.hcs||(b.hcs={})),C=H&&(H[k]||(H[k]={}));if(C){Object.assign(C,{ax,ay,len,n,use:b.clock,out:o.out||0,lt:o.light||1,hv:o.heavy||1})}const F=b&&b.hf,B=b&&b.hb;if(!C||!C.p||!F||!B){const r=[];for(let i=0;i<n;i++)r.push([ax-i*len/(n-1)*.7,ay+i*len/(n-1)*.7]);return r}
 const G=b.costume.flat,hk=G.topY===0?.3:1,ty=G.topY==null?1.4:G.topY,ca=Math.cos(B.a*hk),sa=Math.sin(B.a*hk);return C.p.map(p=>{const X=p[0]-F.hx,Y=p[1]-F.hy,u=(X*F.c+Y*F.q)*F.f/F.s,v=(-X*F.q+Y*F.c)/F.s-ty-B.y*hk+9;return [u*ca+v*sa,-u*sa+v*ca-9]})};
const SHT5=[];
class Body{
 // Runtime costumes have no save ID and never enter the unlock catalogue.
 get costume(){return this.costumeOverride||FITS[this.fit]}
 wearCostume(def){
  if(this.costumeOverride===def)return;
  this.costumeOverride=def;this.hb=null;this.hv0=this.hv1=null;
  this.tails=[new Cloth(5,17),new Cloth(5,17)];this.old=new Cloth(5,10);
  this.build();if(this.j){this.cloth(this.wind||0,this.y);this.hats(this.wind||0)}
  if(this.cel)this.cel.t=-99;
 }
 constructor(s=1){this.cw=null;this.s=s;this.ph=0;this.name='idle';this.t=0;this.off=null;this.cur=np({});this.sy=0;this.sv=0;this.cl=0;this.cv=0;this.lk={};this.lag={};this.trail=null;this.tr=[];this.vy=0;this.yaw=null;this.fit='jumper';this.scarf='old';this.head={x:0,v:0};this.wind=0;this.lash=null;this.tether=null;this.smear=[];this.clock=0;this.lastx=0;
  this.tails=[0,1].map(()=>new Cloth(5,17));this.old=new Cloth(5,10);this.build()}
 build(){this.coat=null;const f=this.costume;this.tp=null;this.ldt=0;this.lum=f&&f.flat&&f.flat.tail5===2?1:0;if(f){this.coat=new Cloth(13,f.body[4]);this.hang=f.hang?[new Cloth(4,5),new Cloth(4,5)]:null;this.legs=f.legs?[new Cloth(9,8),new Cloth(9,8)]:null}}
 dress(f){if(this.fit!==f){this.fit=f;this.build()}}
 // changing clip keeps the current pose and lets the difference melt away, so nothing ever pops
 // hit(part): 'coat','aF','aB','lF','lB','head'
 hit(part,o={}){const w={part,q:.3+Math.random()*.42,v:.28+Math.random()*.5,k:.4+Math.random(),a:Math.random()*3,sev:.6,seed:(Math.random()*99)|0,t0:this.clock,...o};(this.wd||(this.wd=[])).push(w);if(this.wd.length>11)this.wd.shift();return w}
 heal(n=99){if(this.wd)this.wd.splice(0,n)}
 hurts(o){const L=(this.wd||[]).map(w=>({...w,age:this.clock-w.t0}));if(o.wound)PRE.slice(0,Math.ceil(o.wound*PRE.length)).forEach((p,i)=>L.push(p[0]==='coat'?{part:'coat',q:p[1],v:p[2],sev:p[3],a:p[4],seed:i*7+2,age:o.age||260}:p[0]==='head'?{part:'head',seed:4,age:o.age||260}:{part:p[0],k:p[1],sev:p[2],a:p[3],seed:i*5+1,age:o.age||260}));this.wound=Math.min(1,L.length/10);return L}
 lp5(n){return this.cw&&this.cw.lp&&this.cw.lp[n]||LOOP[n]}
 play(name,force){if(this.name===name&&!force)return;const next=CLIP[name]?clipAt(name,0):this.lp5(name)(this.clock,this.ph,this);this.off={};const src=this.cur;for(const k of NK)this.off[k]=src[k]-next[k];for(const k of ['rot','tw'])this.off[k]=((this.off[k]+180)%360+360)%360-180;this.offT=0;this.name=name;this.t=0;this.blend=/lash|toss|yank|dash|zip|kick|hurt|blast|dive|slide/.test(name)?3:/run|walk|rise|air|apex|fall|skid|flip|heavy|wall|stance/.test(name)?8:14}
 // a drop pushes the hips down into the knees and lets the chest, arms and head arrive late
 // moved somewhere else between two shots: the clothes come with him instead of whipping across the room
 warp(dx,dy){for(const c of [...this.tails,this.old,this.coat,...(this.hang||[])])if(c)for(let i=0;i<c.p.length;i+=3){c.p[i]+=dx;c.o[i]+=dx;c.p[i+1]+=dy;c.o[i+1]+=dy}this.lk={};this.hb=null;for(const k in this.hcs||{})this.hcs[k].p=null;this.smear.length=0;this.tr.length=0;this.lastx=null;this.pvx=0}
 // hats are not glued on. they hop when he lands, tip when he turns, and anything dangling off them swings on its own weight
 hats(wind){const J=this.j,s=this.s,f=this.f,G=this.costume&&this.costume.flat;if(!J||!G||!(G.top||G.topB)){this.hb=null;return}const [hx,hy]=J.head,n=J.neck,B=this.hb||(this.hb={y:0,v:0,a:0,w:0,lx:hx,ly:hy,vx:0,vy:0});
  const vx=clamp(hx-B.lx,-40,40),vy=clamp(hy-B.ly,-40,40);B.lx=hx;B.ly=hy;const ax=vx-B.vx,ay=vy-B.vy;B.vx=vx;B.vy=vy;
  B.v+=-ay*.34-B.y*.2-clamp(vy,0,14)*.05;B.v*=.72;B.y=clamp(B.y+B.v,-7,1.2);if(B.y>=1.2&&B.v>0)B.v*=-.3;B.w+=-ax*f*.016-B.a*.16+wind*f*.004;B.w*=.8;B.a=clamp(B.a+B.w,-.34,.34);
  const hk=G.topY===0?.3:1,an=Math.atan2(hy-n[1],hx-n[0])+Math.PI/2,c=Math.cos(an),q=Math.sin(an),ty=G.topY==null?1.4:G.topY,ca=Math.cos(B.a*hk),sa=Math.sin(B.a*hk);
  this.hf={hx,hy,c,q,f,s};const W=(x,y)=>{const u=x*ca-(y+9)*sa,v=x*sa+(y+9)*ca-9+B.y*hk+ty,X=u*f*s,Y=v*s;return [hx+X*c-Y*q,hy+X*q+Y*c]};this.hw=W;
  for(const k in this.hcs||{}){const C=this.hcs[k];if(this.clock-C.use>40){delete this.hcs[k];continue}const A=W(C.ax,C.ay),L=C.len*s/(C.n-1);let P=C.p;if(!P||Math.hypot(P[0][0]-A[0],P[0][1]-A[1])>120){P=C.p=[];for(let i=0;i<C.n;i++){const x=A[0]-f*i*L*.7,y=A[1]+i*L*.7;P.push([x,y,x,y])}}
   for(let i=1;i<C.n;i++){const p=P[i],vx=(p[0]-p[2])*.92,vy=(p[1]-p[3])*.92;p[2]=p[0];p[3]=p[1];p[0]+=vx+wind*(.12+.2*i/C.n)*s*C.lt+Math.sin(this.clock*.07+i+C.ax)*.03;p[1]+=vy+.42*s*C.hv}
   P[0][0]=P[0][2]=A[0];P[0][1]=P[0][3]=A[1];for(let z=0;z<4;z++){for(let i=1;i<C.n;i++){const a=P[i-1],b=P[i];let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01;const e=(d-L)/d,m=i===1?1:.5;b[0]-=dx*e*m;b[1]-=dy*e*m;if(i>1){a[0]+=dx*e*.5;a[1]+=dy*e*.5}}
    // it rests on the outside of the ring, never across the hole
    if(C.out)for(let i=2;i<C.n;i++){const b=P[i],dx=b[0]-hx,dy=b[1]-hy,d=Math.hypot(dx,dy)||.01,r=C.out*s;if(d<r){b[0]=hx+dx/d*r;b[1]=hy+dy/d*r}}P[0][0]=A[0];P[0][1]=A[1]}}}
 land(v){if(v>4)this.ldt=22;this.sv-=clamp(v*.42,1.2,6.4);this.cv+=clamp(v*.6,1,8);this.head.v+=v*.5;this.armv=(this.armv||0)-v*2.6}
 done(){return !!CLIP[this.name]&&this.t>=clipLen(this.name)}
 cancel(){return CLIP[this.name]?this.t/clipLen(this.name):1}
 // x,y are the feet. grounded plants the lowest foot, so feet never float.
 update(x,y,f,o={}){
  this.clock++;this.t+=o.rate||1;if(this.ldt>0)this.ldt--;if(this.lum>0)this.lum=Math.max(0,this.lum-.017);if(this.tp&&!this.tether&&++this.tp.t>13){this.tp=null;if(this.cel)this.cel.t=-99}if(this.carry&&this.lastx!=null){const d=(x-this.lastx)*this.carry;if(Math.abs(d)<60)for(const c of [this.coat,...(this.hang||[])])if(c)for(let i=0;i<c.p.length;i+=3){c.p[i]+=d;c.o[i]+=d}}
  this.x=x;this.y=y;this.f=f;const s=this.s;
  let p=CLIP[this.name]?clipAt(this.name,this.t):this.lp5(this.name)(this.clock,o.ph!=null?o.ph:this.ph,this);
  if(this.off){const k=++this.offT/this.blend;if(k>=1)this.off=null;else{const e=(1-k)*(1-k)*(1+2*k);p=Object.assign({},p);for(const q of NK)p[q]+=this.off[q]*e}}
  this.cur=p;p=Object.assign({},p);
  // overlap: loose arms and head follow the body on springs, attacks stay exact
  const dvx=(x-(this.lastx==null?x:this.lastx)),ac=clamp(dvx-(this.pvx||0),-6,6)*f;this.pvx=Math.abs(dvx)<60?dvx:0;
  this.sv+=-this.sy*.13;this.sv*=.77;this.sy+=this.sv;this.cv+=-this.cl*.14-ac*1.15;this.cv*=.78;this.cl+=this.cv;this.armv=(this.armv||0)-(this.armo||0)*.12;this.armv*=.8;this.armo=(this.armo||0)+this.armv;
  p.py+=clamp(this.sy,-17,4);p.lean+=clamp(this.cl,-22,22)-clamp(this.sy,-14,0)*.9;p.bend-=clamp(this.sy,-14,0)*.8;p.aF-=this.armo*1.1+this.cl*.8;p.aB+=this.armo*1.1-this.cl*.6;
  if(!CLIP[this.name])for(const k of ['aF','aB','bend','hd']){const L=this.lag[k]||(this.lag[k]={x:p[k],v:0});if(Math.abs(p[k]-L.x)>150){L.x=p[k];L.v=0}L.v+=(p[k]-L.x)*.24;L.v*=.66;L.x+=L.v;p[k]=L.x}else for(const k of ['aF','aB','bend','hd'])this.lag[k]={x:p[k],v:0};
  // planted feet hold their spot in the world and take a small step when they are left behind
  const loco=/run|walk|trudge/.test(this.name);for(const [q,a,b] of [['F','fx','fy'],['B','bx','by']]){const want=x+f*p[a]*s;let L=this.lk[q];if(loco||o.air||p[b]>1.5||this.lf!==f){this.lk[q]=null;continue}if(!L){this.lk[q]={x:want,t:0};continue}
   if(L.t>0){L.t--;L.x+=(want-L.x)*.45;p[b]+=Math.sin(L.t/6*Math.PI)*4;if(!L.t)L.x=want}else if(Math.abs(want-L.x)>(CLIP[this.name]?7:5)*s&&!(q==='B'&&this.lk.F&&this.lk.F.t>2))L.t=6;p[a]=(L.x-x)*f/s}this.lf=f;
  const tw=(this.twv=p.tw)*D*.62,ty=(f>0?.62:Math.PI-.62)-f*tw;if(this.yaw==null)this.yaw=ty;let dy=ty-this.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));this.yaw+=dy*.42;
  const vx=x-(this.lastx==null?x:this.lastx);this.lastx=x;const acc=/dash|zip/.test(this.name)?0:Math.abs(vx)<80?clamp(vx*f,-9,9):0;this.head.v+=(-acc*1.1-this.head.x)*.2;this.head.v*=.72;this.head.x+=this.head.v;
  p.rot+=this.tilt||0;this.solve(p,o.air);
  // a hand that is holding on to something points straight at it
  if(this.grip&&this.tk5()!==2){const S=this.j.aF[0],dx=this.grip.x-S[0],dy=this.grip.y-S[1],d=Math.hypot(dx,dy)||1,r=(UP+FORE)*s*.97,k=this.gk=Math.min(1,(this.gk||0)+.2),w=[S[0]+dx/d*r,S[1]+dy/d*r],e=[S[0]+dx/d*UP*s-dy/d*1.6*f,S[1]+dy/d*UP*s+dx/d*1.6*f];this.j.aF=[S,this.j.aF[1].map((v,i)=>v+(e[i]-v)*k),this.j.aF[2].map((v,i)=>v+(w[i]-v)*k)]}else this.gk=0;
  if(this.tether){const B=this.bow||(this.bow={x:0,y:0,vx:0,vy:0,lx:x,ly:y}),ax=clamp(x-B.lx,-30,30),ay=clamp(y-B.ly,-30,30);B.lx=x;B.ly=y;B.vx+=-(B.x+ax*1.1)*.2;B.vy+=-(B.y+ay*.9-3)*.2;B.vx*=.7;B.vy*=.7;B.x+=B.vx;B.y+=B.vy}else this.bow=null;
  this.air=o.gale||0;this.wet=o.wet||0;const w=(o.wind||0)+this.wind;this.cloth(w,o.floor==null?1e6:o.floor);this.hats(w);
  const D2=this.drops||(this.drops=[]),L=(this.wd||[]);for(const w of L){const age=this.clock-w.t0;if(age<50||age>1500)continue;if((this.clock+w.seed*13)%Math.round(26+age*.09)===0&&this.j){let q=null;if(w.part==='coat'&&this.coat){const c=this.coat;let b=-1e9;for(let k=0;k<c.c;k++){const i=((c.r-1)*c.c+k)*3;if(c.p[i+2]>-2&&c.p[i+1]>b&&n2(k,this.clock)>.35){b=c.p[i+1];q=[c.p[i],c.p[i+1]]}}}else if(w.part[0]==='a')q=this.j[w.part][2];else if(w.part[0]==='l')q=[this.j[w.part][1][0],this.j[w.part][1][1]];else q=[this.j.head[0]-f*9*s,this.j.head[1]+9*s];if(q)D2.push({x:q[0],y:q[1],vy:0,n:0,r:(.8+n2(this.clock,2)*.7)*s})}}
  for(const q of D2){q.n++;if(q.n>14){q.vy+=.42;q.y+=q.vy}if(q.y>(o.floor==null?this.y:o.floor)&&q.vy>0){q.hit=1;if(this.onDrop)this.onDrop(q.x,o.floor==null?this.y:o.floor,q.r)}}this.drops=D2.filter(q=>!q.hit&&q.n<220);
 }
 solve(p,air){
  const s=this.s,f=this.f,a=d=>d*D,j={},tw=a(p.tw),sw=5.4*Math.sin(tw),hw=3.1*Math.sin(tw*.75);
  let H=HIPH+p.py;const hx=p.px;
  // legs decide how high the hips can be
  if(!air)for(const [x,y,h] of [[p.fx,p.fy,hw],[p.bx,p.by,-hw]])if(y<1.5){const d=Math.abs(x-hx-h),m=Math.sqrt(Math.max(60,34.3*34.3-d*d))+y;if(H>m)H=m}
  H=Math.max(9,H);
  const rot=a(p.rot),cR=Math.cos(rot),sR=Math.sin(rot),cy=-H-4;
  const T=(X,Y)=>{let u=X*(2-p.st),v=Y*p.st;if(p.rot%360){const q=v-cy;[u,v]=[u*cR-q*sR,u*sR+q*cR+cy]}return [this.x+f*u*s,this.y+v*s]};
  const l1=a(p.lean-p.bend*.4),l2=a(p.lean+p.bend*.65),m=[hx+Math.sin(l1)*12.5,-H-Math.cos(l1)*12.5],n=[m[0]+Math.sin(l2)*12.5,m[1]-Math.cos(l2)*12.5];
  const Hd=a(p.lean*.55+p.bend*.35+p.hd+clamp(this.head.x,-20,20)),h=[n[0]+Math.sin(Hd)*(HEAD+5.4),n[1]-Math.cos(Hd)*(HEAD+5.4)];
  const ik=(A,B,l,r,dir)=>{let dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||.01;if(d>l+r-.2){const k=(l+r-.2)/d;dx*=k;dy*=k;d=l+r-.2}if(d<4){dx*=4/d;dy*=4/d;d=4}const q=(d*d+l*l-r*r)/(2*d),e=Math.sqrt(Math.max(0,l*l-q*q));return [[A[0]+dx/d*q-dy/d*e*dir,A[1]+dy/d*q+dx/d*e*dir],[A[0]+dx,A[1]+dy]]};
  const arm=(q,x,o)=>{const S=[n[0]+o+Math.sin(l2)*-3,n[1]+Math.cos(l2)*3.2],r=x*AL,[e,w]=ik(S,[S[0]+Math.sin(a(q))*r,S[1]+Math.cos(a(q))*r],UP,FORE,1);return [T(...S),T(...e),T(...w)]};
  const leg=(x,y,o)=>{const S=[hx+o,-H],[k,w]=ik(S,[x,-y],THIGH,SHIN,-1);if(!air&&k[1]>-3.5)k[1]=-3.5;return [T(...S),T(...k),T(...w)]};
  j.hip=T(hx,-H);j.mid=T(...m);j.neck=T(...n);j.head=T(...h);j.aF=arm(p.aF,p.xF,sw);j.aB=arm(p.aB,p.xB,-sw);j.lF=leg(p.fx,p.fy,hw);j.lB=leg(p.bx,p.by,-hw);j.tF=p.tx-p.rot;j.tB=p.tb-p.rot;j.back=Math.cos(tw)<-.1;this.j=j;
  const K=this.trail;if(K){const q=K==='B'?j.lB[2]:K==='F'?j.lF[2]:K==='H'?j.aF[2]:j.aB[2],r=K==='B'?j.lB[1]:K==='F'?j.lF[1]:K==='H'?j.aF[0]:j.aB[0];this.tr.push([q[0],q[1],r[0],r[1]]);if(this.tr.length>7)this.tr.shift()}else if(this.tr.length)this.tr.shift();
 }
 spine(t){const {hip,mid,neck}=this.j,c=[mid[0]*2-(hip[0]+neck[0])/2,mid[1]*2-(hip[1]+neck[1])/2],u=1-t;return [u*u*neck[0]+2*u*t*c[0]+t*t*hip[0],u*u*neck[1]+2*u*t*c[1]+t*t*hip[1]]}
 cloth(wind,floor){
  const s=this.s,j=this.j,yaw=this.yaw,F=this.costume,g=.34*s;
  const seg=(p,i,a,b,z,r)=>{
   // Include the friction margin when rejecting distant rows.
   const y=p[i+1],limit=r+1.1*s;
   if((y<a[1]-limit&&y<b[1]-limit)||(y>a[1]+limit&&y>b[1]+limit))return 0;
   const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[i]-a[0])*dx+(p[i+1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1),qx=p[i]-a[0]-dx*t,qy=p[i+1]-a[1]-dy*t,qz=p[i+2]-z,d=Math.sqrt(qx*qx+qy*qy+qz*qz)||.01;if(d<r){const k=(r-d)/d;p[i]+=qx*k;p[i+1]+=qy*k;p[i+2]+=qz*k;return 1}return d<r+1.1*s?1:0};
  // a coat lies on him: ribs, hips, both legs, and it bridges the gap between the knees instead of falling into it
  const SEG5=[[j.neck,j.mid,5.2],[j.mid,j.hip,5.4],[j.lF[0],j.lF[1],5],[j.lF[1],j.lF[2],4.4],[j.lB[0],j.lB[1],5],[j.lB[1],j.lB[2],4.4]];
  // Wind and floor clamps can push a vertex back inside after the last
  // constraint. Resolve overlapping body sections together, in depth only.
  let bounds;
  const separate=(c,side)=>{
   if(!bounds)bounds=SEG5.map(([a,b],k)=>{
    const dx=b[0]-a[0],dy=b[1]-a[1],r=[5.5,5.7,5.1,4.5,5.1,4.5][k]*s;
    return {x:a[0],y:a[1],dx,dy,len:dx*dx+dy*dy||1,z:k<2?0:(k<4?2.5:-2.5)*s,r2:r*r,
     left:Math.min(a[0],b[0])-r,right:Math.max(a[0],b[0])+r,top:Math.min(a[1],b[1])-r,bottom:Math.max(a[1],b[1])+r}
   });
   const p=c.p,lo=[],hi=[],sqrt=Math.sqrt;
   for(let i=0;i<p.length;i+=3){
    if(c.w[i/3]>=1)continue;
    const x=p[i],y=p[i+1],z=p[i+2];let n=0,inside=false;
    for(let k=0;k<bounds.length;k++){
     const b=bounds[k];if(x<b.left||x>b.right||y<b.top||y>b.bottom)continue;
     const u=x-b.x,v=y-b.y,t=clamp((u*b.dx+v*b.dy)/b.len,0,1),
      dx=u-t*b.dx,dy=v-t*b.dy,d=b.r2-dx*dx-dy*dy;
     if(d<=0)continue;
     const h=sqrt(d);lo[n]=b.z-h;hi[n]=b.z+h;
     if(z>lo[n]+.0001&&z<hi[n]-.0001)inside=true;
     n++;
    }
    if(!inside)continue;
    let l=z,h=z;
    for(let pass=0;pass<n;pass++){
     let moved=false;
     for(let k=0;k<n;k++)if(lo[k]<=h&&hi[k]>=l){
      if(lo[k]<l){l=lo[k];moved=true}
      if(hi[k]>h){h=hi[k];moved=true}
     }
     if(!moved)break;
    }
    const pref=side||c.t[i+2],next=l<0&&h>0&&Math.abs(pref)>.5*s?(pref>0?h:l):(z-l<h-z?l:h);
    p[i+2]=next;c.o[i+2]+=next-z; // preserve Verlet velocity
   }
  };
  const wear=(p,i)=>{let h=seg(p,i,j.mid,j.neck,0,5.5*s)+seg(p,i,j.hip,j.mid,0,5.7*s)+seg(p,i,j.lF[0],j.lF[1],2.5*s,5.1*s)+seg(p,i,j.lB[0],j.lB[1],-2.5*s,5.1*s)+seg(p,i,j.lF[1],j.lF[2],2.5*s,4.5*s)+seg(p,i,j.lB[1],j.lB[2],-2.5*s,4.5*s);if(Math.abs(j.lF[1][0]-j.lB[1][0])<17*s)h+=seg(p,i,j.lF[1],j.lB[1],0,3.8*s);if(p[i+1]>floor)p[i+1]=floor;
   // whatever the wind is pushing onto him stays on that side of him. it can't blow through
   const C=this.coat,ae=C.aero||0;if(Math.abs(ae)>.2&&C.out){const d=ae>0?1:-1,F=-C.out[(i/3)%C.c]*d;if(F>.12+Math.min(.4,Math.max(0,Math.abs(ae)-.55)*.6)){let bx=null;const y=p[i+1];for(const [a,b,r] of SEG5){const lo=Math.min(a[1],b[1]),hi=Math.max(a[1],b[1]);if(y<lo-1||y>hi+3*s)continue;const x=a[0]+(b[0]-a[0])*clamp((y-a[1])/((b[1]-a[1])||1),0,1)-d*r*Math.min(1,.25+F)*s;if(bx==null||(x-bx)*d<0)bx=x}if(bx!=null&&(p[i]-bx)*d>0){p[i]=bx;h++}}}return h};
  const hit=(p,i)=>{seg(p,i,j.lF[0],j.lF[1],2.5*s,5*s);seg(p,i,j.lB[0],j.lB[1],-2.5*s,5*s);seg(p,i,j.lF[1],j.lF[2],2.5*s,4.4*s);seg(p,i,j.lB[1],j.lB[2],-2.5*s,4.4*s);if(p[i+1]>floor)p[i+1]=floor};
  if(F&&this.coat){
   const [a0,a1,len,hem,rows,fit]=F.body,c=this.coat,top=F.wide||5.6;
   const down=[j.hip[0]-j.neck[0],j.hip[1]-j.neck[1]],dl=Math.hypot(...down)||1,ax=[down[0]/dl,down[1]/dl];
   for(let r=0;r<rows;r++){const v=r/(rows-1),t=(v*len+1.5)/SPINE,q=t<=1?this.spine(t):[j.hip[0]+ax[0]*(t-1)*SPINE*s,j.hip[1]+ax[1]*(t-1)*SPINE*s];
    const waist=.9-(F.tuck||0)*Math.sin(v*Math.PI),rad=(r===0?top*.8:v<fit?top*waist+(F.wide?v*18:0):top*waist+(hem-top*waist)*Math.pow((v-fit)/(1-fit),.85)+(F.wide?fit*18:0));
    for(let k=0;k<13;k++){const rag=r===rows-1?[3,-1.5,1.5,-3,2.5,0,3.4,-2,1,-3,3,-1,2][k]:0,an=(a0+(a1-a0)*k/12)*D+yaw,ox=Math.cos(an)*rad*s,oz=Math.sin(an)*rad*.8*s;if(r===0)(c.out||(c.out=[]))[k]=Math.cos(an);
     c.target(k,r,q[0]+ox*Math.abs(ax[1])*1+(-ax[1]<0?0:0),q[1]-ox*ax[0]*.9+(rag-(r>rows-3?(this.wound||0)*[1,5,2,7,1,4,8,1,6,2,4,8,2][k]*(r===rows-1?1:.3):0))*s,oz,r===0?1:v<fit?.62-.4*v/fit:F.wide&&v<.25?.12:.012)}}
   const WY=(P5Rig.WY||0)*this.s,WZ=P5Rig.WX||0,ps=Math.abs(WZ)>.02?Math.sign(WZ)*Math.min(.85,.34*Math.pow(Math.abs(WZ),.55))*Math.max(0,1-Math.abs(wind-WZ*.6)/.9):0;c.lift=WY*.3-Math.min(.12,Math.abs(WZ)*.05);c.sc=1;c.aero=clamp(wind+ps,-1.6,1.6);c.fric=.42+this.wet*.3;{const q=this.clock*.011+(this.sd5||(this.sd5=Math.random()*50)),n=.5+.32*Math.sin(q)+.26*Math.sin(q*2.7+1),A=Math.abs(c.aero);c.cling=clamp(n*1.25-A*.42+this.wet*.3,0,1)*Math.min(1,A*3)}this.wnd=wind+ps;c.step(g*(1+this.wet*.3),(wind*(.62+Math.min(.5,this.air*.18))+ps)*s,.955-this.wet*.02,wear,this.clock,this.air*(1-this.wet*.35));separate(c,0);
   // trousers: a tube of cloth round each leg, held at the hip and loose at the hem
  if(0){const G=F.legs;this.legs.forEach((c,q)=>{const e=q?j.lB:j.lF,z0=(q?-2.6:2.6)*s,ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),a1=ang(e[0],e[1]),a2=ang(e[1],e[2]);
   for(let r=0;r<8;r++){const v=r/7,u=-.05+v*(1+G.len+.05),A=u<1?e[0]:e[1],B=u<1?e[1]:e[2],k=u<1?u:u-1,bl=clamp((u-.75)/.5,0,1);let da=a2-a1;da=Math.atan2(Math.sin(da),Math.cos(da));const an=a1+da*bl,rad=(4.9+(G.w-4.9)*Math.pow(v,1.5))*s;
    const px=A[0]+(B[0]-A[0])*k,py=A[1]+(B[1]-A[1])*k;
    for(let i=0;i<9;i++){const th=i/8*TAU+yaw,o=Math.cos(th)*rad;c.target(i,r,px-Math.sin(an)*o*-1,py-Math.cos(an)*o,z0+Math.sin(th)*rad*.8,r===0?1:.7-.52*v)}}
   c.step(g,wind*.5*s,.93,null,this.clock+q*17)})}
  if(this.hang)this.hang.forEach((h,i)=>{const A=i?j.aB:j.aF;for(let r=0;r<5;r++)for(let k=0;k<4;k++){const t=k/3,z=(i?-3.5:4.5)*s;h.target(k,r,A[1][0]+(A[2][0]-A[1][0])*(.1+t*.9),A[1][1]+(A[2][1]-A[1][1])*(.1+t*.9)+r/4*F.hang*(.35+.65*t)*s,z+(r%2)*s,r?0:1)}h.step(g*.9,(wind*.7+(P5Rig.WX||0)*.35)*s,.94,null,this.clock+i*9,this.air*.8)});
  }
  // scarf: a strip of cloth from the knot at the back of the neck
  const f=this.f,N=j.neck,cw=this.cw,strips=cw?this.tails.slice(0,cw.t.length):this.scarf==='red'?this.tails:this.scarf==='old'?[this.old]:[];
  const WS5=this.ws5();strips.forEach((c,q)=>{
   const TL=this.tl5(),T2=this.tk5()===2;if(TL&&q)return;const C5=cw&&cw.t[q],WS=WS5,K5=TL?[j.hip[0]-f*3.4*s,j.hip[1]-1.5*s]:WS?[j.hip[0]-f*(q?3.4:5.4)*s,j.hip[1]-(q?1.2:2.6)*s]:C5&&C5.at&&C5.at(this,f,s,this.lash&&this.lash.t<=this.lash.hold||this.tether),L=(T2?92:this.sc5()?this.sc5().L[q]:C5?C5.L:WS?(q?52:58):this.scarf==='red'?(q?60:80):31)*s,W=(this.sc5()?7:C5?C5.W:WS?(q?8.6:9.6):this.scarf==='red'?(q?11:13.5):11)*s,rows=c.r,z=(q?-3.5:3)*s,kx=K5?K5[0]:N[0]-f*(3.5+q*1.5)*s,ky=K5?K5[1]:N[1]+(1+q*1.6)*s;
   const la=this.lash&&(this.lash.tail==='both'||this.lash.tail===q)?this.lash:null,te=this.tether&&q===(this.tether.tail||0)?this.tether:null;
   // a tail holds itself up: it leaves him low, sweeps back and curls at the end, and it never quite keeps still
   let tx5=kx,ty5=ky;const bu=Math.min(1,Math.hypot(this.pvx||0,this.vy||0)/11);
   for(let r=0;r<rows;r++){const u=r/(rows-1);
    let x=kx+(Math.abs(P5Rig.WX||0)>.12?Math.sign(P5Rig.WX):-f)*u*L*.22,y=ky+u*L*.97,w=r===0?1:0,nx=1,ny=0,wd=W*(.5+.62*Math.min(1,u*1.7));if(T2){const ld=this.ldt>0?Math.sin(Math.min(1,this.ldt/16)*Math.PI*.5):0,vy=this.air?clamp(this.vy||0,-10,13):0,an=.62-2.7*Math.pow(u,1.25)*(1-.8*bu)*(1-ld)+Math.sin(this.clock*.034-u*2.8)*(.1+.42*u)*(1-.5*bu)+Math.sin(this.clock*.15-u*5)*.2*bu*u-vy*(vy>0?.13:.1)*u-(this.lum||0)*4.2*u+ld*2.5*u;if(r){tx5-=f*Math.cos(an)*L/(rows-1);ty5+=Math.sin(an)*L/(rows-1)}x=tx5;y=ty5;w=r===0?1:.13*(1-.6*u);nx=Math.sin(an)*f;ny=Math.cos(an)}else if(TL){const an=.55-2.5*Math.pow(u,1.15)*(1-.55*bu)+Math.sin(this.clock*.045-u*3.2)*(.18+.5*u)+Math.sin(this.clock*.11-u*5)*.1*bu+clamp(this.vy||0,-9,9)*-.03*u;if(r){tx5-=f*Math.cos(an)*L/(rows-1);ty5+=Math.sin(an)*L/(rows-1)}x=tx5;y=ty5;w=r===0?1:.075*(1-.62*u);nx=Math.sin(an)*f;ny=Math.cos(an)}
    if(la){const k=(la.t-la.from)/(la.to-la.from),e=EASE.o(clamp((k-u*.3)/.7,0,1)),an=(la.a0+(la.a1-la.a0)*e)*D,R=la.len*s*u*(.55+.45*EASE.o(clamp(k*1.7,0,1)));if(k>=0&&la.t<=la.hold){x=kx+f*Math.cos(an)*R;y=ky+Math.sin(an)*R;w=1;nx=-Math.sin(an)*f;ny=Math.cos(an);wd=W*(1.15-.55*u)}}
    if(te){const dx=te.x-kx,dy=te.y-ky,d=Math.hypot(dx,dy)||1,sag=Math.sin(u*Math.PI)*(te.slack||0)*(q?1:1)*.25+Math.sin(u*Math.PI*3-this.clock*.9)*(te.wave||0);nx=-dy/d;ny=dx/d;x=kx+dx*u+nx*sag;y=ky+dy*u+ny*sag+Math.sin(u*Math.PI)*(te.slack||0);w=1;wd=W*(.8-.35*u)}
    for(let k=0;k<5;k++){const o=(k-2)*wd/4;c.target(k,r,x+nx*o,y+ny*o,z+((k%2?1:-1)*(1.9-u*.7)+(k-2)*.5)*s,w)}
   }
   if(!c.links){ // lengths from the relaxed shape only
    c.link()}
   // the air decides where it points. how he is facing barely matters once there is any wind
   const W0=P5Rig.WX||0,calm=Math.max(0,1-Math.abs(W0)*2.4),push=Math.abs(W0)>.02&&!this.tether?Math.sign(W0)*Math.min(1.25,.62*Math.pow(Math.abs(W0),.42)):0,still=Math.max(0,1-Math.abs(wind-W0*.6)/.5),flow=wind-f*.07*calm+push*still;
   if(te){c.p.set(c.t);c.o.set(c.t);c.was=1}else{if(c.was){c.was=0}c.lift=(P5Rig.WY||0)*.36*s*(1-this.wet*.3);c.sc=q?1.1:1;c.step(g*.6*(1+this.wet*.45)*(C5&&C5.g||1)*(WS5&&q?.3:1),(flow*(WS5&&q?1.35:1)-(WS5&&q?f*.16:0))*.6*s*(C5&&C5.w||1),.95-this.wet*.015,(p,i)=>{if(p[i+1]>floor)p[i+1]=floor-.2},this.clock*1.2+q*31,this.air*(1-this.wet*.3));if(!la)separate(c,z);for(let i=0;i<c.w.length;i++)if(c.p[i*3+1]>floor-1){c.o[i*3]+=(c.p[i*3]-c.o[i*3])*.45}}
  });
  // the last few shapes of a fast tail make its smear
  if(this.lash&&this.lash.t<=this.lash.hold&&this.lash.t>=this.lash.from){const c=this.tails[this.lash.tail===1?1:0],r=[];for(let i=0;i<c.r;i++){const k=(i*5+2)*3;r.push([c.p[k],c.p[k+1]])}this.smear.push(r);if(this.smear.length>5)this.smear.shift()}else if(this.smear.length)this.smear.shift();
  if(this.lash&&++this.lash.t>this.lash.hold+2)this.lash=null;
 }
 edge(c){return this.ps?shade(c[0]==='#'?c:'#444444',-.42):this.inkc}
 limb(g,pts,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(...pts[0]);
  // a soft joint instead of a hard hinge
  const [a,b,d]=pts,k=.72;g.lineTo(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k);g.quadraticCurveTo(b[0],b[1],b[0]+(d[0]-b[0])*(1-k),b[1]+(d[1]-b[1])*(1-k));g.lineTo(...d);g.stroke()}
 sleeve(g,A,F,back){const s=this.s,[c,t,w]=F.sleeve,q=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],col=back?dye(c)[1]:c,e=q(A[1],A[2],.78);
  this.limb(g,[A[0],A[1],e],(w*2+2.2*this.K)*s,this.edge(col));this.limb(g,[A[0],A[1],e],w*2*s,col);
  g.strokeStyle=dye(c)[back?0:1];g.lineWidth=1.3*s;for(const k of [.35,.62,.86]){const p=q(A[0],A[1],k),dx=A[1][0]-A[0][0],dy=A[1][1]-A[0][1],d=Math.hypot(dx,dy)||1;g.beginPath();g.moveTo(p[0]-dy/d*w*.8*s,p[1]+dx/d*w*.8*s);g.lineTo(p[0]+dy/d*w*.1*s+dx/d*2*s,p[1]-dx/d*w*.1*s+dy/d*2*s);g.stroke()}
  const p=q(A[1],A[2],.7);g.strokeStyle=t;g.lineWidth=(w*2+.6)*s;g.lineCap='butt';g.beginPath();g.moveTo(...p);g.lineTo(...e);g.stroke();g.lineCap='round'}
 leg(g,q,limb,Y,ink,sub,lx){const F=this.costume,e=q?this.j.lB:this.j.lF,s=this.s,f=this.f;if(!F){limb(e,Y);return}const dk=q?-.3:0;if(!F.legs)limb(e,Y);else{const mid=[e[1][0]+(e[2][0]-e[1][0])*.45,e[1][1]+(e[2][1]-e[1][1])*.45];if(!F.boots){this.limb(g,[mid,mid,e[2]],(5.9+2.6*this.K)*s,this.edge(Y));this.limb(g,[mid,mid,e[2]],5.9*s,Y)}this.limb(g,[e[0],e[1],mid],7.6*s,shade(F.legs.c,dk-.18))}
  const a=Math.atan2(e[2][1]-e[1][1],e[2][0]-e[1][0]);
  if(F.wraps){g.strokeStyle=shade(F.wraps,dk);g.lineWidth=2*s;for(let i=0;i<4;i++){const k=.5+i*.12,x=e[1][0]+(e[2][0]-e[1][0])*k,y=e[1][1]+(e[2][1]-e[1][1])*k;g.beginPath();g.moveTo(x-Math.sin(a)*3.6*s,y+Math.cos(a)*3.6*s);g.lineTo(x+Math.sin(a)*3.6*s+Math.cos(a)*1.5*s,y-Math.cos(a)*3.6*s+Math.sin(a)*1.5*s);g.stroke()}}
  if(F.boots){ // the sole stays flat while standing and the toe drops when the foot lifts
   const rot=-f*(q?this.j.tB:this.j.tF)*D,c=shade(F.boots,dk),hi=shade(F.boots,dk+.16>0?.16:dk*.3);
   const k0=.42,sx=e[1][0]+(e[2][0]-e[1][0])*k0,sy=e[1][1]+(e[2][1]-e[1][1])*k0,ex=e[2][0],ey=e[2][1]-2*s;
   for(const [col,o] of [[this.edge(c),1.3*this.K],[c,0]]){g.strokeStyle=g.fillStyle=col;g.lineCap='round';g.lineWidth=(7.6+o*2)*s;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.stroke();g.save();g.translate(ex,e[2][1]);g.rotate(rot);g.scale(f*s,s);g.beginPath();g.moveTo(-4.4-o,-6-o);g.quadraticCurveTo(3,-7-o,8.4+o,-2.6-o);g.quadraticCurveTo(10+o,.4,8+o,1.6+o);g.lineTo(-4.4-o,1.6+o);g.closePath();g.fill();if(!o){g.fillStyle=shade(F.boots,-.55);g.fillRect(-4.4,.3,13,1.5);g.fillStyle=hi;g.fillRect(0,-5,4,1.1)}g.restore()}
   g.strokeStyle=hi;g.lineWidth=2.4*s;g.beginPath();g.moveTo(sx-Math.sin(a)*4*s,sy+Math.cos(a)*4*s);g.lineTo(sx+Math.sin(a)*4*s,sy-Math.cos(a)*4*s);g.stroke()}
  if(this.legs)this.legs[q].draw(g,{sub:Math.min(sub,3),cols:q?{main:dye(shade(F.legs.c,-.28)),trim:dye(shade(F.legs.trim,-.28)),in:dye(shade(F.legs.c,-.6))}:{main:dye(F.legs.c),trim:dye(F.legs.trim),in:dye(shade(F.legs.c,-.5))},mat:(u,v)=>v>.92?'trim':'main',inner:false,line:this.ps?'dark':ink,lw:2.2*s*this.K,lx})}
 glove(g,A,c,ink){const s=this.s,p=A[2],q=[A[1][0]+(p[0]-A[1][0])*.7,A[1][1]+(p[1]-A[1][1])*.7];for(const [col,o] of [[this.edge(c),1.2*this.K],[c,0]]){g.strokeStyle=g.fillStyle=col;g.lineWidth=(7+o*2)*s;g.beginPath();g.moveTo(...q);g.lineTo(...p);g.stroke();g.beginPath();g.arc(p[0],p[1],(4.2+o)*s,0,TAU);g.fill();const an=Math.atan2(p[1]-q[1],p[0]-q[0]);g.lineWidth=(2.6+o*2)*s;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+Math.cos(an-this.f*.7)*4.6*s,p[1]+Math.sin(an-this.f*.7)*4.6*s);g.stroke()}g.strokeStyle=shade(c,.3);g.lineWidth=1.8*s;const an=Math.atan2(p[1]-q[1],p[0]-q[0]);g.beginPath();g.moveTo(q[0]-Math.sin(an)*3.4*s,q[1]+Math.cos(an)*3.4*s);g.lineTo(q[0]+Math.sin(an)*3.4*s,q[1]-Math.cos(an)*3.4*s);g.stroke()}
 belt(g,c,ink){const s=this.s,h=this.spine(.9),u=this.spine(.7),a=Math.atan2(h[1]-u[1],h[0]-u[0])-Math.PI/2;g.save();g.translate(...h);g.rotate(a);g.scale(this.f*s,s);g.fillStyle=this.edge(c);g.fillRect(-6-.8*this.K,-2.2-.8*this.K,12+1.6*this.K,4+1.6*this.K);g.fillStyle=c;g.fillRect(-6,-2.2,12,4);g.fillStyle='#d8b25a';g.fillRect(1.4,-2.6,3.6,4.8);
  g.rotate(clamp(-this.head.x*.02,-.6,.6));g.fillStyle=this.edge(c);g.fillRect(-6.8-.8*this.K,1.4-.8*this.K,5.4+1.6*this.K,6.4+1.6*this.K);g.fillStyle=shade(c,-.15);g.fillRect(-6.8,1.4,5.4,6.4);g.fillStyle=shade(c,.2);g.fillRect(-6.8,1.4,5.4,2);g.translate(4.4,2);g.rotate(clamp(-this.head.x*.05,-1,1)+Math.sin(this.clock*.05)*.08);g.fillStyle=ink;g.fillRect(-.6,0,1.2,3);g.fillRect(-3.4,2.6,6.8,8.4);g.fillStyle='#ffdf8e';g.fillRect(-2.3,4.4,4.6,4.8);g.fillStyle='#ff9f48';g.fillRect(-2.3,7.4,4.6,1.8);g.restore()}
 hat(g,H,ink){const [c,b,w,h]=H,s=this.s,j=this.j,a=Math.atan2(j.head[1]-j.neck[1],j.head[0]-j.neck[0])+Math.PI/2+clamp(this.head.x*.012,-.25,.25)*this.f;g.save();g.translate(...j.head);g.rotate(a);g.scale(this.f*s,s);
  for(const [col,o] of [[this.edge(c),1.3*this.K],[c,0]]){g.fillStyle=col;g.beginPath();if(w>20){g.moveTo(-w-o,-5+o);g.quadraticCurveTo(-7,-12-o,0,-13-h-o*1.4);g.quadraticCurveTo(7,-12-o,w+o,-5+o);g.quadraticCurveTo(0,-1+o,-w-o,-5+o)}else{g.ellipse(0,-8,w+o,4+o,0,0,TAU);g.fill();g.beginPath();g.moveTo(-10-o,-8);g.quadraticCurveTo(-10-o,-14-h-o,0,-14-h-o);g.quadraticCurveTo(10+o,-14-h-o,10+o,-8)}g.fill()}
  g.strokeStyle=b;g.lineWidth=w>20?1:2.6;g.beginPath();if(w>20){for(const k of [-.7,-.35,0,.35,.7]){g.moveTo(0,-12-h);g.lineTo(w*k,-5)}}else{g.moveTo(-9.6,-11);g.quadraticCurveTo(0,-8.6,9.6,-11)}g.stroke();g.restore()}
 collar(g,C,front){const s=this.s,j=this.j,f=this.f,n=j.neck,h=j.head,a=Math.atan2(h[1]-n[1],h[0]-n[0])+Math.PI/2;g.save();g.translate(n[0]+(h[0]-n[0])*.12,n[1]+(h[1]-n[1])*.12);g.rotate(a);g.scale(f*s,s);
  const roll=(y,w,h2,c,hi)=>{g.fillStyle=this.edge(c);g.beginPath();g.ellipse(0,y,w+1.1*this.K,h2+1.1*this.K,0,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(0,y,w,h2,0,0,TAU);g.fill();g.strokeStyle=hi;g.lineWidth=1;g.beginPath();g.ellipse(.5,y-.6,w-2.4,h2-1.4,0,3.5,5.7);g.stroke()};
  if(!front)roll(-1,8,3.6,C.in[1],C.in[1]);else{roll(2.6,8.6,4,C.main[1],C.main[2]);roll(-.4,7.6,3.4,C.main[2],C.main[3]);
   g.strokeStyle=C.main[0];g.lineWidth=.9;for(const [x,y,b] of [[-4,2,2],[0,3.6,-1.5],[4,2.4,-2]]){g.beginPath();g.moveTo(x,y-1.6);g.quadraticCurveTo(x+b*.6,y,x+b,y+1.8);g.stroke()}}
  g.restore()}
 // Drawn small and flat like a cel, held for two or three ticks, then inked with one contour and lit from one side.
 draw(g,o={}){if(!this.j)return;{const G=this.costume&&this.costume.flat;if(G&&G.dash5&&this.name==='dash'&&!o.nd){hatB=this;G.dash5(g,this,()=>this.draw(g,{...o,nd:1}),this.t||0);return}if(G&&G.aura&&!o.nd){G.aura(g,this,()=>this.draw(g,{...o,nd:1}));return}}const cw=this.cw;if(cw)o={...o,color:cw.Y,back:cw.Yb,mask:cw.head};
  const m=g.getTransform?Math.abs(g.getTransform().a)||1:1,s=this.s,q0=clamp(Math.ceil(m*4)/4,1,(P5Rig.CAP||1500)/(330*s)),Cq=this.cel&&this.cel.q,q=Cq>=q0&&Cq<=q0+.25?Cq:q0,W=(cw?450:330)*s,H=300*s,hold=CLIP[this.name]&&/lash|kick|toss|yank|bind|hurt/.test(this.name)?2:3,live=this.tether||this.tp||/zip|swing|dash/.test(this.name)?1:hold;
  let C=this.cel;if(!C||C.q!==q){const mk=()=>{const c=document.createElement('canvas');c.width=Math.ceil(W*q);c.height=Math.ceil(H*q);return c};C=this.cel={q,a:mk(),b:mk(),c:mk(),t:-99}}
  const key=this.fit+(this.dy5||'')+(this.dtk||'')+(o.color||'')+(o.rim||'')+this.f+(cw?cw.k:'');
  if(this.clock-C.t>=live||C.t>this.clock||C.key!==key||C.n!==this.name){C.t=this.clock;C.key=key;C.n=this.name;C.x=this.x;C.y=this.y;C.seed=(C.seed||0)+1;
   const A=C.a.getContext('2d'),B=C.b.getContext('2d'),R=C.c.getContext('2d'),clr=(x,c)=>{x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,c.width,c.height)};
   clr(A,C.a);A.setTransform(q,0,0,q,(W/2-this.x)*q,(H*.72-this.y)*q);{const dy=!this.costumeOverride&&this.dy5&&P5Rig.dyeOn&&P5Rig.dyeOn(A,this);try{this.cels(A,o,C.seed)}finally{if(dy)P5Rig.dyeOff(A)}if(this.dtk&&P5Rig.dirt5)P5Rig.dirt5(A,this,q,W,H)}
   clr(B,C.b);B.drawImage(C.a,0,0);B.globalCompositeOperation='source-in';B.fillStyle=o.ink||'#150f1e';B.fillRect(0,0,C.b.width,C.b.height);
   const rim=o.rim||'#ffe9c4',d=(o.rd||1)*1.5*s*q;clr(R,C.c);R.drawImage(C.a,0,0);R.globalCompositeOperation='source-in';R.fillStyle=rim;R.fillRect(0,0,C.c.width,C.c.height);R.globalCompositeOperation='destination-out';R.drawImage(C.a,-d,d*.8);
   A.setTransform(1,0,0,1,0,0);A.globalCompositeOperation='source-atop';A.globalAlpha=o.ra==null?.62:o.ra;A.drawImage(C.c,0,0);A.globalAlpha=1;if(this.dtk&&P5Rig.snow5)P5Rig.snow5(A,B,R,this,q);A.globalCompositeOperation='destination-over';const w=1.25*s*q;for(let i=0;i<10;i++){const a=i/10*TAU,ww=w*(1+.28*Math.sin(a*2+C.seed));A.drawImage(C.b,Math.cos(a)*ww,Math.sin(a)*ww)}}
  const X=this.x-C.x,Y=this.y-C.y;this.sweep(g);if(this.tk5()===2){if(this.tether)this.reach5(g,o.ink||'#150f1e');else if(this.tp)this.recoil5(g,o.ink||'#150f1e')}g.drawImage(C.a,C.x-W/2+X,C.y-H*.72+Y,W,H);if(this.scarf==='red'&&this.tether&&this.tk5()!==2)this.line(g,o);for(const q of this.drops||[]){const k=Math.min(1,q.n/14),st=1+Math.min(1.6,q.vy*.22)+(q.n<14?k*.7:0),r=q.r*(.5+k*.5);g.fillStyle='#7c0b1c';g.beginPath();g.moveTo(q.x,q.y-r*2.2*st);g.quadraticCurveTo(q.x+r*1.1,q.y-r*.3,q.x+r,q.y+r*.4);g.arc(q.x,q.y+r*.4,r,0,Math.PI);g.quadraticCurveTo(q.x-r*1.1,q.y-r*.3,q.x,q.y-r*2.2*st);g.fill();g.fillStyle='rgba(255,150,160,.8)';g.beginPath();g.arc(q.x-r*.3,q.y+r*.2,r*.24,0,TAU);g.fill()}}
 // calligraphic limb: width changes along its length, joints stay round
 tl(g,P,w,c){if(this.cw&&this.cw.fat)w=w.map(v=>v*this.cw.fat);const [a,b,d]=P,N=[],k=.66,p1=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],p2=[b[0]+(d[0]-b[0])*(1-k),b[1]+(d[1]-b[1])*(1-k)];
  N.push(a,[(a[0]+p1[0])/2,(a[1]+p1[1])/2],p1);for(const t of [.25,.5,.75]){const u=1-t;N.push([u*u*p1[0]+2*u*t*b[0]+t*t*p2[0],u*u*p1[1]+2*u*t*b[1]+t*t*p2[1]])}N.push(p2,[(p2[0]+d[0])/2,(p2[1]+d[1])/2],d);
  const L=[],R=[],n=N.length;for(let i=0;i<n;i++){const A=N[Math.max(0,i-1)],B=N[Math.min(n-1,i+1)],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,t=i/(n-1),h=(t<.5?w[0]+(w[1]-w[0])*t*2:w[1]+(w[2]-w[1])*(t-.5)*2)/2;L.push([N[i][0]-dy/l*h,N[i][1]+dx/l*h]);R.push([N[i][0]+dy/l*h,N[i][1]-dx/l*h])}
  g.fillStyle=c;g.beginPath();L.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));for(let i=n-1;i>=0;i--)g.lineTo(...R[i]);g.fill();g.beginPath();g.arc(a[0],a[1],w[0]/2,0,TAU);g.arc(d[0],d[1],w[2]/2,0,TAU);g.fill()}
 cels(g,o,seed){
  const s=this.s,f=this.f,F=this.costume,SK5=F&&F.flat&&F.flat.skin&&(!o.color||this.cw&&this.cw.neck===1)?F.flat.skin:null,Y=SK5?SK5[0]:o.color||'#ffc21a',Yb=SK5?SK5[1]:o.back||'#c77f12',J=this.j,jr=i=>Math.sin(seed*12.9+i*7.7)*.32*s,jt=(P,n)=>P.map((p,i)=>[p[0]+jr(n+i),p[1]+jr(n+i+9)]),
   aF=jt(J.aF,1),aB=jt(J.aB,4),lF=jt(J.lF,7),lB=jt(J.lB,10),at=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],dk=c=>shade(c,-.34,'#1b1038');
  g.lineJoin=g.lineCap='round';
  const strip=(c,m,sh,tr)=>{const n=3,R=c.r,K=c.c,P=c.p,cr=(a,b,q,d,t)=>.5*(2*b+(q-a)*t+(2*a-5*b+4*q-d)*t*t+(3*b-a-3*q+d)*t*t*t),pt=(k,v)=>{const r=Math.min(R-2,v|0),t=v-r,i=[Math.max(0,r-1),r,r+1,Math.min(R-1,r+2)].map(q=>(q*K+k)*3);return [cr(P[i[0]],P[i[1]],P[i[2]],P[i[3]],t),cr(P[i[0]+1],P[i[1]+1],P[i[2]+1],P[i[3]+1],t)]},band=(k0,k1,v0,v1,col)=>{g.fillStyle=col;g.beginPath();const N=Math.max(2,Math.round((v1-v0)*n));for(let i=0;i<=N;i++){const q=pt(k0,v0+(v1-v0)*i/N);i?g.lineTo(...q):g.moveTo(...q)}for(let i=N;i>=0;i--)g.lineTo(...pt(k1,v0+(v1-v0)*i/N));g.fill()};
   band(0,K-1,0,R-1,m);band(0,1,.6,R-1.02,sh);band(2,3,2,R-1.02,sh);if(tr){band(0,K-1,R-2.7,R-2.15,tr);band(0,K-1,R-1.75,R-1.45,tr)}
   // split, frayed end
   for(let k=0;k<K-1;k++){const a=pt(k,R-1.02),b=pt(k+1,R-1.02),u=pt(k,R-2),L=Math.hypot(a[0]-u[0],a[1]-u[1])||1,e=(k%2?5.5:3.2)*s;g.fillStyle=k%2?m:sh;g.beginPath();g.moveTo(...a);g.lineTo((a[0]+b[0])/2+(a[0]-u[0])/L*e,(a[1]+b[1])/2+(a[1]-u[1])/L*e);g.lineTo(...b);g.fill()}},
   // the tail itself: one thick brush of fur, thin where it leaves him, fat past the middle, pale at the end
   brush=c=>{if(this.tk5()===2){if(!this.tp&&!this.tether)this.plate5(g,this.mid5r());return}const M=[],n=c.r,D5=this.dyed();for(let i=0;i<n;i++){const k=(i*c.c+2)*3;M.push([c.p[k],c.p[k+1]])}this.fur5(g,M,D5,s)},
   red=this.dyed(),blue=['#3c4fa6','#26306f','#8f9ad0'],SC=this.scarf==='red'?red:blue,cw=this.cw,tail=this.tl5()?(c,q=0)=>{if(c===this.tails[0])brush(c)}:this.sc5()?(c,q=0)=>this.sh5(g,()=>this.sc5().draw(g,c,this,q,out)):cw?(c,q=0)=>cw.t[q]&&this.sh5(g,()=>cw.t[q].draw(g,c,this,strip,seed)):c=>strip(c,...SC),top5=n=>{if(cw&&!this.tether)cw.t.forEach((t,q)=>{if(t.fr===n&&!(out&&q===0))tail(this.tails[q],q)})};
  const out=this.lash&&this.lash.t<=this.lash.hold;
  if(cw){for(let q=cw.t.length-1;q>=0;q--)if(!cw.t[q].fr&&(q||!this.tether&&!out))tail(this.tails[q],q)}else if(this.scarf==='red'){tail(this.tails[1],1);if(!this.tether&&!out)tail(this.tails[0])}else if(this.scarf==='old')tail(this.old);
  const G=F&&F.flat,shoe=(e,to,c)=>{const a=-f*to*D,x=e[2][0],y=e[2][1];g.save();g.translate(x,y);g.rotate(a);g.scale(f*s,s);g.fillStyle=c;g.beginPath();g.moveTo(-3.8,-5.5);g.quadraticCurveTo(1.5,-6.4,4,-3.6);g.quadraticCurveTo(10.5,-2.4,11,1.2);g.lineTo(-4.2,1.2);g.quadraticCurveTo(-5.2,-2,-3.8,-5.5);g.fill();g.restore()},
   // nothing of a leg shows under its sole: the round end of a thick leg used to poke out below the foot
   leg=(e,to,q)=>{if(G&&G.over5)return leg0(e,to,q);const a=-f*to*D,c=Math.cos(a),n=Math.sin(a),P=(x,y)=>[e[2][0]+x*f*s*c-y*s*n,e[2][1]+x*f*s*n+y*s*c];g.save();g.beginPath();g.rect(-1e6,-1e6,2e6,2e6);g.moveTo(...P(-10,1.2));for(const [x,y] of [[14,1.2],[14,14],[-10,14]])g.lineTo(...P(x,y));g.closePath();g.clip('evenodd');leg0(e,to,q);g.restore()},
   leg0=(e,to,q)=>{const sk=q?Yb:Y;this.tl(g,e,[7.4*s,5.8*s,4*s],sk);if(!G)return shoe(e,to,sk);if(G.mark&&e===lF)G.mark(g,e,s);if(G.shortLeg){if(G.over5){shoe(e,to,G.shoe||sk);G.shortLeg(g,e,s,q);return}G.shortLeg(g,e,s,q);return shoe(e,to,G.shoe||sk)}const c=q?dk(G.leg):G.leg,k=G.len==null?.55:G.len,h=at(e[1],e[2],k),v=this['hv'+q]||(this['hv'+q]=[h[0],h[1]]);v[0]+=(h[0]-v[0])*.55;v[1]+=(h[1]-v[1])*.55;const lx=clamp(v[0]-h[0]+clamp((this.wnd||0)*1.7,-2.6,2.6)*s*(1+.3*Math.sin(this.clock*.21+q*2)),-5*s,5*s),ly=clamp(v[1]-h[1],-3*s,3*s);
    this.tl(g,[e[0],e[1],[h[0]+lx*.4,h[1]+ly*.4]],[9.6*s,8.6*s,(G.flare||8.6)*s],c);if(G.sock)this.tl(g,[at(e[1],e[2],.42),at(e[1],e[2],.7),e[2]],[6.2*s,5.6*s,4.8*s],q?dk(G.sock):G.sock);if(G.stripe){g.strokeStyle=q?dk(G.stripe):G.stripe;g.lineWidth=1.5*s;g.beginPath();g.moveTo(...at(e[0],e[1],.2));g.lineTo(...e[1]);g.lineTo(...at(e[1],e[2],.9));g.stroke()}if(G.shoe){shoe(e,to,q?dk(G.shoe):G.shoe);if(G.boot)this.tl(g,[at(e[1],e[2],.5),at(e[1],e[2],.75),e[2]],[7.4*s,6.6*s,6.4*s],q?dk(G.shoe):G.shoe)}else shoe(e,to,sk)},
   arm=(A,q)=>{const sk=q?Yb:Y;this.tl(g,A,[6.4*s,5.2*s,3.8*s],sk);if(G&&G.mark&&A===aF)G.mark(g,A,s);if(G&&G.under)this.tl(g,[A[1],at(A[1],A[2],.4),at(A[1],A[2],.8)],[6.8*s,6.4*s,5.4*s],q?dk(G.under):G.under);{const gl=G&&G.glove;g.fillStyle=gl?(q?dk(gl):gl):sk;if(gl)this.tl(g,[at(A[1],A[2],.66),at(A[1],A[2],.84),A[2]],[5.6*s,5.2*s,4.6*s],g.fillStyle);g.beginPath();g.arc(A[2][0],A[2][1],(gl?4:3.7)*s,0,TAU);g.fill()}if(G&&G.armd){const a=A[1],b=A[2];g.save();g.translate(a[0],a[1]);g.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));g.scale(s,s*f);G.armd(g,Math.hypot(b[0]-a[0],b[1]-a[1])/s,q);g.restore()}if(!G||!G.sleeve)return;const c=q?dk(G.sleeve):G.sleeve,k=G.arm==null?.1:G.arm,e=k<=0?at(A[0],A[1],1+k):at(A[1],A[2],k);this.tl(g,k<=0?[A[0],at(A[0],e,.5),e]:[A[0],A[1],e],[9*s,8*s,(G.cuff||8.4)*s],c);
     const p0=k<=0?at(A[0],e,.86):at(A[1],e,.2);if(G.trim){g.strokeStyle=q?dk(G.trim):G.trim;g.lineWidth=2.2*s;const dx=e[0]-p0[0],dy=e[1]-p0[1],l=Math.hypot(dx,dy)||1,w=(G.cuff||8.4)*.5*s;g.beginPath();g.moveTo(e[0]-dy/l*w,e[1]+dx/l*w);g.lineTo(e[0]+dy/l*w,e[1]-dx/l*w);g.stroke()}
     if(this.hang)hang(this.hang[q],c);if(G.sld)for(const [a,b] of [[A[0],A[1]],[A[1],e]]){g.save();g.translate(a[0],a[1]);g.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));g.scale(s,s*f);G.sld(g,Math.hypot(b[0]-a[0],b[1]-a[1])/s,q);g.restore()}},
   hang=(h,c)=>{const P=h.p,K=h.c,R=h.r;g.fillStyle=c;g.beginPath();for(let k=0;k<K;k++)k?g.lineTo(P[k*3],P[k*3+1]):g.moveTo(P[k*3],P[k*3+1]);for(let r=1;r<R;r++)g.lineTo(P[(r*K+K-1)*3],P[(r*K+K-1)*3+1]);for(let k=K-2;k>=0;k--)g.lineTo(P[((R-1)*K+k)*3],P[((R-1)*K+k)*3+1]);g.fill()};
  // coat: broad folds only, coloured by whole columns
  const coat=(side)=>{const c=this.coat,P=c.p,K=c.c,R=c.r,n=3,cr=(a,b,q,d,t)=>.5*(2*b+(q-a)*t+(2*a-5*b+4*q-d)*t*t+(3*b-a-3*q+d)*t*t*t),C=(K-1)*n,V=[];for(let r=0;r<R;r++){const row=[];for(let i=0;i<=C;i++){const k=Math.min(K-2,(i/n)|0),t=i/n-k,q=[Math.max(0,k-1),k,k+1,Math.min(K-1,k+2)].map(z=>(r*K+z)*3);row.push([0,1,2].map(z=>cr(P[q[0]+z],P[q[1]+z],P[q[2]+z],P[q[3]+z],t)))}V.push(row)}
   const B={};for(let i=0;i<C;i++){let nx=0,nz=0;for(let r=(R*.45)|0;r<R;r++){nx+=V[r][i+1][0]-V[r][i][0];nz+=V[r][i+1][2]-V[r][i][2]}const l=Math.hypot(nx,nz)||1,lit=(nx/l)*(side)*.0+(-nz/l)*f*.75*(side>0?1:-1);
    for(let r=0;r<R-1;r++){const a=V[r][i],b=V[r][i+1],c2=V[r+1][i+1],d=V[r+1][i],z=a[2]+b[2]+c2[2]+d[2];if(side>0?z<0:z>=0)continue;const cx=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]),inner=side>0?cx>0:cx<0,tr=G.trim&&(r>=R-2||(i<2||i>=C-2)&&G.edge),key=inner||(G.lin&&this.flow5>.05&&(i<G.lin*n*this.flow5||i>=C-G.lin*n*this.flow5))?'i':tr?'t':G.band&&r===G.band?'t':lit<-.12?'s':'m';(B[key]||(B[key]=[])).push(a,b,c2,d)}}
   const col={i:G.inner,t:side<0?dk(G.trim||G.coat):G.trim,s:G.shade||dk(G.coat),m:side<0?dk(G.coat):G.coat};for(const k of ['i','s','m','t'])if(B[k]){const q=B[k];g.fillStyle=g.strokeStyle=col[k];g.lineWidth=.7*s;g.beginPath();for(let i=0;i<q.length;i+=4){g.moveTo(q[i][0],q[i][1]);g.lineTo(q[i+1][0],q[i+1][1]);g.lineTo(q[i+2][0],q[i+2][1]);g.lineTo(q[i+3][0],q[i+3][1]);g.closePath()}g.fill();g.stroke()}if(side>0)ruin(V,C,R)};
  // Blood lives in the cloth: every fibre gets a wetness, so it folds, swings and hangs with the coat
  const wn=this.hurts(o),mx=(a,b,t)=>shade(a,0)&&(()=>{const p=hex(a),q=hex(b);return '#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')})();
  // --- soaking -----------------------------------------------------------------------------------
  // paint a stain on its own sheet, cut it to the garment, then tint it in so folds and seams still show
  // only as big as he is on the screen, and the same two sheets every time
  const tm=g.getTransform(),SB=(()=>{const h=J.hip,q=Math.max(Math.hypot(tm.a,tm.b),Math.hypot(tm.c,tm.d)),R=Math.ceil(170*s*q)+4,X=Math.floor(tm.a*h[0]+tm.c*h[1]+tm.e),Y5=Math.floor(tm.b*h[0]+tm.d*h[1]+tm.f),x0=Math.max(0,X-R),y0=Math.max(0,Y5-R);return [x0,y0,Math.min(g.canvas.width,X+R)-x0,Math.min(g.canvas.height,Y5+R)-y0]})(),sheet=n=>{const o=SHT5[n]||(SHT5[n]=(()=>{const c=document.createElement('canvas');c.width=c.height=64;return [c,c.getContext('2d')]})()),[c,x]=o;if(c.width<SB[2]||c.height<SB[3]){c.width=Math.max(c.width,Math.ceil(SB[2]/128)*128);c.height=Math.max(c.height,Math.ceil(SB[3]/128)*128)}else{x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,c.width,c.height)}x.setTransform(tm.a,tm.b,tm.c,tm.d,tm.e-SB[0],tm.f-SB[1]);x.lineCap=x.lineJoin='round';return o};
  const lum=c=>{const h=hex(c);return (h[0]*.3+h[1]*.59+h[2]*.11)/255},soak=(base,mask,draw)=>{if(SB[2]<2||SB[3]<2||typeof gfx5==='function'&&/^(low|perf)$/.test(gfx5()))return;const [M,m]=sheet(0);mask(m);const [A,a]=sheet(1);draw(a);a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='destination-in';a.drawImage(M,0,0);g.save();g.setTransform(1,0,0,1,0,0);const l=lum(base);if(l>.3){g.globalCompositeOperation='multiply';g.drawImage(A,0,0,SB[2],SB[3],SB[0],SB[1],SB[2],SB[3]);g.globalCompositeOperation='source-over';g.globalAlpha=.3;g.drawImage(A,0,0,SB[2],SB[3],SB[0],SB[1],SB[2],SB[3])}else{g.globalAlpha=.86;g.drawImage(A,0,0,SB[2],SB[3],SB[0],SB[1],SB[2],SB[3])}g.restore()};
  const loop=(x,P,c)=>{x.fillStyle=c;x.beginPath();const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],q=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?x.quadraticCurveTo(a[0],a[1],q[0],q[1]):x.moveTo(q[0],q[1])}{const a=P[0],b=P[1];x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}x.fill()};
  const tones=age=>{const o2=clamp((age-450)/900,0,1);return [mx('#c4283a','#8a4038',o2),mx('#a01226','#662420',o2),mx('#6d0716','#431512',o2)]};
  // put(X,Y) turns garment units into picture units
  const spill=(x,put,r,w,runs,len)=>{const T=tones(w.age),gr=1-Math.exp(-w.age/75),ph=w.seed*1.7,ring=(k,c,oy)=>{const P=[];for(let i=0;i<22;i++){const a=i/22*TAU,q=r*k*gr*(.84+.17*Math.sin(2*a+ph)+.12*Math.sin(3*a-ph*2)+.07*Math.sin(6*a+ph*3)+.05*Math.sin(11*a+ph));P.push(put(Math.cos(a)*q*.92,Math.sin(a)*q*1.06+oy))}loop(x,P,c)};
   const D=[];for(let k=0;k<runs;k++){const h=n2(w.seed+k*3,k+1),L=len*(.35+.65*n2(k+2,w.seed))*(1-Math.exp(-w.age/(120+k*60)));D.push([(k-(runs-1)/2+(h-.5)*.7)*r*.62,(.75+h*.6)*(.7+w.sev*.5),r*.45+L])}
   const drip=(k,c)=>{for(const [dx,dw,dl] of D){const A=[],B=[],n=9;for(let i=0;i<=n;i++){const t=i/n,wd=dw*k*(t<.12?1.5:1-.42*t+(t>.86?.5:0)),X=dx+Math.sin(t*4+dx)*.45;A.push(put(X-wd,t*dl));B.unshift(put(X+wd,t*dl))}const e=put(dx+Math.sin(4+dx)*.45,dl+dw*k*.9);loop(x,[...A,e,...B],c)}};
   ring(1.22,T[0]+'88',.6);drip(1.35,T[0]+'99');ring(1,T[1],.4);drip(1,T[1]);ring(.62,T[2],.8);drip(.5,T[2]);
   for(let k=0;k<7;k++){const a=n2(w.seed,k+20)*TAU,d=r*(1.35+n2(k,w.seed+9)*1.1)*Math.min(1,w.age/6),q=put(Math.cos(a)*d,Math.sin(a)*d*.8);x.fillStyle=T[1];x.beginPath();x.ellipse(q[0],q[1],(.35+n2(k,3)*.65)*s,(.4+n2(k,4)*.8)*s,0,0,TAU);x.fill()}};
  // a rip: cloth pulled open along two slits, the corner hanging down, wet skin in the gap
  const SH=[[[-1.05,-.2],[-.5,-.5],[-.28,-.26],[.2,-.6],[.42,-.3],[1.1,-.42],[.66,.02],[.5,.3],[.36,.98],[.14,.42],[-.14,.7],[-.3,.24],[-.7,.2]],[[-.9,-.55],[-.35,-.34],[0,-.62],[.5,-.3],[.95,-.1],[1.2,.3],[.55,.24],[.2,.86],[.02,.34],[-.36,.52],[-.5,.02],[-1.15,-.1]],[[-.7,-.8],[-.2,-.42],[.3,-.5],[.62,-.08],[1,.5],[.44,.38],[.3,1.02],[-.02,.5],[-.3,.62],[-.42,.05],[-1.1,-.3]]];
  const rip=(put,hl,hw,w,base,skin)=>{const e=Math.min(1,w.age/4),Sp=SH[w.seed%3],c=Math.cos(w.a*.55),q=Math.sin(w.a*.55),H2=hw*1.35*e,pt=(X,Y)=>put(X*c-Y*q,X*q+Y*c),pg=(P,col,k=1,dx=0,dy=0)=>{g.fillStyle=col;g.beginPath();P.forEach(([a,b],i)=>{const z=pt((a*k+dx)*hl,(b*k+dy)*H2);i?g.lineTo(...z):g.moveTo(...z)});g.fill()};
   pg(Sp,shade(base,-.62),1.16);pg(Sp,'#1b0710');pg(Sp,mx(skin,'#7d1420',.62),.8,.02,.1);pg(Sp,'#6a0716',.52,.05,.02);
   g.strokeStyle='#d5304a';g.lineWidth=Math.max(.45,hw*.2)*s;g.beginPath();g.moveTo(...pt(-.4*hl,-.12*H2));g.quadraticCurveTo(...pt(.05*hl,.1*H2),...pt(.52*hl,-.12*H2));g.stroke();
   // the hanging corner, its underside in shadow
   const F2=[[-.3,.24],[.14,.42],[-.05,1.75],[-.24,1.1]];pg(F2,shade(base,-.5),1,.05,.05);pg(F2,mx(base,'#7d0d20',.42));
   g.strokeStyle=shade(base,lum(base)>.35?-.35:.3);g.lineWidth=.32*s;for(const [a,b,d,f2] of [[-1.05,-.2,-1.42,-.02],[1.1,-.42,1.4,-.1],[.36,.98,.42,1.5]]){g.beginPath();g.moveTo(...pt(a*hl,b*H2));g.lineTo(...pt(d*hl,f2*H2));g.stroke()}};
  const ruin=(V,C,R)=>{const L=wn.filter(w=>w.part==='coat');if(!L.length)return;const F0=this.costume.body,len=F0[2],a0=F0[0],a1=F0[1],U=(u,v)=>{const x=clamp(u,0,1)*C,y=clamp(v,0,1)*(R-1),a=Math.min(C-1,x|0),b=Math.min(R-2,y|0),t=x-a,k=y-b,A=V[b][a],B=V[b][a+1],E=V[b+1][a],Z=V[b+1][a+1];return [0,1,2].map(z=>(A[z]*(1-t)+B[z]*t)*(1-k)+(E[z]*(1-t)+Z[z]*t)*k)};
   const mask=m=>{m.fillStyle=m.strokeStyle='#000';m.lineWidth=.9*s;m.beginPath();for(let r=0;r<R-1;r++)for(let i=0;i<C;i++){const a=V[r][i],b=V[r][i+1],c=V[r+1][i+1],d=V[r+1][i];if(a[2]+b[2]+c[2]+d[2]<0||(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])>0)continue;m.moveTo(a[0],a[1]);m.lineTo(b[0],b[1]);m.lineTo(c[0],c[1]);m.lineTo(d[0],d[1]);m.closePath()}m.fill();m.stroke()};
   const S=L.map(w=>{let u=((w.q*180-this.yaw/D)-a0)/(a1-a0);const per=360/(a1-a0);while(u<-.05)u+=per;while(u>1.05)u-=per;const c=U(u,w.v),d=U(u,w.v+.12),l=Math.hypot(d[0]-c[0],d[1]-c[1])||1,dn=[(d[0]-c[0])/l,(d[1]-c[1])/l];
     // near the wound use the cloth's own axes; further down follow the actual fabric
     return {w,put:(X,Y)=>{const v=w.v+Y/len;if(Y>4&&v<1){const q=U(u,v);return [q[0]+dn[1]*X*s,q[1]-dn[0]*X*s]}return [c[0]+(dn[1]*X+dn[0]*Y)*s,c[1]+(-dn[0]*X+dn[1]*Y)*s]}}});
   soak(G.coat,mask,x=>{for(const {w,put} of S)spill(x,put,3.2+w.sev*4.6,w,2+(w.sev*2.4|0),len*(1.02-w.v)*w.sev*1.15);
     // what runs down collects in the hem
     const tot=L.reduce((a,w)=>a+w.sev*(1-Math.exp(-w.age/260)),0);if(tot>.7){const T=tones(Math.min(...L.map(w=>w.age))),h=Math.min(.16,tot*.05);x.fillStyle=T[1];x.beginPath();for(let i=0;i<=C;i++){const q=U(i/C,1-h*(.55+.45*Math.sin(i*1.3)+.3*Math.sin(i*.47)));i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}for(let i=C;i>=0;i--){const q=U(i/C,1);x.lineTo(q[0],q[1]+2*s)}x.fill()}});
   for(const {w,put} of S)rip(put,(2.6+w.sev*3.6),(.9+w.sev*1.5),w,G.coat,Yb)};
  const limbs=(only)=>{const tr=G&&G.leg,SL=G&&G.sleeve,R={aF:[aF,Y,SL?G.sleeve:Y,G?(G.arm==null?.1:G.arm):0],aB:[aB,Yb,SL?dk(G.sleeve):Yb,G?(G.arm==null?.1:G.arm):0],lF:[lF,Y,tr?G.leg:Y,9],lB:[lB,Yb,tr?dk(G.leg):Yb,9]};
   for(const w of wn){if(w.part!==only)continue;if(w.part==='head'){const [hx,hy]=J.head,h=HEAD*s,k=1-Math.exp(-w.age/110),T=tones(w.age),X=hx-f*h*.62,Yy=hy-h*.78,N=[];for(let i=0;i<=12;i++){const a=(-2.24-1.75*k*i/12);N.push([hx+f*Math.cos(a)*h,hy+Math.sin(a)*h])}g.save();for(const [wd,c] of [[1.9,T[1]],[.8,T[2]]]){g.fillStyle=c;const A=[],B=[];N.forEach((q,i)=>{const t=i/12,z=wd*s*(t<.1?1.2:.9-.45*t+(t>.85?.35:0))/1.6,nx=(q[0]-hx)/h,ny=(q[1]-hy)/h;A.push([q[0]+nx*z,q[1]+ny*z]);B.unshift([q[0]-nx*z,q[1]-ny*z])});loop(g,[...A,...B],c)}g.fillStyle='#2a0810';g.beginPath();for(const q of [[-3.2,-2.6],[-.6,-1.1],[-1,.2],[2.6,3.1],[.2,1.5],[.5,.1]]){g.lineTo(X+f*q[0]*s,Yy+q[1]*s)}g.fill();g.restore();continue}
    const [P,skin,cloth,cov]=R[w.part],k=w.k,q=k<1?at(P[0],P[1],k):at(P[1],P[2],k-1),covered=G&&(w.part[0]==='l'||(cov>0?k<1+cov:k<1+cov)),base=covered?cloth:skin,e=k<1?P[1]:P[2],b=k<1?P[0]:P[1],l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,dn=[(e[0]-b[0])/l*.55,(e[1]-b[1])/l*.55+.45],dl=Math.hypot(...dn)||1,dx=dn[0]/dl,dy=dn[1]/dl,put=(X,Yy)=>[q[0]+(dy*X+dx*Yy)*s,q[1]+(-dx*X+dy*Yy)*s],W=w.part[0]==='l'?[9.4,8.4,(G&&G.flare)||8.4]:[8.6,7.8,4.4];
    soak(base,m=>{this.tl.call(this,m,P,W.map(z=>z*s),'#000')},x=>spill(x,put,1.9+w.sev*2.5,w,2,7+w.sev*12));if(covered)rip(put,1.8+w.sev*2,.6+w.sev*.85,w,base,skin);else{const pp=(m,n,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<=10;i++){const t=i/10*TAU,X=Math.cos(t)*(1.6+w.sev*2)*m,Z=Math.sin(t)*(.35+w.sev*.7)*n,cc=Math.cos(w.a),ss=Math.sin(w.a),z=put(X*cc-Z*ss,X*ss+Z*cc);i?g.lineTo(...z):g.moveTo(...z)}g.fill()};pp(1,1.3,'#5b0614');pp(.8,.5,'#d42a42')}}};
  const swap=J.back,A1=swap?aF:aB,A2=swap?aB:aF;
  if(o.pack){const n=J.neck,h=J.hip;g.save();g.translate(n[0],n[1]);g.rotate(Math.atan2(h[1]-n[1],h[0]-n[0])-Math.PI/2);g.scale(f*s,s);o.pack(g);g.restore()}
  const fluff=(a,b,u,r,k,q)=>{if(!k)return;const p=at(a,b,u),an=Math.atan2(b[1]-a[1],b[0]-a[0]);g.save();g.translate(...p);g.rotate(an);g.scale(s,s*f);g.fillStyle=q?dk(k):k;for(let i=0;i<7;i++){const v=(i/6-.5)*2;g.beginPath();g.arc(Math.sin(i*2.6)*1.1,v*r*.74,r*.52,0,TAU);g.fill()}if(!q){g.fillStyle='#cfd8e6';for(let i=0;i<3;i++){g.beginPath();g.arc(1.2,(i-1)*r*.6+1,r*.16,0,TAU);g.fill()}}if(G.holly&&r>5){g.fillStyle='#1f7a3f';for(const w of [-.7,.7]){g.beginPath();g.ellipse(-.4+w*1.6,r*.2+w*2.4,3.4,1.7,w*1.2+.3,0,TAU);g.fill()}g.fillStyle='#e01f2f';g.beginPath();g.arc(-.6,r*.2,1.4,0,TAU);g.fill()}g.restore()};
  const chestF=fn=>{const n=J.neck,h=J.hip;g.save();g.translate(n[0],n[1]);g.rotate(Math.atan2(h[1]-n[1],h[0]-n[0])-Math.PI/2);g.scale(f*s,s);this.cs5={x:n[0],y:n[1],a:Math.atan2(h[1]-n[1],h[0]-n[0])-Math.PI/2,f,s};hatB=this;fn(g,this.clock||0,this);g.restore()},shin=(e,q)=>{if(!G||!G.legd)return;const a=e[1],b=e[2];g.save();g.translate(a[0],a[1]);g.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));g.scale(s,s*-f);if(q)g.globalAlpha=.6;G.legd(g,Math.hypot(b[0]-a[0],b[1]-a[1])/s);g.restore()},wband=(A,q)=>{if(G&&G.wristc)this.tl(g,[at(A[1],A[2],.4),at(A[1],A[2],.66),at(A[1],A[2],.9)],[6.8*s,6.4*s,5.6*s],q?dk(G.wristc):G.wristc)};if(G&&G.behind)chestF(G.behind);
  arm(A1,1);wband(A1,1);if(G)fluff(A1[1],A1[2],.78,5.2,G.wrist,1);limbs(swap?'aF':'aB');if(G&&this.coat)coat(-1);leg(lB,J.tB,1);shin(lB,1);if(G)fluff(lB[1],lB[2],.74,6.6,G.ankle,1);limbs('lB');
  if(this.scarf&&!(G&&G.nocollar))this.wrap(g,SC,0);
  {const pts=[];for(let i=0;i<=10;i++)pts.push(this.spine(i/10));const body=G&&!G.bare?(G.shirt||G.coat):Y;for(const w of [G&&!G.bare?(G.slim?8.2:10.5):8]){g.strokeStyle=body;g.lineWidth=w*s;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}}
  leg(lF,J.tF,0);shin(lF,0);if(G)fluff(lF[1],lF[2],.74,6.6,G.ankle,0);limbs('lF');if(G&&this.coat)coat(1);if(cw)top5(1);
  if(G){this.tl(g,G.slim?[at(A1[0],A2[0],.3),at(A1[0],A2[0],.6),A2[0]]:[A1[0],at(A1[0],A2[0],.5),A2[0]],G.slim?[5.4*s,6.4*s,6.6*s]:[8.6*s,9.2*s,8.6*s],G.deco&&G.shirt&&G.body?G.shirt:G.sleeve||G.coat);if(G.deco){const n=J.neck,h=J.hip;g.save();g.translate(n[0],n[1]);g.rotate(Math.atan2(h[1]-n[1],h[0]-n[0])-Math.PI/2);g.scale(f*s,s);G.deco(g,this.clock);g.restore()}}
  // ring head: thick to thin like one brush stroke, and it stretches a little when he moves fast
  const hb=this.hb,hk=G&&G.topY===0?.3:1,wob=g=>{if(hb){g.translate(0,hb.y*hk);g.translate(0,-9);g.rotate(hb.a*hk);g.translate(0,9)}},headF=fn=>{const [hx,hy]=J.head,n=J.neck,an=Math.atan2(hy-n[1],hx-n[0])+Math.PI/2;g.save();g.translate(hx,hy);g.rotate(an);g.scale(f*s,s);hatB=this;fn(g,HEAD,clamp((this.head?this.head.x:0)*-.05*f+(P5Rig.WX||0)*f*.16+(hb?hb.a*2.2:0),-1.25,1.25),this.clock||0);g.restore()};if(G&&G.topB)headF((g,H,w,t)=>{g.beginPath();g.rect(-80,-80,160,160);g.arc(0,0,8.7,0,TAU,true);g.clip('evenodd');wob(g);G.topB(g,H,w,t)});
  if(o.mask){const [hx,hy]=J.head,n=J.neck,an=Math.atan2(hy-n[1],hx-n[0])+Math.PI/2;g.save();g.translate(hx,hy);g.rotate(an);g.scale(f*s,s);o.mask(g,F&&F.flat||{});g.restore()}else if(G&&G.face){const [hx,hy]=J.head,n=J.neck,an=Math.atan2(hy-n[1],hx-n[0])+Math.PI/2;g.save();g.translate(hx,hy);g.rotate(an);g.scale(f*s,s);G.face(g,this);g.restore()}else {const [hx,hy]=J.head,n=J.neck,an=Math.atan2(hy-n[1],hx-n[0])+Math.PI/2;g.save();g.translate(hx,hy);g.scale(s,s);
   // a true circle with the same thickness all the way round; only the shading turns with the head
   g.lineCap='butt';g.lineWidth=6;g.strokeStyle=Y;g.beginPath();g.arc(0,0,HEAD-.1,0,TAU);g.stroke();g.lineWidth=2;g.strokeStyle=Yb;g.beginPath();g.arc(0,0,HEAD+1.9,an+(f>0?1.75:-.1),an+(f>0?3.25:1.4));g.stroke();g.lineCap='round';g.restore()}
  limbs('head');if(G&&G.top){if(!o.mask&&!this.costumeOverride)headF(g=>{g.lineCap='butt';g.lineWidth=6;g.strokeStyle=o.color?Yb:G.shadeC||'#b8700c';g.beginPath();g.arc(0,0,HEAD-.1,Math.PI+(G.shA||.42),TAU-(G.shA||.42));g.stroke()});headF((g,H,w,t)=>{g.translate(0,G.topY==null?1.4:G.topY);wob(g);G.top(g,H,w,t)})}if(F&&F.hat){this.K=0;this.ps=1;this.hat(g,F.hat,'#000')}
  if(this.scarf)this.wrap(g,SC,1);
  if(this.scarf==='red'&&!this.tether&&out)tail(this.tails[0]);
  if(o.weapon){const h=A2[2],e=A2[1],an=Math.atan2(h[1]-e[1],h[0]-e[0]);g.save();g.translate(h[0],h[1]);g.rotate(an);g.scale(s,f*s);o.weapon(g);g.restore()}
  arm(A2,0);wband(A2,0);if(G)fluff(A2[1],A2[2],.78,5.2,G.wrist,0);if(G&&G.over)chestF(G.over);limbs(swap?'aB':'aF');if(cw)top5(2);
 }
 sh5(g,fn){g.save();fn();g.restore()}
 // some clothes come with a tail where the scarf goes. online only Yellow swaps, everybody else keeps their own
 ws5(){const G=this.costume&&this.costume.flat;return !!(G&&G.waist5&&this.scarf==='red'&&!this.cw)}
 tl5(){const G=this.costume&&this.costume.flat;return !!(G&&G.tail5&&(this.scarf==='red')&&(!this.cw||this.cw.neck===1))}
 // or something that is neither: a braid, a sword, feathers. he still throws it like a scarf
 sc5(){const G=this.costume&&this.costume.flat;return G&&G.scf&&this.scarf==='red'&&(!this.cw||this.cw.neck===1)?G.scf:null}
 tk5(){return this.tl5()?this.costume.flat.tail5:0}
 // a smooth line through points, walked at an even pace. gives back n+1 places with the way it is heading
 walk5(M,n){const m=M.length,F=[];for(let i=0;i<m-1;i++){const a=M[Math.max(0,i-1)],b=M[i],c=M[i+1],d=M[Math.min(m-1,i+2)];for(let k=0;k<5;k++){const t=k/5,cr=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);F.push([cr(0),cr(1)])}}F.push(M[m-1]);
  const A=[0];for(let i=1;i<F.length;i++)A.push(A[i-1]+Math.hypot(F[i][0]-F[i-1][0],F[i][1]-F[i-1][1]));const T=A[A.length-1]||1,O=[];let j=0;if(!n)n=clamp(Math.round(T/(7.6*this.s)),9,64);for(let i=0;i<=n;i++){const w=T*i/n;while(j<F.length-2&&A[j+1]<w)j++;const k=clamp((w-A[j])/((A[j+1]-A[j])||1),0,1);O.push([F[j][0]+(F[j+1][0]-F[j][0])*k,F[j][1]+(F[j+1][1]-F[j][1])*k])}
  return O.map((p,i)=>{const a=O[Math.max(0,i-1)],b=O[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [p[0],p[1],(b[0]-a[0])/l,(b[1]-a[1])/l]})}
 // the plated tail: every plate sits over the one after it, gold on the lip, a light in some of the joints, and a gold hook on the end
 plate5(g,M,ink){const s=this.s,Q=this.walk5(M),n=Q.length-1,f=this.f,D5=this.dyed(),tip=Math.max(2,Math.round(n*.13)),e=n-tip,W=u=>(5.1-2.9*Math.pow(u,.9))*s,pu=.55+.45*Math.sin(this.clock*.06),lum=this.lum||0;
  const P=(c,p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill()},o=(q,a,b)=>[q[0]+q[2]*a-q[3]*b,q[1]+q[3]*a+q[2]*b];g.lineJoin=g.lineCap='round';
  if(ink){g.strokeStyle=ink;for(let i=0;i<e;i++){g.lineWidth=2*W(i/n)+3.4*s;g.beginPath();g.moveTo(Q[i][0],Q[i][1]);g.lineTo(Q[i+1][0],Q[i+1][1]);g.stroke()}}
  {const w=W(e/n)*1.35,a=Q[e],L=[],R=[];for(let i=e;i<=n;i++){const v=(i-e)/tip,h=w*(1-v)*(1+.5*Math.sin(v*3));L.push(o(Q[i],0,h));R.push(o(Q[i],0,-h))}const S=[...L,...R.reverse()];if(ink){g.strokeStyle=ink;g.lineWidth=3*s;g.beginPath();S.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.stroke()}P(D5[2],S);P('#a8823f',[...R.slice().reverse().map((q,i)=>q),...Q.slice(e).reverse().map(q=>[q[0],q[1]])]);}
  for(let i=e-1;i>=0;i--){const a=Q[i],b=Q[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),w=W(i/n),c=D5[0],hi='#3f9a5f';
   P(c,[o(a,-.6*s,w*.82),o(a,l*.55,w*1.06),o(a,l*.86,w*1.36),o(a,l*1.3,w*.7),o(a,l*1.3,-w*.7),o(a,l*.86,-w*1.36),o(a,l*.55,-w*1.06),o(a,-.6*s,-w*.82)]);
   const u=f>0?-1:1;P(hi,[o(a,0,u*w*.2),o(a,l*.6,u*w*.3),o(a,l*.84,u*w*1.1),o(a,l*.5,u*w*.92),o(a,0,u*w*.7)]);
   P(D5[1],[o(a,l*.7,-u*w*1.3),o(a,l*1.05,-u*w*.6),o(a,l*.5,-u*w*.25),o(a,0,-u*w*.3),o(a,0,-u*w*.8)]);if(i%4===3){g.strokeStyle=lum>.05?'#e8c8ff':'#b66cff';g.globalAlpha=clamp(.35+.5*pu+lum,0,1);g.lineWidth=(1.1+lum)*s;g.beginPath();g.moveTo(...o(a,0,w*.55));g.lineTo(...o(a,-1.4*s,0));g.lineTo(...o(a,0,-w*.55));g.stroke();g.globalAlpha=1}
   else if(i%2===0){g.strokeStyle='#c6a35d';g.lineWidth=.8*s;g.beginPath();g.moveTo(...o(a,l*.9,w*1.2));g.lineTo(...o(a,l*1.15,0));g.lineTo(...o(a,l*.9,-w*1.2));g.stroke()}}}
 // where the tail leaves him, low on the back
 root5(){const h=this.j.hip,s=this.s;return [h[0]-this.f*3*s,h[1]-1.2*s]}
 mid5r(){const c=this.tails[0],M=[];for(let i=0;i<c.r;i++){const k=(i*c.c+2)*3;M.push([c.p[k],c.p[k+1]])}return M}
 // it has hold of something: a long pull with a belly in it, and the point goes once round whatever it caught
 reach5(g,ink){const te=this.tether,s=this.s,A=this.root5(),B=this.bow||{x:0,y:0},d=Math.hypot(te.x-A[0],te.y-A[1])||1,dx=(te.x-A[0])/d,dy=(te.y-A[1])/d,P=[],r=te.ring?17:0,D1=Math.max(1,d-r),wv=(te.wave||0)*1.5,lx=-this.f*16*s,q=Math.min(1,d/150);
  for(let i=0;i<=22;i++){const u=i/22,h=Math.sin(u*Math.PI),w=Math.sin(u*Math.PI*(3+wv*.09)-this.clock*.8)*wv*h,b=Math.pow(1-u,3)*u*4;P.push([A[0]+dx*D1*u-dy*w+B.x*q*h*1.25+lx*b,A[1]+dy*D1*u+dx*w+B.y*q*h+(te.slack||0)*h+5*s*b])}
  this.tp={P:P.map(p=>p.slice()),A,t:0};
  if(te.ring){const a0=Math.atan2(-dy,-dx),sg=this.f>0?1:-1,W=[];for(let i=1;i<=9;i++){const a=a0+sg*i/9*5.1,R=r+i*.25;W.push([te.x+Math.cos(a)*R,te.y+Math.sin(a)*R])}P.push(...W);const e=W[8],p=W[7],l=Math.hypot(e[0]-p[0],e[1]-p[1])||1;P.push([e[0]+(e[0]-p[0])/l*13,e[1]+(e[1]-p[1])/l*13]);for(const [c2,w] of [[ink,9],['#ffe0a8',5]]){g.strokeStyle=c2;g.lineWidth=w;g.beginPath();g.arc(te.x,te.y,15,0,TAU);g.stroke()}}
  this.plate5(g,P,ink)}
 // it has just let go: everything that was stretched out comes home, with a kick in it
 recoil5(g,ink){const T=this.tp,A=this.root5(),M=this.walk5(this.mid5r(),22),k=T.t/13,e=1-Math.pow(1-k,2.4),P=T.P.map((p,i)=>{const u=i/22,ox=(A[0]-T.A[0])*(1-u*.6),oy=(A[1]-T.A[1])*(1-u*.6),m=M[i],w=Math.sin(u*8-k*9)*20*this.s*(1-k)*u*Math.min(1,k*4);return [p[0]+ox+(m[0]-p[0]-ox)*e-m[3]*w,p[1]+oy+(m[1]-p[1]-oy)*e+m[2]*w]});this.plate5(g,P,ink)}
 fur5(g,M,D5,s,k0=1){const n=M.length,L=[],R=[],m=4,N=(n-1)*m,pt=v=>{const r=Math.min(n-2,v|0),t=v-r,a=M[Math.max(0,r-1)],b=M[r],c=M[r+1],d=M[Math.min(n-1,r+2)],cr=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);return [cr(0),cr(1)]},C=[];
  for(let i=0;i<=N;i++){const u=i/N,p=pt(i/m),q=pt(Math.min(n-1,i/m+.25)),o=pt(Math.max(0,i/m-.25)),dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,w=(2.5+6.3*Math.pow(Math.sin(Math.min(1,u*1.02)*Math.PI*.62+.02),1.6))*Math.min(1,(1-u)*4.2+.02)*s*k0,tu=i%8===5&&u>.16&&u<.95?1.24:1;C.push([p,dx/l,dy/l,w]);const bk=tu>1?-2.2*s:0;L.push([p[0]-dy/l*w*tu-dx/l*bk,p[1]+dx/l*w*tu-dy/l*bk]);R.push([p[0]+dy/l*w*(i%9===4&&u>.16&&u<.95?1.2:1),p[1]-dx/l*w])}
  const fill=(A,B,col)=>{g.fillStyle=col;g.beginPath();A.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));for(let i=B.length-1;i>=0;i--)g.lineTo(...B[i]);g.closePath();g.fill()};
  g.lineJoin='round';fill(L,R,D5[0]);const S5=C.map(([p,dx,dy,w],i)=>{const o=.18+.3*Math.sin(i*.9);return [p[0]+dy*w*o,p[1]-dx*w*o]});fill(S5.slice(2),R.slice(2),D5[1]);
  // the pale end, with a torn-paper edge where the colour changes
  const a=Math.round(N*.7),T1=L.slice(a),T2=R.slice(a),e=C[a],z=[];for(let i=0;i<=6;i++){const v=i/6*2-1,b=(i%2?-5:1)*s;z.push([e[0][0]-e[2]*e[3]*v*-1+e[1]*b,e[0][1]+e[1]*e[3]*v*-1+e[2]*b])}g.fillStyle=D5[2];g.beginPath();T1.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));for(let i=T2.length-1;i>=0;i--)g.lineTo(...T2[i]);for(const q of z.reverse())g.lineTo(...q);g.closePath();g.fill()}
 dyed(){if(this.cw)return this.cw.dye;const G=this.costume&&this.costume.flat;return G&&G.scarf||['#e8293f','#a3123b','#ffe3bd']}
 // the pulled scarf: knot, hand, target. A real curve with a bow in it, twisting as it goes
 line(g,o){const RC=this.dyed(),GL=this.costume&&this.costume.flat&&this.costume.flat.glove,te=this.tether,s=this.s,f=this.f,N=this.tl5()?this.j.hip:this.j.neck,Hn=this.j.aF[2],kx=N[0]-f*3*s,ky=N[1]+1.5*s,B=this.bow||{x:0,y:0},use=this.grip&&this.gk>.5,P=[],from=this.grip&&this.gk>.5?Hn:[kx,ky],ud=Math.hypot(from[0]-te.x,from[1]-te.y)||1,U=[(from[0]-te.x)/ud,(from[1]-te.y)/ud],at=(a,b)=>[te.x+U[0]*a-U[1]*b,te.y+U[1]*a+U[0]*b],end=te.ring?at(5,3.6):[te.x,te.y];
  const seg=(a,b,n,bx,by,wv)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,q=Math.min(1,d/160);for(let i=P.length?1:0;i<=n;i++){const u=i/n,h=Math.sin(u*Math.PI),w=Math.sin(u*Math.PI*3-this.clock*.8)*wv*h;P.push([a[0]+dx*u+(bx*q+0)*h+nx*w,a[1]+dy*u+by*q*h+ny*w])}};
  if(use){const m=[(kx+Hn[0])/2-f*3*s,(ky+Hn[1])/2+2*s];for(let i=0;i<=6;i++){const u=i/6,v=1-u;P.push([v*v*kx+2*u*v*m[0]+u*u*Hn[0],v*v*ky+2*u*v*m[1]+u*u*Hn[1]])}seg(Hn,end,24,B.x,B.y+(te.slack||0),te.wave||0)}else seg([kx,ky],end,26,B.x,B.y+(te.slack||0),te.wave||0);
  // threaded: in over the near side of the ring, round inside the hole, out behind it, and the loose end hangs
  if(te.ring)P.push(at(0,2.6),at(-1.5,-1),at(3,-4));
  const n=P.length,L=[],Q=[],M=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,u=i/(n-1),tw=this.tl5()?1.15:.5+.5*Math.abs(Math.cos(u*7+1)),w=(4.6-1.5*u)*s*tw*(this.sc5()?.3:this.cw&&this.cw.lw||1);L.push([P[i][0]-dy/l*w,P[i][1]+dx/l*w]);Q.push([P[i][0]+dy/l*w,P[i][1]-dx/l*w]);M.push([P[i][0]+dy/l*w*.1,P[i][1]-dx/l*w*.1])}
  const shape=(A,B)=>{g.beginPath();const sm=(V,st)=>{st?g.moveTo(...V[0]):g.lineTo(...V[0]);for(let i=1;i<V.length-1;i++)g.quadraticCurveTo(V[i][0],V[i][1],(V[i][0]+V[i+1][0])/2,(V[i][1]+V[i+1][1])/2);g.lineTo(...V[V.length-1])};sm(A,1);sm(B.slice().reverse(),0);g.closePath()};
  g.save();g.lineJoin=g.lineCap='round';
  if(te.ring){const a=at(3,-4),b=at(17,-6),sw=Math.sin(this.clock*.09)*3-B.x*.7,c=[b[0]+U[0]*8+sw*.4,b[1]+15],e=[b[0]+U[0]*5+sw,b[1]+31+B.y*.2],T=[a,b,c,e],A=[],Z=[];T.forEach((q,i)=>{const p=T[Math.max(0,i-1)],r=T[Math.min(3,i+1)],dx=r[0]-p[0],dy=r[1]-p[1],l=Math.hypot(dx,dy)||1,w=[2.6,3,3.8,4.6][i];A.push([q[0]-dy/l*w,q[1]+dx/l*w]);Z.push([q[0]+dy/l*w,q[1]-dx/l*w])});
   shape(A,Z);g.strokeStyle=o.ink||'#150f1e';g.lineWidth=2.6;g.stroke();g.fillStyle=RC[1];g.fill();g.strokeStyle=RC[2];g.lineWidth=1.6;for(const k of [.72,.86]){const m=(V)=>[V[2][0]+(V[3][0]-V[2][0])*k,V[2][1]+(V[3][1]-V[2][1])*k];g.beginPath();g.moveTo(...m(A));g.lineTo(...m(Z));g.stroke()}
   for(const [c2,w] of [[o.ink||'#120c18',9],['#ffe0a8',5]]){g.strokeStyle=c2;g.lineWidth=w;g.beginPath();g.arc(te.x,te.y,15,0,TAU);g.stroke()}}
  shape(L,Q);g.strokeStyle=o.ink||'#150f1e';g.lineWidth=2.6*s;g.stroke();g.fillStyle=RC[0];g.fill();shape(M,Q);g.fillStyle=RC[1];g.fill();if(!te.ring)for(const k of [n-4,n-3]){g.strokeStyle=RC[2];g.lineWidth=1.5*s;g.beginPath();g.moveTo(...L[k]);g.lineTo(...Q[k]);g.stroke()}
  if(this.cw&&this.cw.line)this.cw.line(g,P,s);{const Z=this.sc5();if(Z&&Z.line)Z.line(g,P,s,this)}
  if(use){g.fillStyle=o.ink||'#150f1e';g.beginPath();g.arc(Hn[0],Hn[1],4.6*s,0,TAU);g.fill();g.fillStyle=GL||o.color||'#ffc21a';g.beginPath();g.arc(Hn[0],Hn[1],3.4*s,0,TAU);g.fill()}g.restore()}
 // scarf wound twice round the neck, bunched up under the ring
 wrap(g,C,front){if(this.tl5()||this.ws5())return;const s=this.s,f=this.f,n=this.j.neck,h=this.j.head,a=Math.atan2(h[1]-n[1],h[0]-n[0])+Math.PI/2;g.save();g.translate(n[0]+(h[0]-n[0])*.1,n[1]+(h[1]-n[1])*.1);g.rotate(a);g.scale(f*s,s);if(this.cw&&this.cw.neck!==1){if(this.cw.neck)this.cw.neck(g,front,C)}else if(!front){g.fillStyle=C[1];g.beginPath();g.ellipse(-1,-2.2,8.6,4.4,0,0,TAU);g.fill()}else{g.fillStyle=C[1];g.beginPath();g.moveTo(-9.4,-1);g.quadraticCurveTo(-10,7.6,1,8);g.quadraticCurveTo(11.6,7,9.8,-1);g.quadraticCurveTo(1,4,-9.4,-1);g.fill();g.fillStyle=C[0];g.beginPath();g.moveTo(-9.6,-3.4);g.quadraticCurveTo(-10,3.4,.5,4.6);g.quadraticCurveTo(11.4,3.6,10.4,-3);g.quadraticCurveTo(1,1.4,-9.6,-3.4);g.fill();g.beginPath();g.moveTo(-8,2.6);g.quadraticCurveTo(-13,3,-12,8);g.quadraticCurveTo(-7,8.4,-4,5);g.fill()}g.restore()}
 sweep(g){this.swp(g,this.tr,15);if(this.smear.length>2)this.swp(g,this.smear.map(r=>[...r[r.length-1],...r[r.length>>1]]),30)}
 swp(g,T,WD){T=T.slice(-5);if(T.length<3)return;const n=T.length;g.save();for(const [w,c,al] of [[1,this.dyed()[0],.5],[.62,this.costume&&this.costume.flat&&(this.cw||this.costume.flat.scarf)?this.dyed()[2]:'#ff8a8f',.6],[.26,'#fff4ea',.95]]){g.globalAlpha=al;g.fillStyle=c;g.beginPath();const P=[],Q=[];for(let i=0;i<n-1;i++)for(let k=0;k<9;k++){const t=k/9,a=T[Math.max(0,i-1)],b=T[i],d=T[i+1],e=T[Math.min(n-1,i+2)],cr=m=>.5*(2*b[m]+(d[m]-a[m])*t+(2*a[m]-5*b[m]+4*d[m]-e[m])*t*t+(3*b[m]-a[m]-3*d[m]+e[m])*t*t*t),u=(i+t)/(n-1),x=cr(0),y=cr(1),rx=cr(2)-x,ry=cr(3)-y,L=Math.hypot(rx,ry)||1,W=WD*this.s*w*Math.pow(u,1.3);P.push([x-rx/L*5*this.s*u,y-ry/L*5*this.s*u]);Q.push([x+rx/L*W,y+ry/L*W])}P.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));for(let i=Q.length-1;i>=0;i--)g.lineTo(...Q[i]);g.fill()}g.restore()}
}
return {np,gaitN,G0,S0,AIR,L2,Body,chain,pend,boing,mv5,DIST,GAIT,FITS,LOOP,CLIP,clipLen,dye,shade,EASE,Cloth};
})();
