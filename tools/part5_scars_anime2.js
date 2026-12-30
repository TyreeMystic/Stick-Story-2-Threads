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
  const K={sk:'#ffeee6',s1:'#f9cfc6',s2:'#e59f9f',sl:'#a3525c',h:'#efe8fb',h1:'#c3b2e6',h2:'#8f7cc4',hl:'#55437f',tip:'#cbb2e2'};
  const hg=(g,a,b)=>lin(g,0,a,0,b,[0,'#fbf8ff'],[.5,'#e9e0f9'],[.8,'#dccbf0'],[1,K.tip]);
  // one lump of hair. starts and ends at the root so the line's thinnest there
  const lump=(g,d,sh,f,w=4.6)=>{shape(g,d,f,g=>{for(const [q,c,a,b] of sh)cel(g,q,c||K.h1,a??1,b||0)});pen(g,d,[0,.6,w*.9,w*1.05,w*.85,w,w*.6,0],K.hl)};
  const FACE='M-138 110C-150 190 -152 250 -138 290C-122 338 -56 378 4 394C18 398 34 396 48 387C88 360 124 324 133 284C138 266 135 254 130 240C125 222 128 206 132 190C138 150 130 110 118 90Z';
  function eye(g,far,shut){
   const X=far?77:-58,Y=250,k=far?.76:1;g.save();g.translate(X,Y);g.scale(far?-k*.95:.95,.87);// drawn once, flipped for the far one. outside corner's on the left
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
   shape(g,FACE,K.sk,g=>{glow(g,-78,304,54,26,'240,120,130',.3);glow(g,96,302,38,24,'240,120,130',.3);cel(g,'M-150 100L-128 100C-134 200 -130 270 -104 312C-76 346 -30 368 20 380L0 420L-160 400Z',K.s1,.75,5);
    g.save();g.translate(3,17);for(const f of FR)cel(g,f[0],'#efb4b4',.85,1.5);g.restore()});
   pen(g,'M-138 290C-122 338 -56 378 4 394C18 398 34 396 48 387C88 360 124 324 133 284C138 266 135 254 130 240C125 222 128 206 131 196',[2.5,3.6,4.4,5,4,3.8,3.4,1.5],K.sl);
   eye(g,0,shut);eye(g,1,shut);
   pen(g,'M-92 178C-74 164 -48 162 -26 172',[1,7,6,1],'#7d65a8');pen(g,'M50 172C66 163 88 165 102 177',[1,6,6,1],'#7d65a8');
   pen(g,'M29 303C34 305 35 309 30 312',[1,4,1.5],K.sl);
   pen(g,'M4 333C16 337 32 337 46 330',[1.2,4,3.4,1],K.sl);pen(g,'M20 349C25 351 31 351 35 349',[.5,3,.5],K.s2)}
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
   for(const [d,c] of [['M-132 96L-84 126','#d9a65a'],['M-134 122L-82 100','#d9a65a']]){pen(g,d,[10,10],K.hl);pen(g,d,[5,5],c)}}
  const Q={c:'#7c7ac4',c1:'#5a55a0',c2:'#403a7c',cl:'#2c2558',w:'#fff4e4',w1:'#e8cdb8',wl:'#7d5a62',p:'#cfe4f5',p1:'#9fb9dd',pl:'#46517f',y:'#ffb648',y1:'#e08a30',r:'#ff7f92',r1:'#d9566f',t:'#4b4478',t1:'#352e5c'};
  const bit=(g,d,f,sh,l,w=5)=>{shape(g,d,f,g=>{for(const [q,c,a,b] of sh)cel(g,q,c,a??1,b||0)});pen(g,d,[w,w*1.1,w*.75,w*1.15,w*.8,w],l)};
  const fold=(g,L,c,w=5)=>{for(const d of L)pen(g,d,[.4,w,.4],c)};
  function back(g){const f=lin(g,0,60,0,1240,[0,'#8674bd'],[.45,'#a996d8'],[.8,'#cdb4e4'],[1,'#cdb0dc']);
   lump(g,'M-150 60C-210 180 -214 340 -250 480C-300 640 -270 760 -306 900C-326 990 -370 1040 -412 1066C-360 1080 -316 1066 -286 1040C-292 1110 -320 1160 -356 1196C-290 1190 -230 1150 -204 1090C-196 1150 -206 1196 -226 1236C-150 1200 -110 1120 -110 1040L110 1020C116 1110 156 1180 226 1206C204 1166 200 1120 208 1080C236 1126 290 1158 344 1160C308 1124 288 1080 284 1030C312 1050 350 1058 392 1044C346 1010 312 960 296 880C268 750 292 640 246 490C212 360 196 230 110 130Z',
   [['M-190 300C-230 500 -210 760 -240 980L-204 1090L-100 1100L-60 300Z','#7664b0',.6],['M180 300C200 520 220 760 236 980L208 1080L100 1080L60 300Z','#7664b0',.6]],f,5);
   for(const d of ['M-226 480C-262 640 -232 780 -268 930','M-196 560C-222 720 -200 860 -222 1010','M222 480C250 640 236 780 262 920','M190 600C210 760 204 880 222 1000'])pen(g,d,[.5,3.6,.5],K.hl,.6)}
  const D={c1:'#5b478f',c2:'#3c2d68',cl:'#251a45',w:'#fbf1e6',w1:'#dcc3bd',wl:'#6d4a5c',k:'#3d4470',k1:'#272c50',kl:'#14162e',t:'#4a3f63',t1:'#322a48',b:'#9a4a4e',b1:'#6b2c3a',bl:'#33131f',o:'#e2b267'};
  function neck(g){shape(g,'M-42 330L-46 460L46 460L40 330Z',K.sk,g=>cel(g,'M-60 340L60 360L60 408C20 432 -30 424 -60 396Z',K.s2,.6,3))}
  function inside(g){bit(g,'M-180 800C-220 1000 -270 1200 -306 1380C-200 1416 200 1416 300 1376C270 1200 220 1000 180 800Z',D.c2,[['M-320 1100L320 1100L320 1420L-320 1420Z','#2c2050',.6,20]],D.cl)}
  function legs(g){
   const leg=(d,sh,fo)=>{bit(g,d,lin(g,0,1240,0,1660,'#40365a','#5a4e78'),[[sh,D.t1,.85]],D.cl,5);fold(g,fo,D.t1,4.4)};
   const boot=(x,f)=>{g.save();g.translate(x,0);g.scale(f,1);
    bit(g,'M-66 1560C-70 1620 -70 1680 -76 1730C-82 1780 -82 1820 -74 1846L112 1846C134 1842 140 1812 126 1784C108 1754 76 1748 66 1716C62 1670 64 1610 66 1560Z',lin(g,0,1560,0,1850,'#b35d5c','#84393f'),[['M-90 1550L-30 1550C-36 1660 -44 1750 -30 1850L-90 1850Z',D.b1,.75],['M-90 1816L150 1816L150 1850L-90 1850Z','#3a2030',1]],D.bl,5.4);
    pen(g,'M-80 1816C-20 1822 80 1822 132 1814',[2,4.4,2],D.bl);cel(g,'M78 1762C98 1768 114 1780 120 1794C104 1792 88 1780 78 1762Z','#e09a90',.8);
    for(const y of [1610,1650,1690])pen(g,`M12 ${y}L56 ${y+14}M56 ${y+14}`.split('M56')[0],[4,5,4],'#f0d9b8');for(const y of [1624,1664,1704])pen(g,`M14 ${y}L54 ${y-12}`,[4,5,4],'#f0d9b8');
    bit(g,'M-76 1536C-84 1552 -84 1580 -74 1594C-30 1606 30 1606 72 1592C82 1576 82 1552 74 1536C30 1526 -30 1526 -76 1536Z',D.w,[['M-90 1572C-30 1586 30 1586 90 1568L90 1610L-90 1610Z',D.w1,.9]],D.wl,4.6);for(let x=-54;x<70;x+=20)pen(g,`M${x} 1546L${x} 1586`,[1,3,1],D.wl,.55);g.restore()};
   g.save();g.translate(84,1250);g.rotate(.05);g.translate(-84,-1250);
   leg('M20 1200C32 1320 34 1440 40 1580L152 1580C160 1440 170 1320 172 1200Z','M10 1200L76 1200C82 1340 80 1460 86 1590L30 1590Z',['M58 1440C88 1452 120 1450 146 1438']);boot(100,1);g.restore();
   leg('M-168 1200C-166 1320 -158 1440 -150 1580L-38 1580C-30 1440 -20 1320 -16 1200Z','M-180 1200L-10 1200L-14 1330C-60 1350 -120 1346 -180 1326Z',['M-138 1450C-110 1462 -76 1460 -50 1446']);boot(-98,-1)}
  function skirt(g){
   bit(g,'M-140 960C-176 1080 -212 1190 -232 1290L-176 1312L-150 1294L-96 1322L-66 1300L-6 1326L26 1302L84 1322L112 1296L172 1312L196 1286L230 1290C210 1180 176 1080 140 960Z',lin(g,0,960,0,1330,'#4d5688',D.k),[['M-150 1000C-160 1100 -170 1200 -176 1312L-150 1294C-140 1190 -128 1090 -112 1000Z',D.k1,.8],['M-66 1000C-76 1100 -88 1210 -96 1322L-66 1300C-56 1190 -44 1090 -36 1000Z',D.k1,.8],['M10 1000C6 1100 0 1210 -6 1326L26 1302C32 1190 34 1090 36 1000Z',D.k1,.8],['M76 1000C80 1100 84 1210 84 1322L112 1296C112 1190 108 1090 100 1000Z',D.k1,.8],['M130 1000C146 1100 164 1200 172 1312L240 1300L150 980Z',D.k1,.8]],D.kl,5);
   g.save();g.globalAlpha=.8;for(const [a,b] of [[-226,-182],[-146,-100],[-62,-10],[30,80],[116,168]])pen(g,`M${a} ${1262}L${b} ${1282}`,[4,4],'#b9a4dc');g.restore()}
  function jumper(g){
   bit(g,'M-146 500C-160 640 -156 740 -152 840C-168 900 -176 950 -174 1010C-110 1046 110 1046 172 1008C174 950 166 900 150 840C156 740 160 640 144 500Z',lin(g,0,480,0,1040,'#fffaf2','#f3e2d8'),[['M50 480C66 700 60 900 80 1050L190 1050L170 480Z',D.w1,.75],['M-150 480L150 480L150 650C60 690 -60 690 -150 640Z',D.w1,.6,10]],D.wl,5);
   pen(g,'M-172 966C-110 996 110 996 170 964',[2,4,2],D.wl);for(let x=-152;x<168;x+=22)pen(g,`M${x} ${986+(1-x*x/26000)*8}L${x} ${1018+(1-x*x/26000)*8}`,[1,3,1],D.wl,.55);
   for(const x of [-84,86])for(let y=600;y<960;y+=44){pen(g,`M${x-11} ${y}C${x-11} ${y+22} ${x+11} ${y+22} ${x+11} ${y+42}`,[1,3.4,1],D.wl,.45);pen(g,`M${x+11} ${y}C${x+11} ${y+12} ${x+4} ${y+18} ${x+2} ${y+20}`,[1,3.4,1],D.wl,.45)}
   bit(g,'M-74 402C-98 430 -104 470 -98 512C-60 560 60 560 96 512C102 470 96 430 74 402C36 436 -36 436 -74 402Z',lin(g,0,400,0,550,'#fffaf2','#efdcd2'),[['M20 400L110 400L110 570L34 570Z',D.w1,.75],['M-84 398C-50 446 50 446 84 398L94 430C50 474 -50 474 -96 430Z',D.w1,.85]],D.wl,4.8);
   for(const x of [-70,-46,-20,8,36,62])pen(g,`M${x} 456C${x*1.06} 484 ${x*1.1} 508 ${x*1.12} ${532-Math.abs(x)*.12}`,[1,3,1],D.wl,.55)}
  function coat(g){const f=lin(g,0,460,0,1410,'#9883cf','#6d58ab');
   bit(g,'M-84 470C-150 486 -196 510 -206 560C-222 700 -230 800 -240 900C-266 1080 -300 1250 -336 1384C-280 1424 -220 1410 -168 1428C-160 1280 -156 1140 -150 1000C-150 860 -130 700 -78 580Z',f,[['M-150 900L-186 900C-190 1100 -200 1280 -212 1430L-150 1430Z',D.c1,.8],['M-240 880C-260 1100 -290 1260 -316 1400L-270 1410C-250 1240 -230 1060 -218 880Z',D.c1,.6]],D.cl,6);
   bit(g,'M82 470C146 486 190 510 200 560C216 700 224 800 234 900C260 1080 294 1240 328 1372C276 1414 224 1404 170 1422C164 1280 158 1140 150 1000C150 860 128 700 76 580Z',f,[['M200 860C224 1060 240 1240 250 1430L340 1430L280 1050L230 800Z',D.c1,.85],['M150 900L172 900C180 1100 188 1280 194 1430L160 1430Z',D.c1,.7]],D.cl,6);
   fold(g,['M-262 1160C-274 1250 -288 1320 -300 1386','M256 1180C270 1260 284 1320 296 1376'],D.cl,5);
   // pocket, with whatever she found this morning
   pen(g,'M206 1010C200 980 204 950 220 936',[5,5],'#8b93a8');cel(g,'M206 944C204 916 226 896 242 906C254 920 244 948 226 952Z','#c9d0de');pen(g,'M206 944C204 916 226 896 242 906C254 920 244 948 226 952C216 954 208 950 206 944',[3,4,3],'#3a3f5c');
   bit(g,'M166 1000C204 1008 236 1004 262 992C274 1050 286 1110 290 1156C252 1176 210 1180 174 1174C170 1110 166 1060 166 1000Z',lin(g,0,1000,0,1180,'#8d78c6','#6d58ab'),[['M160 1140C210 1150 260 1140 300 1120L300 1190L160 1190Z',D.c1,.85]],D.cl,4.8);pen(g,'M168 1030C206 1038 240 1034 268 1022',[2,3.6,2],D.cl);
   // toggles. she's never once done them up
   for(const y of [900,1040,1180]){const x=-158-(y-900)*.02;pen(g,`M${x-44} ${y-8}C${x-20} ${y-2} ${x} ${y} ${x+16} ${y}`,[5,5],D.cl);pen(g,`M${x-6} ${y-20}L${x-2} ${y+22}`,[17,19,17],D.cl);pen(g,`M${x-6} ${y-19}L${x-2} ${y+21}`,[9,11,9],D.o)}}
  function lapels(g){// the hood, down
   const f=lin(g,0,420,0,680,'#ab98dc','#7763b6');
   bit(g,'M-74 418C-140 424 -196 456 -210 506C-214 552 -190 596 -150 620C-120 650 -96 690 -80 730C-72 670 -76 600 -92 540C-98 500 -92 456 -74 418Z',f,[['M-74 418C-110 470 -120 530 -108 590C-100 640 -90 690 -80 730L-50 700L-60 420Z',D.c1,.8]],D.cl,5.4);
   bit(g,'M72 418C136 424 190 456 204 506C208 552 186 596 146 620C118 650 96 690 82 730C74 670 76 600 90 540C96 500 90 456 72 418Z',f,[['M204 506C170 560 130 590 110 640C100 680 90 710 82 730L200 700L230 500Z',D.c1,.75]],D.cl,5.4);
   fold(g,['M-186 520C-166 546 -146 560 -124 566','M182 520C164 546 146 558 126 564'],D.cl,4)}
  function arms(g){const f=(a,b)=>lin(g,0,a,0,b,'#a08bd6','#6b56aa');
   bit(g,'M-196 520C-250 548 -276 620 -296 710C-322 800 -348 870 -336 940C-318 1010 -290 1060 -258 1100C-226 1108 -194 1096 -174 1076C-184 1020 -190 970 -196 920C-184 850 -178 780 -176 700Z',f(520,1100),[['M-176 640C-204 760 -230 850 -240 920C-236 990 -220 1050 -206 1110L-150 1110L-160 640Z',D.c1,.8]],D.cl,6);
   fold(g,['M-332 900C-300 916 -262 914 -232 896','M-334 952C-304 962 -270 956 -246 940','M-286 730C-268 752 -246 762 -224 762'],D.cl,5);
   bit(g,'M-284 1064C-240 1078 -190 1066 -152 1042L-146 1082C-190 1112 -242 1120 -286 1106Z','#8d78c6',[['M-290 1090L-130 1062L-130 1130L-290 1130Z',D.c1,.9]],D.cl,4.8);
   bit(g,'M-66 700C-64 760 -62 814 -52 856C-30 874 26 874 48 856C56 814 60 760 62 700Z',lin(g,-60,0,60,0,'#ffc98a','#e08f62'),[['M12 700L76 700L64 880L20 880Z','#b8644e',.6],['M-70 742L70 742L70 758L-70 758Z','#fff1dc',.9]],'#5a2a34',5);
   bit(g,'M-66 700C-42 684 38 684 62 700C44 718 -48 718 -66 700Z','#5a3a34',[],'#5a2a34',4.6);
   pen(g,'M-64 732C-98 724 -112 754 -104 784C-98 808 -78 816 -58 810',[17,19,17],'#5a2a34');pen(g,'M-64 732C-98 724 -112 754 -104 784C-98 808 -78 816 -58 810',[8,10,8],'#f2ab74');
   const H='M112 738C84 728 40 730 14 740C-4 746 -4 766 12 768C-6 772 -8 794 8 798C-8 804 -6 824 10 828C0 836 6 852 22 852C54 860 90 858 118 846Z';
   shape(g,H,K.sk,g=>{cel(g,'M76 720L130 720L130 870L88 870C100 820 96 770 76 720Z',K.s1);glow(g,10,790,20,60,'240,130,130',.28)});pen(g,H,[3,4,4,4,4,4,4,3],K.sl);
   for(const d of ['M12 768C34 766 54 768 72 772','M8 798C32 796 54 798 72 800','M10 828C32 826 52 828 68 828'])pen(g,d,[3.4,3,.5],K.sl);
   bit(g,'M192 520C244 546 268 620 288 700C308 780 344 846 338 906C326 968 270 972 214 944C174 926 136 902 106 880C94 830 96 770 110 720C140 730 170 744 196 756C182 700 176 650 174 590Z',f(520,950),[['M100 850C160 880 240 930 340 910L330 990L90 920Z',D.c1,.85],['M196 756C218 772 242 774 262 762C236 710 214 660 204 610L160 560Z',D.c1,.6]],D.cl,6);
   fold(g,['M196 756C226 778 258 780 286 766','M332 874C300 890 262 886 234 868','M288 710C280 734 266 748 248 758'],D.cl,5);
   bit(g,'M104 712C88 760 88 826 100 886C114 896 130 898 142 896C130 838 132 776 148 726C136 718 118 712 104 712Z',D.w,[['M84 836L150 836L150 900L84 900Z',D.w1,.9]],D.wl,4.4);
   g.save();g.filter='blur(3px)';for(const d of ['M-20 676C-36 652 -8 638 -18 608','M18 672C2 646 32 628 20 592'])pen(g,d,[1,8,1],'#b7a4d8',.55);g.restore()}
  const TL=g=>{g.translate(-4,452);g.rotate(-.085);g.translate(4,-400)};
  const body=g=>{inside(g);legs(g);skirt(g);neck(g);jumper(g);coat(g);lapels(g);arms(g)};
  const all=(g,s)=>{hairback(g);body(g);g.save();TL(g);cap(g);head(g,s);fringe(g);sides(g);g.restore()};
  const hairback=g=>{g.save();g.translate(0,100);g.scale(1.02,.84);g.translate(0,-100);back(g);g.restore()};
  return {P,pen,lin,shape,cel,glow,bit,fold,lump,back:hairback,body,cap,head,fringe,sides,TL,K}})();
const ZZ=3,S0=560/1970;
// each bit of somebody painted once. B: x y w h, with their feet at 0
const mk=(mid,L)=>{const P={};for(const n in L){const [B,f]=L[n];P[n]={B,c:null,p(){const c=P5FX.mk(Math.ceil(B[2]*ZZ),Math.ceil(B[3]*ZZ)),g=c.getContext('2d');g.lineCap=g.lineJoin='round';g.scale(ZZ,ZZ);g.translate(-B[0],-B[1]);g.scale(S0,S0);g.translate(-mid,-1850);f(g);this.c=c;return c}}}return P};
const put=(g,P,sk=0,pw=2)=>{const c=P.c||P.p(),B=P.B;if(!sk){g.drawImage(c,...B);return}const N=20,h=B[3]/N;for(let i=0;i<N;i++){const v=i/(N-1);g.drawImage(c,0,i*h*ZZ,c.width,h*ZZ+1,B[0]+sk*Math.pow(v,pw),B[1]+i*h,B[2],h+.5)}};
const HB=[-88,-575,176,240];
const LU=mk(-10,{back:[[-126,-515,252,312],g=>Q.back(g)],body:[[-108,-430,216,434],g=>Q.body(g)],head:[HB,g=>{Q.TL(g);Q.cap(g);Q.head(g,0);Q.fringe(g)}],shut:[HB,g=>{Q.TL(g);Q.cap(g);Q.head(g,1);Q.fringe(g)}],sides:[HB,g=>{Q.TL(g);Q.sides(g)}]});
const ALL={t_lull:LU},stand=(P,k)=>(g,t)=>{g.imageSmoothingQuality='high';const s=Math.sin(t*.026+k)*3,b=Math.sin(t*.034+k),bl=(t+k*97)%250<6;put(g,P.back,s*1.6);put(g,P.body);g.save();g.translate(0,b);put(g,bl?P.shut:P.head);put(g,P.sides,s*.8,3);g.restore()};
SC5.FACE.WH.t_lull[0]=stand(LU,1);SC5.FACE.WH.t_lull[1]=.163;SC5.AN2={Q,mk,put,stand,ALL};
// out from in front of her own stall, with the dark behind her so she stands out of it
{const F=SC5.FACE,s0=F.stand;F.stand=function(g,id,x,y,...r){if(ALL[id]){if(id==='t_lull')x-=44;g.save();g.translate(x,y-58);g.scale(.52,1);const m=g.createRadialGradient(0,0,10,0,0,84);m.addColorStop(0,'rgba(8,3,18,.62)');m.addColorStop(.6,'rgba(8,3,18,.4)');m.addColorStop(1,'rgba(8,3,18,0)');g.fillStyle=m;g.fillRect(-84,-84,168,142);g.restore()}s0.call(this,g,id,x,y,...r)}}
{const l0=live;live=function(...q){const r=l0(...q);if(S&&SC5.world()&&S.t%8===0&&!SC5.L.on()&&S.p)o:for(const id in ALL)if(SC5.H.PPL.some(p=>p.id===id&&Math.abs(p.X-S.p.x)<3400))for(const n in ALL[id])if(!ALL[id][n].c){ALL[id][n].p();break o}return r}}
}
