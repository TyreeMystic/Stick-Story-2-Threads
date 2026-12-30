// ================= lull, all of her drawn again from nothing. four hundred to a head =================
{
const Q=(()=>{
  // drawing tools: svg paths, tapered lines, soft shade
  const PE=document.createElementNS('http://www.w3.org/2000/svg','path');
  const P=d=>new Path2D(d);
  // a line with a pen in it. w: widths along it
  const penF=(g,d,w,c,al=1)=>{PE.setAttribute('d',d);const L=PE.getTotalLength();if(!L)return;const n=Math.max(10,Math.min(90,L/5|0)),A=[],B=[];for(let i=0;i<=n;i++){const t=i/n,p=PE.getPointAtLength(L*t),a=PE.getPointAtLength(Math.max(0,L*t-1.5)),b=PE.getPointAtLength(Math.min(L,L*t+1.5)),dx=b.x-a.x,dy=b.y-a.y,D=Math.hypot(dx,dy)||1,k=t*(w.length-1),j=Math.min(w.length-2,k|0),q=(w[j]+(w[j+1]-w[j])*(k-j))/2;A.push([p.x-dy/D*q,p.y+dx/D*q]);B.unshift([p.x+dy/D*q,p.y-dx/D*q])}g.save();g.globalAlpha*=al;g.fillStyle=c;g.beginPath();[...A,...B].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.restore()};
  const lin=(g,x0,y0,x1,y1,...s)=>{const m=g.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>Array.isArray(k)?m.addColorStop(k[0],k[1]):m.addColorStop(i/(s.length-1),k));return m};
  // shape: fill, then whatever's inside it, clipped
  const shape=(g,d,f,inn)=>{const p=P(d);g.fillStyle=f;g.fill(p);if(inn){g.save();g.clip(p);inn(g);g.restore()}};
  const cel=(g,d,c,al=1,bl=0)=>{g.save();g.globalAlpha*=al;if(bl)g.filter=`blur(${bl}px)`;g.fillStyle=c;g.fill(P(d));g.restore()};
  const glow=(g,x,y,rx,ry,c,a)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const m=g.createRadialGradient(0,0,0,0,0,rx);m.addColorStop(0,`rgba(${c},${a})`);m.addColorStop(1,`rgba(${c},0)`);g.fillStyle=m;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()};
  // same line, dabbed on round, so it can go round a sharp corner
  const pen=(g,d,w,c,al=1)=>{if(al<1)return penF(g,d,w,c,al);const penR=1;PE.setAttribute('d',d);const L=PE.getTotalLength();if(!L)return;const n=Math.max(16,Math.min(420,L/2.2|0));g.save();g.fillStyle=g.strokeStyle=c;g.lineCap=g.lineJoin='round';let q=PE.getPointAtLength(0);for(let i=1;i<=n;i++){const t=i/n,p=PE.getPointAtLength(L*t),k=t*(w.length-1),j=Math.min(w.length-2,k|0);g.lineWidth=Math.max(.05,w[j]+(w[j+1]-w[j])*(k-j));g.beginPath();g.moveTo(q.x,q.y);g.lineTo(p.x,p.y);g.stroke();q=p}g.restore()};
  // four hundred to a head. 0 is the middle of her. she's looking a bit to the right
  const K={sk:'#ffeee6',s1:'#f9cfc6',s2:'#e59f9f',sl:'#a3525c',h:'#efe8fb',h1:'#c3b2e6',h2:'#8f7cc4',hl:'#55437f',tip:'#f1bfd8'};
  const hg=(g,a,b)=>lin(g,0,a,0,b,[0,'#fbf8ff'],[.5,'#e9e0f9'],[.8,'#dccbf0'],[1,K.tip]);
  // one lump of hair. starts and ends at the root so the line's thinnest there
  const lump=(g,d,sh,f,w=4.6)=>{shape(g,d,f,g=>{for(const [q,c,a,b] of sh)cel(g,q,c||K.h1,a??1,b||0)});pen(g,d,[0,.6,w*.9,w*1.05,w*.85,w,w*.6,0],K.hl)};
  const FACE='M-138 110C-150 190 -152 250 -138 290C-120 334 -58 368 2 382C18 386 34 384 50 375C92 352 126 320 134 284C138 266 135 254 130 240C125 222 128 206 132 190C138 150 130 110 118 90Z';
  function eye(g,far,shut){
   const X=far?77:-58,Y=250,k=far?.76:1;g.save();g.translate(X,Y);g.scale(far?-k:1,1);// drawn once, flipped for the far one. outside corner's on the left
   if(shut){pen(g,'M-50 14C-30 34 20 36 44 14',[3,9,10,3],'#3b2540');pen(g,'M-46 18C-54 20 -60 26 -63 32',[6,1],'#3b2540');g.restore();return}
   shape(g,'M-46 -6C-40 -34 -16 -44 6 -43C30 -42 42 -26 43 -2C42 24 24 42 0 43C-24 43 -42 26 -46 -6Z','#fffafc',g=>{
    const e=P('M2 -46C24 -46 34 -24 33 0C32 26 18 42 1 42C-17 42 -31 26 -31 0C-31 -24 -20 -46 2 -46Z');
    g.fillStyle=lin(g,0,-44,0,42,[0,'#3a2468'],[.42,'#6a4bb0'],[.72,'#b08be0'],[1,'#ffd2e6']);g.fill(e);g.save();g.clip(e);
    glow(g,2,34,28,20,'255,236,248',.8);cel(g,'M2 -18C12 -18 16 -8 16 4C16 16 10 24 2 24C-7 24 -13 16 -13 4C-13 -8 -8 -18 2 -18Z','#2c1a52',.92);cel(g,'M-60 -60L60 -60L60 -20C30 -28 -30 -28 -60 -16Z','#2a1850',.55);g.restore();
    g.strokeStyle='#36225f';g.lineWidth=3.4;g.stroke(e);cel(g,'M-60 -60L60 -60L60 -26C30 -36 -28 -36 -60 -14Z','#8d76b6',.38)});
   g.save();if(far)g.scale(-1,1);g.fillStyle='#fff';for(const [x,y,a,b,r] of [[-12,-14,11,13,-.35],[14,18,5.5,6.5,0],[-14,20,3,3.4,0]]){g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()}g.restore();
   // top lid. all the weight on the outside
   cel(g,'M46 -8C42 -32 26 -49 4 -51C-20 -52 -40 -40 -50 -18C-56 -14 -62 -14 -68 -18C-66 -8 -60 -2 -52 -1C-54 5 -58 9 -63 11C-54 14 -46 10 -42 2C-38 -20 -20 -37 4 -38C24 -38 38 -26 46 -8Z','#3b2540');
   pen(g,'M-40 24C-32 38 -18 45 -4 46',[1,4.5,1],'#7c4260');pen(g,'M-36 -58C-18 -69 16 -70 36 -56',[.5,3,.5],K.sl,.75);g.restore()}
  function head(g,shut){
   shape(g,FACE,K.sk,g=>{glow(g,-78,306,56,32,'255,120,130',.5);glow(g,96,304,40,30,'255,120,130',.5);cel(g,'M-150 100L-128 100C-134 200 -130 270 -104 312C-76 346 -30 368 20 380L0 420L-160 400Z',K.s1,.75,5);
    g.save();g.translate(3,17);for(const f of FR)cel(g,f[0],'#efb4b4',.85,1.5);g.restore()});
   pen(g,'M-138 290C-120 334 -58 368 2 382C18 386 34 384 50 375C92 352 126 320 134 284C138 266 135 254 130 240C125 222 128 206 131 196',[2.5,3.6,4.4,5,4,3.8,3.4,1.5],K.sl);
   eye(g,0,shut);eye(g,1,shut);
   for(const [x,y] of [[-92,304],[-80,306],[-68,307],[88,304],[98,303]])pen(g,`M${x+4} ${y-6}L${x-4} ${y+8}`,[1,3.4,1],'#e0707c',.75);
   pen(g,'M-92 178C-74 164 -48 162 -26 172',[1,7,6,1],'#7d65a8');pen(g,'M50 172C66 163 88 165 102 177',[1,6,6,1],'#7d65a8');
   pen(g,'M29 303C34 305 35 309 30 312',[1,4,1.5],K.sl);
   pen(g,'M4 330C12 338 21 338 27 332C33 338 42 337 48 329',[1.5,4,2.6,4,1.5],K.sl);pen(g,'M20 349C25 351 31 351 35 349',[.5,3,.5],K.s2)}
  const FR=[
   ['M10 -26C-72 -20 -140 40 -154 128C-160 172 -154 206 -140 232C-132 200 -114 174 -88 152C-52 122 -10 60 10 -26Z',[['M10 -26C-50 60 -110 110 -134 160C-142 186 -142 210 -140 236L-70 170L20 40Z',K.h1]]],
   ['M10 -26C62 -2 88 60 92 120C98 160 114 188 140 208C132 180 136 158 142 130C142 66 92 0 10 -26Z',[['M10 -26C70 20 112 80 116 130C116 160 124 188 140 210L160 130L90 0Z',K.h1]]],
   ['M10 -26C-46 20 -98 84 -106 146C-108 176 -100 196 -86 212C-80 184 -64 160 -36 140C-8 112 8 50 10 -26Z',[['M10 -26C-10 50 -40 104 -68 130C-88 154 -92 182 -86 214L-20 160L24 60Z',K.h1]]],
   ['M10 -26C28 36 22 96 30 138C38 172 56 192 82 204C74 182 76 160 84 138C90 84 60 14 10 -26Z',[['M10 -26C44 36 62 90 58 134C58 162 66 186 84 206L110 130L60 0Z',K.h1]]],
   ['M10 -26C-14 44 -44 98 -40 150C-36 184 -18 208 8 226C2 196 10 168 28 142C44 104 34 36 10 -26Z',[['M10 -26C18 50 14 104 -2 140C-10 170 -6 200 8 228L50 140L30 0Z',K.h1]]]];
  function cap(g){lump(g,'M10 -52C-96 -56 -184 18 -190 132C-192 190 -182 236 -176 272L170 272C178 226 180 182 176 132C166 26 104 -48 10 -52Z',[['M-150 120C-120 60 -40 0 10 -30C70 0 130 50 146 110L150 300L-160 300Z',K.h2,.85]],hg(g,-50,700));for(const d of ['M-20 -40C-100 -20 -160 50 -172 130','M40 -40C100 -20 148 30 162 110','M-50 -36C-120 -8 -160 40 -176 96'])pen(g,d,[.5,3,.5],K.hl,.55)}
  function fringe(g){FR.forEach(([d,s])=>lump(g,d,s,hg(g,-60,420),4));
   // the shine. one band round one head
   g.save();const p=new Path2D();FR.forEach(f=>p.addPath(P(f[0])));g.clip(p);cel(g,'M-160 96C-130 40 -60 14 0 12C70 12 130 44 150 96L138 92L132 74L118 84L108 58L92 70L80 46L62 62L48 40L30 60L16 38L-4 58L-18 40L-34 62L-54 48L-66 74L-88 64L-98 92L-120 84L-128 112Z','#ffffff',.72,3);g.restore()}
  const SL='M-122 40C-176 92 -200 180 -186 262C-176 326 -190 380 -226 420C-198 424 -172 414 -152 396C-156 424 -166 444 -182 462C-134 448 -106 402 -106 346C-106 304 -132 270 -130 222C-130 176 -112 130 -122 40Z',SR='M126 44C172 96 186 176 174 250C166 312 178 364 210 396C186 400 166 394 150 380C154 402 162 418 176 430C138 420 118 380 120 334C122 296 138 266 136 220C136 170 124 120 126 44Z';
  function sides(g){lump(g,SL,[['M-122 40C-140 140 -168 200 -156 270C-146 340 -156 380 -186 420L-184 470L-90 420L-90 60Z',K.h1],['M-122 100C-126 200 -140 230 -128 280C-112 330 -124 400 -170 458L-80 420L-90 100Z',K.h2,.6]],hg(g,20,520));
   lump(g,SR,[['M126 44C158 140 160 200 154 260C146 320 154 360 176 400L180 440L240 380L200 100Z',K.h1,.8]],hg(g,20,520));
   pen(g,'M-150 130C-168 190 -166 240 -158 290C-152 330 -160 366 -178 394',[.5,4,3,.5],K.hl,.7);pen(g,'M152 140C162 190 156 240 150 280',[.5,3.4,.5],K.hl,.7);
   // it does what it wants
   lump(g,'M2 -46C-14 -76 -6 -102 24 -110C56 -116 78 -98 82 -76C66 -92 48 -96 34 -88C20 -80 16 -62 22 -47Z',[['M16 -48C10 -70 26 -92 50 -94L90 -70L40 -50Z',K.h1,.8]],'#f6f1fd',4);
   // two pins, crossed. one of them's hers
   for(const [d,c] of [['M-132 92L-84 130','#ffb648'],['M-134 126L-82 98','#ff6f8e']]){pen(g,d,[13,13],K.hl);pen(g,d,[7.5,7.5],c)}}
  const Q={c:'#7c7ac4',c1:'#5a55a0',c2:'#403a7c',cl:'#2c2558',w:'#fff4e4',w1:'#e8cdb8',wl:'#7d5a62',p:'#cfe4f5',p1:'#9fb9dd',pl:'#46517f',y:'#ffb648',y1:'#e08a30',r:'#ff7f92',r1:'#d9566f',t:'#4b4478',t1:'#352e5c'};
  const bit=(g,d,f,sh,l,w=5)=>{shape(g,d,f,g=>{for(const [q,c,a,b] of sh)cel(g,q,c,a??1,b||0)});pen(g,d,[w,w*1.1,w*.75,w*1.15,w*.8,w],l)};
  const fold=(g,L,c,w=5)=>{for(const d of L)pen(g,d,[.4,w,.4],c)};
  function back(g){const f=lin(g,0,60,0,1240,[0,'#8674bd'],[.45,'#a996d8'],[.8,'#cdb4e4'],[1,'#f3b9d6']);
   lump(g,'M-150 60C-210 180 -214 340 -250 480C-300 640 -270 760 -306 900C-326 990 -370 1040 -412 1066C-360 1080 -316 1066 -286 1040C-292 1110 -320 1160 -356 1196C-290 1190 -230 1150 -204 1090C-196 1150 -206 1196 -226 1236C-150 1200 -110 1120 -110 1040L110 1020C116 1110 156 1180 226 1206C204 1166 200 1120 208 1080C236 1126 290 1158 344 1160C308 1124 288 1080 284 1030C312 1050 350 1058 392 1044C346 1010 312 960 296 880C268 750 292 640 246 490C212 360 196 230 110 130Z',
   [['M-190 300C-230 500 -210 760 -240 980L-204 1090L-100 1100L-60 300Z','#7664b0',.6],['M180 300C200 520 220 760 236 980L208 1080L100 1080L60 300Z','#7664b0',.6]],f,5);
   for(const d of ['M-226 480C-262 640 -232 780 -268 930','M-196 560C-222 720 -200 860 -222 1010','M222 480C250 640 236 780 262 920','M190 600C210 760 204 880 222 1000'])pen(g,d,[.5,3.6,.5],K.hl,.6)}
  function neck(g){shape(g,'M-42 330C-40 400 -46 440 -80 480L70 480C42 440 38 400 40 330Z',K.sk,g=>{cel(g,'M-60 340L60 360L60 392C20 420 -30 410 -60 380Z',K.s2,.6,3);cel(g,'M-80 400L-40 390L-20 480L-90 480Z',K.s1,.9)});pen(g,'M-42 372C-41 410 -48 440 -70 466',[2,4,2],K.sl);pen(g,'M40 376C41 410 46 440 62 462',[2,4,2],K.sl)}
  function legs(g){
   const leg=(d,s)=>bit(g,d,lin(g,0,1440,0,2000,Q.t,'#5b5290'),[[s,Q.t1,.8]],Q.cl);
   const NEAR=()=>{leg('M-146 1400C-140 1600 -142 1780 -136 1990L-40 1990C-28 1800 -20 1620 -22 1400Z','M-150 1400L-20 1400L-20 1540C-80 1560 -120 1550 -150 1530Z');
   fold(g,['M-126 1700C-100 1712 -70 1710 -46 1696'],Q.t1,4);};
   // slippers. big ones. she came out in them
   const boot=(x,f)=>{g.save();g.translate(x,0);g.scale(f,1);
    bit(g,'M-62 1930C-70 2010 -72 2060 -78 2110C-86 2160 -78 2196 -44 2202L108 2202C142 2198 150 2160 132 2128C112 2094 74 2084 62 2050C56 2010 60 1970 62 1930Z',lin(g,0,1930,0,2200,'#ff94a4','#ee6b82'),[['M-90 1930L-36 1930C-44 2040 -50 2120 -30 2210L-100 2210Z',Q.r1,.75],['M-90 2158L160 2158L160 2210L-90 2210Z',Q.r1,.85]],'#6d2647',6);
    pen(g,'M-80 2166C-20 2174 80 2174 140 2164',[2,4.5,2],'#6d2647');cel(g,'M78 2100C96 2106 112 2118 118 2130C104 2126 88 2116 78 2100Z','#ffd3da');
    bit(g,'M-78 1900C-92 1916 -90 1944 -76 1962C-50 1976 -30 1962 -8 1974C16 1966 44 1978 70 1962C90 1944 88 1914 74 1900C48 1886 -52 1886 -78 1900Z',Q.w,[['M-90 1940C-40 1956 40 1956 90 1936L90 1990L-90 1990Z',Q.w1,.9]],Q.wl,4.6);g.restore()};
   g.save();g.translate(92,1400);g.rotate(.075);g.translate(-92,-1400);
   leg('M36 1400C44 1560 34 1700 52 1990L146 1984C150 1820 158 1640 150 1400Z','M30 1400L80 1400C76 1640 70 1800 86 2000L30 2000Z');
   boot(104,1);g.restore();
   NEAR();boot(-88,-1)}
  function coat(g){
   // something with a frill, underneath
   bit(g,'M-250 1430C-262 1500 -270 1530 -276 1556C-236 1580 -210 1548 -170 1572C-130 1592 -100 1556 -56 1578C-10 1596 24 1558 66 1576C108 1590 136 1552 176 1566C206 1578 232 1558 252 1540C246 1500 238 1470 230 1430Z',Q.w,[['M-300 1400L300 1400L300 1500C100 1540 -100 1540 -300 1510Z',Q.w1,.95]],Q.wl);
   fold(g,['M-170 1520L-172 1566','M-56 1530L-56 1572','M66 1530L67 1570','M176 1510L176 1560'],Q.wl,3.6);
   bit(g,'M-90 446C-150 462 -186 500 -200 570C-214 760 -226 900 -240 1040C-262 1200 -290 1340 -312 1470C-250 1510 -190 1490 -130 1512C-70 1530 -10 1500 50 1516C120 1530 200 1504 282 1456C262 1320 236 1180 218 1030C206 880 196 740 182 570C170 500 130 462 76 446Z',lin(g,0,460,0,1500,'#8f8dd4','#6764b2'),
    [['M20 960C60 1100 80 1300 84 1520L300 1500L230 1000L190 560L150 600Z',Q.c1,.75],['M-270 1040C-120 1140 120 1140 280 1040L280 1110C120 1170 -120 1170 -290 1120Z',Q.c2,.6,5],['M-160 1180C-190 1300 -206 1400 -214 1500L-160 1500C-156 1400 -150 1300 -140 1180Z',Q.c1,.7]],Q.cl,6.4);
   pen(g,'M4 960C12 1140 16 1340 14 1508',[3,6,4],Q.cl);
   fold(g,['M-206 1330C-216 1390 -224 1430 -232 1484','M-70 1360C-74 1420 -76 1460 -78 1508','M150 1340C160 1400 168 1450 172 1500'],Q.cl,5.4);
   for(const y of [1180,1290,1400]){g.fillStyle=Q.cl;g.beginPath();g.ellipse(-24,y,19,20,0,0,7);g.fill();g.fillStyle=y===1290?Q.r:Q.y;g.beginPath();g.ellipse(-25,y-1,14.5,15.5,0,0,7);g.fill();g.fillStyle=Q.cl;for(const a of [-4,4]){g.beginPath();g.arc(-25+a,y,2.4,0,7);g.fill()}}
   // pockets. they don't match, and one of them's got a duck in
   bit(g,'M-176 1196C-190 1150 -166 1108 -128 1108C-92 1108 -76 1140 -84 1172L-72 1230L-190 1230Z','#ffd65a',[['M-190 1180C-150 1200 -110 1196 -70 1170L-70 1240L-190 1240Z',Q.y1,.7]],'#7a3f1c',4.6);
   bit(g,'M-88 1150C-70 1144 -54 1148 -46 1158C-58 1168 -76 1172 -90 1168Z','#ff8a3c',[],'#7a3f1c',3.6);g.fillStyle='#3b2540';g.beginPath();g.ellipse(-112,1142,6,8,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-110,1139,2.3,0,7);g.fill();
   bit(g,'M-214 1200C-170 1212 -110 1212 -62 1200C-58 1260 -62 1310 -72 1350C-120 1370 -180 1368 -232 1346C-226 1300 -218 1250 -214 1200Z',Q.r,[['M-240 1320C-180 1340 -120 1340 -60 1310L-60 1380L-240 1380Z',Q.r1,.8],['M-220 1200L-60 1200L-60 1222C-110 1234 -170 1234 -220 1222Z','#ffb0ba',.9]],Q.cl);
   bit(g,'M70 1210C110 1220 160 1212 204 1194C214 1240 222 1290 224 1326C180 1352 130 1360 82 1352C74 1310 70 1260 70 1210Z',Q.y,[['M70 1320C130 1330 180 1320 230 1290L230 1370L70 1370Z',Q.y1,.8]],Q.cl);
   for(const [x,y,a] of [[88,1244,.2],[120,1246,0],[152,1242,-.1],[184,1232,-.3]])pen(g,`M${x-9} ${y+a*8}L${x+9} ${y-a*8}`,[3.6,3.6],'#8a4a1c')}
  function pillow(g){
   bit(g,'M-206 584C-170 606 -110 584 -30 580C50 576 130 590 186 560C206 610 212 680 218 760C226 860 252 960 290 1040C296 1062 280 1074 260 1068C190 1066 110 1108 10 1110C-90 1112 -170 1076 -246 1088C-270 1090 -282 1074 -272 1054C-240 980 -222 890 -222 790C-222 690 -232 640 -206 584Z',lin(g,0,560,0,1000,'#eaf4fd','#c3d9f0'),
    [['M-300 1000C-100 1064 80 1064 300 980L300 1120L-300 1120Z',Q.p1,.8],['M100 580C170 720 160 900 210 1080L300 1080L230 550Z',Q.p1,.5],['M-230 930C-100 984 60 976 210 920L210 880L-230 880Z',Q.p1,.9,5]],Q.pl,5.6);
   fold(g,['M-196 596C-176 624 -160 640 -140 650','M178 574C164 602 150 620 128 632','M-258 1072C-226 1050 -204 1030 -190 1000','M272 1054C244 1036 222 1012 208 984','M-60 1096C-50 1070 -44 1050 -44 1030'],Q.pl,4.4);
   // little moons on it
   for(const [x,y,r,a] of [[-116,700,24,-.4],[20,650,20,.3],[116,714,22,0],[-120,1026,22,.5],[96,1010,24,-.2]]){g.save();g.translate(x,y);g.rotate(a);g.scale(r/20,r/20);cel(g,'M4 -20C-14 -18 -22 -2 -14 12C-6 24 12 22 18 10C6 14 -4 8 -6 -2C-7 -10 -3 -17 4 -20Z','#ffcf70');g.restore()}}
  function arms(g){const f=(a,b)=>lin(g,0,a,0,b,'#9a98dc','#6d6ab8');
   const hand=(x,y,k)=>{g.save();g.translate(x,y);g.scale(k,1);const d='M-14 -38C16 -44 44 -40 60 -30C74 -24 74 -10 64 -6C76 0 76 14 64 18C72 26 66 38 54 38C32 44 8 44 -14 38Z';shape(g,d,K.sk,g=>{cel(g,'M-20 14C20 24 50 22 80 8L80 60L-20 60Z',K.s1);glow(g,58,0,24,40,'255,130,140',.35)});pen(g,d,[3,4.4,4.4,4.4,3],K.sl);pen(g,'M64 -6C48 -4 36 -4 24 -6',[3.4,.5],K.sl);pen(g,'M64 18C50 20 38 20 26 18',[3.4,.5],K.sl);g.restore()};
   const cuff=(d,s)=>bit(g,d,Q.w,[[s,Q.w1,.95]],Q.wl,4.8);
   // her right, over the top
   hand(-24,736,-1);
   bit(g,'M126 468C186 486 220 540 246 620C276 700 304 770 290 826C270 870 200 868 130 838C90 822 50 806 16 796L22 684C70 690 120 698 164 704C150 660 130 600 118 550Z',f(480,860),[['M20 760C100 790 200 830 300 810L290 880L10 830Z',Q.c1,.85],['M164 704C186 720 210 726 236 724C210 690 190 640 180 590L130 560Z',Q.c1,.6]],Q.cl,6);
   fold(g,['M164 704C196 724 224 730 254 722','M250 660C244 690 230 712 206 724','M284 790C250 800 220 796 190 782'],Q.cl,5.4);
   cuff('M30 670C10 662 -12 672 -16 692C-28 712 -28 734 -20 752C-26 778 -14 802 8 806C28 812 44 800 44 782C54 760 52 736 46 720C52 700 46 680 30 670Z','M-30 760C0 776 30 770 60 740L60 820L-30 820Z');
   // and her left, underneath
   hand(44,884,1);
   bit(g,'M-140 468C-206 488 -244 548 -268 640C-300 740 -336 820 -322 890C-306 946 -230 958 -150 944C-100 936 -50 934 -4 940L-6 826C-60 822 -120 822 -176 836C-162 770 -146 680 -132 580Z',f(480,950),[['M-330 860C-240 900 -120 896 0 890L0 960L-330 970Z',Q.c1,.85],['M-176 836C-200 850 -230 852 -256 844C-224 800 -200 730 -190 660L-140 600Z',Q.c1,.6]],Q.cl,6);
   fold(g,['M-176 836C-206 852 -240 854 -270 842','M-280 730C-272 780 -252 820 -222 846','M-316 880C-280 890 -240 886 -210 874'],Q.cl,5.4);
   cuff('M8 812C-12 806 -30 820 -30 840C-42 860 -40 884 -32 900C-36 926 -22 948 0 950C22 954 38 940 38 922C48 900 46 876 40 862C46 838 30 816 8 812Z','M-44 900C-10 918 20 912 52 880L52 960L-44 960Z')}
  function collar(g){// all fluff
   bit(g,'M-92 424C-132 430 -160 456 -160 490C-186 516 -180 552 -152 566C-142 598 -106 612 -78 596C-54 624 -12 626 8 602C34 622 74 616 90 590C124 600 154 578 154 548C178 526 176 490 152 474C146 446 112 424 78 428C60 456 32 470 0 470C-36 470 -72 452 -92 424Z',lin(g,0,420,0,620,'#fff9ee','#fbe6d2'),[['M-180 540C-120 570 -80 550 -50 580C0 590 60 590 90 556C120 566 150 540 180 510L180 640L-180 640Z',Q.w1,.85],['M-92 424C-72 470 60 480 78 428L100 440C80 500 -80 500 -112 440Z',Q.w1,.9]],Q.wl,5);
   fold(g,['M-118 500C-110 520 -96 530 -80 530','M-20 540C-8 552 10 552 22 542','M92 510C104 512 118 504 122 492'],Q.wl,3.6)}
  const TL=g=>{g.translate(-4,452);g.rotate(-.085);g.translate(4,-400)};
  const all=(g,s)=>{back(g);legs(g);coat(g);neck(g);pillow(g);arms(g);collar(g);g.save();TL(g);cap(g);head(g,s);fringe(g);sides(g);g.restore()};
  return {pen,lin,shape,cel,glow,bit,fold,lump,back,legs,coat,neck,pillow,arms,collar,cap,head,fringe,sides,TL,K,Q}})();
const ZZ=2.5,S0=560/2290;
// each bit of somebody painted once. B: x y w h, with their feet at 0
const mk=(mid,L)=>{const P={};for(const n in L){const [B,f]=L[n];P[n]={B,c:null,p(){const c=P5FX.mk(Math.ceil(B[2]*ZZ),Math.ceil(B[3]*ZZ)),g=c.getContext('2d');g.lineCap=g.lineJoin='round';g.scale(ZZ,ZZ);g.translate(-B[0],-B[1]);g.scale(S0,S0);g.translate(-mid,-2202);f(g);this.c=c;return c}}}return P};
const put=(g,P,sk=0,pw=2)=>{const c=P.c||P.p(),B=P.B;if(!sk){g.drawImage(c,...B);return}const N=20,h=B[3]/N;for(let i=0;i<N;i++){const v=i/(N-1);g.drawImage(c,0,i*h*ZZ,c.width,h*ZZ+1,B[0]+sk*Math.pow(v,pw),B[1]+i*h,B[2],h+.5)}};
const HB=[-76,-585,152,196];
const LU=mk(-10,{back:[[-112,-540,220,310],g=>Q.back(g)],body:[[-90,-450,180,455],g=>{Q.legs(g);Q.coat(g);Q.neck(g);Q.pillow(g);Q.arms(g);Q.collar(g)}],head:[HB,g=>{Q.TL(g);Q.cap(g);Q.head(g,0);Q.fringe(g)}],shut:[HB,g=>{Q.TL(g);Q.cap(g);Q.head(g,1);Q.fringe(g)}],sides:[HB,g=>{Q.TL(g);Q.sides(g)}]});
const ALL={t_lull:LU},stand=(P,k)=>(g,t)=>{g.imageSmoothingQuality='high';const s=Math.sin(t*.026+k)*3,b=Math.sin(t*.034+k),bl=(t+k*97)%250<6;put(g,P.back,s*1.6);put(g,P.body);g.save();g.translate(0,b);put(g,bl?P.shut:P.head);put(g,P.sides,s*.8,3);g.restore()};
SC5.FACE.WH.t_lull[0]=stand(LU,1);SC5.AN2={Q,mk,stand,ALL};
{const l0=live;live=function(...q){const r=l0(...q);if(S&&SC5.world()&&S.t%8===0&&!SC5.L.on()&&S.p)o:for(const id in ALL)if(SC5.H.PPL.some(p=>p.id===id&&Math.abs(p.X-S.p.x)<3400))for(const n in ALL[id])if(!ALL[id][n].c){ALL[id][n].p();break o}return r}}
}
