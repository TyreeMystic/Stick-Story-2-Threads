// ================= a brush over everything. once a square of the world's been drawn, it gets painted: strokes that follow what's there and take their colour from it =================
{
const {OX,OY,h9,mix}=SC5.H,B=SC5.L.brush,Q4=3;let SM=null;
// the street never had a palette of its own. rotten plaster, wet slate, a bit of lamp
const TOWN={a:'#1a1024',b:'#3a2844',d:['#2a1c34','#4c3850','#78627a','#c4aeb2']};
// stains, runs and scratches, made once, and they meet themselves at the edges
let ST=null;const stains=()=>{if(ST)return ST;ST=B.mk(640,640);const g=ST.getContext('2d'),at=(x,y,r,f)=>{for(const u of [-640,0,640])for(const v of [-640,0,640])if(x+u>-r&&x+u<640+r&&y+v>-r&&y+v<640+r){g.save();g.translate(x+u,y+v);f();g.restore()}};
 for(let i=0;i<46;i++){const x=h9(i,1,901)*640,y=h9(i,2,902)*640,r=40+h9(i,3,903)*90,d=i%2;at(x,y,r,()=>{g.scale(1,.5+h9(i,4,904)*.8);const m=g.createRadialGradient(0,0,0,0,0,r);m.addColorStop(0,d?'rgba(255,240,220,.13)':'rgba(6,2,14,.42)');m.addColorStop(1,d?'rgba(255,240,220,0)':'rgba(6,2,14,0)');g.fillStyle=m;g.fillRect(-r,-r,r*2,r*2)})}
 g.lineCap='round';for(let i=0;i<120;i++){const x=h9(i,5,905)*640,y=h9(i,6,906)*640,l=14+h9(i,7,907)*70;at(x,y,90,()=>{const m=g.createLinearGradient(0,0,0,l);m.addColorStop(0,`rgba(8,3,14,${.2+.24*h9(i,8,908)})`);m.addColorStop(1,'rgba(8,3,14,0)');g.strokeStyle=m;g.lineWidth=1.4+h9(i,9,909)*4;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo((h9(i,10,910)-.5)*8,l*.5,(h9(i,11,911)-.5)*6,l);g.stroke()})}
 for(let i=0;i<90;i++){const x=h9(i,12,912)*640,y=h9(i,13,913)*640,a=(h9(i,14,914)-.5)*1.2+(i%3?0:1.5),l=5+h9(i,15,915)*26;at(x,y,40,()=>{g.rotate(a);g.strokeStyle=i%2?'rgba(255,246,230,.34)':'rgba(6,2,12,.42)';g.lineWidth=.7+h9(i,16,916)*.9;g.beginPath();g.moveTo(0,0);g.lineTo(l,(h9(i,17,917)-.5)*4);g.stroke()})}
 for(let i=0;i<170;i++){const x=h9(i,18,918)*640,y=h9(i,19,919)*640,r=.4+h9(i,20,920)*1;at(x,y,4,()=>{g.fillStyle=i%2?'rgba(255,244,226,.4)':'rgba(4,1,10,.5)';g.beginPath();g.ellipse(0,0,r*1.4,r,h9(i,21,921)*3,0,TAU);g.fill()})}return ST};
// the treatment takes the street down a bit too far. bring it back up without washing it out
const lift=(c,a)=>{const g=c.getContext('2d'),t=B.mk(c.width,c.height);t.getContext('2d').drawImage(c,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.globalAlpha=a;g.drawImage(t,0,0);g.restore()};
const lv=()=>gfx5()==='low'||gfx5()==='perf'?0:1;
// j: 0 the street's own light, 1 look at it, 2 to 5 the strokes, 6 the dirt
SC5.finish=(q,j)=>{const g=q.g,c=q.c;if(!g)return;const W9=c.width,one=q.wx!=null,wx=one?q.wx:q.cx*CS*T,wy=one?q.wy:q.cy*CS*T,S9=CS*T;
 if(j===0){if(!SC5.alt()&&!SC5.N.on())B.treat(c,g.getTransform(),wx,wy,S9,S9,()=>TOWN,{tint:.06,str:.75}),lift(c,.3);return}
 if(j===1){const n=Math.ceil(W9/Q4),nh=one?Math.ceil(c.height/Q4):n;if(!SM||SM.width!==n||SM.height!==nh){SM=B.mk(n,nh);SM.x=SM.getContext('2d',{willReadFrequently:true})}const x=SM.x;x.globalCompositeOperation='copy';x.imageSmoothingEnabled=true;x.drawImage(c,0,0,n,nh);const D=x.getImageData(0,0,n,nh).data,L=new Uint8Array(n*nh);for(let i=0;i<n*nh;i++)L[i]=D[i*4+3]<40?0:(D[i*4]*3+D[i*4+1]*6+D[i*4+2])/10;q.D=D;q.L=L;q.sn=n;q.sh=nh;return}
 if(!q.D)return;
 if(j<6){const D=q.D,L=q.L,n=q.sn,nh=q.sh,k=W9/n/g.getTransform().a,hi=lv(),ST9=one||SC5.alt()?1:.55,sb=(j-2)*nh/4,se=sb+nh/4;g.save();g.lineCap='round';g.lineJoin='round';
  const go=(st,wd,ln,al,edge)=>{for(let y=sb-(sb%st);y<se;y+=st){if(y<sb)continue;for(let x=0;x<n;x+=st){const X9=q.cx*977+x,Y9=q.cy*977+y,a=h9(X9,Y9,edge?41:31),b=h9(X9,Y9,edge?42:32),px=Math.min(n-2,Math.max(1,x+a*st|0)),py=Math.min(nh-2,Math.max(1,y+b*st|0)),i=py*n+px,A9=D[i*4+3];if(A9<120)continue;const gx=L[i+1]-L[i-1],gy=L[i+n]-L[i-n],m=Math.abs(gx)+Math.abs(gy);if(edge?m<20:m>34)continue;
     // along the edge of whatever it's on. on something flat, whichever way the brush was going
     const t=m>9?Math.atan2(gx,-gy):(noiseA((q.x0+px*k/T)*.5,(q.y0+py*k/T)*.5)*.55+(b-.5)*.9),c9=h9(X9,Y9,33),v=1+(c9-.5)*(edge?.22:.34),R9=D[i*4]*v+(edge?0:5*(b-.5)*4),G9=D[i*4+1]*v,B9=D[i*4+2]*v+(edge?0:5*(a-.5)*4),u=wx+px*k,w=wy+py*k,bd=Math.min(px,py,n-px,nh-py)*k,fade=one?1:Math.min(1,bd/16),l=ln*(.55+a*.9)*(m>9?.75:1),dx=Math.cos(t)*l/2,dy=Math.sin(t)*l/2,cv9=(c9-.5)*l*.22;
     g.globalAlpha=al*(.6+.4*b)*fade;g.strokeStyle=`rgb(${Math.min(255,R9)|0},${Math.min(255,G9)|0},${Math.min(255,B9)|0})`;g.lineWidth=wd*(.55+.8*c9);g.beginPath();g.moveTo(u-dx,w-dy);g.quadraticCurveTo(u-dy/l*2*cv9,w+dx/l*2*cv9,u+dx,w+dy);g.stroke()}}};
  g.globalCompositeOperation='source-atop';go(hi?6:9,8,26,.3*ST9,0);go(hi?3:5,2.3,13,.42,1);if(hi)go(6,1.7,20,.3*ST9*ST9,0);
  // the outside edge of things isn't cut out with scissors either
  g.globalCompositeOperation='source-over';for(let y=Math.floor(sb);y<se;y+=2)for(let x=1;x<n-1;x+=2){const i=y*n+x;if(y<1||y>nh-2||D[i*4+3]<200)continue;const r=D[(i+1)*4+3]<60,l=D[(i-1)*4+3]<60,d=D[(i+n)*4+3]<60;if(!r&&!l&&!d)continue;const a=h9(q.cx*977+x,q.cy*977+y,51);if(a<.45)continue;const u=wx+x*k,w=wy+y*k,t=d?.12+(a-.7)*1.1:1.57+(a-.7)*.7,z=4+a*7;g.globalAlpha=.7;g.strokeStyle=`rgb(${D[i*4]},${D[i*4+1]},${D[i*4+2]})`;g.lineWidth=1.4+a*1.8;g.beginPath();g.moveTo(u-Math.cos(t)*z/2,w-Math.sin(t)*z/2);g.lineTo(u+Math.cos(t)*z/2,w+Math.sin(t)*z/2);g.stroke()}
  g.restore();return}
 // j 6
 g.save();g.globalCompositeOperation='source-atop';const p=stains();{const t=B.mk(c.width,c.height);t.getContext('2d').drawImage(c,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='soft-light';g.globalAlpha=.42;g.drawImage(t,0,0);g.globalCompositeOperation='screen';g.globalAlpha=.1;g.drawImage(t,0,0);g.restore()}g.globalAlpha=.42;const cp=g.globalCompositeOperation;for(let y=Math.floor(wy/640)*640;y<wy+(one?q.h9:S9);y+=640)for(let x=Math.floor(wx/640)*640;x<wx+(one?q.w9:S9);x+=640)g.drawImage(p,x,y,640,640);g.globalCompositeOperation=cp;g.restore();q.D=q.L=null};
SC5.skin=(c,g,x,y,w,h)=>{const q={c,g,cx:Math.abs(x+w*7|0)%91,cy:Math.abs(y+h*3|0)%87,x0:x/T,y0:y/T,wx:x,wy:y,w9:w,h9:h};for(let j=1;j<7;j++)SC5.finish(q,j)};
// one thing on its own, painted the same way and kept. it's drawn in its real place, the box is how much room it needs
const ONE=new Map();SC5.painted=(g,key,x,y,w,h,fn,bx)=>{if(bx)[x,y,w,h]=bx;let c=ONE.get(key);if(!c){const z=2.4;c=B.mk(w*z,h*z);const a=c.getContext('2d');a.scale(z,z);a.translate(-x,-y);a.lineCap=a.lineJoin='round';fn(a);if(!SC5.alt()&&!SC5.N.on())B.treat(c,a.getTransform(),x,y,w,h,()=>TOWN,{tint:.05,str:.7,whole:1});SC5.skin(c,a,x,y,w,h);if(ONE.size>70)ONE.delete(ONE.keys().next().value);ONE.set(key,c)}g.drawImage(c,x,y,w,h)};
// ---- and the people. cloth's got a weave, there's a light side and a dark side, and the line round them isn't so thick
let WV=null;const weave=()=>{if(WV)return WV;WV=B.mk(256,256);const g=WV.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,256,256);g.lineCap='round';for(let i=0;i<900;i++){const x=h9(i,1,951)*256,y=h9(i,2,952)*256,l=8+h9(i,3,953)*26,a=1.35+(h9(i,4,954)-.5)*.9;g.strokeStyle=i%2?`rgba(255,250,240,${.12+.2*h9(i,5,955)})`:`rgba(10,2,20,${.12+.24*h9(i,6,956)})`;g.lineWidth=.8+h9(i,7,957)*3;for(const u of [-256,0,256])for(const v of [-256,0,256]){g.beginPath();g.moveTo(x+u,y+v);g.quadraticCurveTo(x+u+Math.cos(a)*l*.5+2,y+v+Math.sin(a)*l*.5,x+u+Math.cos(a)*l,y+v+Math.sin(a)*l);g.stroke()}}return WV};
// the strokes on their own, with nothing between them
let WT=null;const strands=()=>{if(WT)return WT;WT=B.mk(256,256);const g=WT.getContext('2d');g.lineCap='round';for(let i=0;i<620;i++){const x=h9(i,1,951)*256,y=h9(i,2,952)*256,l=8+h9(i,3,953)*26,a=1.35+(h9(i,4,954)-.5)*.9;g.strokeStyle=i%2?`rgba(255,250,240,${.05+.1*h9(i,5,955)})`:`rgba(16,4,28,${.07+.13*h9(i,6,956)})`;g.lineWidth=.8+h9(i,7,957)*3;for(const u of [-256,0,256])for(const v of [-256,0,256]){g.beginPath();g.moveTo(x+u,y+v);g.quadraticCurveTo(x+u+Math.cos(a)*l*.5+2,y+v+Math.sin(a)*l*.5,x+u+Math.cos(a)*l,y+v+Math.sin(a)*l);g.stroke()}}return WT};
// all of it's worked out at half the size, on one sheet, and goes over them once. it's soft, so nobody can tell
const HS=[null,null,null];
P5Rig.paint9=(A9,R,C,b,q,s,o)=>{if(!SC5.on&&!(SC5.world&&SC5.world()))return 1;const w=C.a.width,h=C.a.height,z=.5,w2=Math.ceil(w*z),h2=Math.ceil(h*z),cx=w2/2,cy=h*.72*z,k0=s*q*z;
 for(let i=0;i<3;i++){let c=HS[i];if(!c){c=HS[i]=B.mk(w2,h2);c.x=c.getContext('2d')}else if(c.width<w2||c.height<h2){c.width=Math.max(w2,c.width);c.height=Math.max(h2,c.height)}}
 const [M9,T9,O9]=HS,m=M9.x,t=T9.x,g=O9.x,cp=(k,im,dx,dy)=>k.drawImage(im,0,0,w2,h2,dx||0,dy||0,w2,h2);for(const k of [m,t,g]){k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.globalCompositeOperation='source-over';k.clearRect(0,0,w2+1,h2+1)}m.drawImage(C.a,0,0,w,h,0,0,w2,h2);
 // the side away from the light, wide and soft
 for(const [d,a] of [[3.4,.2],[7,.17]]){const k=d*k0;t.globalCompositeOperation='source-over';t.clearRect(0,0,w2,h2);cp(t,M9);t.globalCompositeOperation='source-in';t.fillStyle='#1c0828';t.fillRect(0,0,w2,h2);t.globalCompositeOperation='destination-out';cp(t,M9,k*.8,-k*.7);g.globalAlpha=a;cp(g,T9)}
 // darker towards the ground
 g.globalAlpha=1;const n=g.createLinearGradient(0,cy-84*k0,0,cy);n.addColorStop(0,'rgba(255,240,226,.12)');n.addColorStop(.35,'rgba(255,240,226,0)');n.addColorStop(.55,'rgba(20,6,30,0)');n.addColorStop(1,'rgba(20,6,30,.34)');g.fillStyle=n;g.fillRect(0,0,w2,h2);
 // brushed. it moves with them, so it doesn't swim. not on a ring head, that stays clean
 {const k=.62*k0,H9=b.j&&b.j.head,hy=H9?(H9[1]-b.y)*q*z+cy+19*k0:0;g.save();g.beginPath();g.rect(0,hy,w2,h2);g.clip();g.translate(cx,cy);g.scale(k*(b.f||1),k);const W=strands();g.fillStyle=W.p||(W.p=g.createPattern(W,'repeat'));g.fillRect(-w2/k,-h2/k*1.5,w2/k*2,h2/k*2.5);g.restore()}
 A9.globalCompositeOperation='source-atop';A9.globalAlpha=1;A9.drawImage(O9,0,0,w2,h2,0,0,w,h);return .74};
// ---- and the animals, which don't have a body like people do. same light, same brush, and a bit shaved off the thick line. l,u,r,d is the room round them
const BT=[null,null,null];SC5.beast=(g,x,y,l,u,r,d,o,fn)=>{if(!lv())return fn(g);const m=g.getTransform(),q=Math.min(o.cap||3,Math.max(1,Math.hypot(m.a,m.b))),w=Math.ceil((l+r)*q),h=Math.ceil((u+d)*q);
 for(let i=0;i<3;i++){const c=BT[i];if(!c)BT[i]=B.mk(w,h),BT[i].x=BT[i].getContext('2d');else if(c.width<w||c.height<h){c.width=Math.max(w,c.width);c.height=Math.max(h,c.height)}}
 const [a,b,c]=BT,A=a.x,R=b.x,C=c.x,box=k=>{k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.globalCompositeOperation='source-over'};for(const k of [A,R,C]){box(k);k.clearRect(0,0,w+2,h+2)}
 const P=(k,s9,dx,dy)=>k.drawImage(s9,0,0,w,h,dx||0,dy||0,w,h);
 A.save();A.beginPath();A.rect(0,0,w,h);A.clip();A.setTransform(q,0,0,q,(l-x)*q,(u-y)*q);A.lineCap='butt';A.lineJoin='miter';fn(A);A.restore();box(A);
 // shave the line
 {const k=(o.ink==null?1.15:o.ink)*q;if(k>.3){P(R,a);for(let i=0;i<4;i++){const t=i*TAU/4+.78;R.globalCompositeOperation='destination-in';P(R,a,Math.cos(t)*k,Math.sin(t)*k)}A.clearRect(0,0,w,h);P(A,b)}}
 const tint=(k,col,dx,dy,al)=>{box(R);R.clearRect(0,0,w,h);P(R,a);R.globalCompositeOperation='source-in';R.fillStyle=col;R.fillRect(0,0,w,h);R.globalCompositeOperation='destination-out';P(R,a,dx,dy);C.globalAlpha=al;P(C,b);C.globalAlpha=1};
 // everything goes on one sheet, then down over them in one go. dark side, then light side
 const z=o.z||1;tint(C,'#1c0828',3.2*z*q,-3.4*z*q,.24);tint(C,'#1c0828',8*z*q,-7*z*q,.2);tint(C,'#ffeed8',-3*z*q,3.6*z*q,.2);
 A.globalCompositeOperation='source-atop';P(A,c);const top=(u-(o.h||44))*q,bot=u*q+(o.fly?(o.h||44)*.5*q:0),n=A.createLinearGradient(0,top,0,bot);n.addColorStop(0,'rgba(255,240,226,.12)');n.addColorStop(.45,'rgba(20,6,30,0)');n.addColorStop(1,'rgba(20,6,30,.36)');A.fillStyle=n;A.fillRect(0,0,w,h);
 box(R);R.clearRect(0,0,w,h);P(R,a);R.globalCompositeOperation='source-in';R.translate(l*q,u*q);const k=.62*q*z;R.scale(k*(o.f||1),k);const W=weave();R.fillStyle=weave.b||(weave.b=R.createPattern(W,'repeat'));const e=(w+h)/k;R.fillRect(-e,-e,e*2,e*2);box(R);A.globalCompositeOperation='soft-light';A.globalAlpha=.9;P(A,b);box(A);
 g.drawImage(a,0,0,w,h,x-l,y-u,w/q,h/q)};
}
