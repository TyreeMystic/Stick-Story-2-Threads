// ================= one place running into the next. a bit of dark between them, and she never stops walking =================
{
const {X,Y,OX,OY,h9,K5,INKW,HS}=SC5.H,Lz=SC5.L,k9=()=>S.sv.k9;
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
 [['wood','h',378,68,384,5],['under','h',3,22,-3,5]]];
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
const area=()=>Lz.on()?Lz.id():'town',ends=id=>{const o=[];J.forEach((q,i)=>q.forEach((e,k)=>{if(e[0]===id)o.push({e,i,k,to:q[1-k]})}));return o};
const tu=()=>S.p.x/T-OX,tv=()=>S.p.y/T-OY;
// how far into the dark she is: 0 out in the open, 1 where the two maps meet
const deep=e=>{const x=tu(),y=tv();if(e[1]==='h'){const [,,w,f,a,h]=e;if(y<f-h-2||y>f+2)return 0;const s=Math.sign(a-w),n=(x-w)*s;return n<-1.5?0:clamp((n+1.5)/(Math.abs(a-w)+1.5),0,n>Math.abs(a-w)?1:1)}
 const [,,u,a,r0,r1,,wx,f]=e,down=dn(e);
 if(wx!=null&&x<=wx+1.5&&x>=u-1&&y<=f+.5&&y>f-6)return clamp((wx+1.5-x)/6,0,.72);if(x<u-.6||x>u+5.6)return 0;const lip=down?r0:r1+1,n=down?y-lip:lip-(y-2.2),d=down?a-lip:lip-(a-2.2);if(n<-.5)return 0;return clamp(wx!=null?.72+.28*n/d:(n+.5)/(d+.5),0,1)};
let still=0;const JN=SC5.JN={J,
 in:()=>ends(area()).some(q=>{const e=q.e,x=tu();return e[1]==='v'&&x>e[2]-1&&x<e[2]+6&&tv()>e[4]-1}),
 deep:()=>!S||!S.p||!open()?0:Math.max(0,...ends(area()).map(q=>deep(q.e))),
 build(id,set,carve){for(const {e} of ends(id)){if(e[1]==='h'){const [,,w,f,a,h]=e,s=Math.sign(a-w),LG=lg(e),x0=s>0?w:a-LG+1,x1=s>0?a+LG:w+1;carve(x0,f-h,x1-x0,h)}
   else{const [,,u,,r0,r1,,wx,f]=e;for(let y=r0;y<=r1;y++)for(let x=u;x<u+5;x++)set(x,y,0);if(wx!=null)carve(u,f-5,wx+2-u,5);for(const l of ST[id]||[])for(let i=0;i<l[2];i++)set(l[0]+i,l[1],2)}}},
 // she's crossed the line: keep every bit of how she was moving, and change what's round her
 cross(q){const p=S.p,b=p.b,E=q.e,F=q.to,dx=X(E[1]==='h'?E[4]:E[2])-p.x,dy=Y(E[3])-p.y,was={x:p.x,y:p.y,vx:p.vx,vy:p.vy,g:p.g,f:p.f,dash:p.dash,sprint:p.sprint,coy:p.coy,dj:p.dj,glide:p.glide,buf:p.buf,ad:p.ad},cx=S.cam.x-p.x,cy=S.cam.y-p.y,cz=S.cam.z,fd=S.fade;
  const nx=X(F[1]==='h'?F[4]:F[2])-dx,ny=Y(F[3])-dy,h=F[1]==='h',ix=h?F[2]+(F[2]<F[4]?-3:3):F[7]!=null?F[7]+4:dn(F)?F[2]+(F[0]==='mine'?6.2:-1.5):F[2]+2,ir=h?F[3]-1:F[8]!=null?F[8]-1:(F[6]||F[4])-1;
  b.play=b.warp=b.update=()=>{};
  try{if(F[0]==='town'){Lz.off();SC5.H.redo();S.en=[];S.pr=[];S.fx=[];S.lair=null;S.title=null}else Lz.enter(F[0],ix,ir)}finally{delete b.play;delete b.warp;delete b.update}
  Object.assign(p,was,{x:nx,y:ny,safe:null});b.warp(nx-was.x,ny-was.y);S.cam.x=nx+cx;S.cam.y=ny+cy;S.cam.z=cz;S.fade=0;p.atk=null;S.title=null;return true},
 tick(){if(!open()||S.dead||S.seq||S.mode||S.talk)return false;const x=tu(),y=tv();if(Math.abs(S.p.vx)<.1&&S.p.g&&!S.en.some(e=>Math.abs(e.x-S.p.x)<900)){if(++still===24)for(const q of ends(area())){const F=q.to,Q=Lz.REG[F[0]];if(!Q)continue;const m=q.e;if(Math.hypot((m[1]==='h'?m[2]:m[2]+2)-x,m[3]-y)>90)continue;const b=Q.places[Q.halls.reduce((o,h)=>{const g=Math.abs((h.x0+h.x1)/2-F[2])-(h.x1-h.x0)/2+Math.abs(Lz.st9(h.f,Math.max(h.x0,Math.min(h.x1-1,F[2])))-(F[6]||F[8]||F[3]));return g<o[0]?[g,h.p]:o},[1e9,''])[1]].bg;if(!Lz.has(F[0],b)){Lz.bgOf(b,Q);still=0;break}}}else still=0;if(Lz.on()&&Lz.id()==='crown'&&!k9().out&&S.p.g&&JN.deep()===0&&SC5.AF.ok())SC5.AF.first();for(const q of ends(area())){const e=q.e;if(deep(e)<.5)continue;const hz=e[1]==='h',a=hz?e[4]:e[3],s=hz?Math.sign(e[4]-e[2]):dn(e)?1:-1,n=hz?(x-a)*s:(y-a)*s;if(n>.12&&(hz||x>e[2]-.6&&x<e[2]+5.6))return JN.cross(q)}return false}};
// the way out of the street isn't there until the gate's gone
const open=()=>S&&S.sv.k9&&SC5.world()&&!SC5.N.on()&&!SC5.X.on()&&(Lz.on()||SC5.AF.on());
{const o=SC5.E.open;SC5.E.open=function(set,carve,led){o.call(this,set,carve,led);if(S&&S.sv&&S.sv.k9&&SC5.AF.on())JN.build('town',set,carve)}}
// in the town it's looked after here, everywhere else the land does it
{const c0=control;control=function(){const r=c0();if(S&&SC5.world()&&!Lz.on())JN.tick();return r}}
// nothing goes dark. what she's walking out of is still there behind her, painted as she last saw it, until it's off the screen
const SC=[];let ST9=null,AM=null;const cvs=i=>{const w=ctx.canvas.width,h=ctx.canvas.height,c=SC[i]||(SC[i]=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c};
let shotT=-9;const snap=()=>{const c=cvs(0),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='copy';g.drawImage(ctx.canvas,0,0);g.globalCompositeOperation='source-over';shotT=S.t;c.m9=[S.cam.x,S.cam.y,S.cam.z,ctx.getTransform()]};
// the picture, with its edges rubbed out: all of it on her side of the line, none of it on the other
const keep9=(q,dx,dy)=>{if(S.t-shotT>3||!SC[0]){ST9=null;return}const a=SC[0],w=a.width,h=a.height,[cx,cy,z,M]=a.m9,c=cvs(1),g=c.getContext('2d'),e=q.e;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='copy';g.drawImage(a,0,0);g.globalCompositeOperation='destination-in';
 const hz=e[1]==='h',L=hz?X(e[4]):Y(e[3]),s=hz?Math.sign(e[4]-e[2]):dn(e)?1:-1,px=hz?M.a*L+M.e:M.d*L+M.f,R9=T*3.4*(hz?M.a:M.d),G=hz?g.createLinearGradient(px-s*R9,0,px+s*R9,0):g.createLinearGradient(0,px-s*R9,0,px+s*R9);G.addColorStop(0,'rgba(0,0,0,1)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,w,h);
 const E2=hz?g.createLinearGradient(0,0,0,h):g.createLinearGradient(0,0,w,0);E2.addColorStop(0,'rgba(0,0,0,0)');E2.addColorStop(.12,'rgba(0,0,0,1)');E2.addColorStop(.88,'rgba(0,0,0,1)');E2.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=E2;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';
 // where that picture is, in the new place
 const I=M.inverse(),o=I.transformPoint(new DOMPoint(0,0)),r=I.transformPoint(new DOMPoint(w,h));
 // and what was ahead goes as the new place comes
 const c2=cvs(2),g2=c2.getContext('2d');g2.setTransform(1,0,0,1,0,0);g2.globalCompositeOperation='copy';g2.drawImage(a,0,0);g2.globalCompositeOperation='destination-in';for(const v of [0,1]){const n=v?h:w,G=v?g2.createLinearGradient(0,0,0,h):g2.createLinearGradient(0,0,w,0),e9=v===(hz?0:1)?.3:.1;G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(e9,'rgba(0,0,0,1)');G.addColorStop(1-e9,'rgba(0,0,0,1)');G.addColorStop(1,'rgba(0,0,0,0)');g2.fillStyle=G;g2.fillRect(0,0,w,h)}
 ST9={c,c2,x:o.x+dx,y:o.y+dy,w:r.x-o.x,h:r.y-o.y,t:S.t,id:area(),hz,s,L:L+(hz?dx:dy)}};
const still9=g=>{const q=ST9;if(!q)return;const n=S.t-q.t;if(n<0||q.id!==area()||S.dead||n>420){ST9=null;return}const c=S.cam,z=c.z,far=q.hz?Math.abs(q.L-c.x)*z-W/2:Math.abs(q.L-c.y)*z-H/2;if(far>T*4*z&&(q.hz?(c.x-q.L)*q.s>0:(c.y-q.L)*q.s>0)){ST9=null;return}
 g.save();if(n<34){g.globalAlpha=Math.pow(1-n/34,1.5);g.drawImage(q.c2,q.x,q.y,q.w,q.h)}g.globalAlpha=1-clamp((n-300)/120,0,1);g.drawImage(q.c,q.x,q.y,q.w,q.h);g.restore()};
{const g0=gliderDraw;gliderDraw=function(p){if(S&&p===S.p&&SC5.world()&&S.kr&&open()){if(ST9)still9(ctx);if(JN.deep()>.55)snap()}return g0.apply(this,arguments)}}
// the light doesn't jump either
{const c0=JN.cross;JN.cross=function(q){const A=Lz.on()?Lz.amb():null,x=S.p.x,y=S.p.y,sn=S.t;const r=c0.call(this,q);keep9(q,S.p.x-x,S.p.y-y);if(ST9)ST9.id=area();AM=A&&/^#/.test(A)?{a:A,t:sn}:null;return r};
 const a0=Lz.amb;Lz.amb=function(){const b=a0.apply(this,arguments);if(!AM)return b;const k=(S.t-AM.t)/50;if(k>=1||k<0){AM=null;return b}return /^#/.test(b)?SC5.H.mix(AM.a,b,k*k*(3-2*k)):b}}
}
