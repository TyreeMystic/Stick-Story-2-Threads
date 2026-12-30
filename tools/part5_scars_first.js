// ================= the First. he's no bigger than she is, and he's got the square =================
{
const {X,Y,OX,OY,mix,h9,K5,F5,INKW}=SC5.H,Lz=SC5.L,MN=SC5.MN,{WHO,K9,kit}=MN,{IK,glow,strand,curve,sheet,limb,lock}=SC5.GR,k9=()=>S.sv.k9,R9=(a,b)=>a+Math.random()*(b-a),TAU9=Math.PI*2,sg9=v=>v<0?-1:1;
const FS=SC5.FS={},BL='#6fc8ff',HI='#e6f8ff';
const lg=(g,x0,y0,x1,y1,...c)=>{const m=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>m.addColorStop(i/(c.length-1),k));return m};
// ---- what's inside his coat. it's a long way down, and it doesn't move when he does
let SK=null;const smo=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const space=()=>{if(SK)return SK;const n=340,c=P5FX.mk(n,n),q=c.getContext('2d'),I=q.createImageData(n,n),D=I.data,N=17,nz=(x,y,s)=>h9(((x%s)+s)%s,((y%s)+s)%s,771+s),vn=(x,y,s)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,U=u*u*(3-2*u),V=v*v*(3-2*v);return (nz(a,b,s)*(1-U)+nz(a+1,b,s)*U)*(1-V)+(nz(a,b+1,s)*(1-U)+nz(a+1,b+1,s)*U)*V},fb=(x,y)=>{let s=0,a=.5,k=4;for(let i=0;i<4;i++){s+=a*vn(x*k,y*k,k);k*=2;a*=.5}return s/.94};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n,a=fb(u,v),b=fb(u+a*.55+.2,v+a*.4+.1),f=fb(u+b*.5,v-a*.35+.4),k=smo(.36,.68,b),w=smo(.48,.72,f),j=(y*n+x)*4;D[j]=10+k*70+w*168;D[j+1]=12+k*50+w*116;D[j+2]=40+k*165+w*62;D[j+3]=255}q.putImageData(I,0,0);for(let i=0;i<190;i++){q.globalAlpha=.4+h9(i,1,772)*.6;q.fillStyle=i%4?'#ffffff':'#ffd0f0';const s=h9(i,2,772)>.93?1.8:.8;q.fillRect(h9(i,3,772)*n,h9(i,4,772)*n,s,s)}return SK=c};
FS.space=space;
const PT=(g,k=.62)=>{const p=g.createPattern(space(),'repeat'),c=S.cam,t=S.t;p.setTransform(new DOMMatrix([k,0,0,k,c.x*.7+t*.05,c.y*.7+t*.02]));return p};
// a square. it sits flat, always. it's the only thing about him that's never at an angle
const sq=FS.sq=(g,x,y,s,w,c,b=0)=>{g.save();if(b){g.shadowColor='rgba(80,170,255,1)';g.shadowBlur=b}g.lineJoin='miter';g.strokeStyle=c;g.lineWidth=w;g.strokeRect(x-s/2,y-s/2,s,s);g.restore()};
const box=FS.box=(g,x,y,s,a=1)=>{glow(g,x,y,s*2.1,'110,190,255',.5*a);g.save();g.beginPath();g.rect(x-s/2,y-s/2,s,s);g.fillStyle='#04050f';g.fill();g.clip();const m=g.createRadialGradient(x,y,1,x,y,s*.72);m.addColorStop(0,'#fff');m.addColorStop(.2,'#a9deff');m.addColorStop(.6,'#4050d8');m.addColorStop(1,'rgba(6,6,30,0)');g.fillStyle=m;g.fillRect(x-s,y-s,s*2,s*2);g.restore();sq(g,x,y,s,s*.27,'#05060f');sq(g,x,y,s,s*.15,'#7fd4ff',14);sq(g,x,y,s,s*.07,'#fff')};
const thread=(g,P,w=1)=>{for(const [a,c] of [[5*w,'#05060f'],[3*w,'#2f9bff'],[1.1*w,'#eaf8ff']]){g.strokeStyle=c;g.lineWidth=a;g.lineCap='round';g.beginPath();curve(g,P);g.stroke()}};
const hemg=(g,C,w=2)=>{const m=C[0].length-1;for(const [a,c] of [[w*2.4,'rgba(60,150,255,.4)'],[w,HI]]){g.strokeStyle=c;g.lineWidth=a;g.lineCap='round';g.beginPath();C.forEach((q,i)=>{const b=q[m];if(!i)g.moveTo(b[0],b[1]);else{const p=C[i-1][m];g.quadraticCurveTo((p[0]+b[0])/2,(p[1]+b[1])/2+4,b[0],b[1])}});g.stroke()}};
// ---- him
const look=FS.look=(g,e,t)=>{const j=e.b.j,f=e.f,fl=MN.st()&&MN.st().i==='first'?MN.st().A.f:e.fy9||e.y,N=j.neck,H=j.hip,D=j.head,v=clamp(e.vx||0,-14,14),go=e.m==='go',dead=e.dk||0;e.wg=lerpn(e.wg==null?.3:e.wg,go?1:.3,.08);const dx=H[0]-N[0],dy=H[1]-N[1],tl=Math.hypot(dx,dy)||1,ux=dx/tl,uy=dy/tl,px=uy*f,py=-ux*f,at=(u,s)=>[N[0]+dx*u+px*s,N[1]+dy*u+py*s],z=tl/26.9,wind=-v*.05-f*(.13+.12*e.wg);// s: + is his front
 IK.c='#05060f';g.lineCap=g.lineJoin='round';const pt=PT(g),O={dk:'rgba(2,3,20,.42)',lt:'rgba(190,220,255,.1)',fd:'rgba(3,4,24,.55)',ink:2.6,hem:4};
 // the coat behind him. outside, nothing. inside, all of that
 {const C=[];for(let i=0;i<9;i++){const u=i/8,[ax,ay]=at(.0+u*.7,-4.6-u*1);C.push(strand(e,'ct'+i,ax,ay,11,(9.6-u*3.6)*z,{w:wind*(3.5-u*3.3)-f*.04,fl:fl+1,ph:i*.8,s:.2+.16*(1-u),f:.045,g:.34+u*.16,c:.9,dx:f*(8-u*7)*z}))}sheet(g,C,pt,O);hemg(g,C,1.9)}
 // the arm further away
 const hand=(A,far)=>{const c=A[2];g.fillStyle='#05060f';g.beginPath();g.arc(c[0],c[1],4.9*z,0,TAU9);g.fill();g.fillStyle=far?'#b8cdea':'#f3faff';g.beginPath();g.arc(c[0],c[1],3.4*z,0,TAU9);g.fill()};
 const arm=(A,k,far)=>{const [a,b,c]=A,C=[],q0=.42;for(let i=0;i<6;i++){const u=i/5,w=q0+u*(1.8-q0),p=w<1?[a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w]:[b[0]+(c[0]-b[0])*(w-1),b[1]+(c[1]-b[1])*(w-1)];C.push(strand(e,k+i,p[0],p[1]+1,6,(1.2+Math.pow(Math.sin(Math.PI*Math.min(1,u*.86+.1)),1.2)*(far?3.6:3))*z,{w:wind*.9,fl,ph:i+far,s:.12,g:.5}))}sheet(g,C,far?'#191d48':pt,{...O,ink:2.2,hem:3});hemg(g,C,1.5);limb(g,[a,b,[b[0]+(c[0]-b[0])*.86,b[1]+(c[1]-b[1])*.86]],7*z,5.6*z,far?'#12153a':'#20275c');g.strokeStyle=far?'rgba(130,180,255,.3)':'rgba(170,220,255,.6)';g.lineWidth=1.1;g.beginPath();const o=-f*0;g.moveTo(a[0]-px*2.4,a[1]-py*2.4+o);g.lineTo(b[0]-px*2.4,b[1]-py*2.4);g.stroke();{const x=b[0]+(c[0]-b[0])*.8,y=b[1]+(c[1]-b[1])*.8,q=Math.atan2(c[1]-b[1],c[0]-b[0]);g.save();g.translate(x,y);g.rotate(q);g.fillStyle='#05060f';g.fillRect(-2.6,-4.6,5.2,9.2);g.fillStyle=far?'#7f98c8':'#dff0ff';g.fillRect(-1.5,-3.6,3,7.2);g.restore()}hand(A,far)};
 arm(j.aB,'sb',1);
 // legs, and boots that have never been in any mud
 for(const [L,c,far] of [[j.lB,'#0c0e26',1],[j.lF,'#161a3e',0]]){if(!L)continue;limb(g,L,8*z,6*z,c);const [k,a]=[L[1],L[2]];limb(g,[[k[0]+(a[0]-k[0])*.32,k[1]+(a[1]-k[1])*.32],[a[0],a[1]-3]],7*z,6.4*z,far?'#090a1c':'#0d1028');{const u=.3,x=k[0]+(a[0]-k[0])*u,y=k[1]+(a[1]-k[1])*u,q=Math.atan2(a[1]-k[1],a[0]-k[0]);g.save();g.translate(x,y);g.rotate(q);g.fillStyle='#05060f';g.fillRect(-1.8,-5,3.8,10);g.fillStyle=far?'#5f78b0':'#cfe6ff';g.fillRect(-.8,-4,1.8,8);g.restore()}g.save();g.translate(a[0],a[1]);g.scale(f,1);g.beginPath();g.moveTo(-4.6,-7);g.lineTo(4,-7);g.quadraticCurveTo(7,-3.6,12.6,-2.4);g.quadraticCurveTo(14.4,-.6,12.6,.8);g.lineTo(-5,.8);g.closePath();g.fillStyle=far?'#090a1c':'#0d1028';g.strokeStyle='#05060f';g.lineWidth=2.4;g.stroke();g.fill();g.strokeStyle=far?'#5f8cc8':BL;g.lineWidth=1.2;g.beginPath();g.moveTo(-4.6,.4);g.lineTo(12.4,.4);g.stroke();g.restore()}
 // the front of the coat, split, one side longer than the other
 {const C=[];for(let i=0;i<6;i++){const u=i/5,[ax,ay]=at(.92,-6.4+u*12.4);C.push(strand(e,'fr'+i,ax,ay,7,(u<.7?4.5-u*1.2:2.7)*z,{w:wind*(.9-u*.4)+(u-.45)*f*.55,fl:fl-2,ph:i*.6+1,s:.1,g:.52}))}sheet(g,C,lg(g,0,H[1],0,fl,'#232a62','#12163a','#0c0f2a'),{...O,hem:3});hemg(g,C,1.6)}
 // him
 const W9=[[-.02,-6,5.4],[.2,-7.4,7.2],[.45,-6.2,7.2],[.7,-4.6,5.2],[.9,-5.2,5.4],[1.06,-6.8,7]],body=()=>{g.beginPath();curve(g,[...W9.map(q=>at(q[0],q[1]*z)),at(1.12,0),...W9.slice().reverse().map(q=>at(q[0],q[2]*z))]);g.closePath()};body();g.strokeStyle='#05060f';g.lineWidth=2.8;g.stroke();{const [a,b]=at(.4,-8),[c,d]=at(.4,8);g.fillStyle=lg(g,a,b,c,d,'#0d1030','#1c2358','#3c4a98');g.fill()}
 g.save();body();g.clip();// open down the front, and there's no shirt. there's no him, either
 g.beginPath();g.moveTo(...at(-.1,1.4*z));g.quadraticCurveTo(...at(.35,-1*z),...at(.98,4*z));g.lineTo(...at(.6,9*z));g.lineTo(...at(-.1,9*z));g.closePath();g.fillStyle=pt;g.fill();{const [a,b]=at(.36,4*z);glow(g,a,b,15,'150,205,255',.4+.12*Math.sin(t*.06))}g.strokeStyle=HI;g.lineWidth=1.5;g.beginPath();g.moveTo(...at(-.1,1.4*z));g.quadraticCurveTo(...at(.35,-1*z),...at(.98,4*z));g.stroke();g.restore();
 // a sash, and what's left of it
 for(let i=0;i<2;i++){const [ax,ay]=at(.88,-5*z);lock(g,strand(e,'sh'+i,ax,ay,9,(4.4+i*1.5)*z,{w:wind*(2.4+i*.9),g:.34,ph:i*2,s:.4,fl:fl-2,dx:f*2.4}),4.6-i,['#f4fbff','#a6cdf6','#4a62c4'],'rgba(255,255,255,.7)')}
 {const q=(u,s)=>at(u,s*z);for(const [w,c] of [[7.4,'#05060f'],[5,'#dcefff']]){g.strokeStyle=c;g.lineWidth=w*z;g.beginPath();g.moveTo(...q(.88,-5.6));g.quadraticCurveTo(...q(.94,0),...q(.88,5.6));g.stroke()}const [x,y]=q(.91,2.6);sq(g,x,y,5.4,3,'#05060f');sq(g,x,y,5.4,1.6,'#4aaeff')}
 // shoulders
 {const q=(u,s)=>at(u,s*z),pa=()=>{g.beginPath();g.moveTo(...q(-.16,-1));g.quadraticCurveTo(...q(-.1,-9),...q(.3,-12.4));g.quadraticCurveTo(...q(.28,-5),...q(.42,-1));g.quadraticCurveTo(...q(.26,4),...q(.3,10.6));g.quadraticCurveTo(...q(-.08,8),...q(-.16,1));g.closePath()};pa();g.strokeStyle='#05060f';g.lineWidth=3;g.stroke();const [a,b]=q(.1,-12),[c,d]=q(.1,10);g.fillStyle=lg(g,a,b,c,d,'#10143a','#28306e','#5668b8');g.fill();for(const [w,c] of [[4,'rgba(60,150,255,.4)'],[1.7,HI]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...q(.3,-12.4));g.quadraticCurveTo(...q(.28,-5),...q(.42,-1));g.quadraticCurveTo(...q(.26,4),...q(.3,10.6));g.stroke()}}
 // the collar goes up behind the ring, and in front of the neck
 const hx=D[0],hy=D[1]-1,col=(s,k)=>{g.beginPath();g.moveTo(...at(.1,s*.5));g.quadraticCurveTo(...at(-.08,s*7.5*z),hx+f*s*(k?12.5:18)*z,hy+(k?11:-7)*z);g.quadraticCurveTo(...at(-.24,s*6*z),...at(-.12,s*1));g.closePath();g.strokeStyle='#05060f';g.lineWidth=2.6;g.stroke();g.fillStyle=k?'#5a6cbc':'#262e6c';g.fill();g.strokeStyle=HI;g.lineWidth=1.3;g.stroke()};
 limb(g,[at(.08,0),[hx,hy+13]],5.4,5,'#d9e8fb');col(-1,0);
 // an eclipse. it burns a bit more when he's cross
 {const an=e.an||0,R=12.4*z;glow(g,hx,hy,(34+an*10)*z,'200,232,255',.75);g.save();g.globalCompositeOperation='lighter';const n=18;for(let i=0;i<n;i++){const a=i/n*TAU9+Math.sin(t*.011+i)*.12,l=(6+an*9+(i%3)*(2.4+an*3)+Math.sin(t*.07+i*2.1)*(1.4+an*2))*z,c=Math.cos(a),s=Math.sin(a),r=R+4.4*z,w=1.9*z;g.fillStyle=lg(g,hx+c*r,hy+s*r,hx+c*(r+l),hy+s*(r+l),'rgba(240,250,255,.95)','rgba(110,170,255,0)');g.beginPath();g.moveTo(hx+c*r-s*w,hy+s*r+c*w);g.quadraticCurveTo(hx+c*(r+l*.5)-s*w*.3,hy+s*(r+l*.5)+c*w*.3,hx+Math.cos(a+.07)*(r+l),hy+Math.sin(a+.07)*(r+l));g.quadraticCurveTo(hx+c*(r+l*.5)+s*w*.5,hy+s*(r+l*.5)-c*w*.5,hx+c*r+s*w,hy+s*r-c*w);g.fill()}g.restore();
  for(const [w,c] of [[9.6,'#f4fcff'],[6.6,'#06081a']]){g.strokeStyle=c;g.lineWidth=w*z;g.beginPath();g.arc(hx,hy,R,0,TAU9);g.stroke()}g.strokeStyle='rgba(120,170,255,.6)';g.lineWidth=1.2;g.beginPath();g.arc(hx,hy,R+1.4,Math.PI*1.02,Math.PI*1.6);g.stroke();const x=hx-f*8.8*z,y=hy-8.8*z;glow(g,x,y,13*z,'255,255,255',1)}
 col(1,1);
 arm(j.aF,'sf',0);
 // his square, on its thread. it goes where he's looking
 {const h=j.aF[2],q=e.q9||(e.q9={x:h[0]+f*16,y:h[1]-26}),tx=e.qx!=null?e.qx:h[0]+f*13*z,ty=(e.qy!=null?e.qy:h[1]-27*z)+Math.sin(t*.05)*2.4;if(Math.hypot(q.x-tx,q.y-ty)>500){q.x=tx;q.y=ty}q.x+=(tx-q.x)*.2;q.y+=(ty-q.y)*.2;const P=[],n=12,sag=Math.max(4,46-Math.hypot(q.x-h[0],q.y-h[1])*.5)*.5;for(let i=0;i<=n;i++){const u=i/n;P.push([h[0]+(q.x-h[0])*u+Math.sin(t*.06+u*5)*2.4*Math.sin(u*Math.PI)-f*Math.sin(u*Math.PI)*sag*.5,h[1]+(q.y-h[1])*u+Math.sin(u*Math.PI)*sag])}thread(g,P,.72);{const b=j.aF[1],a=Math.atan2(h[1]-b[1],h[0]-b[0]);for(let i=0;i<3;i++){const x=h[0]-Math.cos(a)*(3+i*2.6),y=h[1]-Math.sin(a)*(3+i*2.6);thread(g,[[x-Math.sin(a)*3.6,y+Math.cos(a)*3.6],[x+1,y],[x+Math.sin(a)*3.6,y-Math.cos(a)*3.6]],.5)}}box(g,q.x,q.y,15*z*(e.qs||1));sq(g,q.x,q.y,(24+3*Math.sin(t*.05))*z*(e.qs||1),1,'rgba(150,215,255,.7)')}
};
FS.F={hp:840,sc:1.12,h:84,w:19,c:'#0d1028',d:'#05060f',sp:3.4,rg:120,heavy:1,pf:['#ffffff','#6fc8ff','#4050d8'],look,fit:b=>{b.scarf=null}};
// ================= where he lives. there isn't a floor, so he takes other people's =================
const PIC={},pic=k=>{if(!PIC[k]){const o=PIC[k]=new Image();o.src=SC5.FP[k]}return PIC[k]},load=()=>{for(const k in SC5.FP)pic(k)};
// x, y, how wide, how tall, how far down the floor is. in tiles
const CH=[['throne',20,60,24,14,10],['p0',49,62,10,10,7],['p1',64,59,10,10,7],['p2',79,60,10,10,7],['p3',94,56,10,10,7],['p4',109,57,10,10,7],['p5',124,53,10,10,7],['p6',139,54,10,10,7],['p7',154,50,10,10,7],['town',170,47,24,14,10]].map(([k,x,y,w,h,f],i)=>({k,x,y,w,h,f,i}));
const G0={a:'#1a2050',b:'#05060f',d:['#1a2050','#0c0f2a','#1a2050','#2a3470'],m:['#12163a','#0c0f2a','#12163a'],k:'#05060f',e:'rgba(120,200,255,.4)',cap:'none',c:['#2a3470']};
let V=null;// how far across she's got
const setT=(c,v)=>{for(let y=c.f;y<c.h;y++)for(let x=0;x<c.w;x++)W5.g[W5.id(OX+c.x+x,OY+c.y+y)]=v};
const pulse=(a=1)=>{FS.pl=Math.max(FS.pl||0,a)};
const come=i=>{const c=V.c[i];if(!c||c.s)return;c.s=1;c.t=0;snd('k_sqin',{v:.9});snd('eerie',{v:.3,r:.8})};
const REG=Lz.REG;
REG.void={id:'void',nog:1,start:[42,69],halls:[{p:'v',x0:2,x1:380,c:[[2,2]],f:[[2,129]]}],solid:CH.filter(c=>!c.i).map(c=>[c.x,c.y+c.f,c.w,c.h-c.f]),fr9:[],fires:[],foes:[],props:[],led:[],use:[],
 places:{v:{n:'',s:'',g:G0,bg:'sp',song:'k_first0',amb:null}},
 bg:{sp:{make:()=>{load();return{}},draw(g,B,cx,cy,z,t){const o=pic('sky'),q=1.12+(z-1)*.1,w=W*q,h=w*9/16,x=(W-w)/2-clamp((cx-X(100))*.018,-70,70),y=(H-h)/2-clamp((cy-Y(60))*.02,-30,30);if(o.width)g.drawImage(o,x+Math.sin(t*.002)*8,y,w,h);else{g.fillStyle='#070a1e';g.fillRect(0,0,W,H)}
  glow(g,x+w*.6,y+h*.42,260+20*Math.sin(t*.02),'150,190,255',.16+.05*Math.sin(t*.02));
  // the rest of what he's taken, a long way off
  for(let i=0;i<26;i++){const d=.05+h9(i,1,881)*.2,s=(16+h9(i,2,881)*46)*(.7+z*.5),u=((h9(i,3,881)*1900-cx*d+t*(.03+d*.2))%1700+1700)%1700-200,v=H*(.04+h9(i,4,881)*.92)-(cy-Y(60))*d*.6+Math.sin(t*.008+i)*8,k=pic('p'+(i*5%8));g.globalAlpha=.35+d*2.2;if(k.width)g.drawImage(k,u,v,s,s);g.strokeStyle='rgba(130,205,255,.8)';g.lineWidth=1.2;g.strokeRect(u,v,s,s)}g.globalAlpha=1;
  for(let i=0;i<34;i++){const u=h9(i,5,882)*W,v=h9(i,6,882)*H,a=Math.pow(Math.abs(Math.sin(t*.02+i*1.7)),6);g.globalAlpha=a*.9;g.strokeStyle='#eaf6ff';g.lineWidth=1;g.beginPath();g.moveTo(u-7*a,v);g.lineTo(u+7*a,v);g.moveTo(u,v-7*a);g.lineTo(u,v+7*a);g.stroke()}g.globalAlpha=1}}},
 enter(M){load();const k=k9();V=M.v9={c:CH.map(c=>({...c,s:0,t:0,a:0})),at:0,rv:0};V.c[0].s=2;V.c[0].a=1;setT(V.c[0],1);if(k.fz){// she's done the way across once. it's all still there
   const n=V.c.length-1;for(let i=1;i<=n;i++){V.c[i].s=2;V.c[i].a=1;setT(V.c[i],1)}V.at=n-1;const c=V.c[n-1];SC5.E.put(X(c.x+4),Y(c.y+c.f),1);M.cp=[X(c.x+4),Y(c.y+c.f)]}else M.cp=[X(42),Y(70)];FS.pl=1},
 cam(M){const v=M.v9,p=S.p;if(!v||MN.on())return null;return [p.x+150,p.y-104,1.08]},
 tick(M,p,t){const v=M.v9;if(!v)return false;FS.hum=1;
  // she stops. it does the rest
  if(v.rv>0){v.rv++;p.vx=0;p.b.play('stance');p.b.update(p.x,p.y,p.f,{floor:p.y,wind:-.4});{const c=S.cam,u=smo(24,190,v.rv)*(1-smo(350,430,v.rv)),q=smo(24,350,v.rv),z0=v.z0||(v.z0=c.z),e=smo(350,430,v.rv);c.x=lerpn(p.x+u*(700+q*900),p.x+150,e);c.y=lerpn(p.y-90-u*130,p.y-104,e);c.z=lerpn(z0,1.08,e)*(1-u)+u*.46}if(v.rv===30)snd('k_sqin',{v:.7,r:.6});if(v.rv===150){pulse(1);come(1)}if(v.rv===430){v.rv=0;v.done9=1}for(const c of v.c)step9(c);return true}
  for(const c of v.c)step9(c);
  if(p.g)for(const c of v.c)if(c.s===2&&p.x>X(c.x)-6&&p.x<X(c.x+c.w)+6&&Math.abs(p.y-Y(c.y+c.f))<6){if(c.i!==v.at){v.at=c.i;pulse(.8);snd('kjing',{v:.35,r:.7+c.i*.05});ring(p.x,p.y-4,'#8fd4ff',90)}if(c.i&&c.i<v.c.length-1){M.cp=[X(c.x+c.w/2),Y(c.y+c.f)];M.safe=[X(c.x+c.w/2),Y(c.y+c.f)]}come(c.i+1)}
  const c=v.c[v.at];if(!MN.on()&&!S.dead&&p.y>Y(c.y+c.f+13)){// there isn't a bottom. he puts her back
   p.x=X(c.x+c.w/2);p.y=Y(c.y+c.f)-90;p.vx=0;p.vy=0;p.th=p.zip=p.atk=null;S.cam.x=p.x;S.cam.y=p.y;pulse(1);S.flash=.3;snd('k_sqin',{v:.7,r:1.3});for(let i=0;i<3;i++)FS.sqf(p.x,p.y-30,40+i*34,20+i*6)}
  return false},
 live(g,vis,L,sx,sy,z,t,M){const v=M.v9;if(!v)return;for(const c of v.c)if(c.s)piece(g,c,t,L,sx,sy,z)}};
// a square that opens and goes
FS.fx=[];FS.sqf=(x,y,s,l=20,c='#9fdcff')=>FS.fx.push({x,y,s,l,t:0,c});
const step9=c=>{if(!c.s)return;c.t++;if(c.s===1){c.a=clamp(c.t/46,0,1);if(c.t===46){c.s=2;setT(c,1);pulse(1);snd('k_sqon',{v:1});snd('boom',{v:.5,r:.6});punch(3,8);for(let i=0;i<3;i++)FS.sqf(X(c.x+c.w/2),Y(c.y+c.h/2),c.w*T*(1+i*.1),26+i*8)}}};
const piece=FS.piece=(g,c,t,L,sx,sy,z)=>{const u=c.s===2?1:c.a,e=1-Math.pow(1-u,3),k=.12+.88*e,w=c.w*T,h=c.h*T,bob=0,x=X(c.x)+w/2+(1-e)*620,y=Y(c.y)+h/2-(1-e)*240+bob,o=pic(c.k);g.save();g.globalAlpha=Math.min(1,u*2.4);g.translate(x,y);g.scale(k,k);
 const P=.55+.45*(FS.pl||0)+.1*Math.sin(t*.05+c.i);g.save();g.shadowColor='#3aa0ff';g.shadowBlur=(26+20*(FS.pl||0))*z;g.fillStyle='#05060f';g.fillRect(-w/2-3,-h/2-3,w+6,h+6);g.restore();if(o.width)g.drawImage(o,-w/2,-h/2,w,h);if(u<1){g.fillStyle=`rgba(190,230,255,${(1-u)*.8})`;g.fillRect(-w/2,-h/2,w,h)}
 // it's been cut. the edge hasn't stopped glowing
 for(const [a,q] of [[13,`rgba(40,130,255,${.3*P})`],[7,`rgba(90,180,255,${.8*P})`],[2.6,'#f0fbff']]){g.strokeStyle=q;g.lineWidth=a;g.lineJoin='miter';g.strokeRect(-w/2,-h/2,w,h)}const m=g.createLinearGradient(0,-h/2,0,h/2);m.addColorStop(0,'rgba(90,170,255,.2)');m.addColorStop(.25,'rgba(90,170,255,0)');g.fillStyle=m;g.fillRect(-w/2,-h/2,w,h);g.restore();
 for(let i=0;i<5;i++){const a=t*.004*(i%2?1:-1)+i*1.9+c.i,r=w*.56+h9(i,c.i,883)*60,s=7+h9(i,c.i,884)*15,qx=x+Math.cos(a)*r*k,qy=y+Math.sin(a)*(h*.56+20)*k;g.globalAlpha=u*.9;g.fillStyle='#0c1030';g.fillRect(qx-s/2,qy-s/2,s,s);g.strokeStyle='#8fd4ff';g.lineWidth=1.4;g.strokeRect(qx-s/2,qy-s/2,s,s)}g.globalAlpha=1;
 L&&L.push([sx(x),sy(y),w*.62*z,'#cfe4ff',.75*u])};
// the walls, when he shuts them
FS.wall=(g,x,s,f,u,t)=>{g.save();g.globalAlpha=u;for(let i=0;i<8;i++){const y=f-24-i*48,q=44+3*Math.sin(t*.06+i);g.fillStyle='rgba(8,12,44,.8)';g.fillRect(x-q/2,y-q/2,q,q);g.strokeStyle='#7fd0ff';g.lineWidth=2.4;g.strokeRect(x-q/2,y-q/2,q,q);g.strokeStyle='rgba(220,244,255,.7)';g.lineWidth=1.2;g.strokeRect(x-q*.28,y-q*.28,q*.56,q*.56)}g.restore()};
// ---- before that. she's just killed Rime, and it's very quiet, and then it isn't
const wait9=()=>S&&SC5.world()&&Lz.on()&&Lz.id()==='wood'&&Lz.place()==='throne'&&MN.done('rime')&&!MN.done('first')&&!MN.on();
{const l0=live;live=function(...a){const r=l0(...a);if(!S||!SC5.world())return r;const p=S.p,vo=Lz.on()&&Lz.id()==='void',w=wait9();FS.ed=lerpn(FS.ed||0,vo?(MN.on()?.5:.75):w&&FS.wt>60?1:0,.03);FS.pl=Math.max(0,(FS.pl||0)-.022);for(const q of FS.fx)q.t++;FS.fx=FS.fx.filter(q=>q.t<q.l);
 if(w&&!S.seq&&!S.dead&&!S.mode){if(!S.talk)FS.wt=(FS.wt||0)+1;if(FS.wt===61){snd('l_hum',{v:.01});pulse(1);snd('k_sqon',{v:.8,r:.5})}if(FS.wt%130===0&&FS.wt>61)pulse(.6);
  if(FS.wt===130&&!S.talk)say([['kr','…']],()=>{});if(FS.wt===190&&!S.talk)say([['kr','What was that.']],()=>{});
  if(FS.wt>200&&p.x>X(348.6)&&p.g&&!S.talk){// she's at the wall. she stops
   const ox=p.x-X(326),z=S.cam.z,x9=p.x,y9=p.y,K9k=S.kr&&{tx:S.kr.tx,ty:S.kr.ty,nx:S.kr.nx,ny:S.kr.ny,rp:S.kr.rp.map(r=>r.slice())};FS.wt=0;Lz.enter('void',42,69);if(S.kr&&K9k)Object.assign(S.kr,K9k);{const x0=p.x,y0=p.y;p.x=X(20)+clamp(ox,40,23*T);p.y=Y(70);if(S.kr){const dx=p.x-x9,dy=p.y-y9;S.kr.tx+=dx;S.kr.ty+=dy;S.kr.nx+=dx;S.kr.ny+=dy;for(const r of S.kr.rp){r[0]+=dx;r[1]+=dy;r[2]+=dx;r[3]+=dy}}}p.vx=0;p.f=1;p.rd9=20;S.fade=0;S.title=null;S.cam.x=p.x;S.cam.y=p.y-90;S.cam.z=z;const v=Lz.st().v9;if(!k9().fz)v.rv=1;pulse(1);SC5.keep()}}else if(!w)FS.wt=0;return r}}
{const h0=hud;hud=function(sx,sy){const a=FS.ed||0;if(a>.01&&S&&!S.mode){const g=ctx,p=FS.pl||0,b=clamp(a*(.62+.1*Math.sin(S.t*.04))+p*.5*a,0,1.1);g.save();g.globalCompositeOperation='lighter';const m=g.createRadialGradient(W/2,H/2,H*(.52-p*.12),W/2,H/2,W*.62);m.addColorStop(0,'rgba(30,110,255,0)');m.addColorStop(.6,`rgba(40,120,255,${.28*b})`);m.addColorStop(1,`rgba(90,180,255,${.85*b})`);g.fillStyle=m;g.fillRect(0,0,W,H);for(const [w,c] of [[16,`rgba(60,150,255,${.3*b})`],[5,`rgba(190,232,255,${.75*b})`]]){g.strokeStyle=c;g.lineWidth=w;g.strokeRect(2,2,W-4,H-4)}g.restore()}return h0(sx,sy)}}
{const l0=SC5.R.live;SC5.R.live=function(vis,L,sx,sy,z){l0(vis,L,sx,sy,z);if(FS.fx.length&&Lz.on()){const g=ctx;for(const q of FS.fx){const u=q.t/q.l,s=q.s*(.6+.5*u);g.save();g.globalAlpha=1-u;for(const [w,c] of [[9*(1-u)+1,'rgba(50,140,255,.6)'],[3*(1-u)+.6,q.c]]){g.strokeStyle=c;g.lineWidth=w;g.strokeRect(q.x-s/2,q.y-s/2,s,s)}g.restore()}}}}
}
