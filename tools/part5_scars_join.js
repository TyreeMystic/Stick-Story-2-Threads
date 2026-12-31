// ================= one place running into the next. a bit of dark between them, and she never stops walking =================
{
const {X,Y,OX,OY,h9,K5,INKW,HS,PPL}=SC5.H,Lz=SC5.L,k9=()=>S.sv.k9;
// every way through has two ends that match. h: a passage out of the side of the map. v: a shaft, five wide, with shelves up it
// a: where one map stops being drawn and the other starts, counted the same from both ends
// h [wall x, floor row, how far along a is (minus is left), height]   v [left x, row of a, first row, last row, the floor she lands on, side passage]
const J=[
 [['town','h',232,32,238,5],['crown','h',3,60,-3,5]],
 [['town','h',160,64,165,4],['crown','h',231,8,225,4]],
 [['crown','v',121,56,52,59],['mine','v',8,-2,-6,2,10]],
 [['crown','v',263,80,74,85],['mine','v',372,10,4,15,24]],
 [['mine','v',152,14,9,19],['works','v',4,21,16,28,40]],
 [['works','h',378,24,384,5],['high','h',3,74,-3,5]],
 [['high','h',378,38,384,5],['snow','h',3,36,-3,5]],
 [['snow','v',-5,78,72,84,0,5,72],['wood','v',-5,47,41,57,58,3,58]],
 [['wood','h',378,68,384,5],['under','h',3,22,-3,5]],
 [['crown','h',378,40,384,5],['orph','h',3,60,-3,5]],
 [['wood','h',370,77,384,5],['drown','h',3,48,-3,5]],
 [['mine','h',3,60,-3,5],['ribs','h',378,58,384,5]],
 [['works','h',376,74,384,5],['war','h',3,56,-3,5]],
 [['under','h',376,75,384,5],['home9','h',3,48,-3,5]],
 [['high','h',370,75,384,5],['ear9','h',3,56,-3,5]]];
// how much of the way through there is past the line. off the side of a map it goes on as far as she can see
const lg=e=>e[1]==='h'&&e[0]!=='town'&&(e[4]<0||e[4]>378)?22:5;
const dn=e=>e[0]==='crown'||e[0]==='snow'||e[0]==='mine'&&e[4]===9;
const ST={};
for(const q of J)for(const e of q)if(e[1]==='v'&&dn(e)){const R=Lz.REG[e[0]];R.props=R.props.filter(p=>!(p[1]>e[2]-1.2&&p[1]<e[2]+6.2&&p[2]!=null&&Math.abs(p[2]-e[4])<4&&e[2]>0))}
// something to climb, the same steps from both sides, and on down to the floor
for(const q of J)for(const e of q)if(e[1]==='v'){const [id,,u,a,r0,r1,fl]=e,L=Lz.REG[id].led||(Lz.REG[id].led=[]);for(let r=a-14;r<=(fl||r1+1)-(fl?1:0);r+=3)if(r>r0&&(fl||r<=r1)){const o=((r-a-1)/3)&1;const l=[u+(o?3:0),r,2,r>r1?'c':'b'];L.push(l);(ST[id]||(ST[id]=[])).push(l)}}
// rock behind it, the same rock as whatever it's cut through
for(const q of J)for(const e of q){const R=Lz.REG[e[0]];if(!R)continue;const LG=lg(e);const near=(x,y)=>{let b=R.halls[0],d=1e9;for(const h of R.halls){const c=Lz.st9(h.c,Math.max(h.x0,Math.min(h.x1-1,x))),f=Lz.st9(h.f,Math.max(h.x0,Math.min(h.x1-1,x))),m=Math.max(0,h.x0-x,x-h.x1)+Math.max(0,c-y,y-f);if(m<d){d=m;b=h}}return R.places[b.p].g.a},add=(x0,x1,y0,y1,c)=>(R.behind||(R.behind=[])).push({x0,x1,y0,y1,c,k:'cave',open:1});
 if(e[1]==='h'){const [,,w,f,a,h]=e,s=Math.sign(a-w);add(s>0?w:a-LG+1,s>0?a+LG:w+1,f-h,f,near(w-s*2,f-2))}else{const [,,u,,r0,r1,,wx,f]=e,c=near(wx!=null?wx+4:u+2,wx!=null?f-2:dn(e)?r0-2:r1+3);add(u,u+5,r0,r1+1,c);if(wx!=null)add(u,wx+1,f-5,f,c)}}
const area=()=>Lz.on()?Lz.id():'town',ends=id=>{const o=[];J.forEach((q,i)=>q.forEach((e,k)=>{if(e[0]===id&&!(q[1-k][0]==='home9'&&Lz.ways.dark(378.5,72.5)))o.push({e,i,k,to:q[1-k]})}));return o};
const tu=()=>S.p.x/T-OX,tv=()=>S.p.y/T-OY;
// how far into the dark she is: 0 out in the open, 1 where the two maps meet
const deep=e=>{const x=tu(),y=tv();if(e[1]==='h'){const [,,w,f,a,h]=e;if(y<f-h-2||y>f+2)return 0;const s=Math.sign(a-w),n=(x-w)*s;return n<-1.5||n>Math.abs(a-w)+3?0:clamp((n+1.5)/(Math.abs(a-w)+1.5),0,1)}
 const [,,u,a,r0,r1,,wx,f]=e,down=dn(e);
 if(wx!=null&&x<=wx+1.5&&x>=u-1&&y<=f+.5&&y>f-6)return clamp((wx+1.5-x)/6,0,.72);if(x<u-.6||x>u+5.6)return 0;const lip=down?r0:r1+1,n=down?y-lip:lip-(y-2.2),d=down?a-lip:lip-(a-2.2);if(n<-.5||n>d+4)return 0;return clamp(wx!=null?.72+.28*n/d:(n+.5)/(d+.5),0,1)};
let still=0;const JN=SC5.JN={J,
 in:()=>ends(area()).some(q=>{const e=q.e,x=tu();return e[1]==='v'&&x>e[2]-1&&x<e[2]+6&&tv()>e[4]-1}),
 deep:()=>!S||!S.p||!open()?0:Math.max(0,...ends(area()).map(q=>deep(q.e))),
 build(id,set,carve){for(const {e} of ends(id)){if(e[1]==='h'){const [,,w,f,a,h]=e,s=Math.sign(a-w),LG=lg(e),x0=s>0?w:a-LG+1,x1=s>0?a+LG:w+1;carve(x0,f-h,x1-x0,h)}
   else{const [,,u,,r0,r1,,wx,f]=e;for(let y=r0;y<=r1;y++)for(let x=u;x<u+5;x++)set(x,y,0);if(wx!=null)carve(u,f-5,wx+2-u,5);for(const l of ST[id]||[])for(let i=0;i<l[2];i++)set(l[0]+i,l[1],2)}}},
 // she's crossed the line: keep every bit of how she was moving, and change what's round her
 cross(q){const p=S.p,b=p.b,E=q.e,F=q.to,dx=X(E[1]==='h'?E[4]:E[2])-p.x,dy=Y(E[3])-p.y,was={x:p.x,y:p.y,vx:p.vx,vy:p.vy,g:p.g,f:p.f,dash:p.dash,sprint:p.sprint,coy:p.coy,dj:p.dj,glide:p.glide,buf:p.buf,ad:p.ad},cx=S.cam.x-p.x,cy=S.cam.y-p.y,cz=S.cam.z,fd=S.fade;
  const oid=area(),oM=Lz.on()?Lz.st():null,oG=Lz.grids(),oC=S.chunks,oW=Lz.ways.hold(),ready=Lz.next(F[0],...land9(q)),fx=S.fx,dec=S.dec;
  const nx=X(F[1]==='h'?F[4]:F[2])-dx,ny=Y(F[3])-dy,h=F[1]==='h',ix=h?F[2]+(F[2]<F[4]?-3:3):F[7]!=null?F[7]+4:dn(F)?F[2]+(F[0]==='mine'?6.2:-1.5):F[2]+2,ir=h?F[3]-1:F[8]!=null?F[8]-1:(F[6]||F[4])-1;
  b.play=b.warp=b.update=()=>{};
  try{if(F[0]==='town'){Lz.off();SC5.H.redo();S.en=[];S.pr=[];S.fx=[];S.lair=null;S.title=null}else Lz.enter(F[0],ix,ir)}finally{delete b.play;delete b.warp;delete b.update}
  Object.assign(p,was,{x:nx,y:ny,safe:null});b.warp(nx-was.x,ny-was.y);S.cam.x=nx+cx;S.cam.y=ny+cy;S.cam.z=cz;S.fade=0;p.atk=null;S.title=null;
  // it's all still there. only which side is 'here' has changed
  if(ready)S.chunks=ready.ch;Lz.forget();Lz.left(oid,oM,oG,oC,oW);const ox=nx-was.x,oy=ny-was.y;S.fx=fx;for(const f of fx)if(f.x!=null){f.x+=ox;f.y+=oy}if(dec)for(const d of dec){d.x+=ox;d.y+=oy}S.dec=dec;SC5.D9&&SC5.D9(ox,oy);const K9=S.kr;if(K9){for(const a of ['tx','nx'])K9[a]+=ox;for(const a of ['ty','ny'])K9[a]+=oy;for(const r of K9.rp||[]){r[0]+=ox;r[1]+=oy;r[2]+=ox;r[3]+=oy}K9.tl={}}b.update(p.x,p.y,p.f,{air:!p.g,floor:p.g?p.y:1e6});return true},
 tick(){if(!open()||S.dead||S.seq||S.mode||S.talk)return false;const x=tu(),y=tv();if(Lz.on()&&Lz.id()==='crown'&&!k9().out&&S.p.g&&JN.deep()===0&&SC5.AF.ok())SC5.AF.first();for(const q of ends(area())){const e=q.e;if(deep(e)<.5)continue;const hz=e[1]==='h',a=hz?e[4]:e[3],s=hz?Math.sign(e[4]-e[2]):dn(e)?1:-1,n=hz?(x-a)*s:(y-a)*s;if(n>.12&&n<3&&(hz||x>e[2]-.6&&x<e[2]+5.6))return JN.cross(q)}return false}};
// the way out of the street isn't there until the gate's gone
const open=()=>S&&S.sv.k9&&SC5.world()&&!SC5.N.on()&&!SC5.X.on()&&(Lz.on()||SC5.AF.on());
{const o=SC5.E.open;SC5.E.open=function(set,carve,led){o.call(this,set,carve,led);if(S&&S.sv&&S.sv.k9&&SC5.AF.on())JN.build('town',set,carve)}}
// in the town it's looked after here, everywhere else the land does it
{const c0=control;control=function(){const r=c0();if(S&&SC5.world()&&!Lz.on())JN.tick();return r}}
// nothing goes dark and nothing loads. whatever's on the other side of the line is there the whole time, right up against this side
const CV=[];const cvs=i=>{const w=ctx.canvas.width,h=ctx.canvas.height,c=CV[i]||(CV[i]=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c};
// the one way through that comes out in the middle of a map: there it's only the passage, not everything past it
const inner=q=>q.i===1,off9=q=>{const e=q.e,f=q.to,h=e[1]==='h';return[X(h?f[4]:f[2])-X(h?e[4]:e[2]),Y(f[3])-Y(e[3])]};
const seam=q=>{const e=q.e,hz=e[1]==='h';return{hz,s:hz?Math.sign(e[4]-e[2]):dn(e)?1:-1,L:hz?X(e[4]):Y(e[3]),mx:hz?X(e[4]):X(e[2]+2.5),my:hz?Y(e[3]-2):Y(e[3])}};
const nearest=()=>{const c=S.cam;let b=null,d=1e9;for(const q of ends(area())){const m=seam(q),k=Math.hypot(m.mx-c.x,(m.my-c.y)*1.4);if(k<d){d=k;b=q}}return b&&{q:b,d:d/T}};
const land9=q=>{const f=q.to;return f[1]==='h'?[f[2]+(f[2]<f[4]?-3:3),f[3]-2]:[f[7]!=null?f[7]+4:f[2]+2,f[8]!=null?f[8]-2:(f[6]||f[4])-1]};
const box=(q,m)=>{const e=q.e,f=m.L;return m.hz?[m.s>0?f:f-T*13,Y(e[3]-e[5]-3),T*13,(e[5]+6)*T]:null};
let bad={},AM=null;
// the first time a big picture's used is the slow time, so that happens out of sight, one layer at a go
const WM={};let WC=null;const warm9=(id,k)=>{const key=id+'|'+k;if(WM[key]===true)return false;const q=WM[key]||(WM[key]=Object.values(Lz.bgOf(k,Lz.REG[id])||{}).map(v=>v&&v.c||v).filter(v=>v&&v.getContext));if(S.t%3)return true;const c=q.pop();if(!c){WM[key]=true;return false}if(!WC){WC=document.createElement('canvas');WC.width=WC.height=8}WC.getContext('2d').drawImage(c,0,0,8,8);ctx.save();ctx.globalAlpha=.004;ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(WC,0,0,1,1);ctx.restore();return true};
function side(vis,L,sx,sy,z,r0,rest){const N=nearest();if(!N||N.d>58||SC5.MN.on())return;const q=N.q,id=q.to[0];if(id!=='town'&&!Lz.REG[id])return;const o=Lz.next(id,...land9(q)),m=seam(q),[dx,dy]=off9(q),cx=(W/2-sx(0))/z,cy=(H/2-sy(0))/z,hw=W/2/z,hh=H/2/z;
 const S0=CS*T,seen=m.hz?(m.s>0?cx+hw>m.L-T*3:cx-hw<m.L+T*3):(m.s>0?cy+hh>m.L-T*3:cy-hh<m.L+T*3);
 if(!seen){// not in sight yet. get it ready
  if(id!=='town'&&o.M.b0){if(!Lz.soft(id,o.M.b0,4))return;if(warm9(id,o.M.b0))return}
  Lz.as(o,()=>{const gx=Math.floor((m.mx+dx+(m.hz?m.s*T*9:0))/S0),gy=Math.floor((m.my+dy+(m.hz?0:m.s*T*7))/S0);SC5.ahead([[0,0],[0,-1],[0,1],...(m.hz?[[m.s,0],[m.s,-1],[m.s,1],[-m.s,0],[-m.s,-1]]:[[1,0],[-1,0],[1,m.s],[-1,m.s],[0,m.s*2]])].map(([a,b])=>[gx+a,gy+b]))});return}
 const M9=ctx.getTransform(),a=M9.a/z,c=cvs(0),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);const ex=M9.e+cx*M9.a-W/2*a,ey=M9.f+cy*M9.d-H/2*a;
 g.save();g.setTransform(a,0,0,a,ex,ey);let miss=0;
 Lz.as(o,()=>{g.fillStyle='#0c0812';g.fillRect(-9,-9,W+18,H+18);g.save();SC5.H.back(g,cx+dx,cy+dy,z);g.restore();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx-dx,-cy-dy);for(let gy=Math.floor((cy+dy-hh)/S0);gy*S0<cy+dy+hh;gy++)for(let gx=Math.floor((cx+dx-hw)/S0);gx*S0<cx+dx+hw;gx++){if(m.hz?(m.s>0?(gx+1)*S0<m.L+dx-T*4:gx*S0>m.L+dx+T*4):(m.s>0?(gy+1)*S0<m.L+dy-T*4:gy*S0>m.L+dy+T*4))continue;const k=chunk(gx,gy);if(k)g.drawImage(k,gx*S0,gy*S0,S0+1.8/z,S0+1.8/z);else miss=1}});
 g.restore();
 // one runs into the other over a few steps
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';const pt=v=>m.hz?M9.a*v+M9.e:M9.d*v+M9.f,R9=T*2.4,A=pt(m.L-m.s*R9),B=pt(m.L+m.s*R9),G=m.hz?g.createLinearGradient(A,0,B,0):g.createLinearGradient(0,A,0,B);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=G;g.fillRect(0,0,c.width,c.height);
 const bx=inner(q)&&box(q,m);if(bx){const V=(p0,p1,vert)=>{const G=vert?g.createLinearGradient(0,p0,0,p1):g.createLinearGradient(p0,0,p1,0),e9=.16;G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(e9,'rgba(0,0,0,1)');G.addColorStop(1-e9,'rgba(0,0,0,1)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,c.width,c.height)};V(M9.d*bx[1]+M9.f,M9.d*(bx[1]+bx[3])+M9.f,1);V(M9.a*(m.s>0?bx[0]-bx[2]:bx[0])+M9.e,M9.a*(m.s>0?bx[0]+bx[2]:bx[0]+bx[2]*2)+M9.e,0)}
 // up and down: there's more of this side underneath the line now (the caves), so the other side only shows round the shaft, and opens out as she gets to it
 let sh=null;if(!m.hz){const u=X(q.e[2]+2.5),d=Math.hypot((S.p.x-u)/T,(S.p.y-m.L)/T),k=1-clamp((d-4)/9,0,1),R=T*lerpn(6.5,70,k*k),D=T*lerpn(12,70,k*k);sh=[u-R,m.s>0?m.L-T*3:m.L-D,R*2,D+T*3];if(k<1){const F=(a,b,c9,d9,v)=>{const G=v?g.createLinearGradient(0,a,0,b):g.createLinearGradient(a,0,b,0);G.addColorStop(0,'rgba(0,0,0,'+c9+')');G.addColorStop(1,'rgba(0,0,0,'+d9+')');g.fillStyle=G;g.fillRect(0,0,c.width,c.height)},px=v=>M9.a*v+M9.e,py=v=>M9.d*v+M9.f,w=T*2.2;F(px(u-R),px(u-R+w),0,1);F(px(u+R-w),px(u+R),1,0);if(m.s>0)F(py(m.L+D-w),py(m.L+D),1,0,1);else F(py(m.L-D),py(m.L-D+w),0,1,1)}}
 g.globalCompositeOperation='source-over';ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(c,0,0,W,H);ctx.restore();
 // and everything in it that moves
 if(bad[id])return;ctx.save();ctx.beginPath();const far=4e4;if(bx)ctx.rect(bx[0],bx[1]+T*2,bx[2],bx[3]-T*3);else if(m.hz)ctx.rect(m.s>0?m.L:m.L-far,cy-far,far,far*2);else ctx.rect(sh[0]+T,m.s>0?m.L:sh[1]+T,sh[2]-T*2,m.s>0?sh[3]-T*4:m.L-sh[1]-T);ctx.clip();ctx.translate(-dx,-dy);const n0=L.length,X9=v=>sx(v-dx),Y9=v=>sy(v-dy);
 try{Lz.as(o,()=>{r0((x,y,k)=>vis(x-dx,y-dy,k),L,X9,Y9,z,...rest);if(id!=='town')for(const p of PPL)if(p.l9===id&&Math.abs(X(p.x)-dx-cx)<hw+90){if(!p.b){p.b=new Body(p.s);p.b.scarf=null;p.dr?p.dr(p.b):p.b.dress(p.fit);p.b.play('idle')}const u=X(p.x),v=Y(p.y9||(p.y9=Lz.floorAt(p.x,p.y||0)));if(Math.abs(v-dy-cy)>hh+140)continue;if(p.an)p.b.play(p.an);p.b.update(u,v,sg(S.p.x+dx-u)||1,{floor:v,wind:(S.wind||0)*.3});p.b.draw(ctx,{mask:p.mk,color:p.c,back:p.d,rim:'#ffe2ea'})}})}catch(e){bad[id]=1;window.er9=id+' '+e.stack}
 ctx.restore();
 // lights on this side of the line belong to this side
 for(let i=L.length-1;i>=n0;i--){const l=L[i],w=m.hz?(l[0]-sx(m.L))*m.s:(l[1]-sy(m.L))*m.s;if(w<-T*z)L.splice(i,1)}}
{const r0=roomsDraw;roomsDraw=function(vis,L,sx,sy,z,...rest){if(S&&SC5.world()&&open()&&!S.dead)side(vis,L,sx,sy,z,r0,rest);return r0.call(this,vis,L,sx,sy,z,...rest)}}
// the light doesn't jump either
{const c0=JN.cross;JN.cross=function(q){const A=Lz.on()?Lz.amb():null,x=S.p.x,y=S.p.y,sn=S.t;const r=c0.call(this,q);AM=A&&/^#/.test(A)?{a:A,t:sn}:null;return r};
 const a0=Lz.amb;Lz.amb=function(){const b=a0.apply(this,arguments);if(!AM)return b;const k=(S.t-AM.t)/50;if(k>=1||k<0){AM=null;return b}return /^#/.test(b)?SC5.H.mix(AM.a,b,k*k*(3-2*k)):b}}
}
