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
const dn=e=>e[0]==='crown'||e[0]==='snow'||e[0]==='mine'&&e[4]===9;
const ST={};
for(const q of J)for(const e of q)if(e[1]==='v'&&dn(e)){const R=Lz.REG[e[0]];R.props=R.props.filter(p=>!(p[1]>e[2]-1.2&&p[1]<e[2]+6.2&&p[2]!=null&&Math.abs(p[2]-e[4])<4&&e[2]>0))}
// something to climb, the same steps from both sides, and on down to the floor
for(const q of J)for(const e of q)if(e[1]==='v'){const [id,,u,a,r0,r1,fl]=e,L=Lz.REG[id].led||(Lz.REG[id].led=[]);for(let r=a-14;r<=(fl||r1+1)-(fl?1:0);r+=3)if(r>r0&&(fl||r<=r1)){const o=((r-a-1)/3)&1;const l=[u+(o?3:0),r,2,r>r1?'c':'b'];L.push(l);(ST[id]||(ST[id]=[])).push(l)}}
// rock behind it, the same rock as whatever it's cut through
for(const q of J)for(const e of q){const R=Lz.REG[e[0]];if(!R)continue;const near=(x,y)=>{let b=R.halls[0],d=1e9;for(const h of R.halls){const c=Lz.st9(h.c,Math.max(h.x0,Math.min(h.x1-1,x))),f=Lz.st9(h.f,Math.max(h.x0,Math.min(h.x1-1,x))),m=Math.max(0,h.x0-x,x-h.x1)+Math.max(0,c-y,y-f);if(m<d){d=m;b=h}}return R.places[b.p].g.a},add=(x0,x1,y0,y1,c)=>(R.behind||(R.behind=[])).push({x0,x1,y0,y1,c,k:'cave',open:1});
 if(e[1]==='h'){const [,,w,f,a,h]=e,s=Math.sign(a-w);add(s>0?w:a-4,s>0?a+5:w+1,f-h,f,near(w-s*2,f-2))}else{const [,,u,,r0,r1,,wx,f]=e,c=near(wx!=null?wx+4:u+2,wx!=null?f-2:dn(e)?r0-2:r1+3);add(u,u+5,r0,r1+1,c);if(wx!=null)add(u,wx+1,f-5,f,c)}}
const area=()=>Lz.on()?Lz.id():'town',ends=id=>{const o=[];J.forEach((q,i)=>q.forEach((e,k)=>{if(e[0]===id)o.push({e,i,k,to:q[1-k]})}));return o};
const tu=()=>S.p.x/T-OX,tv=()=>S.p.y/T-OY;
// how far into the dark she is: 0 out in the open, 1 where the two maps meet
const deep=e=>{const x=tu(),y=tv();if(e[1]==='h'){const [,,w,f,a,h]=e;if(y<f-h-2||y>f+2)return 0;const s=Math.sign(a-w),n=(x-w)*s;return n<-1.5?0:clamp((n+1.5)/(Math.abs(a-w)+1.5),0,n>Math.abs(a-w)?1:1)}
 const [,,u,a,r0,r1,,wx,f]=e,down=dn(e);
 if(wx!=null&&x<=wx+1.5&&x>=u-1&&y<=f+.5&&y>f-6)return clamp((wx+1.5-x)/6,0,.72);if(x<u-.6||x>u+5.6)return 0;const lip=down?r0:r1+1,n=down?y-lip:lip-(y-2.2),d=down?a-lip:lip-(a-2.2);if(n<-.5)return 0;return clamp(wx!=null?.72+.28*n/d:(n+.5)/(d+.5),0,1)};
let still=0,CT=-1;const JN=SC5.JN={J,
 in:()=>ends(area()).some(q=>{const e=q.e,x=tu();return e[1]==='v'&&x>e[2]-1&&x<e[2]+6&&tv()>e[4]-1}),
 deep:()=>!S||!S.p||!open()?0:Math.max(0,...ends(area()).map(q=>deep(q.e))),
 build(id,set,carve){for(const {e} of ends(id)){if(e[1]==='h'){const [,,w,f,a,h]=e,s=Math.sign(a-w),x0=s>0?w:a-4,x1=s>0?a+5:w+1;carve(x0,f-h,x1-x0,h)}
   else{const [,,u,,r0,r1,,wx,f]=e;for(let y=r0;y<=r1;y++)for(let x=u;x<u+5;x++)set(x,y,0);if(wx!=null)carve(u,f-5,wx+2-u,5);for(const l of ST[id]||[])for(let i=0;i<l[2];i++)set(l[0]+i,l[1],2)}}},
 // she's crossed the line: keep every bit of how she was moving, and change what's round her
 cross(q){const p=S.p,b=p.b,E=q.e,F=q.to,dx=X(E[1]==='h'?E[4]:E[2])-p.x,dy=Y(E[3])-p.y,was={x:p.x,y:p.y,vx:p.vx,vy:p.vy,g:p.g,f:p.f,dash:p.dash,sprint:p.sprint,coy:p.coy,dj:p.dj,glide:p.glide,buf:p.buf,ad:p.ad},cx=S.cam.x-p.x,cy=S.cam.y-p.y,cz=S.cam.z,fd=S.fade;
  const nx=X(F[1]==='h'?F[4]:F[2])-dx,ny=Y(F[3])-dy,h=F[1]==='h',ix=h?F[2]+(F[2]<F[4]?-3:3):F[7]!=null?F[7]+4:dn(F)?F[2]+(F[0]==='mine'?6.2:-1.5):F[2]+2,ir=h?F[3]-1:F[8]!=null?F[8]-1:(F[6]||F[4])-1;
  b.play=b.warp=b.update=()=>{};
  try{if(F[0]==='town'){Lz.off();SC5.H.redo();S.en=[];S.pr=[];S.fx=[];S.lair=null;S.title=null}else Lz.enter(F[0],ix,ir)}finally{delete b.play;delete b.warp;delete b.update}
  Object.assign(p,was,{x:nx,y:ny,safe:null});b.warp(nx-was.x,ny-was.y);S.cam.x=nx+cx;S.cam.y=ny+cy;S.cam.z=cz;S.fade=0;p.atk=null;CT=S.t;return true},
 tick(){if(!open()||S.dead||S.seq||S.mode||S.talk)return false;const x=tu(),y=tv();if(Math.abs(S.p.vx)<.1&&S.p.g&&!S.en.some(e=>Math.abs(e.x-S.p.x)<900)){if(++still===24)for(const q of ends(area())){const F=q.to,Q=Lz.REG[F[0]];if(!Q)continue;const m=q.e;if(Math.hypot((m[1]==='h'?m[2]:m[2]+2)-x,m[3]-y)>90)continue;const b=Q.places[Q.halls.reduce((o,h)=>{const g=Math.abs((h.x0+h.x1)/2-F[2])-(h.x1-h.x0)/2+Math.abs(Lz.st9(h.f,Math.max(h.x0,Math.min(h.x1-1,F[2])))-(F[6]||F[8]||F[3]));return g<o[0]?[g,h.p]:o},[1e9,''])[1]].bg;if(!Lz.has(F[0],b)){Lz.bgOf(b,Q);still=0;break}}}else still=0;if(Lz.on()&&Lz.id()==='crown'&&!k9().out&&S.p.g&&JN.deep()===0&&SC5.AF.ok())SC5.AF.first();for(const q of ends(area())){const e=q.e;if(deep(e)<.5)continue;const hz=e[1]==='h',a=hz?e[4]:e[3],s=hz?Math.sign(e[4]-e[2]):dn(e)?1:-1,n=hz?(x-a)*s:(y-a)*s;if(n>.12&&(hz||x>e[2]-.6&&x<e[2]+5.6))return JN.cross(q)}return false}};
// the way out of the street isn't there until the gate's gone
const open=()=>S&&S.sv.k9&&SC5.world()&&!SC5.N.on()&&!SC5.X.on()&&(Lz.on()||SC5.AF.on());
{const o=SC5.E.open;SC5.E.open=function(set,carve,led){o.call(this,set,carve,led);if(S&&S.sv&&S.sv.k9&&SC5.AF.on())JN.build('town',set,carve)}}
// in the town it's looked after here, everywhere else the land does it
{const c0=control;control=function(){const r=c0();if(S&&SC5.world()&&!Lz.on())JN.tick();return r}}
// the dark. it closes in as she goes, till she's all there is, and opens up again on the other side
{const h0=hud;hud=function(sx,sy){let d=SC5.world()&&S&&S.p?JN.deep():0;if(CT>=0){if(d<.05||S.t<CT)CT=-1;else d=Math.min(d,lerpn(1,.66,clamp((S.t-CT)/45,0,1)))}if(d>.01){const g=ctx,p=S.p,z=S.cam.z,x=sx(p.x),y=sy(p.y-44),k=d*d*(3-2*d),r=(760*(1-k)+62*k)*z,a=Math.min(1,d*1.9);g.save();const m=g.createRadialGradient(x,y,r*.35,x,y,r);m.addColorStop(0,`rgba(9,6,14,${k*.12})`);m.addColorStop(.6,`rgba(9,6,14,${a*.62})`);m.addColorStop(1,`rgba(9,6,14,${a})`);g.fillStyle=m;g.fillRect(0,0,W,H);g.restore()}return h0(sx,sy)}}
}
