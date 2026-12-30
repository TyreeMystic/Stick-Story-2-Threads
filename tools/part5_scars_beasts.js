// ================= the animals, drawn again with bones in them. (0,0) is the ground under the middle, +x is the way it's looking =================
{
const FT=SC5.L.FT,{mix}=SC5.H,IK='#1a1024',W=2.5;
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
}
