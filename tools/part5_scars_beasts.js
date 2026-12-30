// ================= the animals, drawn again with bones in them. (0,0) is the ground under the middle, +x is the way it's looking =================
{
const FT=SC5.L.FT,{mix,h9}=SC5.H,IK='#1a1024',W=2.5;
// a smooth line through every point. closed
const path=(g,P)=>{const n=P.length;g.beginPath();g.moveTo(P[0][0],P[0][1]);for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n],k=.17;g.bezierCurveTo(b[0]+(c[0]-a[0])*k,b[1]+(c[1]-a[1])*k,c[0]-(d[0]-b[0])*k,c[1]-(d[1]-b[1])*k,c[0],c[1])}};
const shp=(g,P,c,ins)=>{path(g,P);g.lineJoin='round';g.strokeStyle=IK;g.lineWidth=W*2;g.stroke();g.fillStyle=c;g.fill();if(ins){g.save();path(g,P);g.clip();ins();g.restore()}};
// a limb: points with a thickness each
const sides=P=>{const L=[],R=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l*p[2],ny=(b[0]-a[0])/l*p[2];L.push([p[0]+nx,p[1]+ny]);R.unshift([p[0]-nx,p[1]-ny])});return L.concat(R)};
const limb=(g,P,c,ins)=>shp(g,sides(P),c,ins);
// rub the line out where a leg or a neck goes into the body, so it's one animal and not parts
const rub=(g,x,y,a,b,c,r)=>{g.save();g.translate(x,y);g.rotate(r||0);g.scale(a,b);const m=g.createRadialGradient(0,0,.55,0,0,1);m.addColorStop(0,c);m.addColorStop(1,c+'00');g.fillStyle=m;g.fillRect(-1,-1,2,2);g.restore()};
const el=(g,x,y,a,b,c,r)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r||0,0,TAU);g.fill()};
const ln=(g,c,w,P)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();P.forEach((p,i)=>i?(p.length>2?g.quadraticCurveTo(...p):g.lineTo(...p)):g.moveTo(...p));g.stroke();g.lineCap='butt'};
// tufts along a line, all lying the same way
const fur=(g,c,w,L)=>{for(const [x,y,a,l] of L)ln(g,c,w,[[x,y],[x+Math.cos(a)*l*.5+1,y+Math.sin(a)*l*.5-1,x+Math.cos(a)*l,y+Math.sin(a)*l]])};
const put=(g,x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r||0);f();g.restore()};
const bend=(x,y,a,l)=>[x+Math.sin(a)*l,y+Math.cos(a)*l];

FT.stag.draw=(g,e,t)=>{const r=Math.abs(e.vx),ph=(e.ph=(e.ph||0)+r*.03),dn=e.m==='tell'||e.m==='hit',hd=dn?.62:Math.sin(t*.03+(e.ix||0))*.04,go=Math.min(1,r*.35),b=Math.sin(ph*2)*Math.min(4,r*.5);
 put(g,e.x,e.y,0,()=>{g.scale(e.f*1.08,1.08);const br=Math.sin(t*.05)*.6;
 const leg=(x,y,k,back,c)=>{const a=Math.sin(ph+k)*.5*go,l=Math.max(0,Math.cos(ph+k))*go,s=y+b*.5;let p1,p2,p3;if(back){p1=bend(x,s,a+.3,22);p2=bend(...p1,a-.62-l*.5,19);p3=bend(...p2,a*.6+.16+l*.6,21)}else{p1=bend(x,s,a+.03,25);p2=bend(...p1,a-l*1.1,20);p3=bend(...p2,a*.4+.05-l*.4,9)}const d=go<.05?-p3[1]:Math.min(0,-p3[1]);p3[1]+=d;p2[1]+=d*.7;p1[1]+=d*.3;
  limb(g,back?[[x,s-4,9],[p1[0],p1[1],5.6],[p2[0],p2[1],3],[p3[0]-.5,p3[1]-5,2.3],[p3[0],p3[1]-3,3]]:[[x,s-2,7],[p1[0],p1[1],3.6],[p2[0],p2[1],2.5],[p3[0],p3[1]-3,3]],c);shp(g,[[p3[0]-3,p3[1]-6],[p3[0]+3,p3[1]-6],[p3[0]+5.4,p3[1]],[p3[0]-3.6,p3[1]]],'#5a4252');if(c==='#fbf4f7')rub(g,x+(back?1:0),s-(back?9:8),back?19:15,back?14:13,c)};
 leg(-24,-56,3.3,1,'#c9b4c8');leg(20,-52,1.6,0,'#c9b4c8');
 g.translate(0,b*.5);
 limb(g,[[-41,-68,4],[-49,-64,4.6],[-53,-55+Math.sin(t*.09)*2,2]],'#fbf4f7');
 shp(g,[[36,-64],[29,-79],[14,-80],[-6,-75-br],[-24,-78],[-39,-72],[-43,-59],[-34,-48],[-18,-46],[2,-42+br],[22,-43],[33,-50]],'#fbf4f7',()=>{g.fillStyle='rgba(150,110,150,.34)';g.beginPath();g.moveTo(-50,-52);g.quadraticCurveTo(-10,-58,14,-52);g.quadraticCurveTo(30,-50,42,-60);g.lineTo(42,-30);g.lineTo(-50,-30);g.fill();ln(g,'rgba(110,70,110,.4)',2,[[-18,-72],[-30,-60,-22,-48]]);ln(g,'rgba(110,70,110,.32)',2,[[22,-76],[12,-60,20,-46]]);for(const [x,y] of [[-30,-70],[-21,-73],[-12,-70],[-3,-72],[6,-74],[-25,-64],[-8,-64]])el(g,x,y,1.9,1.4,'rgba(255,196,208,.95)')});
 put(g,28,-66,hd,()=>{
  const ant=(s,c)=>{const o=s?-7:0;for(const P of [[[9+o,-50,2.8],[2+o,-68,2.6],[4+o*1.5,-84,2.2],[14+o*1.7,-100,1]],[[2+o,-66,2],[-8+o,-76,1.7],[-10+o,-88,.8]],[[4+o,-80,1.8],[-3+o*1.4,-92,1.5],[-1+o*1.6,-104,.7]],[[5+o,-60,2],[17+o,-66,1.7],[24+o,-77,.8]],[[5+o*1.2,-86,1.7],[18+o,-86,1.4],[25+o,-93,.7]]])limb(g,P,c)};
  ant(1,'#c98aa0');
  shp(g,[[5,-49],[-3,-55],[-13,-55],[-6,-47],[3,-44]],'#ecd8e4');
  shp(g,[[-16,-6],[-9,-24],[0,-40],[7,-51],[16,-54],[25,-48],[36,-41],[42,-35],[39,-30],[28,-30],[19,-29],[16,-18],[18,-6],[14,-2],[15,8],[9,8],[7,16],[1,10],[-8,12]],'#fbf4f7',()=>{g.fillStyle='rgba(150,110,150,.3)';g.beginPath();g.moveTo(44,-32);g.quadraticCurveTo(24,-37,16,-32);g.quadraticCurveTo(8,-20,8,16);g.lineTo(30,16);g.lineTo(44,-20);g.fill();ln(g,'rgba(90,50,90,.5)',1.4,[[41,-32.5],[35,-33,31,-35]])});
  rub(g,-8,3,24,17,'#fbf4f7');fur(g,'rgba(150,110,150,.5)',1.5,[[10,-12,1.3,8],[6,-6,1.4,9],[11,-3,1.4,9],[4,2,1.5,9],[9,5,1.6,8],[-2,-4,1.6,8]]);
  el(g,41,-35,3,2.6,'#c46a84');el(g,20,-43.5,2.6,3,IK);el(g,20.9,-44.6,.9,.9,dn?'#ff5a6a':'#fff');ln(g,'rgba(90,50,90,.55)',1.5,[[15,-47],[20,-49,24,-45.6]]);
  shp(g,[[8,-50],[2,-59],[-8,-62],[-5,-53],[3,-46]],'#fbf4f7',()=>el(g,-1,-55,5,2.4,'#ffc4d0',.6));
  ant(0,'#f0b4c4');for(const [x,y] of [[14,-100],[-10,-88],[24,-77],[25,-93],[2,-68]]){for(let i=0;i<5;i++){const a=i*TAU/5+x;el(g,x+Math.cos(a)*2.6,y+Math.sin(a)*2.6,2,1.6,'#ffe0e8',a)}el(g,x,y,1.4,1.4,'#e87a94')}});
 g.translate(0,-b*.5);leg(-32,-56,0,1,'#fbf4f7');leg(26,-52,4.7,0,'#fbf4f7')})};

// what he looks like doing the new ones: up on the front legs, up on the back legs, head hanging
{const d0=FT.stag.draw;FT.stag.draw=(g,e,t)=>{const m=e.m;let a=0,px=0;if(m==='rear'){const u=e.s<16?e.s/16*.12:e.s<24?.5:Math.max(0,.5-(e.s-24)*.035);a=u;px=26}else if(m==='toss'){a=-.34*Math.max(0,1-e.s/26);px=-28}else if(m==='skid'){a=-.2*Math.max(0,1-e.s/40);px=-28}
 const real=e.m;if(m==='skid'||m==='daze')e.m='hit';if(!a){d0(g,e,t);e.m=real;return}g.save();g.translate(e.x+px*e.f,e.y);g.rotate(a*e.f);g.translate(-e.x-px*e.f,-e.y);d0(g,e,t);g.restore();e.m=real}}

FT.hound.draw=(g,e,t)=>{const r=Math.abs(e.vx),T5=e.m==='tell',run=e.m==='hit',q=T5?Math.sin(t*1.8)*2:0,ph=t*(.1+Math.min(.24,r*.05)),go=Math.min(1,r*.6),j=run?-6*Math.abs(Math.sin(t*.3)):0,C='#cf9f4c',D='#8a6330',M='#97a2ac';
 put(g,e.x+q,e.y,0,()=>{g.scale(e.f,1);
 const leg=(x,y,k,back,c)=>{const a=Math.sin(ph*2+k)*(run?.9:.5)*go+(back?.35:-.1),l=Math.max(0,Math.cos(ph*2+k))*go,p1=bend(x,y+j,a,12),p2=bend(...p1,back?a-.9-l*.5:a+.25-l*1.2,12);if(!j)p2[1]=l>.05?Math.min(-3,p2[1]):-3;limb(g,[[x,y+j,5.4],[p1[0],p1[1],3]],c);limb(g,[[p1[0],p1[1],2.8],[p2[0],p2[1],2]],M);shp(g,[[p2[0]-3,p2[1]-2],[p2[0]+3,p2[1]-2],[p2[0]+8,p2[1]+2.6],[p2[0]-3,p2[1]+2.8]],c);el(g,p1[0],p1[1],2.2,2.2,'#3c2c20');el(g,p1[0]-.5,p1[1]-.5,.9,.9,'#ffe9b8')};
 leg(-20,-26,2.4,1,D);leg(18,-26,5.2,0,D);
 g.translate(0,j);
 // the tail's a spring
 {const w=Math.sin(t*.25)*5,P=[];for(let i=0;i<=22;i++){const k=i/22;P.push([-29-k*15+Math.cos(i*1.55)*3.4,-39-k*17+Math.sin(i*1.55)*2.6+w*k])}ln(g,IK,5,P);ln(g,'#c8d2da',2,P)}
 // key
 {const w=Math.cos(t*(T5?.6:.06));limb(g,[[-7,-42,2.4],[-7,-54,2.4]],M);for(const s of [-1,1]){shp(g,[[-7,-55],[-7+s*7*Math.abs(w),-64],[-7+s*(13*Math.abs(w)+1),-60],[-7+s*(12*Math.abs(w)+1),-52]],'#ecd592');el(g,-7+s*8*Math.abs(w),-58,Math.max(.4,2.6*Math.abs(w)),2.6,IK)}}
 shp(g,[[-33,-36],[-26,-45],[-10,-44],[8,-46],[24,-50],[33,-42],[31,-28],[20,-21],[4,-27],[-12,-28],[-25,-22],[-33,-27]],C,()=>{g.fillStyle='rgba(70,34,20,.4)';g.beginPath();g.moveTo(-40,-30);g.quadraticCurveTo(0,-38,40,-32);g.lineTo(40,0);g.lineTo(-40,0);g.fill();ln(g,'rgba(255,248,214,.75)',3,[[-26,-41],[-8,-41,8,-42],[18,-45,26,-46]]);for(const x of [-14,9]){ln(g,'rgba(50,26,16,.85)',1.6,[[x,-50],[x+3,-36,x,-18]]);ln(g,'rgba(255,240,200,.4)',1,[[x+1.8,-50],[x+4.8,-36,x+1.8,-18]])}for(const [x,y] of [[-18,-40],[-18,-31],[-9,-40],[-9,-31],[5,-41],[5,-31],[14,-43],[14,-28]]){el(g,x,y,1.5,1.5,'#5a3a20');el(g,x-.4,y-.5,.6,.6,'#ffe9b8')}ln(g,'rgba(60,110,90,.7)',2,[[-24,-34],[-26,-29,-24,-25]])});
 limb(g,[[24,-40,9],[31,-50,7]],D);for(let i=0;i<3;i++)ln(g,'rgba(30,14,10,.6)',1.6,[[19+i*4.4,-46-i*3],[25+i*4,-43-i*3,30+i*3,-36-i*4]]);
 put(g,32,-52,T5?-.12:run?.08:Math.sin(t*.05)*.04,()=>{const o=run?.42:T5?.26+.1*Math.sin(t*1.4):.04;
  shp(g,[[-5,-6],[-12,-19],[-3,-17],[3,-8]],D);
  put(g,3,3,o,()=>{shp(g,[[-4,-1],[10,0],[22,0],[23,4],[10,6],[-3,5]],D);g.fillStyle='#efe2d6';for(let i=0;i<4;i++){g.beginPath();g.moveTo(9+i*3.6,0);g.lineTo(10.6+i*3.6,-4);g.lineTo(12.4+i*3.6,0);g.fill()}});
  shp(g,[[-10,-2],[-6,-11],[4,-13],[11,-7],[24,-4],[28,0],[25,4],[10,4],[-3,7]],'#dcb262',()=>{ln(g,'rgba(255,250,220,.75)',2.2,[[-3,-9],[4,-11,10,-5],[18,-3,24,-1.6]]);ln(g,'rgba(60,30,16,.8)',1.4,[[11,-9],[8,-2,11,6]]);g.fillStyle='rgba(70,34,20,.35)';g.fillRect(-12,2,42,8)});
  g.fillStyle='#efe2d6';for(let i=0;i<4;i++){g.beginPath();g.moveTo(11+i*3.8,3.6);g.lineTo(12.8+i*3.8,7.8);g.lineTo(14.6+i*3.8,3.6);g.fill()}
  el(g,27,-1.6,2.6,2.2,IK);el(g,4,-4,4.4,4.4,IK);el(g,4,-4,2.8,2.8,T5||run?'#ff5a3a':'#ffe9a8');el(g,3.2,-5,.9,.9,'#fff');
  shp(g,[[-7,-6],[-10,-22],[0,-18],[5,-10]],'#c08a40',()=>ln(g,'rgba(50,20,20,.5)',3,[[-5,-17],[-2,-10]]))});
 g.translate(0,-j);leg(-24,-28,0,1,C);leg(24,-27,3,0,C)})};

FT.hare.draw=(g,e,t)=>{const up=e.air,a=up?clamp(e.vy*.05,-.4,.4)*e.f:0,sq=up?1:1-.1*Math.max(0,1-e.s/8),n=Math.sin(t*.5)*.5,F='#f4f8ff',S9='#c4d2ea';
 put(g,e.x,e.y,a,()=>{g.scale(e.f*(2-sq),sq);
 const ear=(x,y,r,c)=>put(g,x,y,r+(up?-.7:Math.sin(t*.06+x)*.05),()=>shp(g,[[-3,2],[-5.4,-14],[-2,-29],[2,-30],[5,-15],[3,2]],c,()=>el(g,.4,-14,2.2,11,'#ffb8c4')));
 // hind foot, way out behind when it's jumping
 if(up)limb(g,[[-12,-12,6],[-25,-8,4],[-37,-3,2.6]],S9);
 limb(g,up?[[10,-14,4.6],[24,-9,3.4],[32,-8,2.8]]:[[9,-13,4.4],[12,-6,3.2],[17,-2.6,2.8]],S9);
 el(g,-25,-15,8.6,8.6,IK);el(g,-25,-15,6.2,6.2,'#fff');
 shp(g,up?[[-26,-20],[-14,-28],[2,-28],[15,-31],[21,-24],[16,-13],[2,-9],[-16,-7],[-26,-12]]:[[-25,-14],[-20,-28],[-6,-32],[8,-32],[17,-29],[18,-18],[12,-8],[-2,-3],[-20,-3]],F,()=>{g.fillStyle='rgba(110,130,190,.32)';g.beginPath();g.moveTo(-30,-10);g.quadraticCurveTo(0,-16,22,-20);g.lineTo(22,2);g.lineTo(-30,2);g.fill()});
 ear(9,-41,up?-.7:-.42,S9);
 shp(g,[[4,-34],[6,-44],[15,-48],[24,-43],[29,-36],[25,-30],[14,-27],[6,-29]],F,()=>{g.fillStyle='rgba(110,130,190,.28)';g.fillRect(0,-32,34,10)});rub(g,8,-30,10,6,F);
 ear(13,-43,up?-.45:-.12,F);
 el(g,18.6,-39,2.9,3.3,IK);el(g,18.8,-38.8,2.1,2.5,'#c22f4a');el(g,19.6,-40.2,.9,.9,'#fff');el(g,28,-36.6+n*.4,1.9,1.5,'#ff8a9a');ln(g,'rgba(80,80,120,.6)',.8,[[25,-34],[33,-35+n]]);ln(g,'rgba(80,80,120,.6)',.8,[[25,-33],[32,-31+n]]);
 // the big back leg
 if(!up){shp(g,[[-22,-8],[-19,-21],[-8,-24],[2,-16],[0,-6],[-10,-2]],F,()=>{g.fillStyle='rgba(110,130,190,.26)';g.fillRect(-24,-9,30,10)});rub(g,-15,-21,13,9,F,-.3);limb(g,[[-13,-3,3.4],[-3,-2.8,3.2],[6,-2.6,2.6]],F)}else{limb(g,[[-14,-14,8],[-26,-14,5],[-38,-9,3],[-45,-6,2.4]],F);rub(g,-12,-17,14,11,F);limb(g,[[12,-16,4.6],[26,-14,3.4],[34,-13,2.8]],F);rub(g,9,-18,10,9,F)}})};

FT.mole.draw=(g,e,t)=>{const mound=()=>{shp(g,[[-26,2],[-18,-5],[-6,-8],[8,-7],[19,-5],[27,2]],'#5a4a4c',()=>{for(let i=0;i<9;i++)el(g,-20+i*5,-1-((i*7)%5),2.2,1.5,i%2?'#76625f':'#40343c')})};
 if((e.up||0)<.05&&e.m!=='tell'){put(g,e.x,e.y+1,0,()=>{g.scale(.8,.8);mound()});return}
 const k=(1-(e.up||0))*56,T5=e.m==='tell',w=Math.sin(t*(T5?1.1:.16))*(T5?.22:.06),H='#7e5e58';g.save();g.beginPath();g.rect(e.x-60,e.y-120,120,120);g.clip();put(g,e.x,e.y+k,0,()=>{g.scale(e.f,1);
 const hand=(x,y,a,c)=>put(g,x,y,a+w,()=>{limb(g,[[-3,0,5],[8,1,5]],c);shp(g,[[7,-7],[15,-7],[19,0],[15,8],[7,8]],'#f0a4aa');for(let i=0;i<4;i++)shp(g,[[15,-7+i*4.4],[26-Math.abs(i-1.5)*2,-6+i*4],[16,-3.6+i*4.4]],'#f3ead8')});
 hand(11,-26,-.5,mix(H,'#1c0828',.3));
 shp(g,[[-19,2],[-22,-16],[-18,-34],[-8,-47],[6,-49],[15,-42],[18,-26],[20,-10],[18,2]],H,()=>{shp(g,[[2,4],[2,-14],[8,-26],[16,-24],[22,4]],'#c8a490');fur(g,'rgba(255,226,206,.22)',1.6,Array.from({length:16},(_,i)=>[-17+(i%4)*5,-38+(i>>2)*9,1.7,6]))});
 // face
 shp(g,[[8,-41],[18,-38],[29,-32],[32,-28],[28,-25],[16,-25],[8,-28]],'#9c7a70');shp(g,[[28,-33],[33,-34],[37,-29],[34,-25],[28,-26]],'#ffb0b8',()=>el(g,34.6,-30,1,1,'#a84a60'));ln(g,IK,1.6,[[15,-26.6],[20,-23.6,26,-26]]);g.fillStyle='#fff';g.fillRect(20,-25.4,3,3.6);g.fillRect(23.4,-25.6,3,3.6);for(const s of [-1,1])ln(g,'rgba(30,14,24,.7)',.9,[[25,-28+s],[33,-22+s*3]]);
 el(g,14.6,-36.4,2.5,2.5,IK);el(g,15.3,-37.2,.9,.9,'#fff');
 // helmet, with a lamp on it
 shp(g,[[-16,-38],[-14,-50],[-3,-58],[9,-56],[17,-47],[18,-41]],'#d0a448',()=>{ln(g,'rgba(255,248,214,.7)',2.4,[[-9,-49],[-3,-54,5,-53]]);ln(g,'rgba(80,44,20,.55)',1.6,[[1,-60],[4,-50,2,-38]])});limb(g,[[-19,-38,2.4],[2,-41,2.4],[23,-41,2]],'#a87c30');el(g,14,-49,6.4,6.4,IK);el(g,14.4,-49,4.4,4.4,'#ffe9a8');el(g,13.4,-50.4,1.6,1.6,'#fff');
 hand(-3,-20,.05,H)});g.restore();put(g,e.x,e.y+1,0,mound)};

FT.crow.draw=(g,e,t)=>{const dv=e.m==='hit',f=Math.sin(t*(dv?.1:.3)+(e.ix||0)),fl=dv?-.55:f*.75,A='#5a4a70';put(g,e.x,e.y,dv?e.f*.35:Math.sin(t*.05+(e.ix||0))*.06,()=>{g.scale(e.f,1);
 const wing=(x,y,c,s)=>put(g,x,y,0,()=>{const u=-fl;for(let i=6;i>=0;i--){const a=-2.35-u*.55+(i-3)*(.2+.03*u)-(s?.18:0),l=i>4?26:38-Math.abs(i-1)*2,e9=[Math.cos(a-.15)*l,Math.sin(a-.15)*l*(.35+Math.abs(u))*(u<0?-1:1)+(u<0?4:0)];limb(g,[[-2-i*1.6,0,3.4],[e9[0]*.6-i,e9[1]*.62,4],[e9[0]-i*1.5,e9[1],1.4]],i%2?c:mix(c,'#1a1024',.18))}rub(g,-3,-u*2,12,7,mix(c,'#ffffff',.14));fur(g,'rgba(200,180,235,.4)',1.4,[[4,-2,2.8,6],[0,1,2.9,6],[-3,-3,3,6],[-6,1,3,6]])});
 wing(4,-4,'#3e3252',1);
 for(const [a,l] of [[.22,24],[.02,27],[-.18,23]])limb(g,[[-12,1,3.6],[-12-Math.cos(a)*l*.6,1+Math.sin(a)*l*.6,3.8],[-12-Math.cos(a)*l,1+Math.sin(a)*l,2]],'#4a3c60');
 for(const s of [0,4])ln(g,IK,2.4,[[-3+s,8],[-9+s,13],[-13+s,12]]);
 shp(g,[[-16,1],[-8,-7],[4,-9],[12,-13],[20,-12],[24,-6],[20,0],[12,5],[2,10],[-9,8]],A,()=>{g.fillStyle='rgba(20,8,36,.4)';g.beginPath();g.moveTo(-20,3);g.quadraticCurveTo(4,5,22,-2);g.lineTo(20,14);g.lineTo(-20,14);g.fill();fur(g,'rgba(190,170,225,.4)',1.5,[[-2,-4,2.7,7],[4,-3,2.6,7],[9,-2,2.4,6],[1,2,2.7,7],[7,3,2.4,6]])});
 fur(g,IK,2.4,[[13,-12,3.7,7],[16,-13,3.9,7]]);
 shp(g,[[22,-9],[30,-8],[38,-3],[31,-3.6],[23,-3.4]],'#e0b050',()=>ln(g,'rgba(255,250,220,.7)',1.2,[[24,-7.6],[32,-5.8]]));if(dv||e.m==='tell')shp(g,[[22,-3],[31,-1],[34,2],[23,0]],'#a87c30');
 el(g,18.4,-7.6,3,3,IK);el(g,18.6,-7.8,2.2,2.2,dv||e.m==='tell'?'#ff6a5a':'#ffe9a8');el(g,19,-7.8,1,1.3,IK);
 wing(0,-3,A,0)})};

FT.crab.draw=(g,e,t)=>{const go=Math.min(1,Math.abs(e.vx)*.9),T5=e.m==='tell',ht=e.m==='hit',q=T5?Math.sin(t*1.6)*2:0,b=Math.sin(t*.4+(e.ix||0))*go*1.4+Math.sin(t*.05)*.6;put(g,e.x+q,e.y,0,()=>{
 const leg=(s,i,c)=>{const w=Math.sin(t*.4+(e.ix||0)+i*2.1+(s>0?0:1.6)),x=s*(12+i*4),l=Math.max(0,w)*go*6;limb(g,[[x,-15+b,4],[s*(24+i*7),-25-i*1.6+b-l*.4,3.2],[s*(31+i*8)+w*go*5,-9-l,2.4],[s*(33+i*8)+w*go*7,-l,.9]],c)};
 for(const s of [-1,1])leg(s,2,'#2f5674');
 // what it's carrying. it grew there
 for(const [x,y,w,h,r,c] of [[-17,-26,6,17,-.5,'#5a48a8'],[17,-26,6,16,.55,'#5a48a8'],[-9,-30,8,27,-.22,'#7ad0dc'],[10,-30,7,24,.28,'#8a70d8'],[1,-31,9,36,.03,'#a490f0']])put(g,x,y+b,r,()=>{const P=[[-w,4],[-w,-h*.62],[-w*.1,-h],[w,-h*.55],[w,4]],d=(P,c)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();if(c==='i'){g.strokeStyle=IK;g.lineWidth=W*2;g.lineJoin='round';g.stroke()}else{g.fillStyle=c;g.fill()}};d(P,'i');d(P,c);d([[-w,4],[-w,-h*.62],[-w*.1,-h],[-w*.2,4]],'rgba(255,255,255,.4)');d([[w*.35,4],[w*.3,-h*.6],[-w*.1,-h],[w,-h*.55],[w,4]],'rgba(20,10,60,.3)');ln(g,'rgba(255,255,255,.6)',1,[[-w*.15,2],[-w*.1,-h+3]])});
 shp(g,[[-27,-17+b],[-19,-28+b],[0,-32+b],[19,-28+b],[27,-17+b],[18,-8+b],[0,-5+b],[-18,-8+b]],'#4a86ac',()=>{ln(g,'rgba(200,240,255,.55)',3,[[-18,-24+b],[0,-32+b,17,-25+b]]);g.fillStyle='rgba(10,20,50,.34)';g.beginPath();g.ellipse(0,-3+b,34,10,0,0,TAU);g.fill();for(let i=0;i<9;i++)el(g,-18+i*4.6,-19+b-Math.sin(i*.4)*5,1.3+(i%3)*.5,1.1,i%2?'rgba(20,40,70,.5)':'rgba(180,230,245,.5)');ln(g,'rgba(14,24,50,.6)',1.6,[[-7,-11+b],[0,-8+b,7,-11+b]])});
 for(const s of [-1,1]){leg(s,0,'#5a9ac0');leg(s,1,'#5a9ac0');limb(g,[[s*8,-27+b,1.8],[s*10,-36+b,1.8]],'#4a86ac');el(g,s*10,-38+b,5.4,5.4,IK);el(g,s*10,-38+b,4,4,'#fff4dc');el(g,s*10+(e.f||1)*1.4,-38+b,1.8,2.2,T5||ht?'#c22f4a':IK);
  const o=T5?.75+.15*Math.sin(t):ht?.1:.3,up=T5?-16:ht?-4:0;limb(g,[[s*20,-18+b,4.4],[s*34,-22+b+up*.5,4]],'#4a86ac');put(g,s*38,-26+b+up,0,()=>{g.scale(s,1);put(g,0,0,-o*.6-.3,()=>shp(g,[[-4,4],[-2,-8],[8,-15],[19,-15],[24,-9],[13,-7],[8,-1],[6,6]],'#6aaed0',()=>ln(g,'rgba(220,248,255,.6)',2,[[1,-8],[8,-13,17,-13]])));put(g,2,2,o*.7,()=>shp(g,[[-3,-2],[8,-4],[20,-7],[18,0],[8,5],[-3,4]],'#5a9ac0'))})}})};

FT.frog.draw=(g,e,t)=>{const T5=e.m==='tell',up=e.air,br=Math.sin(t*.07+(e.ix||0)),lk=e.lk||0,sq=up?1.06:T5&&e.s<22?.86:1+br*.015,G='#5cae54',D='#2f6a42',th=T5?1.25:1+Math.max(0,Math.sin(t*.16))*.18;
 if(lk){const l=lk*170,x=e.x+e.f*20,y=e.y-22;ln(g,IK,11,[[x,y],[x+e.f*l*.5,y+6*Math.sin(t*.5),x+e.f*l,y-3]]);ln(g,'#ff7a8a',6,[[x,y],[x+e.f*l*.5,y+6*Math.sin(t*.5),x+e.f*l,y-3]]);el(g,x+e.f*l,y-3,9.4,7.6,IK);el(g,x+e.f*l,y-3,7,5.4,'#ff7a8a');el(g,x+e.f*(l-2),y-5,2.4,1.4,'#ffd0d4')}
 put(g,e.x,e.y,up?clamp((e.vy||0)*.03,-.3,.3)*e.f:0,()=>{g.scale(e.f*(2-sq),sq);
 if(up)limb(g,[[-12,-12,6],[-26,-7,4],[-38,2,2.6],[-46,4,3]],D);else limb(g,[[-9,-10,7],[-22,-13,5],[-14,-3,3],[-26,-1.6,2.6]],D);
 shp(g,[[-24,-8],[-21,-20],[-9,-28],[6,-33],[19,-32],[26,-23],[24,-13],[14,-5],[-8,-3]],G,()=>{shp(g,[[8,-2],[10,-12],[20,-18],[30,-18],[30,0]],'#d8e8a4');g.fillStyle='rgba(10,40,40,.28)';g.beginPath();g.ellipse(-4,1,30,11,0,0,TAU);g.fill();for(const [x,y,r] of [[-14,-18,3.4],[-5,-23,2.6],[-8,-14,2.4],[2,-27,2],[-18,-11,2]]){el(g,x,y,r+1.2,r+.8,D);el(g,x-.6,y-.8,r*.6,r*.5,'#8ad070')}});
 // the throat goes before the rest of it does
 shp(g,[[10,-16],[24,-17],[26+th*2,-11],[20,-5-th],[11,-7]],'#e4efb0',()=>el(g,18,-7,8,3,'rgba(90,120,60,.3)'));
 ln(g,IK,1.9,[[9,-19],[18,-15.4,27,-21]]);if(lk>.05)el(g,24,-20,3.4,4,IK);el(g,24.6,-26,1,.8,IK);
 for(const [x,c] of [[8,D],[15,G]]){shp(g,[[x-6,-31],[x-5,-39],[x+1,-42],[x+7,-38],[x+7,-31]],c);el(g,x+1.6,-36,4.6,4.6,IK);el(g,x+1.6,-36,3.6,3.6,'#ffd860');el(g,x+2.4,-36,T5?3:2.6,T5?.9:1.5,IK);el(g,x+.8,-37.4,.8,.8,'#fff')}
 if(up)limb(g,[[12,-10,4.4],[24,-5,3.2],[31,1,2.4]],G);else limb(g,[[13,-11,4.4],[17,-5,3.2],[23,-1.6,2.6]],G);
 if(up){limb(g,[[-14,-14,8],[-28,-14,5],[-42,-5,3],[-52,-4,2.6]],G);rub(g,-12,-17,15,12,G)}else{shp(g,[[-26,-5],[-26,-16],[-16,-22],[-5,-16],[-3,-7],[-12,-2]],G,()=>{g.fillStyle='rgba(10,40,40,.24)';g.fillRect(-30,-8,30,10)});rub(g,-13,-20,12,6,G,.2);limb(g,[[-18,-3,3],[-6,-2.6,3],[4,-1.8,2.4]],G)}})};

FT.owl.draw=(g,e,t)=>{const T5=e.m==='tell',dv=e.m==='hit',w=dv?-.35:Math.sin(t*(T5?.4:.14)+(e.ix||0))*.62,F='#eef3fb',S9='#b4c4dc';put(g,e.x,e.y,dv?e.f*.25:0,()=>{
 for(const s of [-1,1])put(g,s*9,-8,s*w,()=>{g.scale(s,1);for(let i=6;i>=0;i--){const a=.62-i*.16,l=52-i*3.4+(i===0?-8:0);limb(g,[[6,0,3.4],[Math.cos(a)*l*.6,-9+Math.sin(a)*l*.55,4.8],[Math.cos(a)*l,-7+Math.sin(a)*l*.62+w*4,2.2]],i%2?S9:F)}shp(g,[[-2,8],[-1,-5],[16,-15],[34,-18],[46,-12],[36,-6],[20,2],[8,10]],F,()=>{for(let i=0;i<7;i++)ln(g,'rgba(80,100,140,.55)',1.8,[[10+i*4.6,-9-i*.8],[13+i*4.6,-6-i*.8,15+i*4.6,-9-i*.8]])});rub(g,2,1,11,10,F)});
 for(let i=-1;i<2;i++)limb(g,[[i*3,14,4],[i*7,29,3.4]],i?S9:F);
 shp(g,[[-15,-8],[-10,-20],[10,-20],[15,-8],[14,8],[7,20],[-7,20],[-14,8]],F,()=>{for(let r=0;r<4;r++)for(let i=0;i<5;i++)ln(g,'rgba(80,100,140,.6)',1.6,[[-12+i*5.6+(r%2)*2.6,-1+r*5],[-10+i*5.6+(r%2)*2.6,2+r*5,-8+i*5.6+(r%2)*2.6,-1+r*5]]);g.fillStyle='rgba(60,80,140,.22)';g.fillRect(-20,10,40,14)});
 shp(g,[[-17,-20],[-16,-31],[-7,-37],[7,-37],[16,-31],[17,-20],[9,-11],[-9,-11]],F);
 for(const s of [-1,1]){shp(g,[[s*1,-31],[s*8,-34],[s*15,-28],[s*14,-18],[s*7,-13],[s*1.4,-18]],'#d4dfee',()=>{for(let i=0;i<9;i++){const a=i*TAU/9;ln(g,'rgba(90,110,150,.4)',1,[[s*7.4+Math.cos(a)*5.6,-24+Math.sin(a)*5.6],[s*7.4+Math.cos(a)*10,-24+Math.sin(a)*10]])}});el(g,s*7.4,-24,5.6,5.6,IK);el(g,s*7.4,-24,4.4,T5?4.6:dv?3:4,'#ffc840');el(g,s*7.4+e.f*.8,-24,T5?1.4:2.3,T5?1.8:2.3,IK);el(g,s*7.4-1,-25.4,1,1,'#fff');ln(g,IK,2.4,[[s*2,-28.6],[s*8,T5||dv?-29.6:-32,s*14,T5||dv?-32:-30]])}
 shp(g,[[-2.8,-22],[2.8,-22],[1.6,-16],[0,-13.4],[-1.6,-16]],'#e0a040');
 if(dv||T5)for(const s of [-1,1]){limb(g,[[s*5,17,3],[s*7,27,2.4]],'#e0a040');for(let i=-1;i<2;i++)limb(g,[[s*7,27,1.8],[s*7+i*4,32,.7]],'#3a3040')}})};

FT.cub.draw=(g,e,t)=>{const T5=e.m==='tell',rl=e.m==='hit',ro=rl?e.ro||0:0,b=T5?Math.sin(t*1.6)*2:0,br=Math.sin(t*.06+(e.ix||0)),go=Math.min(1,Math.abs(e.vx))*(rl?0:1),pu=T5?1.14:1,C=['#4d7290','#6d98b8','#9cc0d8'];
 put(g,e.x+b,e.y-27,ro,()=>{g.scale(e.f,1);
 if(!rl)for(const [x,k] of [[-11,0],[10,3.1]]){const w=Math.sin(t*.3+k)*go*5;shp(g,[[x-6+w,17],[x+5+w,17],[x+9+w,25-Math.max(0,-w)*.6],[x+5+w,28-Math.max(0,-w)*.6],[x-6+w,28-Math.max(0,-w)*.6]],'#34506c');for(let i=0;i<3;i++)shp(g,[[x+5+i*2-3+w,26],[x+8+i*2.4-3+w,28],[x+5+i*2-3+w,28.4]],'#e8f0f4')}
 // three coats of it, back ones darkest
 for(let r=0;r<3;r++){const n=22-r*3;for(let i=0;i<n;i++){const a=i*TAU/n+r*.17,l=(34-r*6.5+h9(i,(e.ix||0)+r,771)*6)*pu+br*.6,o=a+.28,q=20-r*4.4;const P=[[Math.cos(a-.17)*q,Math.sin(a-.17)*q*.94],[Math.cos(o)*l,Math.sin(o)*l*.92],[Math.cos(a+.2)*q,Math.sin(a+.2)*q*.94]];g.beginPath();g.moveTo(...P[0]);g.quadraticCurveTo(Math.cos(a)*l*.8,Math.sin(a)*l*.76,...P[1]);g.quadraticCurveTo(Math.cos(a+.22)*l*.7,Math.sin(a+.22)*l*.66,...P[2]);g.closePath();if(!r){g.strokeStyle=IK;g.lineWidth=W*1.8;g.lineJoin='round';g.stroke()}g.fillStyle=C[r];g.fill();if(r)ln(g,'rgba(18,30,56,.4)',1,[P[1],P[2]])}el(g,0,0,21-r*4.4,20-r*4.4,C[r])}
 for(const s of [-1,1])limb(g,[[4+s*11,-20,3.4],[4+s*17,-31,2.6],[4+s*13,-41,.9]],'#ece4d8');
 shp(g,[[-9,-3],[-6,-14],[4,-17],[15,-14],[19,-3],[14,9],[4,12],[-5,8]],'#1c2438');
 for(const x of [-1,11]){el(g,x,-5,4.6,T5?5.4:4.6,'#e8a030');el(g,x,-5,3,T5?4:3.2,'#ffe070');el(g,x+.8,-5,1.1,T5?3.4:2.2,IK)}ln(g,'#0c1020',2.6,[[-6,-11],[1,-8]]);ln(g,'#0c1020',2.6,[[17,-11],[9,-8]]);
 const o=T5||rl?5:1.6;shp(g,[[-2,3],[5,2],[13,3],[11,5+o],[5,6+o],[0,5+o]],'#5a1424');g.fillStyle='#fff4e4';for(const [x,l] of [[0,5],[4,3],[8,3],[11.4,5]]){g.beginPath();g.moveTo(x-1.4,2.4);g.lineTo(x,2.4+l);g.lineTo(x+1.4,2.4);g.fill()}})};

FT.angl9.draw=(g,e,t)=>{const bt=e.m==='bite',o=bt?(e.s<20?e.s/20:e.s<38?1-(e.s-20)/18:0):.22+.08*Math.sin(t*.1),w=Math.sin(t*.16+(e.ix||0)),C='#2c6468';
 {const lx=e.x+e.f*(40+w*2),ly=e.y-44+Math.sin(t*.07)*4;g.save();g.globalCompositeOperation='lighter';const m=g.createRadialGradient(lx,ly,1,lx,ly,58);m.addColorStop(0,'rgba(190,255,220,.8)');m.addColorStop(.2,'rgba(90,230,180,.34)');m.addColorStop(1,'rgba(20,160,130,0)');g.fillStyle=m;g.fillRect(lx-58,ly-58,116,116);g.restore()}
 put(g,e.x,e.y,0,()=>{g.scale(e.f,1);
 for(const [a,l] of [[-.5,30],[-.15,24],[.2,24],[.55,30]])limb(g,[[-24,0,4],[-24-Math.cos(a)*l*.6,Math.sin(a)*l*.6+w*4,3],[-24-Math.cos(a)*l,Math.sin(a)*l+w*9,.8]],'#1d484e');
 for(let i=0;i<5;i++)limb(g,[[-12+i*6,-17-Math.sin(i*.8)*4,2.4],[-20+i*5,-31-Math.sin(i*.8)*6+w*1.4,.8]],'#1d484e');
 // bottom jaw
 put(g,-2,8,o*.55,()=>{shp(g,[[-6,-4],[8,2],[24,3],[37,-3],[38,4],[26,14],[8,16],[-8,8]],C,()=>{g.fillStyle='rgba(4,20,30,.4)';g.fillRect(-10,8,60,12)});for(let i=0;i<6;i++){const x=9+i*5,l=7+h9(i,3,781)*8;shp(g,[[x-1.6,3-(i>3?(i-3)*2:0)],[x+1.4,3-l-(i>3?(i-3)*2:0)],[x+2.2,3-(i>3?(i-3)*2:0)]],'#e8f4e0')}});
 g.save();g.beginPath();g.moveTo(-2,4);g.lineTo(35,-4);g.lineTo(34,4+o*22);g.lineTo(4,10+o*4);g.closePath();g.globalCompositeOperation='destination-over';g.fillStyle='#3a0c1c';g.fill();g.restore();
 shp(g,[[-30,0],[-24,-12],[-10,-21],[8,-23],[24,-17],[35,-7],[34,-2],[20,0],[6,3],[-2,12],[-16,13],[-26,8]],C,()=>{ln(g,'rgba(150,240,220,.45)',3,[[-14,-16],[6,-24,24,-13]]);g.fillStyle='rgba(4,20,30,.34)';g.beginPath();g.ellipse(-10,14,26,9,0,0,TAU);g.fill();for(let i=0;i<14;i++)el(g,-22+(i%7)*7,-10+(i%3)*6,1.2+(i%4)*.5,1,i%2?'rgba(140,230,210,.4)':'rgba(4,24,34,.5)');for(let i=0;i<3;i++)ln(g,'rgba(4,24,34,.7)',1.8,[[-8-i*4,-4],[-12-i*4,1,-8-i*4,7]])});
 for(let i=0;i<6;i++){const x=10+i*4.6,y=1.6-i*1.1,l=6+h9(i,5,782)*7;shp(g,[[x-1.8,y],[x+.8,y+l],[x+2,y-.4]],'#f2fae8')}
 el(g,16,-13,5.4,5.4,IK);el(g,16,-13,4,4,bt?'#ff5a50':'#d8f8a8');el(g,17,-13,1.5,2.2,IK);ln(g,IK,2.6,[[10,-18],[17,-18,22,-14]]);
 limb(g,[[-10,3,4.4],[-19,10+w*3,3.4],[-24,18+w*5,.8]],'#1d484e');
 ln(g,IK,5,[[8,-22],[16,-52,38+w*2,-46+Math.sin(t*.07)*4]]);ln(g,'#4a9890',2.2,[[8,-22],[16,-52,38+w*2,-46+Math.sin(t*.07)*4]]);el(g,40+w*2,-44+Math.sin(t*.07)*4,6,6,IK);el(g,40+w*2,-44+Math.sin(t*.07)*4,4.4,4.4,'#d8ffe8')})};

FT.mite9.draw=(g,e,t)=>{const s=e.sq9||0,ph=(e.ph||0)*2,C='#a8492e';put(g,e.x,e.y,0,()=>{g.scale(e.f*(1+s*.2),1-s*.26);
 const leg=(i,c,far)=>{const a=Math.sin(ph+i*1.7+(far?1.6:0)),x=-13+i*9,l=Math.max(0,a)*4,k=(i-1.5)*9;limb(g,[[x,-14,2.6],[x+k*.7+a*2,-27-l*.4,2],[x+k*1.4+a*5,-11-l,1.5],[x+k*1.5+a*6,-l,.7]],c)};
 for(let i=0;i<4;i++)leg(i,'#5a2a26',1);
 shp(g,[[-33,-15],[-28,-29],[-14,-37],[4,-36],[15,-27],[16,-14],[4,-7],[-18,-6],[-29,-9]],C,()=>{for(let i=0;i<4;i++){ln(g,'rgba(60,12,16,.75)',2.4,[[-24+i*10,-40],[-17+i*10,-22,-24+i*10,-4]]);ln(g,'rgba(255,200,150,.35)',1.6,[[-21.6+i*10,-40],[-14.6+i*10,-22,-21.6+i*10,-4]])}ln(g,'rgba(255,226,190,.7)',3.2,[[-24,-29],[-12,-36,4,-32]]);g.fillStyle='rgba(40,6,16,.38)';g.beginPath();g.ellipse(-8,-3,32,11,0,0,TAU);g.fill()});fur(g,'#3a161a',1.3,[[-26,-31,-2.2,7],[-18,-36,-2,7],[-8,-37.6,-1.7,7],[2,-36.6,-1.4,7],[-31,-24,-2.7,6]]);
  for(let i=0;i<4;i++)leg(i,'#8a3c30');
 shp(g,[[12,-26],[21,-27],[28,-20],[27,-13],[19,-9],[12,-12]],'#7c342a',()=>ln(g,'rgba(255,210,170,.5)',2,[[15,-24],[21,-25.6,26,-20]]));
 for(const r of [0,1])shp(g,[[25,-14+r*3],[32,-15+r*7+(e.m==='jump'?r*3-2:0)],[38,-11+r*3],[31,-11+r*3]],'#2c1016');
 for(const [x,y,r] of [[21,-20,3],[25,-17,1.8],[17,-22,1.6]]){el(g,x,y,r+.9,r+.9,IK);el(g,x,y,r,r,'#ffcf5a');el(g,x-.5,y-.7,r*.34,r*.34,'#fff')}})};
}
