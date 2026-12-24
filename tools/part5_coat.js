// ================= the one everybody made =================
// joined into part5_game.js by build_game.py. a new look for the outfit they give him at the end: a slim jacket, tacked together, and everybody he helped has sewn one thing on it and left the thread hanging.
// the threads are light. with all ten it's finished. COAT2 is off until he has seen it, and then the old one goes on as it was
const COAT2=true;
function coat2(){const F=P5Rig.FITS,{pend}=P5Rig,INK5='#0d0f1f',GD='#ffd873',
 WHO=['bram','palm','moss','lark','pip','stitch','nell','eyelet','soot','orr'],
 HUE={stitch:'#ff9a5c',lark:'#ffd65a',orr:'#4fe0e0',pip:'#fff1c0',moss:'#9fe860',palm:'#ffb03c',soot:'#c79bff',eyelet:'#a9b8ff',bram:'#6fe0a8',nell:'#ff7f9c',violet:'#b48cff',nettle:'#bfeaff'},
 HL=()=>P5Rig.HELP||{},H=k=>k==='violet'?HL().petals>=6:!!HL()[k],num=()=>WHO.filter(H).length,tier=()=>{const n=num();return n>=10?3:n>=7?2:n>=4?1:0},thr=()=>[...WHO,'violet','nettle'].filter(H),
 P=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill()},
 L5=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.stroke()},
 E=(g,c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},
 tack=(g,c,p)=>{g.save();g.setLineDash([2.6,2.8]);L5(g,c,1.3,p);g.restore()},
 // a coat tail, thin, coming to a point, with one edge lit
 tail=(g,key,x,y,l,w,o,c,hi)=>{const p=pend(key,x,y,l,6,o),A=[],B=[];for(let i=0;i<6;i++){const q=p[Math.min(5,i+1)],r=p[Math.max(0,i-1)],dx=q[0]-r[0],dy=q[1]-r[1],m=Math.hypot(dx,dy)||1,k=w*[1,1.1,1,.8,.45,0][i];A.push([p[i][0]-dy/m*k,p[i][1]+dx/m*k]);B.push([p[i][0]+dy/m*k,p[i][1]-dx/m*k])}const all=[...A,...B.slice().reverse()];L5(g,INK5,2.2,[...all,all[0]]);P(g,c,all);if(hi)L5(g,hi,1.2,A.slice(1))},
 // the threads. each one wants to stand out behind him at its own height, like the ribs of a fan
 sim=(b)=>{const L=thr(),n=L.length,s=b.s,f=b.f,t=b.clock,T3=tier(),nk=b.j.neck,hp=b.j.hip,W=b.ev5||(b.ev5={k:t,p:[],n:'',st:0});let dt=clamp(t-W.k,0,4);if(t<W.k)dt=1;W.k=t;const far=W.x==null||Math.hypot(b.x-W.x,b.y-W.y)>170;W.vx=far||!dt?W.vx||0:(b.x-W.x)/dt;W.vy=far||!dt?W.vy||0:(b.y-W.y)/dt;W.x=b.x;W.y=b.y;
  const hit=/lash|kick/.test(b.name)&&b.t<13,m=8,len=(40+T3*7)*s,sg0=len/(m-1);W.L=L;
  L.forEach((k,i)=>{const u=n>1?i/(n-1):.5,ax=nk[0]+(hp[0]-nk[0])*(.12+.34*u)-f*3.6*s,ay=nk[1]+(hp[1]-nk[1])*(.12+.34*u),an=-.78+u*1.02,sg=sg0*(.86+.28*Math.abs(Math.sin(i*2.3))),cx=-f*Math.cos(an),cy=Math.sin(an);let p=W.p[i];if(!p||p.k!==k||far)p=W.p[i]={k,q:Array.from({length:m},(_,j)=>[ax+cx*j*sg,ay+cy*j*sg,ax+cx*j*sg,ay+cy*j*sg])};const Q=p.q;
   for(let d=0;d<dt;d++){for(let j=1;j<m;j++){const q=Q[j],v=j/(m-1),vx=(q[0]-q[2])*.86,vy=(q[1]-q[3])*.86,wv=Math.sin(t*.055-j*.8+i*.7);q[2]=q[0];q[3]=q[1];q[0]+=vx+(hit?f*.9*v:cx*.34)*s+wv*cy*.11*s;q[1]+=vy+(hit?cy*.5:cy*.34)*s+wv*.15*v*s}
    for(let r=0;r<4;r++){Q[0][0]=ax;Q[0][1]=ay;for(let j=1;j<m;j++){const a=Q[j-1],q=Q[j],dx=q[0]-a[0],dy=q[1]-a[1],l=Math.hypot(dx,dy)||1,e=(l-sg)/l;if(j===1){q[0]-=dx*e;q[1]-=dy*e}else{q[0]-=dx*e*.5;q[1]-=dy*e*.5;a[0]+=dx*e*.5;a[1]+=dy*e*.5}}}
    if(!b.air)for(const q of Q)if(q[1]>b.y-2*s)q[1]=b.y-2*s}
   Q[0][0]=ax;Q[0][1]=ay});W.p.length=n;return W},
 // one thread: a brush line, thick by him and nothing at the end. gold where it's sewn on, and their own colour by the tip
 brush=(g,Q,w,c,two)=>{const m=Q.length,A=[],B=[];for(let j=0;j<m;j++){const q=Q[Math.min(m-1,j+1)],r=Q[Math.max(0,j-1)],dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1,k=w*(two?Math.sin((j/(m-1)*.94+.03)*Math.PI):1-j/(m-1)*.8)/2;A.push([Q[j][0]-dy/l*k,Q[j][1]+dx/l*k]);B.unshift([Q[j][0]+dy/l*k,Q[j][1]-dx/l*k])}
  const go=(L,st)=>{st?g.moveTo(...L[0]):g.lineTo(...L[0]);for(let j=1;j<m-1;j++)g.quadraticCurveTo(L[j][0],L[j][1],(L[j][0]+L[j+1][0])/2,(L[j][1]+L[j+1][1])/2);g.lineTo(...L[m-1])};g.fillStyle=c;g.beginPath();go(A,1);go(B);g.closePath();g.fill()},
 grad=(g,a,z,k)=>{const q=g.createLinearGradient(a[0],a[1],z[0],z[1]);q.addColorStop(0,GD);q.addColorStop(.35,'#fff3cc');q.addColorStop(1,HUE[k]);return q},
 star=(g,c,x,y,r)=>{const a=g.globalAlpha;g.globalAlpha=a*.22;E(g,c,x,y,r*3);g.globalAlpha=a;E(g,c,x,y,r*1.25);E(g,'#fff',x,y,r*.7)},
 lines=(g,b,W)=>{const s=b.s,t=b.clock,T3=tier();W.p.forEach(({k,q:Q},i)=>{const e=Q[Q.length-1],c=grad(g,Q[0],e,k);g.globalAlpha=.16;brush(g,Q,5*s,c);g.globalAlpha=1;brush(g,Q,1.75*s,c);star(g,HUE[k],e[0],e[1],(1.05+.2*Math.sin(t*.08+i*1.7))*s);
   // a bit of light running down it, towards him
   if(T3){const u=1-((t*.012+i*.37)%1),j=u*(Q.length-1),a=Math.min(Q.length-2,j|0),v=j-a;g.globalAlpha=Math.sin(u*Math.PI);E(g,'#fff',Q[a][0]+(Q[a+1][0]-Q[a][0])*v,Q[a][1]+(Q[a+1][1]-Q[a][1])*v,1.05*s)}});g.globalAlpha=1},
 // hitting something: they come round with his arm, one fine line each
 cut=(g,b,W)=>{if(!/^lash|airlash/.test(b.name))return;const k=clamp((b.t-3)/9,0,1);if(k<=0||k>=1)return;const s=b.s,f=b.f,n=W.L.length,up=/U$|3$/.test(b.name)?-1:/2$/.test(b.name)?-1:1,cx=b.x+f*7*s,cy=b.y-42*s,e=1-Math.pow(1-k,3);
  W.L.forEach((h,i)=>{const r=(31+i*2.5+(i%3)*2.4)*s,A=(-1.9+e*2.75+i*.03)*up,sp=(1.9-.8*k)*up,Q=[];for(let j=0;j<11;j++){const a=A-sp*j/10;Q.push([cx+f*Math.cos(a)*r,cy+Math.sin(a)*r*.82])}const c=grad(g,Q[0],Q[10],h);g.globalAlpha=(1-k*k)*.2;brush(g,Q,6*s,c,1);g.globalAlpha=1-k*k;brush(g,Q,2.3*s,c,1)});g.globalAlpha=1},
 // the band round his neck is tied at the back. two thin ends, and they always trail behind him
 band=(g,b)=>{const s=b.s,f=b.f,t=b.clock,n=b.j.neck,m=7,W=b.bn5||(b.bn5={k:t,q:[]});const dt=t<W.k?1:clamp(t-W.k,0,4);W.k=t;[[25,.62,'#a3123b','#7a0d2c',2.1],[31,.3,'#e8293f','#ff8a8f',2.5]].forEach(([len,an,c,hi,w],i)=>{const sg=len*s/(m-1),ax=n[0]-f*(5.6-i)*s,ay=n[1]-(1.4-i*1.2)*s,cx=-f*Math.cos(an),cy=Math.sin(an);let Q=W.q[i];if(!Q||Math.hypot(Q[0][0]-ax,Q[0][1]-ay)>170)Q=W.q[i]=Array.from({length:m},(_,j)=>[ax+cx*j*sg,ay+cy*j*sg,ax+cx*j*sg,ay+cy*j*sg]);
  for(let d=0;d<dt;d++){for(let j=1;j<m;j++){const q=Q[j],v=j/(m-1),vx=(q[0]-q[2])*.84,vy=(q[1]-q[3])*.84,wv=Math.sin(t*.09-j*.95+i*1.9);q[2]=q[0];q[3]=q[1];q[0]+=vx+cx*.4*s;q[1]+=vy+(cy*.4+wv*.3*v)*s}
   for(let r=0;r<4;r++){Q[0][0]=ax;Q[0][1]=ay;for(let j=1;j<m;j++){const a=Q[j-1],q=Q[j],dx=q[0]-a[0],dy=q[1]-a[1],l=Math.hypot(dx,dy)||1,e=(l-sg)/l,h=j===1?1:.5;q[0]-=dx*e*h;q[1]-=dy*e*h;if(j>1){a[0]+=dx*e*.5;a[1]+=dy*e*.5}}}}
  Q[0][0]=ax;Q[0][1]=ay;const A=[],B=[];for(let j=0;j<m;j++){const q=Q[Math.min(m-1,j+1)],r=Q[Math.max(0,j-1)],dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1,k=w*s*[.7,.95,1,1.05,1.1,1,.25][j];A.push([Q[j][0]-dy/l*k,Q[j][1]+dx/l*k]);B.unshift([Q[j][0]+dy/l*k,Q[j][1]-dx/l*k])}
  const all=[...A,...B];L5(g,INK5,2.4*s,[...all,all[0]]);P(g,c,all);L5(g,hi,.9*s,(f>0?B.slice(1,-1):A.slice(1,-1)))})};
 let arm5=[0,0];
F.together={name:'Everybody’s',how:'Help enough people. They’ll know what to do',shirt:'#f3e2bd',body:[74,300,25,12.5,6,.4],cols:F.wanderer.cols,mat:F.wanderer.mat,flat:{...F.wanderer.flat,waist5:1,coat:'#2b3a72',shade:'#1b244c',inner:'#c98a34',trim:'#f0a23c',sleeve:'#2b3a72',shirt:'#f3e2bd',arm:.16,cuff:9,leg:'#211c33',len:.74,flare:8.6,shoe:'#1b1526',boot:1,get glove(){return 0},
 get scarf(){return ['#e8293f','#a3123b',tier()===3?'#ffd45a':'#ffe3bd']},
 behind:g=>{arm5=[0,0]},
 // orr's down the side of the leg, nell's round the top of the boot
 legd:(g,L)=>{if(H('orr'))L5(g,GD,1.1,[[L*.02,2.9],[L*.52,2.4]]);if(H('nell'))L5(g,GD,1.3,[[L*.56,-3],[L*.6,3]])},
 // moss did the top of the sleeve, stitch did the cuff
 sld:(g,L,q)=>{const up=!arm5[q];arm5[q]^=1;if(q)return;if(up&&H('moss'))L5(g,GD,1.2,[[1,-2.6],[L-1.5,-2.4]]);if(!up&&H('stitch'))for(const x of [L-4.4,L-1.9])L5(g,GD,1.2,[[x,-2.8],[x,2.8]])},
 deco:(g,t)=>{const T3=tier();
  // open down the front: shirt in the middle, an edge down the near side of the jacket
  P(g,'#2b3a72',[[-7.2,0],[-1.6,1],[-.4,9],[-1.4,18],[-7.6,18]]);P(g,'#1b244c',[[-7.2,0],[-4.8,.6],[-5.2,18],[-7.6,18]]);L5(g,'#f0a23c',1.7,[[-1.7,2],[-.2,9,-1.3,17]]);
  if(T3>=3)L5(g,'#ffe9a8',1,[[-1.7,2],[-.2,9,-1.3,17]]);
  if(H('bram'))L5(g,GD,1.4,[[-6.6,6],[-3.6,7.6,-.6,7.2]]);
  if(H('eyelet'))for(const y of [7.5,12.5]){E(g,INK5,3.2,y,1.5);E(g,GD,3.2,y,.95)}
  // the scarf, twice round his middle and tied at the back
  const RD='#e8293f',DK='#a3123b',br=Math.sin(t*.05)*.25;P(g,INK5,[[-8.4,16.2],[8.2,17.4],[8.7,25.4],[-8.8,25.2]]);
  g.fillStyle=DK;g.beginPath();g.moveTo(-7.4,17.2);g.quadraticCurveTo(1,20+br,7.3,18.4);g.lineTo(7.7,24.4);g.quadraticCurveTo(0,26,-7.8,24.2);g.fill();
  g.fillStyle=RD;g.beginPath();g.moveTo(-7.5,17.2);g.quadraticCurveTo(1,19.6+br,7.3,18.2);g.lineTo(7.5,21);g.quadraticCurveTo(1,22.6+br,-7.6,20.6);g.fill();g.beginPath();g.moveTo(-7.6,21.8);g.quadraticCurveTo(1,24.4,7.6,22);g.lineTo(7.6,23.6);g.quadraticCurveTo(0,25.8,-7.7,24);g.fill();
  if(H('palm'))L5(g,GD,1.3,[[-7,18.6],[1,21+br,7.2,19.6]]);
  E(g,INK5,-7.4,21,4);E(g,DK,-7.4,21.2,3);E(g,RD,-7.8,20.4,2.3)},
 over:(g,t)=>{// one smooth band, close to his neck. soot's stitch runs round it
  g.fillStyle=INK5;g.beginPath();g.moveTo(-9,-3.6);g.quadraticCurveTo(-10,4.8,.6,5.6);g.quadraticCurveTo(10.8,4.8,10,-3.4);g.quadraticCurveTo(1,.4,-9,-3.6);g.fill();
  g.fillStyle='#a3123b';g.beginPath();g.moveTo(-7.9,-2);g.quadraticCurveTo(-8.4,3.6,.6,4.4);g.quadraticCurveTo(9.6,3.6,9,-1.8);g.quadraticCurveTo(1,2,-7.9,-2);g.fill();
  g.fillStyle='#e8293f';g.beginPath();g.moveTo(-8,-2.4);g.quadraticCurveTo(-8.3,1.8,.6,2.8);g.quadraticCurveTo(9.4,1.8,9,-2.2);g.quadraticCurveTo(1,1.4,-8,-2.4);g.fill();
  if(H('soot'))L5(g,GD,1.1,[[-7.5,-.2],[.6,3.9,8.7,0]]);
  // lark's light, on the end of the front knot. pip's is a little cross on the back
  if(H('lark')){g.save();const a=.75+.25*Math.sin(t*.09);g.globalAlpha*=.28*a;E(g,HUE.lark,5.4,21,5);g.restore();E(g,INK5,5.4,21,2.2);E(g,HUE.lark,5.4,21,1.5);E(g,'#fff',5.4,20.8,.7)}
  if(H('pip'))for(const d of [-1,1])L5(g,GD,1.2,[[-5.6,11.4-d*1.7],[-2.8,11.4+d*1.7]])},
 // the light he goes about in, all of it behind him
 aura:(g,b,D)=>{if(!b.j||!thr().length){if(b.j)band(g,b);D();return}const T3=tier(),s=b.s,t=b.clock,W=sim(b),c=[b.x,b.y-44*s];g.save();
  if(T3>=2){const r=(T3===3?74:52)*s,q=(T3===3?.3:.15)+.05*Math.sin(t*.05),G=g.createRadialGradient(c[0]-b.f*12*s,c[1],4*s,c[0]-b.f*12*s,c[1],r);G.addColorStop(0,`rgba(255,214,130,${q})`);G.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=G;g.fillRect(c[0]-r-14*s,c[1]-r,r*2+28*s,r*2)}
  // finished: bits of it come off and go up
  if(T3===3)for(let i=0;i<6;i++){const u=(t*.0085+i*.167)%1,k=W.L[(i*3)%W.L.length],x=b.x+(Math.sin(i*2.4)*26+Math.sin(t*.03+i)*4)*s,y=b.y-(6+u*92)*s;g.globalAlpha=Math.sin(u*Math.PI)*.9;star(g,i%2?GD:HUE[k],x,y,(.8+.3*Math.sin(i*5))*s)}
  g.globalAlpha=1;lines(g,b,W);cut(g,b,W);g.restore();band(g,b);D();g.save();
  // he lands, and it goes out along the floor
  if(b.ldt>0&&b.ldt<=22){if(!W.ld)W.ld=[b.x,b.y,t]}else if(W.ld&&t-W.ld[2]>20)W.ld=null;if(W.ld){const a=clamp((t-W.ld[2])/18,0,1),n=W.L.length;if(a<1)W.L.forEach((k,i)=>{const f=i%2?1:-1,l=(16+i*4.4+T3*8)*s,e=1-Math.pow(1-a,3);g.globalAlpha=1-a;L5(g,i%3?GD:HUE[k],1.3*s*(1-a*.6),[[W.ld[0]+f*l*e*.45,W.ld[1]-(1.4+i*.5)*s],[W.ld[0]+f*l*e,W.ld[1]-(1.6+i*1.1*e)*s]])})}
  g.restore()},
 // everybody pulls at once, and he goes through like the end of a thread through a needle
 dash5:(g,b,D,t)=>{const L=thr(),n=L.length,T3=tier(),s=b.s,f=b.f;if(!n||!b.j){D();return}const W=sim(b),c=b.y-40*s,k=Math.sin(clamp(t/12,0,1)*Math.PI),tip=[b.x+f*(40+T3*7)*s,c-3*s],bl=(50+T3*20)*s*(.35+.65*k);g.save();g.lineCap='round';
  const one=i=>{const u=n>1?i/(n-1)-.5:0,ph=u*50*s*(.3+.7*k),x0=b.x-f*bl*(1-.7*Math.abs(u)),y0=c+ph,Q=[],B=[[x0,y0],[b.x-f*4*s,y0],[b.x+f*14*s,c+ph*.5],tip];for(let j=0;j<9;j++){const v=1-j/8,w=1-v;Q.push([0,1].map(z=>w*w*w*B[0][z]+3*w*w*v*B[1][z]+3*w*v*v*B[2][z]+v*v*v*B[3][z]))}const cc=grad(g,tip,B[0],L[i]);g.globalAlpha=.18;brush(g,Q,5.4*s,cc);g.globalAlpha=1;brush(g,Q,1.9*s,cc)};
  L.forEach((q,i)=>{if(i%2)one(i)});g.restore();D();g.save();g.lineCap='round';L.forEach((q,i)=>{if(!(i%2))one(i)});
  g.globalAlpha=k;star(g,GD,tip[0],tip[1],(1.9+T3*.6)*s);if(T3>=2)L5(g,'#fff',1*s,[[tip[0]-f*20*s,tip[1]],[tip[0]+f*(16+T3*6)*s,tip[1]]]);if(T3===3)L5(g,'#fff',.9*s,[[tip[0],tip[1]-11*s*k],[tip[0],tip[1]+11*s*k]]);g.restore()}}}}
P5Rig.coat2=coat2;if(COAT2)coat2();
// worn while he walks about: who he has helped can change at any time
if(COAT2){const s0=supTick;supTick=function(){s0();if(S&&S.t%60===1)P5Rig.HELP=helpOf(S.sv)}}
