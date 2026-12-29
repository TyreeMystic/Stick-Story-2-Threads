// ================= Rime, the whole of her. she keeps time with the song: every section of it is a part of the fight, and what she throws lands on the beat =================
{
const {X,Y,mix,h9,K5,F5,INKW}=SC5.H,MN=SC5.MN,{WHO,K9,kit}=MN,{near,shot,boom,wave,tele,cut,go,face,say}=kit,{glow,blade}=SC5.GR,R9=(a,b)=>a+Math.random()*(b-a),TAU9=Math.PI*2,P=()=>S.p,BT=60/124,SPB=BT*60,sg9=v=>v<0?-1:1;
// ---- the song. each piece starts and ends on a bar, so any of them can follow any other
const LEN=[62,50.321,30.9677,30.9677,30.9677,30.9677,30.9677,58.0645,15.4839,32.9032,46.4516,75.4839,32.9032,38.7097,39.51,22.23,23.6];
const RS={on:0,i:0,pt:0,ser:0,pend:null,cur:null,nx:null,buf:{},wall:0,free:0,ap:-1,
 D:()=>typeof P5RIME==='undefined'?null:P5RIME,
 load(i){const D=RS.D();if(!D||!D[i]||RS.buf[i]||!AU.c)return;const o=RS.buf[i]={};try{const a=atob(D[i][0]),u=new Uint8Array(a.length);for(let k=0;k<a.length;k++)u[k]=a.charCodeAt(k);AU.c.decodeAudioData(u.buffer,b=>{o.b=b},()=>{o.bad=1})}catch(e){o.bad=1}},
 vol:()=>.95*(G.save.set.music==null?1:G.save.set.music),
 ok:()=>AU.c&&AU.m&&AU.c.state==='running'&&!RS.mute,
 node(i,at,when,ser){const o=RS.buf[i];if(!o||!o.b||at>=LEN[i])return null;const c=AU.c,s=c.createBufferSource(),g=c.createGain();s.buffer=o.b;g.gain.value=RS.vol();s.connect(g);g.connect(AU.m);s.start(when,.3+at,LEN[i]-at);return{s,g,i,at,t:when,ser}},
 kill(n,when,f=.02){if(!n)return;const c=AU.c,t=when||c.currentTime;try{n.g.gain.setTargetAtTime(0,t,f);n.s.stop(t+f*6)}catch(e){}},
 begin(){Object.assign(RS,{on:1,i:0,pt:0,ser:RS.ser+1,pend:null,free:0,ap:-1});RS.kill(RS.cur);RS.cur=RS.nxt=null;RS.load(0);RS.load(1)},
 end(f=.25){if(!RS.on)return;RS.kill(RS.cur,0,f);RS.kill(RS.nxt,0,f);RS.cur=RS.nxt=null;RS.on=0;RS.buf={}},
 // onto section i, at the next bar (or right now)
 jump(i,at=0,now){const w=now?RS.pt+.04:Math.min(LEN[RS.i],Math.ceil((RS.pt+.12)/(4*BT))*4*BT);RS.set(i,at,w)},
 set(i,at,w){if(RS.nxt){RS.kill(RS.nxt);RS.nxt=null}RS.pend={i,at,w,ser:RS.ser+1};RS.load(i)},
 halt(){RS.kill(RS.cur,0,.03);RS.kill(RS.nxt,0,.03);RS.cur=RS.nxt=null},
 tick(){if(!RS.on)return;RS.wall=performance.now();RS.pt+=1/60;const c=AU.c,ok=RS.ok();
  if(ok&&RS.cur&&RS.cur.ser===RS.ser){const ap=RS.cur.at+c.currentTime-RS.cur.t-Math.min(.12,c.outputLatency||0),er=ap-RS.pt;if(ap>=RS.cur.at-.2){if(Math.abs(er)>.3)RS.pt=Math.min(ap,LEN[RS.i]);else RS.pt+=er*.12}}
  if(!RS.pend&&!RS.free&&LEN[RS.i]-RS.pt<.4){const n=RS.nx?RS.nx(RS.i):RS.i+1;RS.set(n,0,LEN[RS.i])}
  if(ok){if(!RS.cur&&!(RS.free&&RS.pt>=LEN[RS.i]))RS.cur=RS.node(RS.i,RS.pt,c.currentTime+.02,RS.ser);const q=RS.pend;if(q&&RS.cur&&!RS.nxt){const at=RS.cur.t+(q.w-RS.cur.at);if(at-c.currentTime<.35){const t=Math.max(at,c.currentTime+.01);RS.nxt=RS.node(q.i,q.at,t,q.ser);if(RS.nxt&&q.w<LEN[RS.i]-.01)RS.kill(RS.cur,t,.012)}}}
  const q=RS.pend;if(q&&RS.pt>=q.w){RS.pt=q.at+(RS.pt-q.w);RS.i=q.i;RS.ser=q.ser;RS.pend=null;if(RS.nxt)RS.cur=RS.nxt;else{RS.kill(RS.cur);RS.cur=null}RS.nxt=null;RS.load(RS.i+1);RS.load(RS.i+2);for(const k in RS.buf)if(k<RS.i)delete RS.buf[k]}}};
SC5.RS=RS;
{const m0=music;music=function(){if(!RS.on)return m0();const c=AU.c,B=MN.st();if(!c||c.state!=='running')return;song(null,0,1);if(RS.free){const n=RS.cur;if(!S||!SC5.world()||n&&c.currentTime>n.t+LEN[n.i]-n.at+.2||!n&&RS.pt>LEN[RS.i]){RS.on=0;RS.cur=null;RS.buf={};MU.cur=null}else if(n)n.g.gain.setTargetAtTime(RS.vol(),c.currentTime,.1);return}
 if(!B||B.i!=='rime'||S&&S.dead>40){RS.end(.5);return}if(performance.now()-RS.wall>260)RS.halt();else if(RS.cur)RS.cur.g.gain.setTargetAtTime(RS.vol()*(S.dead?.3:1),c.currentTime,.08)}}
// ---- what she throws. all of these land at w8
const seg9=(p,q)=>{// how far a line is from the middle of her
 const c=Math.cos(q.a),s=Math.sin(q.a);let m=1e9;for(const h of [12,40,68]){const d=Math.abs((p.x-q.x)*s-(p.y-h-q.y)*c);if(d<m)m=d}return m};
const RED='#ff4a68',cI=()=>{const f=Q9&&Q9.fm||1;return f===3?['#ffffff','#ffe6b4','#c81e3c']:f===2?['#fff0f4','#ff7894','#7a1038']:['#ffffff','#9cdcff','#2a5cae']};
let Q9=null;
K9.lnc={t(q,p,A){if(q.t===q.w8){snd('kbeam',{v:.5,r:.92+R9(0,.16)});if(q.big)punch(3,6)}if(q.t>=q.w8&&q.t<q.w8+6&&!q.n&&!(p.dash>0)&&seg9(p,q)<q.r){if(hurt(1,sg9(p.x-q.x)*7))q.n=1}},
 d(g,q){const L=1500,C=cI(),c=Math.cos(q.a),s=Math.sin(q.a);g.translate(q.x,q.y);g.rotate(q.a);if(q.t<q.w8){const u=q.t/q.w8;g.globalAlpha=.16+.2*u;g.fillStyle=RED;g.fillRect(-L,-q.r*(1.6-u*1.1)*.7,L*2,q.r*(1.6-u*1.1)*1.4);g.globalAlpha=.5+.5*u;K5(g,'#ffd0d8',1.4+u*1.4,[[-L,0],[L,0]]);return}
  const k=(q.t-q.w8)/14,z=Math.max(0,1-k);g.globalAlpha=z;for(const [w,cc] of [[2.5,INKW],[2,C[2]],[1.3,C[1]],[.55,C[0]]]){g.fillStyle=cc;g.beginPath();g.moveTo(-L,0);g.lineTo(0,-q.r*w*.62*(.4+z*.6));g.lineTo(L,0);g.lineTo(0,q.r*w*.62*(.4+z*.6));g.fill()}if(k<.6)for(let i=0;i<14;i++){const x=(h9(i,q.x|0)-.5)*1500,y=(h9(i,3)-.5)*60*(1+k*2);F5(g,C[1],[[x-9,y],[x,y-3],[x+12,y+1],[x,y+4]])}}};
K9.flr={t(q,p,A){if(q.t===q.w8){snd('rock',{v:.5,r:1.4,x:q.x});snd('glass',{v:.5,r:.8,x:q.x});punch(3,7)}if(q.t>=q.w8&&q.t<q.w8+9&&!q.n&&Math.abs(p.x-q.x)<q.w9/2+4&&p.y>A.f-q.h9){if(hurt(1,0)){q.n=1;p.vy=-9}}},
 d(g,q,f,t){const C=cI(),x0=q.x-q.w9/2;if(q.t<q.w8){const u=q.t/q.w8;const m=g.createLinearGradient(0,f-q.h9*.8,0,f);m.addColorStop(0,'rgba(255,74,104,0)');m.addColorStop(1,`rgba(255,74,104,${.14+.4*u})`);g.fillStyle=m;g.fillRect(x0,f-q.h9*.8,q.w9,q.h9*.8);K5(g,'#ffd0d8',2+u*2,[[x0+3,f-2],[x0+q.w9-3,f-2]]);return}const u=Math.min(1,(q.t-q.w8+1)/3)*clamp((q.l-q.t)/10,0,1),n=Math.max(2,Math.round(q.w9/30));for(let i=0;i<n;i++){const x=x0+(i+.5)*q.w9/n,h=q.h9*(.8+h9(i,q.x|0)*.5)*u,w=15;g.save();g.translate(x,f+3);g.rotate((h9(i,5)-.5)*.3);F5(g,INKW,[[-w-4,2],[0,-h-8],[w+4,2]]);F5(g,C[1],[[-w,1],[0,-h],[w,1]]);F5(g,C[0],[[-w*.6,0],[-1,-h*.84],[1,0]]);g.restore()}}};
K9.orb={t(q,p,A,hit){if(q.t<q.w8){if(q.o){q.x=q.o.x+Math.cos(q.a)*(26+34*q.t/q.w8);q.y=q.o.y-74+Math.sin(q.a)*(26+34*q.t/q.w8)}return}if(q.t===q.w8){q.vx=Math.cos(q.a)*q.sp;q.vy=Math.sin(q.a)*q.sp;q.o=null;if(q.a9)snd('korb',{v:.4,x:q.x,y:q.y})}if(q.tn){const c=Math.cos(q.tn),s=Math.sin(q.tn),x=q.vx;q.vx=x*c-q.vy*s;q.vy=x*s+q.vy*c}
  if(!q.n&&!(p.dash>0)&&Math.abs(q.x-p.x)<17&&q.y>p.y-84&&q.y<p.y+4){const r=hit(q,6);if(r==='parry'){q.vx*=-1.4;q.vy*=-1.4;q.n=1}else if(r)q.z=1}const a=p.atk;if(!q.n&&a&&a.t>=a.m.a&&a.t<=a.m.b&&Math.abs(p.x+p.f*46-q.x)<56&&Math.abs(p.y-46-q.y)<54){q.z=1;puff(q.x,q.y,5,['#ffffff',cI()[1]],3)}if(q.y>A.f+4||q.x<A.x0-40||q.x>A.x1+40||q.y<A.f-620)q.z=1},
 d(g,q,f,t){const C=cI(),u=Math.min(1,q.t/8);g.translate(q.x,q.y);g.rotate(t*.09+q.a*3);g.scale(u,u);g.fillStyle=INKW;g.beginPath();g.arc(0,0,12.4,0,TAU9);g.fill();g.fillStyle=C[2];g.beginPath();g.arc(0,0,9.6,0,TAU9);g.fill();for(let i=0;i<3;i++){g.rotate(TAU9/6);K5(g,C[1],3.4,[[-9,0],[9,0]])}g.fillStyle='#ffffff';g.beginPath();g.arc(0,0,4.4,0,TAU9);g.fill()}};
K9.gate={t(q,p,A){q.x=q.px-q.d9*q.v*(q.w8-q.t);if(!q.n&&!(p.dash>0)&&Math.abs(q.x-p.x)<15){const lo=A.f-q.gy+q.gh/2,hi=A.f-q.gy-q.gh/2;if(p.y>lo+6||p.y-66<hi){if(hurt(1,q.d9*9))q.n=1}}if(q.d9>0?q.x>A.x1+60:q.x<A.x0-60)q.z=q.t>q.w8?1:0},
 d(g,q,f,t){if(q.x<MN.st().A.x0-50||q.x>MN.st().A.x1+50)return;const C=cI(),lo=f-q.gy+q.gh/2,hi=f-q.gy-q.gh/2;for(const [a,b,k] of [[hi,hi-520,-1],[f,lo,1]]){if(k>0&&lo>=f-2)continue;const y0=k<0?a:lo,n=k<0?8:Math.max(1,Math.round((f-lo)/64));for(let i=0;i<n;i++){const y=k<0?y0-i*64:y0+i*(f-lo)/n;g.save();g.translate(q.x,y);const h=k<0?-74:(f-lo)/n+6;F5(g,INKW,[[-20,0],[20,0],[15,h],[-15,h]]);F5(g,C[1],[[-15,h>0?2:-2],[15,h>0?2:-2],[11,h],[-11,h]]);F5(g,C[0],[[-11,h>0?3:-3],[-3,h>0?3:-3],[-4,h],[-9,h]]);g.restore()}g.fillStyle=RED;g.fillRect(q.x-20,y0-3,40,6)}glow(g,q.x,f-q.gy,90,'255,255,255',.16)}};
// spokes. they go round and they don't stop
K9.star={t(q,p,A){if(q.o){q.x=q.o.x;q.y=q.o.y-74}q.a+=q.va*(q.t<q.w8?.35:1);if(q.t===q.w8)snd('kwing',{v:.6,r:.8});if(q.t>=q.w8&&q.t<q.l-14&&!(p.dash>0)&&!(p.inv>0))for(let i=0;i<q.n9;i++){const a=q.a+i/q.n9*TAU9,c=Math.cos(a),s=Math.sin(a);let m=1e9;for(const h of [14,40,64]){const dx=p.x-q.x,dy=p.y-h-q.y,k=dx*c+dy*s;if(k>52&&k<1000)m=Math.min(m,Math.abs(dx*s-dy*c))}if(m<12){hurt(1,sg9(p.x-q.x)*6);break}}},
 d(g,q){const C=cI(),on=q.t>=q.w8,u=on?clamp((q.l-q.t)/14,0,1):q.t/q.w8;g.translate(q.x,q.y);for(let i=0;i<q.n9;i++){g.save();g.rotate(q.a+i/q.n9*TAU9);if(!on){g.globalAlpha=.2+.5*u;K5(g,RED,2+u*5,[[52,0],[1000,0]])}else for(const [w,c] of [[17,INKW],[12,C[2]],[8,C[1]],[3,C[0]]]){g.fillStyle=c;g.beginPath();g.moveTo(44,0);g.lineTo(110,-w*u);g.lineTo(1100,-w*.8*u);g.lineTo(1100,w*.8*u);g.lineTo(110,w*u);g.fill()}g.restore()}}};
// a bit of warm, in the quiet part. it's from her
K9.warm={t(q,p,A){q.y=Math.min(A.f-44,q.y+1.1);q.x+=Math.sin(q.t*.04)*.7;if(Math.hypot(q.x-p.x,q.y-p.y+44)<40){q.z=1;p.hp=Math.min(S.sv.max,p.hp+2);p.b.heal();sfx('heal');snd('chimes',{v:.8});ring(q.x,q.y,'#ffcf8a',60)}},d(g,q,f,t){glow(g,q.x,q.y,60,'255,180,90',.5+.1*Math.sin(t*.1));g.translate(q.x,q.y);g.scale(1.5,1.5);SC5.PZ.heart(g)}};
// ---- the parts of it
const CU=[1.99,4.39,6.93,9.64,12.45,15.2,19.82,23.93,26.95,28.94,30.52,33.51,35.38,37.73,39.71,41.62,44.4,45.82,47.76,50.85,53.66,56.82,58.46,60.27],CU2=[65.19,67.4,69.02,70.81,72.61,75.8,79.01,80.36,81.73,84.42,87,89.21,91.01,93.33,96,98.78,100.76].map(x=>x-62);
const PH=[
 {hp:58,cue:CU,c(k,c){const m=k%6,p=P();if(m===0)c.act('dash');else if(m===1){c.V(p.x);c.V(p.x+160);c.V(p.x-160)}else if(m===2)c.act('slam');else if(m===3){c.H(34);c.icy(p.x+120);c.icy(p.x-120)}else if(m===4)for(const a of [.6,1.57,2.54])c.D(p.x,a);else c.cold()}},
 {hp:54,cue:CU2,c(k,c){const m=k%5,p=P();if(m===0){c.act('dash');c.V(p.x-c.e.f*210)}else if(m===1){c.act('slam');c.fl(c.A.x0+110,220,70);c.fl(c.A.x1-110,220,70)}else if(m===2){for(let i=-2;i<3;i++)c.V(p.x+i*130+(k%2?65:0))}else if(m===3){c.act('blink');c.H(120)}else{c.fan(7);c.cold()}}},
 {hp:26,dk:.8,on(b,c){const u=b%8,p=P();if(b%1)return;if(u<4){c.gone(1);c.V(p.x+p.vx*10);if(b>=16&&u%2===1)c.H(b>=40&&u===3?112:32)}if(u===4)c.act('blink');if(u===7&&b>24)c.cold()}},
 {hp:36,dk:.4,on(b,c){const u=b%16,A=c.A,w=A.x1-A.x0;if(b%1)return;if(u<8){const i=(b/16|0)%2?7-u:u;c.V(A.x0+(i+.5)*w/8,1);if(u%2)c.V(A.x0+(i+.5)*w/8+w/2*(i<4?1:-1))}if(u===8)c.H(32);if(u===10||u===12)c.act('dash');if(u===13)c.H(118);if(u===15)c.act('slam')}},
 {hp:38,dk:.2,on(b,c){const u=b%16,A=c.A,w=A.x1-A.x0,p=P();if(b%1){if(b%2===.5)c.dag();return}if(u===0||u===2)c.gate(u?-1:1,(b/16|0)%2?0:1);if(u===4||u===6)c.act(u===4?'dash':'blink');if(u===5||u===7)for(const a of [.7,2.44])c.D(p.x,a);if(u>=8&&u<12){const i=u-8;c.V(A.x0+(i+.5)*w/9,1);c.V(A.x1-(i+.5)*w/9,1)}if(u===13)c.act('slam');if(u===15)c.fl(p.x,260,90)}},
 {hp:38,hv:104,on(b,c){const u=b%16,p=P(),A=c.A;if(b%1)return;if(u%2===0&&u<12)c.orbs(9+(b>32?3:0),b*.31,4.3);if(u%4===3)c.V(p.x);if(u===8)c.half(p.x<(A.x0+A.x1)/2?0:1);if(u===10)c.half(p.x<(A.x0+A.x1)/2?1:0);if(u===13)c.act('slam');if(u===15)c.cold()}},
 {hp:36,dk:.55,on(b,c){const A=c.A,w=(A.x1-A.x0)/4,p=P();if(b>=62||b%1)return;const u=b%8,k=b/2|0;if(b%2===0)for(let i=0;i<4;i++)if(i!==[0,1,2,3,2,1][k%6]&&(b>24||i%2===k%2))c.fl(A.x0+(i+.5)*w,w-14,84);if(u===5)c.act('dash');if(u===7)c.act(b>32?'slam':'blink');if(b>32&&u===3)c.H(150)}},
 // it drops
 {hp:70,fm:2,big:1,pre:1,on(b,c){const k=(b/8|0)%5,u=b%8,p=P(),A=c.A,w=A.x1-A.x0;if(b<1)return;if(k===0){if(u===0||u===1.5||u===3)c.act('dash');if(u===5)c.act('slam');if(u===6)c.cold();if(u===7){c.fl(p.x,200,80)}}else if(k===1){if(u<4&&b%1===0)for(let i=0;i<3;i++)c.D(p.x,i*Math.PI/3+u*.35+.2);if(u===5)c.act('blink');if(u===6)c.act('blink');if(u===7)c.act('slam')}else if(k===2){if(u<6){const i=u*2;c.V(A.x0+(i+.5)*w/12);c.V(A.x1-((i+5)%12+.5)*w/12)}if(u===4||u===6)c.act('dash');if(u===7)c.H(34)}else if(k===3){if(u===0||u===2)c.gate(u?-1:1,u?1:0);if(u===1||u===3)c.H(u===1?150:32);if(u===4)c.act('slam');if(u===5)c.fan(9);if(u===7)c.act('dash')}else{if(b%1===0&&u<6)c.orbs(10,u*.3,5.2);if(u===6)c.act('blink');if(u===7)c.act('dash')}}},
 {t:1,dk:.3,up:1,wind:1,cap:['ri','Everybody leaves. I made it so they couldn’t.'],on(b,c){if(b%1||b>=31)return;const k=b/2|0;if(b%2===0)c.gate(c.wd,k%3===1?1:k%3===2?2:0);else if(b>8)c.V(P().x+c.wd*60)}},
 {hp:36,fm:2,on(b,c){const u=b%8,p=P(),A=c.A;if(b%1===0){c.V(p.x+p.vx*12);if(u===3||u===7)c.H(b>32?(u===3?32:118):32)}else if(b>16&&b%2===.5){c.V(p.x-150);c.V(p.x+150)}if(u===2||u===6)c.act('dash');if(u===4.5&&b>16)c.act('blink');if(b%16===15)c.act('slam')}},
 {hp:60,fm:2,hv:92,big:1,on(b,c){const u=b%24,p=P();if(b%1)return;if(u===1)c.star(4,.0135*((b/24|0)%2?-1:1),16);if(u<17&&u%2===0)c.orbs(8,b*.4,3.7,(b/24|0)%2?.006:-.006);if(u<17&&u%4===3)c.H(u%8===3?32:150);if(u===18||u===20||u===22)c.act('slam');if(u===19||u===21)c.V(p.x);if(u===23)c.cold()}},
 {hp:92,fm:2,sq:.2,on(b,c){const u=b%16,p=P(),A=c.A,m=(A.x0+A.x1)/2,w=A.x1-A.x0;if(b%1){if(u>8&&u<12)c.V(p.x);return}if(u===0||u===2)c.half((u===0)===(p.x<m)?0:1);if(u===1)c.H(150);if(u>=4&&u<8){c.icy(A.x0+w*((u*3+(b/16|0))%7+.5)/7);c.icy(p.x)}if(u===8||u===10||u===11)c.act('blink');if(u===9)for(const a of [.5,1.2,1.94,2.64])c.D(p.x,a);if(u===12)c.fan(9);if(u===13)c.act('slam');if(u===15)c.cold(A.x0+30),c.cold(A.x1-30)}},
 {t:1,dk:.62,kneel:1,cap:['ri','Do you know how long it’s been since anybody got this far?'],cap2:['kr','You could just stop.'],cap3:['ri','I’ve forgotten how.'],on(b,c){if(b%1)return;const p=P();if(b===6||b===26)c.warm(b===6?-1:1);if(b%4===0&&b>6&&b<60)c.V(p.x);if(b%8===4&&b>16&&b<60)c.H(32);if(b%16===10&&b>30&&b<60){c.V(p.x-90);c.V(p.x+90)}}},
 // and again
 {hp:56,fm:3,big:1,pre:2,on(b,c){const k=(b/8|0)%5,u=b%8,p=P(),A=c.A,w=A.x1-A.x0;if(b<1)return;if(k===0){if(u<4)c.act('dash'),b%1===0&&c.V(p.x);if(u===5)c.act('slam');if(u===6)c.cold();if(u===7)c.act('slam')}else if(k===1){if(b%1===0&&u<6)for(let i=0;i<4;i++)c.D(p.x,i*Math.PI/4+u*.26+.1);if(u===6||u===7)c.act('blink')}else if(k===2){if(u<4){const i=u*2;c.V(A.x0+(i+.5)*w/8,1);c.V(A.x1-(i+.5)*w/8,1)}if(u===4||u===6)c.half((u===4)===(p.x<(A.x0+A.x1)/2)?0:1);if(u===7)c.act('slam')}else if(k===3){if(u<4&&b%1===0)c.gate(u%2?-1:1,u%3);if(u===4)c.act('dash');if(u===5)c.act('blink');if(u===6)c.fan(11);if(u===7)c.act('dash')}else{if(b%1===0&&u<6){c.orbs(9,u*.35,5);c.H(u%2?150:32)}if(u===6||u===7)c.act('slam')}}},
 {hp:56,fm:3,big:1,on(b,c){const u=b%16,p=P(),A=c.A;if(u===1)c.star(3,.012*((b/16|0)%2?-1:1),6);if(b%1){if(b%2===.5&&u>8)c.V(p.x);return}if(u<7&&u%2===0)c.orbs(8,b*.37,4.4);if(u===3||u===6)c.V(p.x);if(u>=8&&u<12)c.act(u%2?'dash':'blink');if(u===12)c.act('slam');if(u===13)c.cold();if(u===14)c.half(p.x<(A.x0+A.x1)/2?0:1);if(u===15)c.act('slam')}},
 // nothing works on her. there's just this much of it left
 {t:1,fm:3,big:1,hv:120,scream:1,mid:1,on(b,c){const p=P();if(b>=44)return;if(b===1)c.star(5,.0115,14);if(b===16)c.star(5,-.0125,13);if(b===30)c.star(6,.0125,14);if(b%1===0){if(b%2===0)c.orbs(9+(b>24?3:0),b*.43,3.9,b%4?.004:-.004);if(b%4===3)c.V(p.x);if(b%8===7)c.H(32)}else if(b>30&&b%2===.5)c.V(p.x)}},
 {end:1,on(){}}];
const TOT=PH.reduce((a,q)=>a+(q.hp||0),0)+1,FL=[];{let h=TOT;for(const q of PH){h-=q.hp||0;FL.push(h)}}
const W0=WHO.rime,F=W0.foes[0];F.hp=TOT;F.heavy=1;W0.hard=0;W0.ev=1e9;W0.amb=()=>{};
W0.s='Second to nobody but one';
// ---- where she is while all that's going on
const pose9=(e,n,r)=>e.b&&e.b.play(n,r);
W0.mv={song:{w:()=>1,cd:1,go(e,s,p){const q=e.rm;if(!q)return;const A=MN.st().A,ph=PH[q.ph],bt=RS.pt/BT,a=q.act,mid=(A.x0+A.x1)/2;e.po=0;const hv=ph.hv||0;
 if(a){let u=a.b-bt;u=-u;if(a.ser!==RS.ser&&u<-4){q.act=null;return}
  if(a.k==='dash'){if(u<-.32){e.gone=0;face(e);if(!a.a){a.a=1;tele(e,'#ff8aa0');pose9(e,'guard',true);e.done=0}const wx=p.x-e.f*230,dx=clamp(wx-e.x,-13,13);go(e,dx*.7);e.y+=(A.f-e.y)*.3}else if(u<.62){if(a.a===1){a.a=2;pose9(e,'lash2',true);cut(e,1.3);snd('swish',{v:.9,r:1.1});e.y=A.f}go(e,e.f*24);near(e,-24,140,84,20,12);if(S.t%2===0)S.fx.push({k:'d',x:e.x,y:e.y-R9(0,110),vx:0,vy:0,l:22,m:22,c:cI()[1],s:3,g:0})}else q.act=null}
  else if(a.k==='slam'){if(u<-1.15){}else if(u<-.3){if(!a.a){a.a=1;e.gone=0;e.done=0;tele(e,'#ff8aa0');pose9(e,'lashD',true)}e.air=1;e.x+=clamp(clamp(p.x+p.vx*4,A.x0+40,A.x1-40)-e.x,-34,34)*.4;e.y+=(A.f-300-e.y)*.2;e.sh=clamp(u+1.3,0,1)}else if(u<0){if(!a.y)a.y=e.y;const k=(u+.3)/.3;e.y=a.y+(A.f-a.y)*k*k;near(e,-46,46,20,90,8)}else if(a.a!==3){a.a=3;e.y=A.f;e.air=0;e.sh=0;e.done=0;boom(e.x,A.f,11,['#ffffff',cI()[1]]);near(e,-104,104,46,20,11);for(const d of [-1,1])wave(e.x+d*60,d,8.4,'snow',50);snd('glass',{v:.8,r:.7})}else if(u>.8)q.act=null}
  else if(a.k==='blink'){if(u<-.95){}else if(u<-.42){if(!e.gone){puff(e.x,e.y-60,14,['#ffffff',cI()[1]],5);snd('cloth',{v:.7,r:1.3});e.gone=1}if(!a.a){a.a=1;a.d=Math.random()<.5?-1:1}const x=clamp(p.x+a.d*104,A.x0+34,A.x1-34);if(S.t%2===0)S.fx.push({k:'d',x:x+R9(-20,20),y:A.f-R9(0,120),vx:0,vy:0,l:12,m:12,c:'#ff8aa0',s:3,g:0});a.x=x}else if(u<0){if(a.a===1){a.a=2;e.gone=0;e.x=a.x;e.y=A.f;e.air=0;face(e);e.done=0;pose9(e,'guard',true);tele(e,'#ff8aa0')}}else if(u<.3){if(a.a===2){a.a=3;pose9(e,'lash4',true);cut(e,1.1);snd('swish',{v:1,r:1.2})}near(e,-30,138,90,24,11)}else if(u>.75)q.act=null}
  return}
 // between things
 e.gone=q.hid?1:0;e.air=0;e.sh=0;if(ph.kneel){e.gone=0;e.x+=(mid-e.x)*.05;e.y+=(A.f-e.y)*.1;if(e.b.name!=='kneel')pose9(e,'kneel',true);return}if(ph.up){e.y+=(A.f-520-e.y)*.05;e.gone=e.y<A.f-400?1:0;return}
 if(hv){e.air=1;const wx=ph.mid?mid:clamp(p.x-e.f*250,A.x0+70,A.x1-70);e.x+=clamp(wx-e.x,-200,200)*(ph.mid?.07:.018);e.y+=(A.f-hv+Math.sin(S.t*.05)*10-e.y)*.08;if(S.t%30===0)face(e);if(S.t%60===0)pose9(e,'reach',true);return}
 e.y+=(A.f-e.y)*.25;face(e);const D=Math.abs(p.x-e.x),v=D>210?3:D<90?-1.6:0;go(e,e.f*v);if(e.b)e.b.play(v?'walk':'stance')}}};
// ---- running it
const start=e=>{const q=e.rm={ph:0,k:-1,ser:-1,hid:0,dk:0,fm:1,A0:{...MN.st().A}};e.p2=e.p3=1;Q9=q;RS.begin();RS.nx=i=>{const f=PH[i];return f.t||q.done?i+1:i};enter(e,q)};
const enter=(e,q)=>{const B=MN.st(),i=RS.i,ph=PH[i],nw=i!==q.ph||q.ser<0;q.ser=RS.ser;q.k=-1;if(!nw)return;if(i>0){B.q=B.q.filter(z=>z.k==='warm');e.done=1}q.ph=i;q.done=0;q.hid=0;q.act=null;q.cap=ph.cap?0:-1;q.wd=P().x>(B.A.x0+B.A.x1)/2?1:-1;q.wd*=-1;
 if(ph.fm&&ph.fm!==q.fm||ph.big&&i){q.fm=ph.fm||1;S.flash=.7;punch(16,30);snd('boom',{v:1,r:.7});snd('glass',{v:1,r:.5});snd('glass',{v:1,r:.8});for(let k=0;k<5;k++)puff(e.x,e.y-20-k*24,14,['#ffffff',cI()[1]],8);SC5.blow(8,e.x);ring(e.x,e.y-80,'#ffffff',300);ring(e.x,e.y-80,'#ff4a68',420)}else if(i){ring(e.x,e.y-80,'#a8e0f4',220);punch(5,10);snd('eerie',{v:.4,r:.8})}e.fm=q.fm;
 if(ph.end){e.hp=1;q.last=1;q.act=null;e.gone=0;e.air=0;B.q=[];S.flash=.9;RS.free=1}};
const kitF=(e,q)=>{const B=MN.st(),A=B.A,p=P();let W=0,bb=0;const s=o=>shot({w8:W,...o});return{e,A,get wd(){return q.wd},at(w,b){W=Math.max(6,Math.round(w));bb=b},act(k){if(!q.act||q.act.b<bb-.3)q.act={k,b:bb,ser:RS.ser}},
 V(x,m){s({k:'lnc',x:clamp(x,A.x0+6,A.x1-6),y:A.f-60,a:Math.PI/2,r:m?26:19,l:W+15})},H(h){s({k:'lnc',x:(A.x0+A.x1)/2,y:A.f-h,a:0,r:16,l:W+15,big:1})},D(x,a){s({k:'lnc',x,y:A.f-44,a,r:15,l:W+15})},
 fl(x,w,h){s({k:'flr',x,w9:w,h9:h,l:W+26})},cold(x){const o={k:'cold',x:x==null?e.x:x,y:x==null?e.y-60:A.f-50,l:96};q.late.push([W-6,o])},icy(x){const w=W-37;shot({k:'icy',x:clamp(x,A.x0+20,A.x1-20),y:A.f-640,w8:Math.max(2,w),r:14,l:260})},
 orbs(n,a0,sp,tn){for(let i=0;i<n;i++)s({k:'orb',o:e,x:e.x,y:e.y-74,a:a0+i/n*TAU9,a9:!i,sp,tn,r:9,l:W+330})},fan(n){const c=Math.atan2(p.y-44-(e.y-74),p.x-e.x);for(let i=0;i<n;i++)s({k:'orb',o:e,x:e.x,y:e.y-74,a:c+(i-(n-1)/2)*.17,a9:!i,sp:7.4,r:9,l:W+200})},
 dag(){const d=Math.random()<.5?-1:1;shot({k:'hang9',x:clamp(p.x+d*R9(170,260),A.x0+20,A.x1-20),y:A.f-R9(120,230),w8:Math.max(20,W-8),r:9,l:260})},
 gate(d,g){const z=[[70,150],[150,120],[34,96]][g];shot({k:'gate',px:p.x,x:-1e6,d9:d,v:7.4,gy:z[0],gh:z[1],w8:W,l:W+230})},half(i){const w=(A.x1-A.x0)/2;shot({k:'half9',x:i?A.x0+w:A.x0,w9:w,w8:W,l:W+30})},
 star(n,va,beats){s({k:'star',o:e,x:e.x,y:e.y-74,n9:n,va,a:Math.atan2(p.y-44-e.y+74,p.x-e.x)+Math.PI/n,l:W+Math.round(beats*SPB)})},gone(v){q.hid=v?bb:0;if(v&&!e.gone){puff(e.x,e.y-60,16,['#ffffff','#a8dcff'],5);e.gone=1}},warm(d){shot({k:'warm',x:clamp(p.x+d*220,A.x0+80,A.x1-80),y:A.f-460,l:1400})}}};
const run9=()=>{const B=MN.st();if(!B||B.i!=='rime')return;const e=B.E[0],p=P();if(B.st!=='on'){if(B.st==='in'){RS.load(0)}else if(e.rm&&!e.rm.over){e.rm.over=1;Object.assign(B.A,e.rm.A0);if(RS.on&&RS.i<16){RS.jump(16,0,1);RS.free=1}}if(RS.on)RS.tick();return}if(S.talk||e.hp<=0||S.dead)return;
 if(!e.rm)start(e);const q=e.rm;q.late=q.late||[];RS.tick();if(RS.ser!==q.ser)enter(e,q);const ph=PH[q.ph],bt=RS.pt/BT;if(e.m!=='go'&&e.m!=='hurt'){e.m='go';e.mv='song';e.s=0}
 q.late=q.late.filter(z=>{if(--z[0]>0)return 1;shot(z[1]);snd('glass',{v:.6,r:.8});return 0});
 if(q.hid&&bt>q.hid+.6)q.hid=0;
 // what's next, two beats before it is
 if(!q.done&&!(RS.pend&&RS.pend.w<LEN[RS.i]-.05)){const C=q.kit||(q.kit=kitF(e,q)),LD=2;if(ph.cue){while(q.k+1<ph.cue.length&&ph.cue[q.k+1]<=RS.pt+LD*BT){q.k++;const w=(ph.cue[q.k]-RS.pt)*60;if(w>12){C.at(w,ph.cue[q.k]/BT);ph.c(q.k+(q.lp||0),C)}}}else while((q.k+1)/2<=bt+LD){q.k++;const b=q.k/2;if(b*BT>=LEN[RS.i]-.05)continue;const w=(b-bt)*SPB;if(w>12){C.at(w,b);ph.on(b,C)}}}
 // she's had enough of this bit
 if(ph.hp&&!q.done&&e.hp<=FL[q.ph]+.001){q.done=1;e.hp=FL[q.ph];q.act=null;const n=q.ph+1,pr=PH[n].pre||0;B.q=B.q.filter(z=>z.k==='wave');e.gone=0;ring(e.x,e.y-80,'#ffffff',160);snd('glass',{v:.9,r:.9});S.stop=5;p.mend=Math.min(MX(),p.mend+6);if(pr){// right up to the edge of it, and then
   const L=LEN[q.ph],at=L-pr*4*BT;if(RS.pt<at-4*BT)RS.jump(q.ph,at)}else RS.jump(n)}
 if(ph.wind){if(!p.dash)p.x+=q.wd*1.5;S.wind+=(q.wd*7-S.wind)*.08;if(S.t%2===0)S.fx.push({k:'d',x:p.x-q.wd*R9(300,700),y:B.A.f-R9(0,320),vx:q.wd*R9(14,22),vy:R9(-.6,1),l:50,m:50,c:'#ffffff',s:R9(1.4,3.4),g:0})}
 const sq=ph.sq||0,w0=q.A0.x1-q.A0.x0;B.A.x0=lerpn(B.A.x0,q.A0.x0+w0*sq,.02);B.A.x1=lerpn(B.A.x1,q.A0.x1-w0*sq,.02);if(sq&&(e.x<B.A.x0+30||e.x>B.A.x1-30))e.x=clamp(e.x,B.A.x0+30,B.A.x1-30);
 q.dk=lerpn(q.dk,q.done?.2:ph.dk||0,.05);e.pl=Math.max(0,1-(bt%1)*1.6);
 const cp=ph.cap2&&bt>30?bt>44?ph.cap3:ph.cap2:ph.cap;q.cp=cp&&bt>3&&bt<(ph.cap2?60:14)?cp:null;
 if(q.last){e.x+=0;if(e.b.name!=='kneel')e.b.play('kneel',true);e.y+=(B.A.f-e.y)*.2;e.m='rest';e.cd=1e9;e.s=0}};
{const l0=live;live=function(...a){const r=l0(...a);if(S&&SC5.world()&&!S.mode&&!SC5.P.on()&&!(S.stop>0))run9();return r}}
// she won't go past the end of the bit she's in
{const h0=miniHit;miniHit=function(e,d,kx,kind){const q=e.rm;if(!q||!MN.st())return h0(e,d,kx,kind);if(q.last)return h0(e,d,kx,kind);const f=PH[q.ph].hp&&!q.done?FL[q.ph]:e.hp,m=e.hp-f;if(m<=0){ring(e.x,e.y-70,'#cfe8ff',46);snd('clang',{v:.4,r:1.6,x:e.x,y:e.y});return}return h0(e,Math.min(d,m),kx,kind)}}
// ---- the light, and the beat in it
{const b0=F.bg;F.bg=(g,e,t)=>{b0(g,e,t);const f=e.fm||1,N=e.b.j.neck;if(f>1)glow(g,N[0],N[1],300,f===3?'230,220,255':'255,50,80',.16+.2*(e.pl||0))}}
{const l0=SC5.R.live;SC5.R.live=function(vis,L,sx,sy,z){const B=MN.st(),e=B&&B.i==='rime'&&B.st!=='out'?B.E[0]:null,q=e&&e.rm;if(q&&Lz9()){const g=ctx,c=S.cam,p=P(),w=W/z+80,h=H/z+80,x0=c.x-w/2,y0=c.y-h/2,ph=PH[q.ph];g.save();
  if(ph.big||q.fm>1){g.globalAlpha=(ph.big?.2:.12)+.16*(e.pl||0)*(ph.big?1:.6);g.globalCompositeOperation='lighter';const m=g.createRadialGradient(c.x,c.y,h*.3,c.x,c.y,w*.62);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(1,q.fm===3?'rgba(170,160,230,1)':'rgba(220,30,70,1)');g.fillStyle=m;g.fillRect(x0,y0,w,h);g.globalCompositeOperation='source-over'}
  if(q.dk>.02){g.globalAlpha=q.dk;const m=g.createRadialGradient(p.x,p.y-44,50,p.x,p.y-44,300);m.addColorStop(0,'rgba(4,4,18,0)');m.addColorStop(1,'rgba(4,4,18,1)');g.fillStyle=m;g.fillRect(x0,y0,w,h)}g.restore()}l0(vis,L,sx,sy,z)}}
const Lz9=()=>SC5.L.on();
// ---- how many bits of her there are, and what she says while she's doing it
{const h0=hud;hud=function(sx,sy){const r=h0(sx,sy);const B=MN.st();if(!B||B.i!=='rime'||B.st!=='on'||S.seq||S.mode||SC5.P.on()||SC5.K.open())return r;const e=B.E[0],q=e.rm;if(!q)return r;const g=ctx,w=470,x=W/2-w/2,y=H-34;g.save();g.fillStyle='#3a1420';g.fillRect(x+w*.5-2,y-3.4,4,8);{const v=clamp(e.hp/e.max,0,1),s=B.sh?B.sh[0]:v;g.fillStyle=v>.5?'#ff4a62':s>.5?'#ffd0a8':'#3a1420';g.fillRect(x+w*.5-2,y-3.4,4,8)}for(let i=0;i<FL.length;i++)if(PH[i].hp&&FL[i]>1){const u=x+w*FL[i]/TOT;g.fillStyle=INKW;g.fillRect(u-1,y-4,2,9)}
  if(q.cp){q.ca=Math.min(1,(q.ca||0)+.04);q.cl=q.cp}else q.ca=Math.max(0,(q.ca||0)-.04);if(q.ca>0&&q.cl){g.globalAlpha=q.ca;text(q.cl[1],W/2,H*.2,26,q.cl[0]==='kr'?'#ffd0dc':'#e4f2ff','center',SF,'italic 600')}g.restore();return r}}
SC5.RM={PH,FL,TOT,LEN};
}
