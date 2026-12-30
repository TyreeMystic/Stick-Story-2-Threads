// ================= what they're doing before you get there, how you meet, how it ends, and a few things they've been keeping back =================
{
const {X,Y,h9,mix,K5,F5,INKW}=SC5.H,Lz=SC5.L,MN=SC5.MN,{WHO,K9}=MN,{near,shot,boom,wave,tele,leap,cut,go,face,stun}=MN.kit,R9=(a,b)=>a+Math.random()*(b-a),A9=()=>MN.st().A,P=()=>S.p,BE=SC5.BE={};
const dotk=(g,x,y,r,c,w=3)=>{g.fillStyle=INKW;g.beginPath();g.arc(x,y,r+w*.5,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const every=(e,n,o=0)=>(S.t+o+(e.ix9||0)*31)%n===0,pl=(e,n,f)=>{if(e.b)e.b.play(P5Rig.CLIP[n]||P5Rig.LOOP[n]?n:'stance',f)},far=e=>Math.hypot(S.p.x-e.x,S.p.y-e.y)>T*22,sn=(e,n,v,r)=>{if(!far(e))snd(n,{v,r,x:e.x,y:e.y})};
// something with a rhythm: [ticks, pose] round and round, and what happens on the beat
const beat=(e,L)=>{const n=L.reduce((a,q)=>a+q[0],0);let u=S.t%n;for(const [d,p,f] of L){if(u<d){if(u===0){pl(e,p,true);f&&f(e)}else pl(e,p);return}u-=d}};
const walk=(e,A,v,r=T*4)=>{if(e.hx9==null){e.hx9=e.x;e.wf=e.f}e.wt9=(e.wt9||0)-1;if(e.wt9>0){pl(e,'idle');return}const x=e.x+e.wf*v;if(Math.abs(x-e.hx9)>r||x<A.x0+70||x>A.x1-70){e.wf*=-1;e.wt9=70;return}e.x=x;e.f=e.wf;pl(e,'walk');if(e.b)e.b.ph=(e.b.ph+v/(DIST.walk*e.b.s))%1};
const ACT={
 bell:e=>beat(e,[[96,'idle'],[26,'guard'],[40,'lash3',e=>{sn(e,'bell',.5,.5);ring(e.x+e.f*50,e.y-90,'#ffe9b0',70)}],[60,'stance']]),
 duo:(e,A)=>e.who==='g1'?beat(e,[[150,'stance'],[24,'guard'],[34,'lash1',e=>{sn(e,'scrape',.25,1.4)}]]):walk(e,A,1,T*2),
 boil:e=>{e.hot=.5+.5*Math.sin(S.t*.05);beat(e,[[40,'guard'],[34,'lashU',e=>{sn(e,'scrape',.4,.8);puff(e.x-e.f*30,e.y-70,8,['#ff9a4a','#ffd37a'],4)}],[50,'stance']])},
 // she does whatever you do
 wrong:e=>{const p=S.p,b=p.b;e.f=-p.f;if(e.b&&b&&/idle|walk|run|air|dash|guard|stance|kneel/.test(b.name)){pl(e,b.name);e.b.ph=b.ph}else pl(e,'stance')},
 sleep:e=>{pl(e,'kneel');if(every(e,150))sn(e,'v_grunt',.14,.45)},
 drill:(e,A)=>{walk(e,A,1.5,T*5);if(every(e,26)&&!(e.wt9>0))sn(e,'soft',.35,.6)},
 paint:e=>beat(e,[[60,'stance'],[18,'guard'],[30,'lash2',e=>{sn(e,'squish',.3,1.4);for(let i=0;i<9;i++)S.fx.push({k:'d',x:e.x+e.f*60,y:e.y-70,vx:e.f*R9(1,6),vy:R9(-4,1),l:30,m:30,c:['#e8455a','#f4cf4a','#4aa8e0','#8f6ad0'][i%4],s:R9(2,5),g:.2})}],[90,'idle']]),
 judge:e=>beat(e,[[170,'idle'],[22,'guard'],[40,'lash4',e=>{e.gv=S.t+7}],[40,'stance']]),
 lumber:e=>beat(e,[[34,'guard'],[36,'lash4',e=>{sn(e,'wood',.5,.8);puff(e.x+e.f*70,e.y-20,8,['#c08a5a','#efe2d6'],4)}],[44,'stance']]),
 knit:e=>{pl(e,'guard');if(every(e,17)){sn(e,'tick',.2,1.8)}},
 hare:e=>{e.m9='';if(every(e,210)){e.f*=-1}},
 stag:(e,A)=>{const u=S.t%420;e.m9=u<200?'tell':'';if(u>250&&u<380){e.x=clamp(e.x+e.f*.8,A.x0+90,A.x1-90);e.vx=e.f*.8}else e.vx=0;if(u===400)e.f*=-1;if(u===30)sn(e,'v_big',.16,.7)},
 frog:e=>{if(every(e,190))sn(e,'v_slime',.4,.5)},snowman:()=>0,
 over:e=>beat(e,[[150,'idle'],[30,'reach'],[90,'stance']]),
 range:e=>beat(e,[[90,'stance'],[30,'guard'],[30,'lash1',e=>sn(e,'clang',.35,1.2)]]),third:e=>pl(e,'idle')};
ACT.def=e=>pl(e,'stance');
BE.act=(i,e,A,p,f)=>{const d=Math.abs(p.x-e.x);if(i!=='wrong'&&d<T*9&&Math.abs(p.y-f)<T*7){// they've noticed
  if(!e.nt9){e.nt9=1;e.m9='';e.hot=0;sn(e,'swish',.5,.6);ring(e.x,e.y-e.h,'#fff4e0',50)}e.f=sg(p.x-e.x)||e.f;pl(e,'stance');return}(ACT[i]||ACT.def)(e,A);if(i==='judge'&&e.gv===S.t)sn(e,'wood',.7,.6)};
// ================= meeting them
const HEAD=e=>e.b&&e.b.j&&e.b.j.head?e.b.j.head:[e.x+e.f*30,e.y-e.h*.82];
BE.enter=(B,p,s,fx,bg,up,done)=>{const w=B.w,A=B.A,f=A.f,e=B.E[0],i=B.i,first=!w.seen,pose=()=>{for(const q of B.E)if(q.b)q.b.update(q.x,q.y,q.f,{floor:q.y,wind:.2*Math.sin(S.t*.05)})},her=n=>{p.b.play(n);p.b.update(p.x,p.y,p.f,{floor:p.y})},card=[{d:first?112:64,cam:[lerpn(p.x,fx,.55),f-130,1.18],to:[lerpn(p.x,fx,.6),f-136,1.3],roll:first?.02*s:0,on:()=>{for(const q of B.E){q.f=-s;pl(q,'stance')}snd('boom',{v:1,r:.6});snd('kjing',{v:.7,r:.8});punch(s*6,10);for(let k=0;k<26;k++)S.fx.push({k:'d',x:fx+R9(-160,160),y:f-R9(0,20),vx:R9(-5,5),vy:-R9(1,5),l:50,m:50,c:k%2?'#d8c8c0':'#8d7480',s:R9(2,5),g:.08})},each:(k,n)=>{up();B.card=n}}];
 if(!first)return shots(card,done);const all=q=>{for(const z of B.E)z.f=q},H=()=>HEAD(e);
 shots([
  // her first, from low down, and whatever it is is just a shape
  {d:92,cam:[p.x-s*70,f-34,2.3],to:[p.x+s*46,f-74,1.75],roll:-.03*s,on:()=>{all(s);snd('eerie',{v:.45,r:.7})},each:(k,n)=>{her(n<60?'k_idle':'stance');for(const q of B.E)(ACT[i]||ACT.def)(q,A);all(s);pose();if(n===62){snd('soft',{v:.7,r:.7})}}},
  // up it, from the floor
  {d:112,cam:[fx-s*10,f-22,2.9],to:[fx,f-bg*.86,2.5],on:()=>{all(s);snd('boom',{v:.35,r:.5})},each:(k,n)=>{her('stance');if(e.b)for(const q of B.E)pl(q,'stance');all(s);pose();if(n%28===12)snd('chain',{v:.1+.2*k,r:.5})}},
  // and it knows
  {d:58,cam:()=>[H()[0],H()[1]+6,3.3],on:()=>{snd('kjing',{v:.8,r:1.1});snd('swish',{v:.9,r:.5});all(-s);S.flash=.25;punch(-s*4,3)},each:(k,n)=>{her('stance');pose();if(n===10)snd('v_big',{v:.4,r:.7,x:e.x,y:e.y})}},
  ...card],done)};
// ================= and how it ends. she doesn't say anything
BE.dying=B=>B&&B.st==='out'&&B.ot<118&&!B.w.last&&!['rime','first'].includes(B.i);
{const c0=control;control=function(){const B=MN.on()&&MN.st();if(!BE.dying(B)||!SC5.world())return c0();const p=S.p,h=Input.held,m=S.mvx;Input.held={};S.mvx=0;p.inv=Math.max(p.inv,20);if(p.bz9&&SC5.MV)SC5.MV.endB();try{return c0()}finally{Input.held=h;S.mvx=m}}
 const l0=live;live=function(p,mk){const r=l0(p,mk);const B=S&&SC5.world()&&MN.on()&&MN.st();if(!BE.dying(B))return r;const n=B.ot,c=(S.gone||[]).filter(q=>/body9|corp9/.test(q.how)&&q.t<300).sort((a,b)=>a.t-b.t)[0],C=S.cam;if(!c)return r;if(n===1){B.dc=c;S.white=2;snd('boom',{v:1,r:.45});snd('gore',{v:1,r:.7})}const q=B.dc||c,m=q.b&&q.b.j&&q.b.j.mid||[q.x,q.y-50];
  if(n<66&&blood()&&n%3===0){gore(m[0],m[1]-10,1.1*(1-n/80),7,n%2?1:-1);if(n%9===0)stain(m[0]+R9(-80,80),q.fy||q.y,R9(6,15))}
  const z=n<74?2.15:1.5,tx=n<74?m[0]:lerpn(p.x,m[0],.4),ty=n<74?Math.min(m[1]-6,B.A.f-44):B.A.f-96,k=n<74?.13:.06;C.x+=(tx-C.x)*k;C.y+=(ty-C.y)*k;C.z+=(z-C.z)*k;if(n>30&&n<90&&p.g){p.f=sg(m[0]-p.x)||p.f}if(S.kr){if(n<92)S.kr.on=Math.max(S.kr.on,6);if(n===78){snd('swish',{v:.5,r:1.3});for(let i=0;i<7;i++)if(blood())S.fx.push({k:'gore',x:p.x+p.f*30,y:p.y-50,vx:p.f*R9(2,7),vy:R9(-2,1),l:40,m:40,c:'#8c0f22',s:R9(1,2.4),g:.34})}if(n===94)S.kr.on=0}return r}}
// ================= things they've been keeping back
const LOOK={// what comes up out of the floor. u: how far up
 sound:(g,q,f,u)=>{for(let i=0;i<5;i++){g.strokeStyle=`rgba(255,226,150,${.85*(1-u*.3)})`;g.lineWidth=5-i*.6;g.beginPath();g.ellipse(q.x,f-i*46*u-10,34+i*3+Math.sin(q.t*.5+i)*4,9,0,0,TAU);g.stroke()}},
 drill:(g,q,f,u)=>{const h=190*u;F5(g,INKW,[[q.x-30,f+4],[q.x,f-h-10],[q.x+30,f+4]]);F5(g,'#9aa4b4',[[q.x-24,f+2],[q.x,f-h],[q.x+24,f+2]]);F5(g,'#dce4f0',[[q.x-24,f+2],[q.x,f-h],[q.x-6,f+2]]);for(let i=0;i<6;i++){const v=((i*30+q.t*7)%180)/180,w=24*(1-v);K5(g,'rgba(20,20,30,.6)',2.4,[[q.x-w,f-v*h],[q.x+w,f-v*h-8]])}},
 needle:(g,q,f,u)=>{const h=230*u;for(const [w,c] of [[13,INKW],[7,'#b8c4d8'],[2,'#ffffff']])K5(g,c,w,[[q.x,f+4],[q.x+(q.sl||0)*u,f-h]]);dotk(g,q.x+(q.sl||0)*u,f-h,5,'#e8455a')},
 geyser:(g,q,f,u)=>{const h=240*u,m=g.createLinearGradient(0,f,0,f-h);m.addColorStop(0,'rgba(120,230,190,.95)');m.addColorStop(1,'rgba(230,255,240,.4)');g.fillStyle=m;g.strokeStyle=INKW;g.lineWidth=3;g.beginPath();g.moveTo(q.x-34,f+3);g.bezierCurveTo(q.x-16,f-h*.4,q.x-26+Math.sin(q.t*.6)*8,f-h*.8,q.x-6,f-h);g.quadraticCurveTo(q.x+26,f-h*.8,q.x+18+Math.sin(q.t*.5)*8,f-h*.5);g.quadraticCurveTo(q.x+16,f-h*.2,q.x+34,f+3);g.closePath();g.stroke();g.fill()},
 ice:(g,q,f,u)=>{for(const [d,h,a] of [[-20,110,-.24],[0,190,0],[20,130,.22]])SC5.GR.blade(g,q.x+d,f+4,-Math.PI/2+a,h*u,15,.95)},
 fire:(g,q,f,u)=>{for(const [w,c] of [[34,'rgba(200,50,20,.7)'],[22,'#ff8a30'],[10,'#fff0b0']]){g.fillStyle=c;g.beginPath();g.moveTo(q.x-w,f+2);g.quadraticCurveTo(q.x-w*1.1+Math.sin(q.t*.4)*9,f-110*u,q.x+Math.sin(q.t*.3)*12,f-210*u*(.6+w/80));g.quadraticCurveTo(q.x+w*1.1+Math.sin(q.t*.5)*9,f-90*u,q.x+w,f+2);g.fill()}},
 saw:(g,q,f,u)=>{g.save();g.translate(q.x,f-10-46*u);g.rotate(q.t*.5);F5(g,INKW,Array.from({length:32},(_,i)=>{const a=i/32*TAU,r=i%2?52:42;return[Math.cos(a)*r,Math.sin(a)*r]}));F5(g,'#c8d0de',Array.from({length:32},(_,i)=>{const a=i/32*TAU,r=i%2?47:39;return[Math.cos(a)*r,Math.sin(a)*r]}));dotk(g,0,0,8,'#5a6478');g.restore()},
 paint:(g,q,f,u)=>{const c=q.c||'#e8455a',h=200*u;for(const [w,k] of [[31,INKW],[27,c],[9,mix(c,'#ffffff',.5)]]){g.fillStyle=k;g.beginPath();g.moveTo(q.x-w,f+3);g.bezierCurveTo(q.x-w*.5,f-h*.5,q.x-w*1.2,f-h,q.x,f-h-w*.3);g.bezierCurveTo(q.x+w*1.2,f-h,q.x+w*.5,f-h*.5,q.x+w,f+3);g.fill()}}};
K9.pillar={t(q,p,A,hit){if(q.t===q.w8){snd(q.sn||'rock',{v:.9,r:q.sr||.9,x:q.x,y:A.f});punch(0,5);puff(q.x,A.f,12,q.pc||['#d8c8c0','#8d7480'],5,{vy:-4})}if(q.t>=q.w8&&q.t<q.w8+16&&!q.n&&Math.abs(q.x-p.x)<34&&p.y>A.f-(q.h||190)&&hurt(1,sg(p.x-q.x)*7))q.n=1},d(g,q,f,t){if(q.t<q.w8){const u=q.t/q.w8;g.globalAlpha=.25+.5*u;g.fillStyle=q.c||'#ff5a6e';g.beginPath();g.ellipse(q.x,f,14+26*u,3+4*u,0,0,TAU);g.fill();g.globalAlpha=.6*u;for(let i=0;i<4;i++){const v=(t*.05+i/4)%1;g.fillRect(q.x-20+i*13,f-v*46,2.4,9)}return}const u=q.t-q.w8,k=u<7?Math.sin(u/7*Math.PI/2):Math.max(0,1-(u-14)/14);LOOK[q.s](g,q,f,k)}};
// up under her, wherever she's going to be
const under=(o={})=>({w:(e,D)=>o.w||1.9,go(e,s){const A=A9();if(s===1){face(e);tele(e,o.c);pl(e,o.pose||'brace',true)}const n=(o.n||4)+(e.p2?2:0),g9=o.g||17;for(let i=0;i<n;i++)if(s===24+i*g9){const p=P(),x=o.line?e.x+e.f*(90+i*92):p.x+p.vx*(10+i*2);if(x>A.x0+12&&x<A.x1-12)shot({k:'pillar',s:o.s,x,y:A.f,vx:0,w8:o.w8||30,l:(o.w8||30)+30,c:o.cs?o.cs[i%o.cs.length]:o.c,sn:o.sn,sr:o.sr,pc:o.pc,sl:R9(-40,40)})}return s>46+n*g9}});
// round and round, and across
const spin=(o={})=>({w:(e,D)=>D>110?2.2:1,cd:52,go(e,s){if(s===1){face(e);tele(e,o.c);pl(e,'guard',true);e.done=0;e.sp9=0}if(s<30)return;if(s===30)snd('whoosh',{v:1,r:.7});e.vx=lerpn(e.vx,e.f*(e.p2?12.5:10.5),.12);go(e,e.vx);if((s-30)%12===0){pl(e,(s-30)%24?'lash1':'lash2',true);cut(e,.9+((s-30)%24?0:.15));e.done=0;if(o.on)o.on(e)}near(e,-120,130,90,20,10);if(s%3===0)puff(e.x,e.y,2,o.pc||['#d8c8c0','#8d7480'],3);if((e.x<=A9().x0+34&&e.f<0||e.x>=A9().x1-34&&e.f>0)&&!(e.sp9++>=(e.p2?1:0))){e.f*=-1;e.vx*=-.4}else if(e.sp9>(e.p2?1:0))return s>40;return s>130}});
// behind her, and through
const zip=(o={})=>({w:(e,D)=>D>120?2.6:1,go(e,s){const n=e.p2?3:2,u=(s-1)%36,k=(s-1)/36|0;if(k>=n)return s>n*36+18;if(u===0){face(e);tele(e,o.c);pl(e,'brace',true);e.done=0}if(u===20){snd('whoosh',{v:.9,r:1});pl(e,o.pose||'dash',true)}if(u>=20&&u<31){go(e,e.f*25);near(e,-40,56,90,20,11);S.fx.push({k:'d',x:e.x,y:e.y-R9(10,110),vx:0,vy:0,l:20,m:20,c:o.c||'#fff',s:R9(2,5),g:0})}}});
// go on. hit it
const wait=(o={})=>({w:(e,D)=>D<200?2:.2,go(e,s){if(s===1){face(e);pl(e,'guard',true);ring(e.x,e.y-e.h*.5,'#ffffff',90);snd('kjing',{v:.6,r:1.3});e.gd9=1;e.rp9=0}if(e.gd9&&!e.rp9){face(e);pl(e,'guard');if(s>56){e.gd9=0;return true}return}e.gd9=0;const u=s-e.rp9;if(u===1){face(e);e.done=0;pl(e,'lash4',true);cut(e,.5);snd('clang',{v:1,r:.6})}if(u<14){go(e,e.f*Math.max(0,20-u*1.6));near(e,-40,170,110,20,13)}return u>32}});
{const h0=miniHit;miniHit=function(e,d,kx,kind){if(e.mb==='big9'&&e.gd9&&!e.rp9&&!/yank|dive|bind/.test(String(kind))){e.rp9=e.s||1;snd('clang',{v:1,r:1.1,x:e.x,y:e.y});ring(e.x+e.f*24,e.y-e.h*.5,'#fff',70);if(S.p.g)S.p.vx=-S.p.f*6;return}return h0(e,d,kx,kind)}}
// three in a row, and the last one's on top of you
const hop3=(o={})=>({w:(e,D)=>D>110?2.2:1.4,go(e,s){const A=A9(),n=e.p2?4:3;if(s===1){e.h3=0;e.at9=18;e.air=0;face(e);tele(e,o.c);pl(e,'guard',true)}if(!e.air){if(s>=e.at9){if(e.h3>=n)return s>e.at9+20;e.h3++;face(e);e.air=1;e.vy=-(12+e.h3*1.2);e.tx=clamp(P().x+P().vx*8,A.x0+40,A.x1-40);e.done=0;snd('whoosh',{v:.6,r:.8+e.h3*.1})}return}e.vy+=.66;e.y+=e.vy;go(e,(e.tx-e.x)*.09);if(e.b){pl(e,'air');e.b.vy=e.vy}if(e.vy>0)near(e,-46,46,10,76,7);if(e.y>=A.f){e.y=A.f;e.air=0;e.at9=s+10;pl(e,'heavyland',true);boom(e.x,A.f,6,o.pc);e.done=0;near(e,-90,90,40,20,8);if(e.h3>=n)for(const d of [-1,1])wave(e.x+d*40,d,6.6,o.wv,o.h||48)}}});
const add=(i,o)=>{if(WHO[i]&&WHO[i].mv)for(const k in o)if(!WHO[i].mv[k])WHO[i].mv[k]=o[k]};
const PC=['#e8455a','#f0903a','#f4cf4a','#6cc46a','#4aa8e0','#8f6ad0'];
add('bell',{toll:under({s:'sound',c:'#ffd98a',sn:'bell',sr:.6,pose:'lashD',pc:['#ffe9b0','#e8b860']}),spin:spin({c:'#ffd98a',on:()=>snd('bell',{v:.5,r:.8})})});
add('duo',{both:hop3({c:'#ffd08a'}),spin:spin({c:'#ffd08a'})});
add('boil',{fire:under({s:'fire',c:'#ff9a4a',sn:'fire',sr:.8,line:1,n:5,g:9,pc:['#ff9a4a','#ffd37a']}),spin:spin({c:'#ff9a4a',pc:['#ff9a4a','#ffd37a']})});
add('wrong',{wait:wait({c:'#8fd0ff'}),ice:under({s:'ice',c:'#8fd0ff',sn:'glass',sr:.9,pc:['#cfe8ff','#fff']})});
add('sleep',{bounce:hop3({c:'#d8ccff',pc:['#ffffff','#d8ccff']}),zip:zip({c:'#d8ccff'})});
add('drill',{below:under({s:'drill',c:'#ffd37a',sn:'scrape',sr:.7}),spin:spin({c:'#ffd37a'})});
add('paint',{up:under({s:'paint',c:'#e8455a',cs:PC,sn:'squish',sr:.8,pc:PC}),spin:spin({c:'#f4cf4a',pc:PC})});
add('judge',{wait:wait({c:'#e0b860'}),fine:under({s:'sound',c:'#e0b860',sn:'wood',sr:.5,line:1,n:6,g:8})});
add('lumber',{saw:under({s:'saw',c:'#c8d0de',sn:'scrape',sr:1.3,w8:36}),spin:spin({c:'#efe2d6',pc:['#ffffff','#c4d8f0']})});
add('knit',{below:under({s:'needle',c:'#e8455a',sn:'glass',sr:1.5,n:6,g:11}),zip:zip({c:'#f4b8cc',pose:'lash4'})});
add('hare',{ice:under({s:'ice',c:'#bfe4ff',sn:'glass',sr:.8,pc:['#ffffff','#c4d8f0']})});
add('stag',{ice:under({s:'ice',c:'#c8b0ff',sn:'zap',sr:1,pc:['#ffffff','#e4d4ff'],line:1,n:6,g:8})});
add('frog',{spout:under({s:'geyser',c:'#8fe0b0',sn:'squish',sr:.6,pc:['#c4f4ff','#a4e0d8']})});
add('snowman',{ice:under({s:'ice',c:'#a8e0f4',sn:'glass',sr:.8,pc:['#ffffff','#c4d8f0']}),bounce:hop3({c:'#fff',pc:['#ffffff','#c4d8f0'],wv:'snow'})});
add('over',{below:under({s:'fire',c:'#ffb040',sn:'fire',sr:.7,n:5}),wait:wait({c:'#ffb040'})});
add('range',{zip:zip({c:'#ff5a6e'}),below:under({s:'sound',c:'#ff5a6e',sn:'clang',sr:.7,line:1,n:6,g:8})});
add('third',{wait:wait({c:'#c8a8ff'}),bounce:hop3({c:'#c8a8ff'})});
Object.assign(BE,{under,spin,zip,wait,hop3,ACT,beat,walk,LOOK});
}
