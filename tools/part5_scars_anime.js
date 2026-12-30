// ================= faces, done properly. round, big low eyes, a small chin, thin coloured lines, and hair in clumps =================
{
const {mix,h9}=SC5.H,PI2=Math.PI*2,LG=(g,a,b,c,d,...s)=>{const m=g.createLinearGradient(a,b,c,d);s.forEach((k,i)=>Array.isArray(k)?m.addColorStop(k[0],k[1]):m.addColorStop(i/(s.length-1),k));return m};
let LW=2.4,LA=1,FO=0;
// a path written the short way: numbers straight after M L Q C Z
const PT=(g,d)=>{const t=d.match(/[MLQCZ]|-?\d*\.?\d+/g);let i=0,c='';g.beginPath();const n=()=>+t[i++];while(i<t.length){if(/[A-Z]/.test(t[i]))c=t[i++];if(c==='Z'){g.closePath();continue}if(c==='M'){g.moveTo(n(),n());c='L'}else if(c==='L')g.lineTo(n(),n());else if(c==='Q')g.quadraticCurveTo(n(),n(),n(),n());else g.bezierCurveTo(n(),n(),n(),n(),n(),n())}};
// fill, shade inside, then the line on top. the line's never black
const sh=(g,d,f,l,inn,w=1)=>{PT(g,d);if(FO){g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fill();g.restore();g.save();g.clip();g.globalAlpha=.85;inn&&inn(g);g.restore();g.save();g.globalAlpha=.7;if(l){PT(g,d);g.strokeStyle=l;g.lineWidth=LW*w*.8;g.stroke()}g.restore();return}g.fillStyle=f;g.fill();if(inn){g.save();g.clip();inn(g);g.restore()}if(l){g.save();g.globalAlpha*=LA;PT(g,d);g.strokeStyle=l;g.lineWidth=LW*w;g.lineJoin=g.lineCap='round';g.stroke();g.restore()}};
const ln=(g,d,c,w=1)=>{PT(g,d);g.strokeStyle=c;g.lineWidth=LW*w;g.lineJoin=g.lineCap='round';g.stroke()};
// a line that starts thin, gets thick, and goes thin again. p: x0 y0 cx cy x1 y1
const br=(g,p,w,c)=>{const [a,b,q,r,x,y]=p,d=Math.atan2(y-b,x-a)+Math.PI/2,u=Math.cos(d)*w,v=Math.sin(d)*w;g.fillStyle=c;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(q+u,r+v,x,y);g.quadraticCurveTo(q-u,r-v,a,b);g.fill()};
const pz=(g,d,c)=>{const a=g.globalAlpha;if(FO)g.globalAlpha=.2;PT(g,d);g.fillStyle=c;g.fill();g.globalAlpha=a};
// ---- an eye. m: which way's out. c: [rim, dark, middle, light]
const eye=(g,x,y,w,h,m,o)=>{const bl=o.bl;g.save();g.translate(x,y);if(bl){br(g,[-m*w*-.5,-1,0,h*.34,-m*w*.54,1],2.4,o.la);for(const k of [0,1])br(g,[-m*w*(.5-k*.14),2,-m*w*(.56-k*.12),4,-m*w*(.62-k*.12),7],.9,o.la);g.restore();return}
 const s=o.sh||0,T9=-h*(.56-s),lid=()=>{g.beginPath();g.moveTo(-m*w*.5,h*.06);g.bezierCurveTo(-m*w*.44,T9*.86,m*w*.06,T9*1.08,m*w*.44,-h*(.2-s*.3));g.bezierCurveTo(m*w*.52,h*.14,m*w*.36,h*.45,m*w*.04,h*.47);g.bezierCurveTo(-m*w*.28,h*.48,-m*w*.46,h*.3,-m*w*.5,h*.06);g.closePath()};
 lid();g.fillStyle='#fbf7fa';g.fill();g.save();lid();g.clip();const ix=(o.lx||0),iy=h*.015,rx=w*.365,ry=h*.49;g.beginPath();g.ellipse(ix,iy,rx,ry,0,0,PI2);g.fillStyle=LG(g,0,iy-ry,0,iy+ry,[0,o.c[0]],[.34,o.c[1]],[.68,o.c[2]],[1,o.c[3]]);g.fill();g.strokeStyle=o.c[0];g.lineWidth=1.3;g.stroke();
 g.fillStyle=o.c[0];g.globalAlpha=.82;g.beginPath();g.ellipse(ix,iy-ry*.04,rx*.44,ry*.42,0,0,PI2);g.fill();g.globalAlpha=1;
 // the light it's got in it
 g.fillStyle='rgba(255,255,255,.34)';g.beginPath();g.ellipse(ix,iy+ry*.6,rx*.62,ry*.24,0,0,PI2);g.fill();g.fillStyle='rgba(38,26,62,.32)';g.beginPath();g.ellipse(0,T9*.7,w*.7,h*.26,0,0,PI2);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(ix-rx*.4,iy-ry*.3,rx*.27,ry*.19,-.3,0,PI2);g.fill();g.beginPath();g.arc(ix+rx*.42,iy+ry*.34,rx*.12,0,PI2);g.fill();g.restore();
 // lashes. thick at the outside, nothing at the in
 g.fillStyle=o.la;g.beginPath();g.moveTo(-m*w*.6,h*.1);g.bezierCurveTo(-m*w*.5,T9*1.04-1.5,m*w*.04,T9*1.24-1.6,m*w*.5,-h*(.17-s*.3));g.bezierCurveTo(m*w*.1,T9*1.02,-m*w*.3,T9*.84,-m*w*.45,h*.05);g.closePath();g.fill();
 br(g,[-m*w*.5,-h*.02,-m*w*.6,-h*.04,-m*w*.7,-h*.16+s*4],1.3,o.la);br(g,[-m*w*.54,h*.06,-m*w*.64,h*.06,-m*w*.7,h*.0+s*4],1,o.la);
 br(g,[-m*w*.38,h*.4,-m*w*.1,h*.54,m*w*.14,h*.48],.8,o.lo);br(g,[-m*w*.42,T9*1.05-3,m*w*.02,T9*1.3-4.6,m*w*.4,-h*.36],.8,o.cr);g.restore()};
const FACE='M-37 -16C-40 4 -37 19 -28 29C-19 39 -9 46 2 48C13 46 23 38 30 27C36 17 38 4 36 -16L32 -52L-34 -52Z';
// the whole head, from the neck to under the hair. hair draws itself over the top, twice: once to throw a shadow, once to be hair
const head=(g,t,o)=>{const k=o.sk,bl=(t+o.bk*97)%250<6,e={c:o.eye,la:o.la,lo:o.lo||'#a86a70',cr:o.cr||'rgba(150,84,92,.6)',sh:o.sh,lx:o.lx,bl};
 sh(g,'M-10 34C-9 52 -11 62 -20 72L24 72C14 62 11 52 12 34Z',LG(g,0,34,0,70,k[2],k[1]),k[3],g=>{pz(g,'M-16 30L16 30L14 47C6 56 -6 58 -14 54Z',k[2])},.8);
 sh(g,'M-36 -4C-44 -8 -46 6 -41 14C-38 19 -34 18 -33 14Z',k[1],k[3],0,.7);
 sh(g,FACE,k[0],k[3],g=>{g.fillStyle=k[1];g.globalAlpha=.75;PT(g,'M-46 -20C-40 10 -34 26 -22 36C-14 42 -6 46 2 49L-50 52Z');g.fill();g.globalAlpha=1;for(const [x,a] of [[-22,.34],[22,.3]]){const m=g.createRadialGradient(x,23,1,x,23,13);m.addColorStop(0,`rgba(${o.bu||'222,120,130'},${a*(o.ba==null?1:o.ba)})`);m.addColorStop(1,'rgba(222,120,130,0)');g.fillStyle=m;g.fillRect(x-14,9,28,28)}o.mk&&o.mk(g);g.save();g.translate(1.5,6.5);o.hair(g,k[2]);g.restore()},.9);
 eye(g,-17.6,8.4,23.5,25,1,e);eye(g,18.6,8.2,21.4,25,-1,e);
 for(const p of o.brow)br(g,p,o.bw||1.7,o.bc);
 br(g,[3.6,23,6.4,25.4,3,27.4],.9,k[4]);g.fillStyle=k[1];g.beginPath();g.ellipse(1.6,27.8,2.6,1,0,0,PI2);g.fill();
 br(g,o.mo||[-3.6,36.4,2,37.6,7.4,36],.95,k[4]);br(g,[-.6,40.2,2,41,4.6,40.1],.5,k[2]);
 o.pre&&o.pre(g);o.hair(g)};
// ================= painting them. the same brush the places are painted with =================
const Z=2.3,mkc=(w,h)=>{const c=P5FX.mk(Math.ceil(w*Z),Math.ceil(h*Z)),g=c.getContext('2d');g.scale(Z,Z);g.lineCap=g.lineJoin='round';return[c,g]};
// go over what's there with a brush, picking up the colour underneath each time
const brush=(c,g,B,o)=>{const W9=c.width,H9=c.height,D=g.getImageData(0,0,W9,H9).data,r=(i,k)=>h9(i,k,o.sd||77);g.save();g.globalCompositeOperation='source-atop';for(const [n,len,w,al] of o.ps)for(let i=0;i<n;i++){const x=r(i,n+1)*W9|0,y=r(i,n+2)*H9|0,k=(y*W9+x)*4;if(D[k+3]<200)continue;const X=B[0]+x/Z,Y=B[1]+y/Z,j=(r(i,n+3)-.5)*(o.j||26),wm=(r(i,n+4)-.5)*(o.wm||12),q=v=>Math.max(0,Math.min(255,v))|0;A.dab(g,X,Y,len*(.6+r(i,n+5)*.8),w*(.6+r(i,n+6)*.8),o.fl(X,Y)+(r(i,n+7)-.5)*(o.tw||.5),`rgb(${q(D[k]+j+wm)},${q(D[k+1]+j)},${q(D[k+2]+j-wm)})`,al,i)}g.restore()};
const bz=(b,v)=>{const u=1-v,p=u*u*u,q=3*u*u*v,r=3*u*v*v,s=v*v*v;return[p*b[0]+q*b[2]+r*b[4]+s*b[6],p*b[1]+q*b[3]+r*b[5]+s*b[7]]};
// one hair. fat in the middle, nothing at the end, and it catches the light where the head curves
const strand9=(g,b,w,col,al,sg9=14)=>{const L=[],R=[];for(let i=0;i<=sg9;i++){const v=i/sg9,p=bz(b,v),q=bz(b,Math.min(1,v+.02)),o=bz(b,Math.max(0,v-.02)),a=Math.atan2(q[1]-o[1],q[0]-o[0])+Math.PI/2,k=w*Math.pow(Math.sin(Math.PI*Math.min(1,.14+v*.86)),.7)*(v>.7?1-(v-.7)/.3*.85:1)*.5;L.push([p[0]+Math.cos(a)*k,p[1]+Math.sin(a)*k]);R.unshift([p[0]-Math.cos(a)*k,p[1]-Math.sin(a)*k])}g.globalAlpha=al;g.fillStyle=col;g.beginPath();[...L,...R].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.globalAlpha=1};
// a clump: two edges, and everything in between. hl: where the shine is
const clump=(g,a,b,n,P,o={})=>{const r=(i,k)=>h9(i,k,o.sd||31),C=u=>{u=clamp(u,0,.999)*(P.length-1);const i=u|0;return mix(P[i],P[i+1],u-i)},lp=(u)=>a.map((q,i)=>q+(b[i]-q)*u);
 // what's behind it, so there's no holes
 {const L=[],R=[];for(let i=0;i<=16;i++){L.push(bz(a,i/16));R.unshift(bz(b,i/16))}const e=bz(a,1),m=g.createLinearGradient(a[0],a[1],e[0],e[1]);m.addColorStop(0,C(.56));m.addColorStop(.34,C(.3));m.addColorStop(1,C(.5));g.fillStyle=m;g.beginPath();[...L,...R].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.strokeStyle=C(.93);g.lineWidth=.8;g.globalAlpha=.55;g.stroke();g.globalAlpha=1}
 const wd=o.w||3;for(let i=0;i<n;i++){const u=o.ord?i/(n-1):r(i,1),e=u<.5?u*2:(1-u)*2,B9=lp(u),jx=(r(i,2)-.5)*(o.jx||4),s=o.lit==null?-1:o.lit,sd=(u-.5)*s,k=clamp((o.k0==null?.25:o.k0)-sd*.42+Math.pow(1-e,2)*.3+(r(i,3)-.5)*(o.ns||.2),0,.99);B9[4]+=jx;B9[6]+=jx*.4;B9[7]-=r(i,4)*(o.cut||10);strand9(g,B9,wd*(.45+r(i,5)*.8),C(k),.5)}
 // the shine. it's a band, but nobody's hair is tidy enough for it to be a line
 if(o.hl)for(let i=0;i<n*.8;i++){const u=r(i,11),v0=o.hl+(r(i,12)-.5)*.1,v1=v0+.07+r(i,13)*.12,q=lp(u),S=[];for(let j=0;j<=3;j++)S.push(bz(q,v0+(v1-v0)*j/3));strand9(g,[...S[0],...S[1],...S[2],...S[3]],wd*(.35+r(i,14)*.6),P[0],.5*(1-Math.abs(u-.5)*1.2),6)}
 for(let i=0;i<(o.dk==null?n*.07:o.dk);i++){const q=lp(r(i,21));strand9(g,q,.9,C(.9),.42)}};
const fly=(g,L,c)=>{for(const b of L)strand9(g,b,1.15,c,.7)};
const soft=(g,x,y,rx,ry,c,a)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const m=g.createRadialGradient(0,0,0,0,0,rx);m.addColorStop(0,`rgba(${c},${a})`);m.addColorStop(1,`rgba(${c},0)`);g.fillStyle=m;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()};
// light from up on the left, and the rest of her going into the dark
const lightUp=(g,B,o={})=>{g.save();g.globalCompositeOperation='source-atop';let m=g.createLinearGradient(B[0],0,B[0]+B[2],0);m.addColorStop(0,'rgba(255,236,226,.1)');m.addColorStop(.45,'rgba(60,30,80,0)');m.addColorStop(1,`rgba(24,10,44,${o.r||.4})`);g.fillStyle=m;g.fillRect(...B);if(o.b){m=g.createLinearGradient(0,o.b[0],0,o.b[1]);m.addColorStop(0,'rgba(16,8,30,0)');m.addColorStop(1,`rgba(16,8,30,${o.b[2]})`);g.fillStyle=m;g.fillRect(...B)}g.restore()};
// ----------------- Lull. she's not tired. she's still partly somewhere else
const HP=['#ffffff','#ece7f6','#cdc5e2','#a096c0','#6f6592','#4a4169'],HB9=['#c4bbd8','#a79dc4','#82779f','#5f557d','#413858','#2a2340'];
const SKL=['#fbe9e4','#f0cbc9','#d49fae','#a8697c','#93505e'];
const CO=['#8a84aa','#6a648e','#4c466e','#2c2748'],IN=['#2b2640','#1e1a30','#110e1c'];
const TOP=[// the ones round the side, then the ones in front. every tip's a different length, because it is
 [[4,-81,-46,-101,-70,-38,-54,62],[2,-79,-10,-70,-30,-34,-52,63],80,{sd:3,hl:.34,cut:20,lit:1}],[[8,-81,54,-99,74,-34,54,56],[12,-79,24,-70,33,-30,52,57],80,{sd:5,hl:.34,cut:20,lit:-1}],
 [[4,-81,-38,-94,-52,-36,-40,22],[3,-80,-18,-72,-28,-32,-38,23],56,{sd:7,hl:.4,cut:12,lit:1}],[[9,-81,46,-92,58,-32,42,18],[11,-80,28,-70,36,-32,40,19],54,{sd:11,hl:.4,cut:12,lit:-1}],
 [[9,-80,26,-74,36,-34,26,4],[9,-80,14,-62,20,-30,24,5],42,{sd:13,hl:.44,cut:9,lit:-1}],[[4,-80,-24,-76,-34,-34,-29,3],[4,-80,-8,-66,-16,-32,-27,4],46,{sd:17,hl:.44,cut:9,lit:1}],
 [[7,-80,16,-66,22,-30,11,3],[7,-80,2,-60,2,-28,9,4],36,{sd:19,hl:.46,cut:8,lit:-1}],[[5,-80,-14,-70,-22,-30,-12,7],[5,-80,10,-60,12,-26,-7,8],44,{sd:23,hl:.46,cut:8,lit:1}]];
const cap=g=>{g.fillStyle=HP[3];PT(g,'M-46 -10C-58 -48 -38 -88 7 -86C52 -88 64 -48 54 -8C44 -30 26 -40 6 -40C-16 -40 -36 -32 -46 -10Z');g.fill()};
const lullTop=(g,flat)=>{if(flat){for(const [a,b] of TOP.slice(2)){g.beginPath();for(let i=0;i<=12;i++){const p=bz(a,i/12);i?g.lineTo(...p):g.moveTo(...p)}for(let i=12;i>=0;i--)g.lineTo(...bz(b,i/12));g.closePath();g.fillStyle=flat;g.fill()}return}
 cap(g);for(const [a,b,n,o] of TOP)clump(g,a,b,n,HP,{w:2.5,...o});
 fly(g,[[-44,-20,-58,10,-54,40,-66,70],[48,-20,62,6,56,36,66,60],[-30,-50,-34,-20,-30,-2,-36,10],[16,-60,22,-30,20,-8,17,12]],HP[2])};
const wave=(x0,y0,x1,y1,w,k)=>[[x0-w/2,y0,x0-w/2-k,y0+(y1-y0)*.36,x1-w/2+k,y0+(y1-y0)*.68,x1,y1],[x0+w/2,y0,x0+w/2-k*.8,y0+(y1-y0)*.36,x1+w/2+k*1.1,y0+(y1-y0)*.68,x1+1,y1]];
const PARTS={
 back:{B:[-120,-560,240,540],p(g){// down her back, nearly to the floor
  const L=[[-34,-500,-84,-72,34,22],[34,-500,88,-84,34,-20],[-24,-510,-60,-44,36,16],[26,-510,62,-58,36,-14],[-10,-515,-34,-90,36,10],[14,-515,38,-76,36,-10],[2,-515,4,-62,34,8]];L.forEach(([a,b,c,d,w,k],i)=>{const [p,q]=wave(a,b,c,d,w,k);clump(g,p,q,70,HB9,{w:3.2,sd:41+i*7,cut:60,lit:i%2?-1:1,jx:16,hl:.2})});fly(g,[[-40,-470,-86,-330,-60,-200,-104,-70],[42,-470,92,-320,66,-210,108,-96]],HB9[1]);lightUp(g,this.B,{b:[-300,-40,.5]})}},
 body:{B:[-125,-460,250,470],p(g,c){const s=0,b=0,q=n=>n;LA=.55;bodyL(g);LA=1;brush(c,g,this.B,{sd:101,j:20,wm:16,tw:.3,fl:(x,y)=>y>-280?Math.PI/2+x*.0022:Math.abs(x)>34?Math.PI/2-Math.sign(x)*.5:.25*Math.sign(x),ps:[[1700,26,6,.17],[3200,15,3.4,.22],[3600,9,2,.26]]});{const [c2,g2]=mkc(this.B[2],this.B[3]);g2.translate(-this.B[0],-this.B[1]);FO=1;bodyL(g2);FO=0;g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=.8;g.drawImage(c2,...this.B);g.restore()}lightUp(g,this.B,{r:.5,b:[-260,-20,.42]})}},
 locks:{B:[-90,-520,180,310],p(g){for(const m of [-1,1]){const X=(x,y,u,v,w,k)=>wave(x*m,y,u*m,v,w,k*m);for(const [a,n,o] of [[X(50,-478,74,-222,17,15),64,{sd:61+m,k0:.4}],[X(43,-474,54,-262,13,11),56,{sd:71+m}],[X(47,-476,60,-206,10,17),44,{sd:81+m}]])clump(g,a[0],a[1],n,HP,{w:2.6,cut:44,lit:-m,jx:9,hl:.3,...o});fly(g,[[50*m,-460,70*m,-400,46*m,-320,84*m,-250]],HP[1])}{// they come out from under the rest of it
  g.save();g.globalCompositeOperation='destination-out';const q=g.createLinearGradient(0,-476,0,-452);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-90,-520,180,68);g.restore()}lightUp(g,this.B,{r:.34,b:[-420,-220,.3]})}}};
const faceL=(g,shut)=>{// paint first. there's no line round her, just where one colour stops
  const k=SKL;LA=.4;sh(g,'M-10 34C-9 52 -11 62 -18 72L22 72C14 62 11 52 12 34Z',LG(g,0,34,0,66,k[2],k[1]),k[3]);sh(g,FACE,LG(g,-34,-20,34,30,k[0],k[0],k[1]),k[3],g=>{soft(g,-38,26,24,40,'206,140,152',.6);soft(g,42,20,22,44,'188,120,146',.6);soft(g,2,52,30,12,'206,140,152',.5);soft(g,-21,25,14,9,'226,112,124',.32);soft(g,23,25,13,9,'226,112,124',.32);soft(g,-17,3,17,11,'176,104,140',.3);soft(g,19,3,16,11,'176,104,140',.3);soft(g,3,27,6,4,'200,110,120',.42);soft(g,-3,14,5,12,'255,250,244',.7);soft(g,2,43,8,3,'255,246,240',.55);g.save();g.filter='blur(5px)';g.translate(2,8);lullTop(g,'rgba(150,84,120,.62)');g.restore();g.filter='none'});LA=1};
const headP=shut=>({B:[-90,-600,180,190],p(g,c){g.translate(1,-494);g.scale(.98,.98);faceL(g);g.save();g.setTransform(Z,0,0,Z,90*Z,600*Z);brush(c,g,this.B,{sd:131,j:9,wm:8,tw:1.2,fl:(x,y)=>1.1+x*.01,ps:[[1500,13,5,.16],[1300,7,2.6,.18]]});g.restore();
  const e={c:['#2c2350','#5d4d96','#9a88d2','#e2d8ff'],la:'#3d3150',lo:'#a5707e',cr:'rgba(140,76,96,.55)',sh:.24,lx:.4,bl:shut};eye(g,-17.6,8.4,23.5,25,1,e);eye(g,18.6,8.2,21.4,25,-1,e);
  for(const p of [[-29,-11.6,-19,-15.6,-8.4,-11],[9.6,-11,19,-15.8,29,-11.8]])br(g,p,1.7,'#948ab0');for(const x of [-17,18])soft(g,x,24.5,11,3.4,'140,84,140',.4);
  br(g,[3.8,23.4,6.2,25.6,3.2,27.4],.8,SKL[4]);br(g,[-3.4,36.6,2,37.4,7,36.3],1,SKL[4]);soft(g,2,40,6,2.4,'176,92,104',.4);
  // the neck of her jumper
  sh(g,'M-15 60C-9 65 10 65 17 60C20 66 23 74 25 84C10 92 -8 92 -24 84C-22 74 -19 66 -15 60Z',LG(g,-20,0,24,0,IN[0],'#3a3454',IN[2]),0,g=>{for(let i=0;i<13;i++)br(g,[-16+i*2.8,62,-19+i*3.4,74,-22+i*3.9,88],.8,IN[2]);br(g,[-14,62,0,67,15,62],1.4,'#5b5278')});
 }}),frP={B:[-90,-600,180,190],p(g){g.translate(1,-494);g.scale(.98,.98);lullTop(g);g.setTransform(Z,0,0,Z,90*Z,600*Z);lightUp(g,this.B,{r:.32})}};
Object.assign(PARTS,{head:headP(0),shut:headP(1),top:frP});
const bodyL=g=>{const b=0,q=n=>n;
 // boots, and not much leg
 for(const m of [-1,1]){const x=m*17;sh(g,`M${x-11} -86L${x-10} -20C${x-12} -10 ${x-13} -4 ${x-12} 0L${x+16+m*3} 0C${x+18+m*3} -9 ${x+12} -16 ${x+9} -22L${x+11} -86Z`,LG(g,x-12,0,x+14,0,'#191522','#36304a','#221d30'),'#0d0a14',g=>{pz(g,`M${x-16} -6L${x+24} -6L${x+24} 4L${x-16} 4Z`,'#0d0a14');br(g,[x-8,-44,x,-38,x+9,-45],1.4,'#0d0a14');br(g,[x-8,-30,x,-25,x+8,-31],1.2,'#0d0a14')},.9)}
 // the coat, the back of it
 sh(g,'M-40 -418C-60 -330 -84 -170 -92 -46C-60 -30 60 -30 92 -46C84 -170 60 -330 40 -418Z',CO[3],0);
 // what's under it
 sh(g,`M-22 -424C-34 -330 -40 -200 -46 -78C-24 -66 24 -66 46 -78C40 -200 34 -330 22 -424Z`,LG(g,-40,0,44,0,IN[1],IN[0],IN[1]),'#0d0a14',g=>{for(const p of [[-10,-330,-16,-200,-22,-70],[6,-330,8,-200,10,-70],[20,-320,26,-200,32,-72]])br(g,p,2.6,IN[2]);g.fillStyle='rgba(10,6,22,.45)';PT(g,'M-46 -430L-20 -430C-26 -330 -28 -200 -28 -60L-60 -60Z');g.fill();ln(g,'M-34 -322C-12 -312 14 -312 34 -322','#0d0a14',3);ln(g,'M-34 -323C-12 -313 14 -313 34 -323','#6a5f8c',1.3)},.9);
 // the coat, the front of it. it isn't hers
 sh(g,`M-20 -432C-46 -426 -62 -404 -66 -370C-74 -270 -98 -150 ${q(-106,.6)} -44C-84 -30 -58 -32 ${q(-38,.5)} -42C-36 -160 -30 -270 -22 -350Z`,LG(g,-100,-300,-20,-300,CO[0],CO[1]),CO[3],g=>{pz(g,'M-20 -440C-34 -320 -44 -170 -50 -20L-20 -20L-10 -440Z',CO[2]);for(const p of [[-58,-330,-72,-190,-84,-46],[-50,-280,-56,-160,-64,-44]])br(g,p,3,CO[2]);br(g,[-70,-300,-84,-170,-96,-60],1.6,'#a9a4c6');ln(g,`M-104 -54C-84 -40 -58 -42 -38 -52`,'#b9b2d8',1.3)});
 sh(g,`M20 -432C46 -426 62 -404 66 -370C72 -270 92 -150 ${q(100,.6)} -48C80 -34 56 -34 ${q(38,.5)} -44C36 -160 30 -270 22 -350Z`,LG(g,20,-300,98,-300,CO[0],CO[1],CO[2]),CO[3],g=>{pz(g,'M20 -440C30 -320 40 -170 46 -20L20 -20L10 -440Z',CO[1]);for(const p of [[52,-320,64,-190,76,-46],[42,-280,50,-160,56,-42]])br(g,p,3,CO[2]);ln(g,`M98 -58C80 -44 56 -46 38 -54`,'#b9b2d8',1.3)});
 // arms folded into her own sleeves, because it's cold wherever she's been
 sh(g,`M-46 ${-420+b}C-72 -408 -84 -372 -88 -332C-92 -300 -80 -280 -52 -274C-24 -268 2 -270 14 -278C22 -290 18 -312 8 -318C-10 -320 -28 -324 -38 -334C-40 -360 -36 -386 -30 -404Z`,LG(g,-80,-420,0,-270,CO[0],CO[1],CO[2]),CO[3],g=>{pz(g,'M-96 -300C-70 -276 -30 -284 20 -290L20 -260L-96 -260Z',CO[2]);for(const p of [[-84,-330,-64,-326,-44,-338],[-78,-306,-54,-308,-36,-326],[-38,-334,-30,-312,-22,-300],[-66,-410,-72,-384,-70,-356]])br(g,p,2,CO[3]);br(g,[-76,-376,-84,-344,-84,-318],1.6,'#b4afd0')});
 sh(g,`M46 ${-420+b}C72 -408 86 -374 88 -336C90 -304 78 -288 50 -282C22 -276 -8 -274 -26 -280C-36 -290 -34 -314 -24 -322C-4 -322 22 -326 38 -338C40 -362 36 -388 30 -404Z`,LG(g,80,-420,-20,-276,CO[1],CO[0],CO[1]),CO[3],g=>{pz(g,'M100 -330C84 -294 40 -286 -36 -288L-36 -266L100 -266Z',CO[2]);for(const p of [[84,-334,64,-328,44,-342],[74,-308,52,-312,36,-330],[38,-338,30,-318,18,-304],[10,-322,6,-306,-2,-294],[66,-410,72,-386,70,-358]])br(g,p,2,CO[3]);pz(g,'M-24 -324C-36 -314 -38 -290 -26 -278L-14 -278C-24 -290 -22 -312 -12 -323Z','#cfc9e6');ln(g,'M-12 -323C-22 -312 -24 -290 -14 -278',CO[3],.7)});
 // collar. big enough for two of her
 sh(g,`M-14 ${-446+b}C-22 -434 -24 -426 -22 -416C-8 -408 10 -408 24 -416C26 -426 24 -436 16 ${-446+b}Z`,LG(g,-20,0,24,0,IN[1],IN[0],IN[1]),'#0d0a14',g=>{br(g,[-20,-430,0,-420,22,-431],1.6,IN[2])},.9);
 sh(g,`M-17 ${-438+b}C-34 -434 -48 -424 -52 -412C-48 -392 -42 -376 -34 -362C-28 -378 -22 -392 -12 -404C-16 -416 -18 -428 -17 ${-438+b}Z`,LG(g,-50,-430,-14,-370,'#a5a0c2',CO[0]),CO[3],g=>br(g,[-46,-412,-34,-404,-18,-408],1.2,CO[2]));
 sh(g,`M19 ${-438+b}C36 -434 50 -424 54 -412C50 -392 44 -376 36 -362C30 -378 24 -392 14 -404C18 -416 20 -428 19 ${-438+b}Z`,LG(g,16,-430,52,-370,CO[0],CO[1]),CO[3],g=>br(g,[48,-412,36,-404,20,-408],1.2,CO[2]));
};
const BK={};const part=(n)=>{if(!BK[n]){const P=PARTS[n],[c,g]=mkc(P.B[2],P.B[3]);g.translate(-P.B[0],-P.B[1]);P.p(g,c);BK[n]=c}return BK[n]};
const put=(g,n,sk=0,py=0)=>{const P=PARTS[n],c=part(n);if(!sk){g.drawImage(c,P.B[0],P.B[1],P.B[2],P.B[3]);return}// the further down it is, the more it moves
 const N=14,h=P.B[3]/N;for(let i=0;i<N;i++){const v=i/(N-1);g.drawImage(c,0,i*h*Z,c.width,h*Z+1,P.B[0]+sk*v*v+Math.sin(v*5+sk*.2)*sk*.12,P.B[1]+i*h,P.B[2],h+.6)}};
const lull=(g,t)=>{g.imageSmoothingQuality='high';const s=Math.sin(t*.028)*5,b=Math.sin(t*.034)*1.6,bl=(t+97)%250<6;put(g,'back',s*1.4);put(g,'body');g.save();g.translate(0,b*.8);g.translate(0,-440);g.rotate(Math.sin(t*.019)*.012);g.translate(0,440);put(g,bl?'shut':'head');put(g,'locks',s);put(g,'top');g.restore()};
// painted a bit at a time while she's still down the road
{const Q=()=>Object.keys(PARTS).filter(n=>!BK[n]),l0=live;live=function(...q){const r=l0(...q);if(S&&SC5.world()&&S.t%9===0&&!SC5.L.on()&&S.p&&SC5.H.PPL.some(p=>p.id==='t_lull'&&Math.abs(p.X-S.p.x)<3200)){const L=Q();if(L.length)part(L[0])}return r}}
SC5.FACE.WH.t_lull[0]=lull;const d0=SC5.FACE.draw;SC5.FACE.draw=function(g,id,t,lw=5){LW=id==='t_lull'?lw*.44:2.4;return d0.call(this,g,id,t,lw)};
SC5.AN={head,eye,br,sh,ln,pz,PT,LG};
}
