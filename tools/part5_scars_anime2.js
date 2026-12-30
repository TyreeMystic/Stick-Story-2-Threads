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
  const D={c:'#77779f',c1:'#535280',c2:'#38365f',cl:'#1f1c3a',n:'#8d3b55',n1:'#642540',nl:'#34101f',t:'#36324f',t1:'#231f38',b:'#2b2536',bl:'#100d1a'};
  function neck(g){shape(g,'M-42 330L-46 460L46 460L40 330Z',K.sk,g=>cel(g,'M-60 340L60 360L60 408C20 432 -30 424 -60 396Z',K.s2,.6,3));
   pen(g,'M-43 380L-46 440',[2,4],K.sl);pen(g,'M41 384L45 440',[2,4],K.sl)}
  function inside(g){// behind her: the far side of the coat
   bit(g,'M-170 900C-210 1300 -250 1650 -276 1930C-180 1950 180 1950 262 1920C240 1650 210 1300 170 900Z',D.c2,[['M-300 1500L300 1500L300 2000L-300 2000Z','#2c2a4d',.6,20]],D.cl)}
  function legs(g){
   const boot=(x,f)=>{g.save();g.translate(x,0);g.scale(f,1);
    bit(g,'M-46 2330C-50 2400 -50 2450 -54 2490C-60 2520 -60 2560 -52 2598L-20 2598C-16 2580 -10 2564 4 2560C30 2576 60 2596 96 2600L138 2600C150 2594 146 2576 130 2562C100 2540 66 2516 52 2480C46 2440 46 2390 46 2330Z',lin(g,0,2330,0,2600,'#40384e','#221c2c'),[['M-70 2320L-18 2320C-24 2420 -26 2520 -10 2570L-20 2610L-70 2610Z',D.bl,.6],['M-60 2586L160 2586L160 2610L-60 2610Z',D.bl,.9]],D.bl,5.4);
    cel(g,'M62 2516C84 2536 106 2550 122 2562C100 2560 74 2544 60 2526Z','#8a7fa0',.75);pen(g,'M-20 2360C-24 2400 -24 2440 -28 2474',[.5,3.4,.5],'#6d6384');pen(g,'M-50 2372C-20 2380 20 2380 48 2370',[2,4,2],D.bl);g.restore()};
   const leg=(d,sh,fo)=>{bit(g,d,lin(g,0,1050,0,2360,'#4a4568','#38334f'),[[sh,D.t1,.85]],D.cl,5.4);fold(g,fo,D.t1,5)};
   // the one she isn't standing on
   g.save();g.translate(80,1100);g.rotate(-.035);g.translate(-80,-1100);boot(112,1);
   leg('M-6 1060C10 1300 32 1560 48 1760C56 1960 60 2160 62 2356C96 2368 132 2366 164 2352C172 2140 176 1930 172 1740C172 1500 166 1260 150 1060Z','M-6 1060L70 1060C80 1360 88 1600 92 1760C96 1960 96 2160 98 2370L50 2370L30 1700Z',['M62 1730C96 1746 132 1744 164 1728','M66 2250C94 2264 128 2262 158 2248','M72 2306C100 2316 130 2314 154 2302']);g.restore();
   boot(-92,-1);
   leg('M-158 1060C-176 1280 -172 1520 -160 1740C-156 1940 -150 2150 -144 2352C-110 2368 -76 2368 -40 2356C-28 2140 -22 1950 -18 1760C2 1540 18 1300 24 1060Z','M-60 1060L30 1060L0 1700L-36 2370L-80 2370C-74 2150 -66 1950 -62 1760C-54 1500 -50 1280 -60 1060Z',['M-150 1736C-116 1752 -72 1752 -34 1738','M-136 2250C-110 2264 -76 2264 -46 2252','M-24 1130C-10 1160 -4 1190 -4 1220'])}
  function jumper(g){
   bit(g,'M-120 500C-140 640 -136 760 -124 880C-140 960 -156 1040 -162 1130C-100 1156 90 1158 156 1128C150 1040 136 960 124 880C134 760 134 640 118 500Z',lin(g,0,480,0,1150,'#a54a66',D.n),[['M30 480C50 700 40 900 70 1160L180 1160L150 480Z',D.n1,.8],['M-170 1090L170 1090L170 1170L-170 1170Z',D.n1,.7],['M-140 480L140 480L140 660C60 700 -60 700 -140 650Z',D.n1,.55,10]],D.nl);
   for(let x=-138;x<150;x+=24)pen(g,`M${x} 1098L${x*1.01} 1140`,[1,3,1],D.nl,.6);
   fold(g,['M-70 840C-40 870 10 880 50 866','M-60 930C-30 950 20 954 60 940','M-40 700C-10 716 30 716 60 704'],D.nl,4);
   // rolled up under her chin
   bit(g,'M-58 402C-74 430 -80 470 -78 512C-40 548 40 548 76 512C78 470 74 430 58 402C30 428 -30 428 -58 402Z',lin(g,0,400,0,540,'#b3546f','#87364f'),[['M10 400L90 400L90 560L20 560Z',D.n1,.7],['M-70 398C-40 440 40 440 70 398L74 424C40 462 -40 462 -76 424Z',D.n1,.6]],D.nl,4.6);
   for(const x of [-52,-32,-10,12,34,54])pen(g,`M${x} 446C${x*1.06} 480 ${x*1.1} 506 ${x*1.12} 526`,[1,3,1],D.nl,.6)}
  function coat(g){const f=lin(g,0,460,0,1980,'#8c8cb4','#5c5b88');
   bit(g,'M-66 452C-130 470 -176 492 -192 540C-204 680 -196 800 -190 900C-206 1080 -236 1300 -256 1500C-276 1680 -296 1830 -312 1960C-250 1996 -180 1990 -124 1984C-110 1700 -112 1400 -104 1120C-96 940 -84 760 -40 560Z',f,[['M-104 1000L-150 1000C-160 1300 -170 1700 -176 2000L-110 2000Z',D.c1,.8],['M-196 900C-216 1200 -250 1600 -280 1980L-240 1990C-216 1600 -190 1200 -176 900Z',D.c1,.6]],D.cl,6.2);
   bit(g,'M64 452C124 470 164 492 178 540C190 680 184 800 180 900C196 1080 226 1300 246 1500C266 1680 286 1820 302 1946C246 1986 190 1984 136 1976C128 1700 124 1400 116 1120C108 940 88 760 44 560Z',f,[['M160 860C180 1200 200 1600 214 2000L320 2000L260 1300L190 800Z',D.c1,.85],['M116 1000L140 1000C150 1400 158 1700 164 2000L130 2000Z',D.c1,.7]],D.cl,6.2);
   fold(g,['M-206 1420C-220 1600 -232 1780 -240 1950','M-160 1560C-164 1700 -168 1840 -170 1960','M206 1420C224 1600 236 1780 246 1940','M164 1600C172 1740 178 1860 182 1950'],D.cl,5.4);
   // the belt's come undone
   bit(g,'M112 1000C124 1010 140 1010 150 1002C156 1120 166 1240 160 1350C148 1362 132 1362 122 1352C126 1240 116 1120 112 1000Z',D.c1,[['M138 990L170 990L170 1370L142 1370Z',D.c2,.7]],D.cl,4.4);
   pen(g,'M182 996C166 1008 140 1014 112 1010',[4,4.6,4],D.cl);pen(g,'M-192 996C-170 1008 -140 1012 -108 1008',[4,4.6,4],D.cl);
   for(const y of [1130,1290]){for(const [q,c] of [[13,D.cl],[9,'#c9975a']]){g.fillStyle=c;g.beginPath();g.ellipse(-128,y,q,q*1.1,0,0,7);g.fill()}}}
  function lapels(g){const f=lin(g,0,440,0,900,'#a3a3c8','#6e6d9a');
   bit(g,'M-60 424C-100 436 -140 462 -156 500C-172 550 -178 600 -176 640C-156 650 -136 652 -122 650C-132 668 -138 684 -140 698C-120 770 -96 850 -72 930C-54 800 -40 660 -34 548C-56 510 -66 470 -60 424Z',f,[['M-60 424C-70 500 -56 540 -60 600C-66 720 -72 820 -72 930L-20 900L-20 500Z',D.c1,.7]],D.cl,5);
   bit(g,'M58 424C96 436 132 462 146 500C160 550 166 600 164 640C146 650 128 652 114 650C124 668 130 684 132 698C116 770 98 850 80 930C62 800 46 660 38 548C58 510 66 470 58 424Z',f,[['M146 500C120 560 110 640 100 720C94 800 86 880 80 930L180 800L190 500Z',D.c1,.65]],D.cl,5);
   pen(g,'M-122 650C-106 640 -86 626 -66 606',[4.4,3.4,1],D.cl);pen(g,'M114 650C100 640 84 626 68 606',[4.4,3.4,1],D.cl)}
  function arms(g){const f=(a,b)=>lin(g,0,a,0,b,'#9191ba','#605f8d');
   // one hand in her pocket
   bit(g,'M-178 506C-220 530 -238 600 -250 690C-268 780 -300 860 -296 930C-290 1010 -262 1080 -232 1142C-204 1150 -176 1142 -158 1128C-164 1060 -176 990 -186 930C-176 860 -168 780 -166 700Z',f(500,1140),[['M-166 640C-190 760 -210 850 -214 930C-206 1010 -190 1080 -180 1150L-140 1150L-150 640Z',D.c1,.8]],D.cl,6);
   fold(g,['M-290 900C-262 914 -230 912 -204 896','M-294 950C-268 956 -240 950 -220 936','M-240 720C-226 740 -210 750 -192 752'],D.cl,5);
   bit(g,'M-250 1112C-214 1122 -170 1112 -134 1090L-130 1124C-168 1150 -214 1158 -252 1148Z',D.c,[['M-260 1134L-120 1108L-120 1170L-260 1170Z',D.c1,.9]],D.cl,4.8);
   // and a cup of something in the other. it went cold an hour ago
   bit(g,'M-62 706C-60 760 -58 810 -50 850C-30 866 24 866 44 850C52 810 54 760 56 706Z',lin(g,-60,0,56,0,'#fbf5ee','#d9cbc6'),[['M10 700L70 700L60 870L18 870Z','#b9a7ae',.7]],'#4b3a4a',5);
   bit(g,'M-62 706C-40 692 34 692 56 706C40 722 -44 722 -62 706Z','#5a3a34',[],'#4b3a4a',4.6);
   pen(g,'M-60 736C-92 728 -104 756 -96 784C-90 806 -72 814 -54 808',[6,8,6],'#4b3a4a');pen(g,'M-60 738C-88 732 -98 756 -91 782C-86 800 -70 808 -55 804',[2,4,2],'#efe4dd');
   const H='M112 742C84 732 40 734 14 744C-2 750 -2 768 12 770C-4 774 -6 794 8 798C-6 804 -4 822 10 826C2 834 8 848 22 848C54 856 90 854 118 842Z';
   shape(g,H,K.sk,g=>{cel(g,'M70 720L130 720L130 870L84 870C96 820 92 770 70 720Z',K.s1);glow(g,10,790,20,60,'240,130,130',.28)});pen(g,H,[3,4,4,4,4,4,4,3],K.sl);
   for(const d of ['M12 770C34 768 54 770 72 774','M8 798C32 796 54 798 72 800','M10 826C32 824 52 826 68 826'])pen(g,d,[3.4,3,.5],K.sl);
   bit(g,'M166 506C206 530 222 600 236 680C252 760 288 820 286 880C280 940 236 948 190 920C160 902 130 880 104 862C96 822 98 776 110 734C136 744 160 756 180 766C168 700 160 640 154 590Z',f(500,930),[['M100 836C150 860 210 900 290 890L280 960L90 900Z',D.c1,.85],['M180 766C200 780 220 780 236 770C214 720 196 660 188 600L150 560Z',D.c1,.6]],D.cl,6);
   fold(g,['M180 766C206 786 234 788 258 776','M280 850C252 866 220 862 196 846','M236 700C232 726 222 744 206 756'],D.cl,5);
   bit(g,'M106 730C94 772 92 822 102 866C112 872 122 874 130 874C120 826 122 780 134 738C126 734 116 730 106 730Z',D.n,[['M90 820L140 820L140 880L90 880Z',D.n1,.8]],D.nl,4);
   g.save();g.filter='blur(3px)';for(const d of ['M-20 684C-36 660 -8 646 -18 616','M18 680C2 654 32 636 20 600'])pen(g,d,[1,8,1],'#ffffff',.4);g.restore()}
  const TL=g=>{g.translate(-4,452);g.rotate(-.085);g.translate(4,-400)};
  const body=g=>{inside(g);legs(g);neck(g);jumper(g);coat(g);lapels(g);arms(g)};
  const all=(g,s)=>{back(g);neck(g);body(g);g.save();TL(g);cap(g);head(g,s);fringe(g);sides(g);g.restore()};
  return {pen,lin,shape,cel,glow,bit,fold,lump,back,body,cap,head,fringe,sides,TL,K}})();
const ZZ=3,S0=560/2690;
// each bit of somebody painted once. B: x y w h, with their feet at 0
const mk=(mid,L)=>{const P={};for(const n in L){const [B,f]=L[n];P[n]={B,c:null,p(){const c=P5FX.mk(Math.ceil(B[2]*ZZ),Math.ceil(B[3]*ZZ)),g=c.getContext('2d');g.lineCap=g.lineJoin='round';g.scale(ZZ,ZZ);g.translate(-B[0],-B[1]);g.scale(S0,S0);g.translate(-mid,-2602);f(g);this.c=c;return c}}}return P};
const put=(g,P,sk=0,pw=2)=>{const c=P.c||P.p(),B=P.B;if(!sk){g.drawImage(c,...B);return}const N=20,h=B[3]/N;for(let i=0;i<N;i++){const v=i/(N-1);g.drawImage(c,0,i*h*ZZ,c.width,h*ZZ+1,B[0]+sk*Math.pow(v,pw),B[1]+i*h,B[2],h+.5)}};
const HB=[-64,-580,128,170];
const LU=mk(-10,{back:[[-98,-545,196,266],g=>Q.back(g)],body:[[-80,-470,160,474],g=>Q.body(g)],head:[HB,g=>{Q.TL(g);Q.cap(g);Q.head(g,0);Q.fringe(g)}],shut:[HB,g=>{Q.TL(g);Q.cap(g);Q.head(g,1);Q.fringe(g)}],sides:[HB,g=>{Q.TL(g);Q.sides(g)}]});
const ALL={t_lull:LU},stand=(P,k)=>(g,t)=>{g.imageSmoothingQuality='high';const s=Math.sin(t*.026+k)*3,b=Math.sin(t*.034+k),bl=(t+k*97)%250<6;put(g,P.back,s*1.6);put(g,P.body);g.save();g.translate(0,b);put(g,bl?P.shut:P.head);put(g,P.sides,s*.8,3);g.restore()};
SC5.FACE.WH.t_lull[0]=stand(LU,1);SC5.FACE.WH.t_lull[1]=.205;SC5.AN2={Q,mk,stand,ALL};
// out from in front of her own stall, with the dark behind her so she stands out of it
{const F=SC5.FACE,s0=F.stand;F.stand=function(g,id,x,y,...r){if(ALL[id]){if(id==='t_lull')x-=44;g.save();g.translate(x,y-58);g.scale(.52,1);const m=g.createRadialGradient(0,0,10,0,0,84);m.addColorStop(0,'rgba(8,3,18,.62)');m.addColorStop(.6,'rgba(8,3,18,.4)');m.addColorStop(1,'rgba(8,3,18,0)');g.fillStyle=m;g.fillRect(-84,-84,168,142);g.restore()}s0.call(this,g,id,x,y,...r)}}
{const l0=live;live=function(...q){const r=l0(...q);if(S&&SC5.world()&&S.t%8===0&&!SC5.L.on()&&S.p)o:for(const id in ALL)if(SC5.H.PPL.some(p=>p.id===id&&Math.abs(p.X-S.p.x)<3400))for(const n in ALL[id])if(!ALL[id][n].c){ALL[id][n].p();break o}return r}}
}
