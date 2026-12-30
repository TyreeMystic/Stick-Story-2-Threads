// ================= the five side places, still going when nobody's looking =================
{
const {X,Y,K5,F5,INKW,h9,mix}=SC5.H,Lz=SC5.L,TA=Math.PI*2,cl=clamp;
const id=()=>SC5.world&&SC5.world()&&S&&S.p&&Lz.on()&&!SC5.X.on()?Lz.id():'',calm=()=>!S.mode&&!S.seq&&!(SC5.MN.st()&&SC5.MN.st().st==='on');
let Z={};
const SW=()=>{let b=null,d=1e9;for(const p of Lz.props())if(p.t==='swing9'){const q=Math.abs(X(p.x)-S.p.x);if(q<d){d=q;b=[p.x,p.y]}}return b};
// how far over a seat is. the wind does it, or she does, running through
SC5.swa=(k,t)=>Z.id==='orph'&&Z.s?Z.s[k].a:Math.sin(t*.03+k*2)*.16;
const LP=()=>Lz.props().filter(p=>p.t==='lamp');
{const l0=live;live=function(...a){const r=l0(...a),w=id();if(!w){Z={};return r}if(Z.id!==w)Z={id:w,t:0,s:[{a:.1,v:0},{a:-.06,v:0}]};Z.t++;const p=S.p,t=S.t;
 if(w==='orph'){const q=SW();if(q)Z.s.forEach((s,i)=>{const x=X(q[0])+(i?28:-26),near=Math.abs(p.x-x)<34&&Math.abs(p.y-Y(q[1]))<90;s.v+=-s.a*.0042+(S.wind||0)*.00042*(1+.5*Math.sin(t*.017+i*2))+(near?p.vx*.0011:0);s.v*=.994;const o=s.a;s.a=cl(s.a+s.v,-.95,.95);if(o*s.a<0&&Math.abs(s.v)>.006&&Math.abs(p.x-x)<700)snd('creak',{v:cl(Math.abs(s.v)*7,.05,.24),r:1.25+i*.2,x,y:p.y,gap:9})})}
 // it goes under her every so often. it isn't in a hurry
 if(w==='drown'){if(!Z.k&&calm()&&!SC5.MN.done('tow')&&p.g&&Z.t>(Z.nx||420)&&p.x>X(12)&&p.x<X(196)&&p.y<Y(70)){const d=h9(t,3)<.5?-1:1;Z.k={x:p.x-d*900,d,y:Lz.floorAt(p.x/T-SC5.H.OX,p.y/T-SC5.H.OY-2),t:0,c:[]};snd('a_groan',{v:.34,r:.42})}
  if(Z.k){const k=Z.k;k.t++;k.x+=k.d*7.2;if(k.t%17===0&&Math.abs(k.x-p.x)<520){const cx=k.x/T-SC5.H.OX+k.d*2.4,f=Lz.floorAt(cx,k.y-3);if(Math.abs(f-k.y)<4)k.c.push([cx,f,t,h9(k.t,7)]);snd('kbreak',{v:.1+.12*(1-Math.abs(k.x-p.x)/520),r:.5+h9(k.t,9)*.3,x:k.x,y:p.y});S.shake=Math.max(S.shake||0,1.6*(1-Math.abs(k.x-p.x)/520))}if(k.t>330){Z.k=null;Z.nx=Z.t+1500+h9(t,5)*900}}}
 // the ribs. there's still something beating, and it's louder the closer she gets
 if(w==='ribs'&&!SC5.MN.done('lodger')){const d=Math.hypot(p.x-X(55),(p.y-Y(72))*1.4),n=cl(1-d/(170*T),.08,1),T9=Math.round(118-46*n);Z.b=(Z.b||0)+1;Z.n=n;if(Z.b>=T9)Z.b=0;if(calm()&&(Z.b===1||Z.b===13))snd('heavy',{v:(.05+.2*n)*(Z.b===1?1:.7),r:Z.b===1?.42:.36,gap:0})}
 // somebody's still shelling somebody, a long way off
 if(w==='war'&&!SC5.MN.done('general')){if(!Z.f&&Z.t>(Z.nx||200)){Z.f={x:.12+.76*h9(t,11),t:0,n:1+(h9(t,12)*3|0)};}if(Z.f){const f=Z.f;f.t++;if(f.t===34&&calm())snd('thunder',{v:.11,r:.62+h9(t,13)*.2});if(f.t>46){if(--f.n>0){f.t=0;f.x=cl(f.x+(h9(t,14)-.5)*.2,.08,.92)}else{Z.f=null;Z.nx=Z.t+260+h9(t,15)*620}}}}
 // the way back. they go out once she's past them
 if(w==='home9'&&!SC5.MN.done('back9'))for(const l of LP()){const x=X(l.x);if(l.off==null)l.off=0;if(!l.go&&p.x>x+70&&Math.abs(p.y-Y(l.y))<260&&p.x<x+900){l.go=1;l.gt=0}if(l.go&&l.off<1){l.gt++;l.off=l.gt<26?(l.gt%7<3?.6:.1):Math.min(1,l.off+.12);if(l.gt===27)snd('latch',{v:.3,r:.5,x,y:p.y})}}
 return r}}
// coming in from the side of a map, the picture used to jump to catch the edge of the new one. it walks there now
{const c0=camGo5;let ez=0,wa='';camGo5=function(p,...a){const c=S.cam,b=c.x,r=c0.call(this,p,...a);if(SC5.world&&SC5.world()&&Lz.on()&&!S.seq){const w=Lz.id();if(w!==wa){wa=w;ez=150}if(ez>0){ez--;const d=c.x-b,m=Math.max(9,Math.abs(p.vx||0)*.9+3);if(Math.abs(d)>m&&Math.abs(d)<420&&Math.abs(b-p.x)<640)c.x=b+Math.sign(d)*m}}else wa='';return r}}
// ---- and drawn
const inkL=(g,a,b,w,c)=>{K5(g,INKW,w+3.4,[a,b]);K5(g,c,w,[a,b])};
{const l0=Lz.live;Lz.live=function(vis,L,sx,sy,z,...a){const w=id(),g=ctx,t=S.t;
 if(w==='orph'){
  // where all of them walked, every day, in a line
  const f0=Math.floor(S.cam.x/T)-SC5.H.OX;for(let x=Math.max(9,f0-17);x<Math.min(104,f0+18);x++){const f=Lz.floorAt(x,54);if(f!==Lz.floorAt(x+1,54)||f>66)continue;const u=X(x),v=Y(f);g.fillStyle='rgba(30,22,38,.5)';g.beginPath();g.ellipse(u+20+h9(x,1)*8,v+5,25,5+h9(x,2)*2.4,0,0,TA);g.fill();g.fillStyle='rgba(168,150,166,.16)';g.beginPath();g.ellipse(u+16+h9(x,3)*12,v+3,15,2.4,0,0,TA);g.fill()}}
 if(w==='drown'&&Z.k){const k=Z.k,y=Y(k.y)+74+Math.sin(k.t*.05)*8,u=Math.min(1,k.t/40,(330-k.t)/40);if(vis(k.x,y,620)){g.save();g.globalAlpha=.62*u;g.translate(k.x,y);g.scale(k.d,1);const s=Math.sin(k.t*.11)*14;g.fillStyle='#04111c';for(const [q,a] of [[1.1,.35],[1,1]]){g.globalAlpha=.62*u*a;g.beginPath();g.moveTo(250*q,0);g.bezierCurveTo(170,-46*q,40,-62*q,-90,-34*q+s*.2);g.lineTo(-210,-10+s*.7);g.lineTo(-300*q,-58+s);g.lineTo(-268,2+s);g.lineTo(-300*q,44+s);g.lineTo(-206,12+s*.7);g.bezierCurveTo(-60,42*q,120,52*q,250*q,0);g.fill()}g.beginPath();g.moveTo(40,-50);g.lineTo(-14,-104);g.lineTo(-46,-46);g.fill();g.restore()}
  g.lineCap='round';for(const [cx,f,t0,r] of k.c){const a=cl(1-(t-t0)/170,0,1),e=cl((t-t0)/9,0,1);if(a<=0||!vis(X(cx),Y(f),120))continue;g.globalAlpha=a*.8;g.strokeStyle='#e8fbff';for(let i=0;i<5;i++){const b=.25+i*.62+r*.3,l=(16+34*h9(i,r*99|0))*e;g.lineWidth=2.2-i*.25;g.beginPath();g.moveTo(X(cx),Y(f)+5);g.lineTo(X(cx)+Math.cos(b)*l*.6,Y(f)+5+Math.sin(b)*l*.5);g.lineTo(X(cx)+Math.cos(b+.3)*l,Y(f)+5+Math.sin(b)*l);g.stroke()}g.globalAlpha=1}}
 if(w==='home9'&&!SC5.MN.done('back9')){// he's counted every time
  for(let x=14;x<150;x+=17){const f=Lz.floorAt(x,44);if([-1,1,2].some(d=>Lz.floorAt(x+d,44)!==f)||!vis(X(x),Y(f),160))continue;const n=2+((x-14)/17|0)*2,u=X(x),v=Y(f);inkL(g,[u-8,v+3],[u-6,v-66],13,'#3a2024');inkL(g,[u+66,v+3],[u+64,v-58],12,'#33191e');inkL(g,[u-14,v-52],[u+74,v-46],14,'#43262a');g.lineCap='round';for(let i=0;i<n;i++){const q=i%5,g5=i/5|0,X0=u-6+g5*25+q*4.4,y0=v-55+g5*.9;if(X0>u+70)break;g.strokeStyle='#d8a08a';g.lineWidth=1.5;g.beginPath();if(q<4){g.moveTo(X0,y0-3);g.lineTo(X0+.6,y0+7)}else{g.moveTo(X0-19,y0+6);g.lineTo(X0-1,y0-3)}g.stroke()}}
  for(const l of LP())if(l.off>0&&vis(X(l.x),Y(l.y),200)){g.save();g.globalAlpha=l.off*.8;g.fillStyle='#170a10';g.fillRect(X(l.x)-9,Y(l.y)-151,18,29);g.restore()}}
 return l0.call(this,vis,L,sx,sy,z,...a)}}
// the big soft things go over the top of everything
{const h0=hud;hud=function(sx,sy,...r){const w=id();if(w&&!S.mode&&!S.dead){const g=ctx;
 if(w==='ribs'&&Z.n){const b=Z.b||0,k=(b<10?Math.sin(b/10*Math.PI):b>12&&b<24?.6*Math.sin((b-12)/12*Math.PI):0)*Z.n;if(k>.02){g.save();g.globalCompositeOperation='lighter';for(const [x,y,q] of [[W*.5,H*1.1,1],[0,H*.4,.7],[W,H*.4,.7]]){const m=g.createRadialGradient(x,y,20,x,y,520);m.addColorStop(0,`rgba(190,40,46,${.3*k*q})`);m.addColorStop(1,'rgba(190,40,46,0)');g.fillStyle=m;g.fillRect(0,0,W,H)}g.restore()}}
 if(w==='war'&&Z.f&&Z.f.t<30&&S.p.y<Y(70)){const f=Z.f,k=Math.pow(1-f.t/30,2)*(f.t<3?f.t/3:1);g.save();g.globalCompositeOperation='lighter';const x=W*f.x,y=H*.62,m=g.createRadialGradient(x,y,6,x,y,330);m.addColorStop(0,`rgba(255,206,140,${.42*k})`);m.addColorStop(.3,`rgba(255,140,70,${.18*k})`);m.addColorStop(1,'rgba(255,110,50,0)');g.fillStyle=m;g.fillRect(x-330,y-330,660,660);g.restore()}
 if(w==='war'){g.save();g.lineCap='round';for(let i=0;i<30;i++){const s=.6+h9(i,21),d=(S.wind||0)<0?-1:1,x=(((h9(i,22)*1500+d*S.t*(2.6+Math.abs(S.wind||0)*3)*s)%1500)+1500)%1500-100,y=H*(.35+.6*h9(i,23))+Math.sin(S.t*.03*s+i)*18;g.globalAlpha=.2+.3*h9(i,24);g.strokeStyle=i%4?'#b9a596':'#ff9a5a';g.lineWidth=1.2+1.4*s;g.beginPath();g.moveTo(x,y);g.lineTo(x-d*(5+9*s),y-1.5);g.stroke()}g.restore()}}
 return h0.call(this,sx,sy,...r)}}
}
