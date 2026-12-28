// ================= five rooms nobody was meant to open =================
// ---- what he gets for all of it: a coat that is one line. slim, black, and shut with a single seam
{const F=P5Rig.FITS,{pend}=P5Rig,INK='#07060d',P=(g,c,p)=>P5(g,c,p),S=(g,c,w,p)=>L5(g,c,w,p),
 // a tail like a blade, off the hip
 tail=(g,key,x,y,l,w,o,c,hi)=>{const p=pend(key,x,y,l,5,o),A=[],B=[];for(let i=0;i<5;i++){const q=p[Math.min(4,i+1)],r=p[Math.max(0,i-1)],dx=q[0]-r[0],dy=q[1]-r[1],m=Math.hypot(dx,dy)||1,k=w*[1,1.08,.86,.5,0][i];A.push([p[i][0]-dy/m*k,p[i][1]+dx/m*k]);B.unshift([p[i][0]+dy/m*k,p[i][1]-dx/m*k])}const a=A.map(q=>q),out=(e)=>[...A.map((q,i)=>[q[0]-e*(i<4?1:0),q[1]+(i===4?e*1.6:0)]),...B.map((q,i)=>[q[0]+e*(i>0?1:0),q[1]+(i===0?e*1.6:0)])];P(g,INK,out(1.1));P(g,c,[...A,...B]);S(g,hi,.9,B.slice(1).reverse().map((q,i)=>[q[0]-.7,q[1]]))},
 mk=(id,name,how,L0,L1,red,up)=>{F[id]={name,how,shirt:'#12131d',cols:F.raincoat.cols,body:[0,360,25,8.6,5,.9],
  flat:{coat:'#1b1d2b',shade:'#0e0f18',inner:red,trim:'#1b1d2b',sleeve:'#1b1d2b',arm:.98,cuff:7.6,leg:'#12131d',len:.98,flare:6.2,shoe:'#0e0f18',boot:1,sole:L0,shirt:'#12131d',glove:'#0e0f18',wristc:L0,scarf:up?[L0,L1,'#fff']:['#c4182e','#7a0c1c','#ff8a94'],
   legd:(g,L)=>{S(g,L0,.9,[[L*.12,3],[L*.94,2.4]])},
   under:0,
   over:(g,t)=>{const u=up?.75+.25*Math.sin(t*.07):1;
    tail(g,'hrA',-5,20,31,2.7,{heavy:.7,drag:.9},'#1b1d2b','#3a3e58');tail(g,'hrB',-1.6,22,24,2.2,{heavy:.8,drag:.88},'#161724','#3a3e58');
    // the collar, up, and sharp
    P(g,INK,[[-6.8,3.6],[-8.6,-7.6],[-2,-2.6],[1.4,1.4],[4.6,-2.8],[9.8,-7],[8.6,3.6],[1.6,7]]);P(g,'#23263a',[[-5.8,2.8],[-7.2,-5.4],[-1.6,-1],[1.2,3.4],[.8,5.4]]);P(g,'#2e324a',[[1.8,5.4],[1.6,3],[5,-1.2],[8.6,-5],[7.6,2.8]]);
    if(up){g.save();g.globalAlpha*=.34*u;S(g,L0,6,[[1.4,5],[3.4,14],[1.8,25]]);g.restore()}
    S(g,L0,up?1.9:1.5,[[1.4,5],[3.2,13],[1.8,26]])},
   // for as long as it lasts he is only the line
   dash5:(g,b,D,t)=>{const f=b.f,s=b.s,x=b.x,y=b.y-40*s;if(t<1.2||t>11.4){D();return}const k=Math.sin(Math.min(1,(t-1)/10)*Math.PI),l=(64+44*k)*s,h=(up?6.4:4.6)*k*s,a=[x+f*34*s,y-13*s],z=[x+f*34*s-f*l*1.5,y+17*s];g.save();
    const m=[(a[0]+z[0])/2,(a[1]+z[1])/2],sh=(e)=>[[a[0]+f*e*4,a[1]-e*1.2],[m[0]+f*e*.4,m[1]-h-e],[z[0]-f*e*5,z[1]+e*1.4],[m[0]-f*e*.4,m[1]+h*.6+e]];
    g.globalAlpha=.9;P(g,red,sh(4.6*s));g.globalAlpha=1;P(g,INK,sh(3*s));P(g,L0,sh(0));if(up)P(g,'#fff',[[a[0],a[1]],[m[0],m[1]-h*.4],[z[0],z[1]],[m[0],m[1]+h*.2]]);
    for(let i=0;i<4;i++){const q=(t*.12+i*.27)%1,X=lerpn(a[0],z[0],q),Y=lerpn(a[1],z[1],q);g.globalAlpha=(1-q)*.9;S(g,i%2?L0:red,1.7*s,[[X,Y+(i%2?9:-9)*s],[X-f*15*s,Y+(i%2?12:-5)*s]])}g.globalAlpha=1;
    // the ring gets there first
    const H=[a[0]+f*2*s,a[1]-1*s];for(const [c,w] of [[INK,9],['#ffc21a',5.2]]){g.strokeStyle=c;g.lineWidth=w*s;g.beginPath();g.ellipse(H[0],H[1],7.4*s,11*s,f*-.18,0,TAU);g.stroke()}g.restore()}}}};
 mk('h_cut','One Clean Line','Four rooms nobody was meant to open','#f3ead8','#b9ad97','#b3122a',0);
 mk('h_cut2','The Line, Open','All five rooms','#ffe08a','#d99a2c','#ff5a3c',1)}
// ---- two things to tie on the end of the scarf
const HRW={
 metro:q=>{const P=(c,p)=>P5(q,c,p),L=(c,w,p)=>L5(q,c,w,p);L('#4a4f5c',9,[[30,0],[118,0]]);L('#eef2f8',4.6,[[32,-1],[118,-1]]);P('#c9d2dc',[[110,-7],[136,0],[110,7]]);P('#fff',[[112,-5],[130,-.6],[112,-.6]]);
  P('#5b2f22',[[-6,-22],[46,-8],[46,8],[-6,22]]);P('#9a5638',[[-2,-17],[42,-5.4],[42,5.4],[-2,17]]);P('#c27a50',[[-2,-17],[42,-5.4],[42,-1.6],[-2,-6]]);P('#f3ead8',[[4,-8],[36,-3],[36,3],[4,8]]);for(let i=0;i<6;i++)L('#5b2f22',1.4,[[8+i*5,-4.6+i*.4],[8+i*5,-1+i*.1]]);L('#c4182e',2,[[4,0],[37,0]]);P('#5b2f22',[[-12,-25],[-4,-25],[-4,25],[-12,25]]);P('#d9a24a',[[-10,-22],[-6,-22],[-6,22],[-10,22]]);
  P('#7a4c12',[[72,-13],[92,-10],[92,10],[72,13]]);P('#e2b04a',[[74.4,-10.4],[89.6,-8],[89.6,8],[74.4,10.4]]);P('#ffe7a6',[[74.4,-10.4],[89.6,-8],[89.6,-3.6],[74.4,-5]])},
 cradle:q=>{const L=(c,w,p)=>L5(q,c,w,p),cx=62,pt=i=>{const a=i/7*TAU-.2;return [cx+Math.cos(a)*41,Math.sin(a)*41]};L('#6b4a30',9,[[-4,0],[22,0]]);L('#c98f5a',4,[[-3,-1.2],[20,-1.2]]);for(const [c,w] of [['#6b4a30',12],['#c98f5a',7],['#f0c890',2.2]]){q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.arc(cx,0,43,0,TAU);q.stroke()}
  for(const [c,w] of [['#5c0a18',4.4],['#ff3a4e',2.4]])for(let i=0;i<7;i++){L(c,w,[pt(i),pt(i+3)])}for(let i=0;i<7;i++){const a=i/7*TAU-.2,p=pt(i);L('#5a6476',4,[[cx+Math.cos(a)*36,Math.sin(a)*36],[cx+Math.cos(a)*62,Math.sin(a)*62]]);L('#eef3fa',2,[[cx+Math.cos(a)*36,Math.sin(a)*36],[cx+Math.cos(a)*60,Math.sin(a)*60]]);E5(q,'#5c0a18',p[0],p[1],5.4);E5(q,'#ffd84a',p[0],p[1],3.6)}}};
const hrArt=k=>{if(WPA[k])return WPA[k];const c=document.createElement('canvas');c.width=c.height=800;const g=c.getContext('2d');g.setTransform(2.5,0,0,2.5,400,400);K.inked(g,q=>HRW[k](q),0,0,1,{R:140,rim:'#fff'});return WPA[k]=c};
P5Rig.hrArt=hrArt;
// ---- the rooms. nothing mends in there, nobody leaves until it's quiet, and every one has a rule
const HR5={1:{n:'Lights Out',w:'You can only see by what you hit',pz:['c','The Unlit Match'],c:'#ffd98a'},2:{n:'On the Beat',w:'It comes down on four. Don’t be where it’s lit',pz:['w','metro'],c:'#ff9a5a'},3:{n:'Cross Stitch',w:'Jump the red ones. Dash through the white ones',pz:['w','cradle'],c:'#ff5a6e'},4:{n:'Don’t Stop',w:'Keep hitting, or you’ll freeze where you stand',pz:['c','Don’t Stop'],c:'#a8dcff'},5:{n:'All of It',w:'Everything the other four had. And then all of it at once',pz:['f','h_cut2'],c:'#ffe08a'},6:{n:'Endless',w:'',c:'#ff8a9a'}},
 hrDone=(n,sv=S.sv)=>!!(sv.got&&sv.got['hard_'+n]),hrN=(sv=S.sv)=>[1,2,3,4,5].filter(n=>hrDone(n,sv)).length,hrA=n=>W5.HARD.find(a=>a.hr===n),
 hrOpen=n=>S.sv.ms&&S.sv.ms.c>=2&&(n<5||hrN()>=4),hrT=()=>N5.on&&N5.time?Math.floor(N5.time()/16.667):S.hr?S.hr.t:S.t,
 // which rules are on. the last room changes its mind every wave
 hrOn=k=>{const q=S&&S.hr,r=S&&S.ar;if(!q||!r||r.a.hr!==q.n)return false;if(r.a.tw)return r.a.tw.includes(k);if(q.n<5)return q.n===k;const i=Math.max(0,r.i);return [[2],[3],[1],[4],[2,3],[1,4],[1,2,4]][Math.min(6,i)].includes(k)};
CHB.push(['The Unlit Match','Anybody who hasn’t noticed you yet gets hurt three times as much'],['Don’t Stop','Every hit makes the next one harder, up to half again, until somebody hits you']);
Object.assign(WEP,{metro:{n:'The Metronome',by:'It was still going when you got there',d:'It ticks. Hit on the tick and it hurts twice as much. Four in a row and everything round you gets it.',b:[4,3,3],ok:s=>hrDone(2,s),sp:1,dm:.86,r:1.02,len:1,kx:.8,c:'#e2b04a'},
 cradle:{n:'The Cat’s Cradle',by:'Somebody left it half finished',d:'Every hit leaves a pin with the thread still on it. The last hit of a combo pulls the whole lot shut.',b:[4,4,4],ok:s=>hrDone(3,s),sp:.96,dm:.72,r:1.04,len:1.05,kx:.5,c:'#ff5a6e'}});WK.push('metro','cradle');
const wart5h=wart;wart=k=>HRW[k]?hrArt(k):wart5h(k);
// ---- the way in, and out
function hrIn(o){const n=o.who,a=hrA(n);snd('tear',{v:1,r:.5});snd('heavy',{v:.6});S.hr={n,t:0,ox:o.x,oy:o.y,c:0,lit:0,sm:{}};S.en=[];S.pr=[];S.mbp=[];S.gone=[];go5(a.x+84,a.f-2);S.p.f=1;S.p.mend=0;S.title=null;if(hrDone(n))return;note(HR5[n].n,'Nothing mends in here');S.note.long=1;saveGame()}
function hrOut(){const q=S.hr;if(!q)return;S.hr=null;snd('cloth',{v:.8});S.pr=[];spawn();go5(q.ox,q.oy-2)}
function hrAsk(o){const n=o.who,dn=hrDone(n);if(o.k==='hrx')return S.ar||S.talk?null:{x:o.x,y:o.y-170,l:'Back out',go:hrOut};return {x:o.x,y:o.y-206,l:!hrOpen(n)?'Shut tight':dn?'It’s quiet in there now':'Go in   ('+HR5[n].n+')',go:()=>{if(!hrOpen(n)){snd('knock',{v:.6});if(n===5&&S.sv.ms&&S.sv.ms.c>=2)note('Four more like this one','You’ve been in '+hrN()+' of them');else note('It won’t open','Not yet');return}if(!dn)hrIn(o)}}}
function hrEnd(n){const sv=S.sv,p=S.p,q=HR5[n].pz;if(S.hrw===n)return;S.hrw=n;sv.got['hard_'+n]=1;S.white=9;S.stop=16;snd('boom',{v:1,r:.6});snd('gong',{v:.8});snd('chimes',{v:.8});punch(12,24);ring(p.x,p.y-50,'#fff',320);ring(p.x,p.y-50,HR5[n].c,220);p.hp=sv.max;p.b.heal();S.pr=[];dropInk(p.x,p.y-90,40+n*8);
 const give=(a,b)=>{if(!S.note){note(a,b);S.note.long=1}else (S.noteQ||(S.noteQ=[])).push([30,()=>{note(a,b);S.note.long=1}])};S.note=null;
 if(q[0]==='c'){if(!sv.ch.includes(q[1]))sv.ch.push(q[1]);if(sv.eq.length<sv.slots&&!sv.eq.includes(q[1]))sv.eq.push(q[1]);give(q[1],CHX(q[1])[1])}
 else if(q[0]==='w'){if(!(sv.wpn||(sv.wpn=[])).includes(q[1]))sv.wpn.push(q[1]);give(WEP[q[1]].n,'New. Tie it on at any branch')}
 if(n<5&&hrN()>=4&&!sv.fits.includes('h_cut')){sv.fits.push('h_cut');give('One Clean Line','New outfit. And the last door’s open');}
 if(n===5){if(!sv.fits.includes('h_cut2'))sv.fits.push('h_cut2');give('The Line, Open','New outfit. That was all of them')}
 saveGame()}
for(const a of W5.HARD)a.end=()=>hrEnd(a.hr);
// ---- the hammers. eight lanes, four beats
const HB5=30,hrBar=()=>{const t=hrT(),b=Math.floor(t/(HB5*4)),k=t%(HB5*4),h=Math.floor(W5.hash(b,S.hr.n,77)*8),m=S.ar&&S.ar.i>=2?4:3;return {b,k,L:[h,(h+3)%8,(h+5)%8,(h+6)%8].slice(0,m)}},
 HV5=108,hrPosts=()=>{const t=hrT(),k=Math.floor(t/HV5),a=S.ar.a,o=[];for(let j=0;j<4;j++){const i=k-j,u=t-i*HV5,s=W5.hash(i,5,S.hr.n)<.5?-1:1,tl=W5.hash(i,9,3)<.38;const x=s>0?a.x+u*5.6-40:a.x+a.w-u*5.6+40;if(x>a.x-60&&x<a.x+a.w+60)o.push({i,x,s,tl,u})}return o};
function hrTick(){const p=S.p,q=S.hr;if(!q)return;const a=q.n>5?q.a:hrA(q.n);q.t++;if(q.n>5){edTick(q);if(S.hr!==q)return}q.dk=lerpn(q.dk||0,hrOn(1)?1:0,.06);if(q.n<6)p.mend=0;if(S.gd&&!q.gd)q.gd=1;p.x=clamp(p.x,a.x+14,a.x+a.w-14);if(p.y>a.f+400||p.y<a.y-300){p.x=a.x+90;p.y=a.f-2;p.vy=0}
 if(q.lit>0)q.lit--;const r=S.ar;if(!r||r.a.hr!==q.n){q.c=0;return}
 if(!q.ann&&q.n<6){q.ann=1;S.note=null;note(HR5[q.n].n,HR5[q.n].w);S.note.long=1;q.wv=-1}
 if(r.i!==q.wv){q.wv=r.i;if(r.i>=0){snd('bell',{v:.5,r:.6+r.i*.08});if(q.n===5){const w=[2,3,1,4].filter(k=>hrOn(k));S.note=null;note(w.map(k=>HR5[k].n).join(', and '),w.length>1?'Together':HR5[w[0]].w)}}
  for(const e of S.en)if(e.on!==false&&!e.hrh){e.hrh=1;if(q.n>5){edFoe(e);continue}if(!e.el&&(!e.n5||!N5.on||e.n5.ow===N5.me)){e.hp*=1.7;e.max*=1.7}}}
 const me=!r.n5||r.n5.ow===N5.me;
 if(hrOn(2)){const B=hrBar(),lw=a.w/8;if(B.k%HB5===0&&B.k<HB5*3)snd('wood',{v:.75,r:1+B.k/HB5*.16});if(B.k===HB5*3){snd('boom',{v:.95,r:.8});snd('clang',{v:.6,r:.6});punch(9,13);for(const l of B.L){const x=a.x+(l+.5)*lw;puff(x-lw*.4,a.f,9,['#ffb070','#c9b59a','#6a4a3a'],7,{vx:-5,vy:-3});puff(x+lw*.4,a.f,9,['#ffb070','#c9b59a','#6a4a3a'],7,{vx:5,vy:-3});if(me)for(const e of S.en)if(e.on&&e.hp>0&&Math.abs(e.x-x)<lw*.46)hitFoe(e,3,0,8,'press5')}}
  if(B.k>=HB5*3&&B.k<HB5*3+9&&B.L.some(l=>Math.abs(p.x-(a.x+(l+.5)*lw))<lw*.5-7))hurt(2,sg(p.x-(a.x+(B.L.find(l=>Math.abs(p.x-(a.x+(l+.5)*lw))<lw*.5)+.5)*lw)||1)*9)}
 if(hrOn(3))for(const o of hrPosts()){if(o.u===2)snd(o.tl?'glass':'whip',{v:.5,r:o.tl?1.5:.8});if(Math.abs(p.x-o.x)<17&&!(o.tl&&p.dash>0)&&(o.tl||p.y>a.f-52))hurt(1,o.s*8)}
 if(hrOn(4)){q.c=Math.min(1,q.c+1/(q.n===5?300:250));if(q.c>.7&&q.t%34===0)snd('knock',{v:.7,r:.7});if(q.c>=1){q.c=.5;hurt(1,0,true);snd('glass',{v:1,r:.7});puff(p.x,p.y-46,26,['#fff','#bfe8f4'],6);p.stun=Math.max(p.stun||0,18)}}else q.c=Math.max(0,q.c-.01)}
const hitFoe5h=hitFoe;hitFoe=function(e,d,kx,ku,kind){if(S){const q=S.hr,my=kind!=='press5'&&kind!=='moth5';if(q&&my){q.lit=16;q.c=Math.max(0,q.c-(d>.4?.17:.05))}if(has('The Unlit Match')&&e.st==='idle'&&!e.boss&&!(e.stun>0)&&my){d*=3;ring(e.x,e.y-e.h*.5,'#ffd98a',70)}if(has('Don’t Stop')&&my){if(S.t-(S.dsT||0)>260)S.dsN=0;S.dsT=S.t;S.dsN=Math.min(12,(S.dsN||0)+1);d*=1+S.dsN*.042}}return hitFoe5h(e,d,kx,ku,kind)};
const hurt5h=hurt;hurt=function(...a){const h=S&&S.p.hp,r=hurt5h(...a);if(S&&S.p.hp<h)S.dsN=0;return r};
// ---- the metronome, and the cat's cradle
const MT5=36,mtOff=()=>{const k=S.t%MT5;return Math.min(k,MT5-k)};
const wHit5h=wHit;wHit=function(e,a){wHit5h(e,a);const k=a.m.wp,p=S.p;if(k==='metro'){if(a.mt5==null){a.mt5=mtOff()<=7?1:0;S.mtN=a.mt5?(S.mtN||0)+1:0;if(a.mt5){snd('bell',{v:.55,r:1+S.mtN*.12});ring(p.x+p.f*40,p.y-46,'#ffe7a6',60+S.mtN*16);if(e.boss)S.stop=Math.max(S.stop,4);if(S.mtN>=4){S.mtN=0;S.white=3;snd('gong',{v:.8,r:1.2});snd('boom',{v:.7,r:1.1});punch(e.boss?9:0,14);for(const r of [90,160,230])ring(p.x,p.y-46,r%2?'#fff':'#e2b04a',r);near10(p.x,p.y-46,210,o=>hitFoe(o,3.6,sg(o.x-p.x||1)*9,7,'beat5'))}}else snd('wood',{v:.4,r:.7})}if(a.mt5&&e.hp>0)hitFoe(e,a.m.d*1.05,p.f*2,0,'beat5')}
 if(k==='cradle'){const L=S.crd||(S.crd=[]);L.push({x:e.x+R(-14,14),y:e.y-e.h*R(.35,.75),t:0});if(L.length>7)L.shift();snd('glass',{v:.35,r:1.5+L.length*.08,x:e.x,y:e.y});S.crT=110;if(a.m.d*1>=1.6||/lash4|beat|crack/.test(p.atk&&p.atk.n||''))S.crG=8}};
function hrWeap(){const p=S.p;if(wepOf()==='metro'&&S.t%MT5===0&&!S.talk&&!S.seq&&(p.atk||S.en.some(e=>e.on&&e.hp>0&&Math.abs(e.x-p.x)<420&&Math.abs(e.y-p.y)<220)))snd('tick',{v:.6,r:(S.t/MT5|0)%4?1.1:1.5});
 const L=S.crd;if(!L||!L.length)return;for(const q of L)q.t++;if(S.crP){const c=S.crP;c.t++;for(const q of L){q.x=lerpn(q.x,c.x,.34);q.y=lerpn(q.y,c.y,.34)}for(const e of c.e)if(e.hp>0&&!e.boss&&!(FT[e.k]||{}).heavy&&!solidAt(lerpn(e.x,c.x,.2),e.y-20))e.x=lerpn(e.x,c.x,.2);if(c.t===8){for(const e of c.e)if(e.hp>0&&e.on)hitFoe(e,1.1+c.n*.62,sg(c.x-e.x||1)*3,6,'sew5');punch(8,12);S.stop=Math.max(S.stop,8);S.white=2;ring(c.x,c.y,'#fff',120);ring(c.x,c.y,'#ff5a6e',80);snd('tear',{v:.9,r:1.3});snd('hard',{v:.8})}if(c.t>13){S.crd=[];S.crP=null}return}
 if(S.t%22===0&&L.length>1)for(const e of see10())if(L.some((q,i)=>i&&(()=>{const o=L[i-1],dx=q.x-o.x,dy=q.y-o.y,m=dx*dx+dy*dy||1,u=clamp(((e.x-o.x)*dx+(e.y-e.h*.5-o.y)*dy)/m,0,1);return Math.hypot(o.x+dx*u-e.x,o.y+dy*u-(e.y-e.h*.5))<e.w+16})()))hitFoe(e,.35,0,0,'moth5');
 if(S.crG>0&&--S.crG===0&&L.length>1){const x=L.reduce((s,q)=>s+q.x,0)/L.length,y=L.reduce((s,q)=>s+q.y,0)/L.length;S.crP={x,y,t:0,n:L.length,e:see10().filter(e=>L.some(q=>Math.hypot(q.x-e.x,q.y-(e.y-e.h*.5))<e.w+80))};snd('whoosh',{v:.7,r:1.5});return}
 if(--S.crT<=0)S.crd=[]}
const wTick5h=wTick;wTick=function(){wTick5h();if(!S)return;hrTick();if(S)hrWeap()};
// if a room gets him, he's put down outside its door, not at the other end of the world
let HRD=0;
// ---- what it all looks like
function hrDoor(o,L,sx,sy,z){const g=ctx,t=S.t,n=o.who,out=o.k==='hrx',dn=hrDone(n),op=out||hrOpen(n),near=Math.hypot(o.x-S.p.x,o.y-S.p.y)<130,b=dn&&!out?.12:op?.62+.38*Math.sin(t*.05+n):.22,c=HR5[n].c;g.save();g.translate(o.x,o.y);const sh=e=>[[-46-e,4],[-46-e,-150-e],[-30,-172-e*1.3],[30,-172-e*1.3],[46+e,-150-e],[46+e,4]];
 P5(g,INK,sh(8));P5(g,'#3b3f57',sh(4));P5(g,'#0c0b14',sh(0));P5(g,'#171726',[[-38,4],[-38,-144],[-26,-160],[-4,-160],[-4,4]]);P5(g,'#12111d',[[4,4],[4,-160],[26,-160],[38,-144],[38,4]]);
 for(const s of [-1,1])for(const y of [-28,-78,-128])L5(g,'#2b2d42',5,[[s*34,y],[s*10,y]]);
 g.globalAlpha=b*.35;P5(g,c,[[-9,4],[-5,-158],[5,-158],[9,4]]);g.globalAlpha=b;L5(g,c,near&&op?6:3.6,[[0,3],[0,-160]]);g.globalAlpha=1;
 if(!out){if(!op)for(let i=0;i<5;i++){L5(g,INK,8,[[-17,-22-i*28],[17,-30-i*28]]);L5(g,'#a3123b',4,[[-17,-22-i*28],[17,-30-i*28]])}
  // one mark for each of the five, and which one this is
  for(let i=1;i<6;i++){const x=(i-3)*15,h=hrDone(i);E5(g,INK,x,-187,6);E5(g,h?HR5[i].c:'#4a4d68',x,-187,i===n?4.8:3.4)}}
 g.restore();L.push([sx(o.x),sy(o.y-80),(near?260:170)*z*.7,c,b*.8])}
function hrBack(L,sx,sy,z){const q=S.hr;if(!q||q.n>5&&!S.ar)return;const g=ctx,a=q.n>5?S.ar.a:hrA(q.n),t=S.t,c=HR5[q.n].c,m=a.x+a.w/2,n=a.waves.length,r=S.ar&&S.ar.a.hr===q.n?S.ar:null,i=q.n<6&&hrDone(q.n)?n:r?Math.max(0,r.i):0;
 // the seam at the back. one stitch goes for every lot of them
 g.save();g.translate(m,a.f-170);g.globalAlpha=.8;const H=380;g.globalAlpha=.8;const ln=(w,e,k)=>{g.fillStyle=k;g.beginPath();g.moveTo(0,-H-e);g.quadraticCurveTo(-w,-H*.45,0,24+e);g.quadraticCurveTo(w,-H*.45,0,-H-e);g.fill()},W9=16+i*15;ln(W9*2+12,14,'#07060d');{const G=g.createLinearGradient(-W9,0,W9,0);G.addColorStop(0,'rgba(0,0,0,.2)');G.addColorStop(.5,c);G.addColorStop(1,'rgba(0,0,0,.2)');ln(W9*2,0,'#120d18');g.globalAlpha=.5+.15*Math.sin(t*.05);ln(W9*1.7,-12,G);ln(W9*.5,-40,'#fff')}g.globalAlpha=1;
 for(let k=0;k<n;k++){const y=-34-k*(H-80)/n,w=54+i*8;if(k<i){for(const s of [-1,1]){L5(g,'#07060d',9,[[s*w,y],[s*(w*.7),y+16,s*(w*.66+Math.sin(t*.05+k)*5),y+40]]);L5(g,'#8a1530',5,[[s*w,y],[s*(w*.7),y+16,s*(w*.66+Math.sin(t*.05+k)*5),y+40]])}}else{L5(g,'#07060d',12,[[-w,y+9],[0,y-3,w,y-9]]);L5(g,'#c4182e',7,[[-w,y+9],[0,y-3,w,y-9]]);L5(g,'#ff7a88',2,[[-w,y+7],[0,y-5,w,y-11]])}}g.restore();L.push([sx(m),sy(a.f-250),520*z*.7,c,.34+i*.06]);
 if(!r)return;
 if(hrOn(2)){const B=hrBar(),lw=a.w/8,u=B.k/HB5;for(const l of B.L){const x=a.x+(l+.5)*lw,k=u<3?.18+.2*Math.floor(u)+.12*(1-u%1):0;if(k){g.globalAlpha=k;const G=g.createLinearGradient(0,a.f-330,0,a.f);G.addColorStop(0,'rgba(255,90,40,0)');G.addColorStop(1,'#ff5a28');g.fillStyle=G;g.fillRect(x-lw/2+5,a.f-330,lw-10,330);g.globalAlpha=Math.min(1,k*2);P5(g,'#ffd0a0',[[x-lw/2+5,a.f-5],[x+lw/2-5,a.f-5],[x+lw/2-5,a.f+3],[x-lw/2+5,a.f+3]]);g.globalAlpha=1}}}}
function hrFront(L,sx,sy,z){const q=S.hr,g=ctx,t=S.t,p=S.p;
 if(S.crd&&S.crd.length&&wepOf()==='cradle'){const C=S.crd;for(const [c,w] of [[INK,6.5],['#ff3a4e',3.2],['#ffc0c8',1]])for(let i=1;i<C.length;i++){L5(g,c,w,[[C[i-1].x,C[i-1].y],[C[i].x,C[i].y]]);if(i>1&&S.crP)L5(g,c,w*.8,[[C[i-2].x,C[i-2].y],[C[i].x,C[i].y]])}for(const o of C){E5(g,INK,o.x,o.y,7.4);E5(g,'#ffd84a',o.x,o.y,5);E5(g,'#fff6c8',o.x-1.4,o.y-1.6,1.7)}}
 if(wepOf()==='metro'&&p.atk){const k=S.t%MT5/MT5,a=Math.sin((S.t/MT5)*Math.PI)*.6;g.save();g.translate(p.x,p.y-112);g.globalAlpha=.9;L5(g,INK,6,[[0,12],[Math.sin(a)*22,12-Math.cos(a)*22]]);L5(g,'#ffe7a6',3,[[0,12],[Math.sin(a)*22,12-Math.cos(a)*22]]);for(let i=0;i<4;i++)E5(g,i<(S.mtN||0)?'#ffe08a':'#4b4256',(i-1.5)*10,22,3.2);g.restore()}
 if(!q)return;const a=q.n>5?q.a:hrA(q.n),r=S.ar&&S.ar.a.hr===q.n;if(!r)return;
 if(hrOn(2)){const B=hrBar(),lw=a.w/8,k=B.k;for(let l=0;l<8;l++){const on=B.L.includes(l),x=a.x+(l+.5)*lw,top=a.y-6,up=a.y+44;let y=up;if(on){if(k<HB5*3)y=up+Math.min(1,k/20)*26+(k>HB5*2?Math.sin(k*1.6)*4:0)-(k>HB5*3-7?26:0);else{const v=k-HB5*3;y=v<3?lerpn(up,a.f,(v+1)/3):v<12?a.f:lerpn(a.f,up,Math.min(1,(v-12)/16))}}
   const W2=lw/2-7;P5(g,INK,[[x-15,top],[x+15,top],[x+15,y-70],[x-15,y-70]]);P5(g,'#8b93a8',[[x-9,top],[x+9,top],[x+9,y-70],[x-9,y-70]]);P5(g,'#d6dcea',[[x-7,top],[x-2,top],[x-2,y-70],[x-7,y-70]]);
   P5(g,INK,[[x-W2-5,y-84],[x+W2+5,y-84],[x+W2+5,y+4],[x-W2-5,y+4]]);P5(g,'#4b3f4c',[[x-W2,y-79],[x+W2,y-79],[x+W2,y-20],[x-W2,y-20]]);P5(g,'#6b5a66',[[x-W2,y-79],[x+W2,y-79],[x+W2,y-68],[x-W2,y-68]]);P5(g,on&&k<HB5*3+14?'#ff7a3c':'#2c2430',[[x-W2,y-20],[x+W2,y-20],[x+W2,y],[x-W2,y]]);for(let i=-2;i<3;i++){E5(g,INK,x+i*W2*.4,y-46,6.4);E5(g,'#9a8a96',x+i*W2*.4-1,y-47,4)}if(on)L.push([sx(x),sy(y),220*z*.7,'#ff7a3c',.7])}}
 if(hrOn(3))for(const o of hrPosts()){const F=a.f,sp=(x,y,s,c)=>{P5(g,INK,[[x-17*s,y-12],[x+17*s,y-12],[x+17*s,y+12],[x-17*s,y+12]]);P5(g,c,[[x-12*s,y-9],[x+12*s,y-9],[x+12*s,y+9],[x-12*s,y+9]]);for(let i=0;i<4;i++){const u=((o.u*.09*o.s+i/4)%1+1)%1;L5(g,INK,1.6,[[x-12*s+u*24*s,y-9],[x-14*s+u*24*s,y+9]])}P5(g,'#e8d4b0',[[x-19*s,y-15],[x+19*s,y-15],[x+19*s,y-10],[x-19*s,y-10]]);P5(g,'#e8d4b0',[[x-19*s,y+10],[x+19*s,y+10],[x+19*s,y+15],[x-19*s,y+15]])};
  if(o.tl){for(let i=-2;i<3;i++){const w=Math.sin(t*.3+i)*3;L5(g,INK,5,[[o.x+i*6,a.y],[o.x+i*6+w-o.s*14,(a.y+F)/2,o.x+i*6,F-20]]);L5(g,i%2?'#fff':'#dbe6ff',2.6,[[o.x+i*6,a.y],[o.x+i*6+w-o.s*14,(a.y+F)/2,o.x+i*6,F-20]])}sp(o.x,F-16,1,'#f4f7ff');sp(o.x,a.y+14,1,'#f4f7ff');L.push([sx(o.x),sy(F-150),300*z*.7,'#cfe0ff',.6])}
  else{sp(o.x,F-16,1.1,'#ff3a4e');for(let i=0;i<3;i++){const A=o.u*.16*o.s+i*2.1,X=Math.cos(A)*15,Y=-32+Math.sin(A)*15;L5(g,INK,6,[[o.x,F-32],[o.x+X*1.35,F+Y*1.2]]);L5(g,'#ff8a96',3,[[o.x,F-32],[o.x+X*1.3,F+Y*1.18]])}L.push([sx(o.x),sy(F-24),150*z*.7,'#ff3a4e',.8])}}
 if(q.c>.02){const k=q.c,A=-Math.PI/2;g.save();g.translate(p.x,p.y-112);g.lineCap='round';for(const [c,w,e] of [[INK,9,1],['#33506a',5,1],[k>.7?'#fff':'#a8dcff',5,k]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,13,A,A+TAU*e);g.stroke()}g.restore();if(t%3===0&&k>.3)S.fx.push({k:'d',x:p.x+R(-16,16),y:p.y-R(0,80),vx:R(-.3,.3),vy:R(.2,.8),l:26,m:26,c:'#e6f6ff',s:R(1,2+k*2),g:.01})}}
const underDraw5h=underDraw;underDraw=function(L,sx,sy,z){hrBack(L,sx,sy,z);underDraw5h(L,sx,sy,z)};
const wDraw5h=wDraw;wDraw=function(L,sx,sy,z){wDraw5h(L,sx,sy,z);hrFront(L,sx,sy,z)};
// ---- the dark, and the cold, over the top of everything but what you need to read
let HRC=null;const hud5h=hud;hud=function(sx,sy){const q=S&&S.hr;if(q){const g=ctx,p=S.p,z=S.cam.z;
  if(q.dk>.02){if(!HRC){HRC=document.createElement('canvas');HRC.width=320;HRC.height=180}const h=HRC.getContext('2d'),kx=320/W,ky=180/H,l=q.lit/16,hole=(x,y,r,a)=>{const G=h.createRadialGradient(x*kx,y*ky,1,x*kx,y*ky,r*kx);G.addColorStop(0,`rgba(0,0,0,${a})`);G.addColorStop(.55,`rgba(0,0,0,${a*.75})`);G.addColorStop(1,'rgba(0,0,0,0)');h.fillStyle=G;h.fillRect(0,0,320,180)};h.globalCompositeOperation='source-over';h.clearRect(0,0,320,180);h.fillStyle=`rgba(4,3,9,${q.dk*(.955-l*.4)})`;h.fillRect(0,0,320,180);h.globalCompositeOperation='destination-out';hole(sx(p.x),sy(p.y-50),(195+l*230)*z+Math.sin(S.t*.09)*4,1);if(N5.on)for(const o of N5.pl.values())if(o.on&&!o.gone)hole(sx(o.x),sy(o.y-50),130*z,.9);for(const e of S.en)if(e.on&&e.hit>0)hole(sx(e.x),sy(e.y-e.h*.5),210*z,.95);for(const o of S.pr||[])if(o&&o.x!=null)hole(sx(o.x),sy(o.y),70*z,.9);if(hrOn(2)){const B=hrBar(),a=q.n>5?q.a:hrA(q.n);for(const l2 of B.L)hole(sx(a.x+(l2+.5)*a.w/8),sy(a.f-10),130*z,.75)}g.drawImage(HRC,0,0,W,H);
   // they still have eyes
   for(const e of S.en)if(e.on&&e.hp>0&&!(e.hit>0)){const x=sx(e.x+e.f*3*(e.sc||1)),y=sy(e.y-e.h*.84),b=(S.t+e.x|0)%170<7?0:q.dk;if(!b)continue;g.globalAlpha=b;const hot=e.st!=='idle'&&e.st!=='walk'&&e.st!=='go';for(const d of [-1,1]){g.fillStyle=hot?'#ff4a5e':'#ffe9b0';g.beginPath();g.ellipse(x+d*5.5*z,y,2.8*z,(hot?4.6:3.4)*z,0,0,TAU);g.fill()}g.globalAlpha=1}}
  if(q.c>.25){const k=(q.c-.25)/.75,G=g.createRadialGradient(W/2,H/2,H*(.72-.3*k),W/2,H/2,W*.62);G.addColorStop(0,'rgba(214,240,255,0)');G.addColorStop(1,`rgba(214,240,255,${.75*k})`);g.fillStyle=G;g.fillRect(0,0,W,H)}
  if(S.dead&&q.n<6)HRD={n:q.n,x:q.ox,y:q.oy,s:S}}
 else if(HRD&&S&&!S.dead&&S.t>1&&S!==HRD.s){const d=HRD;HRD=0;if(!S.in&&!S.seq&&!S.lair&&!S.pan)go5(d.x,d.y-2)}
 hud5h(sx,sy)};
