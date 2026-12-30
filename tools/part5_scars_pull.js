// ================= when she's down, the triangle comes and gets her. and Scar mode, where it can't =================
{
const {T5r,RED,HOTP,K5}=SC5.kit,Lz=SC5.L,k9=()=>S&&S.sv&&S.sv.k9,ez=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
// ---- one life. SC5.sm is on while that run is the one being played. it has a save of its own
const one=()=>!!(SC5.sm&&k9()&&!k9().smw),rec=()=>G.save.scN||(G.save.scN={n:0,w:0,b:0});
const HOLD=45,LEN=92,CUT=50;let Q=null,SE=null;
const free=()=>{if(Q&&Q.b){if(Q.od)Q.b.draw=Q.od;else delete Q.b.draw}Q=null};
const start=(p)=>{const b=p.b,q=S.kr,m=b.j.mid;Q={t:0,b,od:Object.prototype.hasOwnProperty.call(b,'draw')?b.draw:null,dr:b.draw,x0:q.tx,y0:q.ty,x:q.tx,y:q.ty,r:5,a:0,on:1,gone:0,out:0,l:0,cx:m[0],cy:m[1],cut:one()};
 b.draw=function(g,o){const q=Q;if(!q||q.b!==this)return Object.getPrototypeOf(this).draw.call(this,g,o);if(q.gone)return;const [x,y,s,r]=pose();g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.translate(-q.cx,-q.cy);q.dr.call(this,g,o);g.restore()};snd('magic',{v:.4,r:.6});snd('tri_call',{v:.9,r:.85})};
// where her middle is, how big, how far round
const pose=()=>{const q=Q;if(q.out){const e=1-Math.pow(1-clamp(q.t/22,0,1),3);return [q.cx,q.cy,Math.max(.02,e),(1-e)*-3*S.p.f]}const u=q.l;return [lerpn(q.cx,q.x,Math.pow(u,1.5)),lerpn(q.cy,q.y,Math.pow(u,.9)),Math.max(.02,1-Math.pow(u,2.6)),u*u*3.4*S.p.f]};
const step=p=>{const q=Q,t=++q.t,m=p.b.j.mid;q.cx=m[0];q.cy=m[1];
 const e=ez(t/26),X1=q.cx,Y1=p.y-128;if(!q.sn){q.x=lerpn(q.x0,X1,e);q.y=lerpn(q.y0,Y1,e)+Math.sin(t*.12)*2;q.r=lerpn(5,25,ez((t-6)/26));q.a+=.03+.16*ez((t-30)/50)}
 if(t===24){snd('tri_pull',{v:1});snd('whip',{v:.8,r:.8});snd('kjing',{v:.7,r:1.2})}if(t>24&&t<LEN&&t%9===0&&!q.sn)snd('swish',{v:.3,r:.6+t*.008});
 if(q.cut){if(t<CUT)q.l=.3*ez((t-28)/22);else if(t===CUT){q.sn=1;q.vy=0;snd('tear',{v:1,r:.7});snd('whip',{v:1,r:.6});snd('boom',{v:.8,r:.7});punch(6,14);for(let i=0;i<16;i++)S.fx.push({k:'d',x:q.x,y:q.y,vx:R(-5,5),vy:R(-5,4),l:30,m:30,c:RED,s:2.2,g:.1})}else{q.l=Math.max(0,q.l-.03-(t-CUT)*.006);if(q.l===0&&!q.th){q.th=1;snd('soft',{v:1,r:.5});snd('squish',{v:.6,r:.7});S.shake=Math.max(S.shake,5)}}}
 else{q.l=Math.pow(clamp((t-30)/50,0,1),1.7);if(t>30&&t<80&&t%2===0){const a=R(0,TAU),r=R(40,90);S.fx.push({k:'d',x:q.x+Math.cos(a)*r,y:q.y+Math.sin(a)*r,vx:-Math.cos(a)*r*.07,vy:-Math.sin(a)*r*.07,l:16,m:16,c:Math.random()<.4?HOTP:RED,s:1.8,g:0})}
  if(t===80){q.gone=1;snd('tri_burst',{v:.8,r:1.1});punch(4,10);ring(q.x,q.y,RED,120)}if(t>80)q.r=25*(1-ez((t-80)/10))}
 if(t>=LEN){q.on=0;S.dead=q.cut?66:78}};
{const d0=SC5.die9;SC5.die9=(n,p)=>{if(n===1){free();if(one())lost(p)}const k=k9();
 if(!Q&&n===HOLD-1&&p.g&&S.kr&&S.kr.tri&&k&&k.tri&&p.b.j&&!(SC5.X.bare&&SC5.X.bare()))start(p);
 if(Q&&Q.on){d0(64,p);S.dead=HOLD;step(p)}else d0(n,p);
 if(n>=93&&one())over()}}
// the triangle, and what it holds her with
const tri=(g,q)=>{const J=q.b.j,al=q.out?1:1;g.save();g.lineCap=g.lineJoin='round';
 if(!q.out&&!q.gone){const [x,y,s,r]=pose(),c=Math.cos(r)*s,d=Math.sin(r)*s,at=p=>[x+(p[0]-q.cx)*c-(p[1]-q.cy)*d,y+(p[0]-q.cx)*d+(p[1]-q.cy)*c],L=[J.aF[0],J.neck,J.mid,J.hip,J.aB[2],J.lF&&J.lF[2]||J.hip];
  L.forEach((p,i)=>{const k=ez((q.t-(i?22+i*3:0))/9);if(k<=0||!p)return;const e=at(p),v=T5r(q.x,q.y,q.r*.9,q.a)[i%3],w=Math.sin(S.t*.3+i*2)*(1-q.l)*(k<1?14:5);let B=[lerpn(v[0],e[0],k),lerpn(v[1],e[1],k)];if(q.sn){const f=Math.min(1,(q.t-CUT)/16);for(const [a,b,h] of [[v,e,1],[e,v,0]]){const m=[lerpn(a[0],b[0],.46*(1-f*.6)),lerpn(a[1],b[1],.46*(1-f*.6))+f*30*(h?1:.4)];g.globalAlpha=clamp(1-(q.t-CUT-14)/22,0,1);for(const [lw,cc] of [[2.6,'#7a0d20'],[1.2,RED]])K5(g,cc,lw,[a,[(a[0]+m[0])/2+w*2*f,(a[1]+m[1])/2+f*18,m[0],m[1]]])}g.globalAlpha=1;return}
   for(const [lw,cc] of [[4,'rgba(255,40,70,.22)'],[1.9,RED],[.7,HOTP]])K5(g,cc,lw,[v,[(v[0]+B[0])/2+w,(v[1]+B[1])/2,B[0],B[1]]])})}
 if(q.r>.4){const f=q.sn?q.t-CUT:0,G=Math.max(0,1-f/20);g.save();g.globalCompositeOperation='lighter';const m=g.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*4.2);m.addColorStop(0,`rgba(255,60,90,${.5*G})`);m.addColorStop(1,'rgba(255,40,70,0)');g.fillStyle=m;g.fillRect(q.x-q.r*5,q.y-q.r*5,q.r*10,q.r*10);g.restore();
  if(q.sn){const V=T5r(0,0,q.r,q.a);for(let i=0;i<3;i++){const a=V[i],b=V[(i+1)%3],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;g.save();g.globalAlpha=clamp(1-(f-22)/18,0,1);g.translate(q.x+mx+mx*f*.05,q.y+my+my*f*.03+f*f*.09);g.rotate(f*.05*(i-1||.6));for(const [lw,cc] of [[7,'#12080e'],[4,G>.05?RED:'#4a1420'],[1.4,G>.4?HOTP:'#6e2230']])K5(g,cc,lw,[[a[0]-mx,a[1]-my],[b[0]-mx,b[1]-my]]);g.restore()}}
  else{const V=T5r(q.x,q.y,q.r,q.a);if(!q.out&&q.t>28){g.fillStyle=`rgba(18,2,8,${.85*ez((q.t-28)/20)})`;g.beginPath();V.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()}const u=clamp(q.r/25,.3,1);for(const [lw,cc] of [[8*u,'#12080e'],[4.6*u,RED],[1.7*u,HOTP]])K5(g,cc,lw,V,1)}}
 g.restore()};
{const w0=wDraw;wDraw=function(L,sx,sy,z){w0(L,sx,sy,z);const q=Q;if(q&&S&&S.kr&&(S.dead||q.out)){tri(ctx,q);if(q.r>1&&!(q.sn&&q.t>CUT+16))L.push([sx(q.x),sy(q.y),q.r*9*z,RED,.8])}};
 const u0=SC5.unplay;SC5.unplay=(...a)=>{free();SE=null;return u0(...a)};
 const s0=SC5.shut;SC5.shut=(...a)=>{const r=s0(...a);SC5.sm=0;SE=null;return r};
 const k0=SC5.keep;SC5.keep=(...a)=>{if(S&&one()&&(S.dead||SE))return;return k0(...a)};
 const t0=SC5.story;SC5.story=f=>{SE=null;if(SC5.sm){const r=rec();if(f){r.n++;delete G.save.scars9s}}const r=t0(f),k=k9();if(k&&k.tm==null){k.tm=0;if(!f)k.tmx=1}if(k&&rec().w)k.dyo.includes('closed')||k.dyo.push('closed');if(one()&&f){(S.noteQ||(S.noteQ=[])).push([200,()=>{note('Scar mode','One life. If she dies, it’s over');S.note.long=1;S.note.kr=1}])}return r}}
SC5.F.dyes.push({id:'closed',n:'Closed Wound',c:'#c9a24a'});
// ---- what did it
const bossN=()=>{const B=SC5.MN.on()&&SC5.MN.st();return B&&B.w&&B.w.n};
const who=p=>{const b=bossN();if(b)return b;const L=S.en.filter(e=>e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<420).sort((a,c)=>Math.abs(a.x-p.x)-Math.abs(c.x-p.x)),F=L[0]&&L[0].lt&&SC5.L.FT[L[0].lt];if(S.lhF&&S.t-S.lhF<4)return 'The ground';return F&&F.n||(L[0]?'Somebody in a mask':'Something she never saw')};
const where=()=>SC5.N.on()?'The fire':SC5.X.on()?'The mine':Lz.on()?Lz.REG[Lz.id()].n:REG[11].n,beat=k=>(k.bw||[]).length+(k.mw||[]).length+(k.sq?1:0);
let LS=null;const lost=p=>{const k=k9(),r=rec();LS={w:who(p),r:where(),t:k.tm||0,n:beat(k)};r.b=Math.max(r.b||0,LS.n);r.l=LS;delete G.save.scars9s;saveGame()};
const over=()=>{if(SE)return;SE={k:'x',t:0,i:0,...LS};free();hush()};
const win=()=>{const k=k9(),r=rec();k.smw=1;r.w++;r.b=Math.max(r.b||0,beat(k));r.t=Math.min(r.t||1e9,k.tm||1);k.dyo.includes('closed')||k.dyo.push('closed');SE={k:'w',t:0,i:0,r:where(),t9:0,n:beat(k)};SE.tm=k.tm;hush();snd('gong',{v:.7});SC5.keep()};
const opts=()=>SE.k==='w'?[['Keep playing',()=>{SE=null;S.fade=1}],['Main menu',()=>leave()]]:[['Try again',()=>SC5.SM.go(1)],['Main menu',()=>leave()]];
{const l0=live;live=function(p,mk){if(S&&SE&&SC5.world()){const q=SE;q.u=(q.u||0)+1;S.fade=0;if(q.u===2&&q.k==='x')snd('gong',{v:.5,r:.5});if(q.u>70){const L=opts(),d=(pressed('down')||pressed('right')?1:0)-(pressed('up')||pressed('left')?1:0);if(d){q.i=(q.i+d+L.length)%L.length;sfx('blip')}if((pressed('confirm')||pressed('jump'))&&!q.go){sfx('select');if(q.k==='x'&&q.i===0)q.go=1;L[q.i][1]()}}return}
 const r=l0(p,mk);if(S&&S.p&&SC5.world()&&k9()&&!SE){const k=k9(),q=Q;if(!S.mode)k.tm=(k.tm||0)+1;
  if(q&&!S.dead){if(!q.out){if(q.gone){q.gone=0;q.out=1;q.t=0;q.sn=0;snd('tri_ping',{v:.8});snd('magic',{v:.4,r:1.2})}else free()}else{q.t++;const m=q.b.j&&q.b.j.mid||[S.p.x,S.p.y-40],e=ez((q.t-8)/20);q.cx=m[0];q.cy=m[1];q.x=lerpn(m[0],S.kr.tx,e);q.y=lerpn(m[1],S.kr.ty,e);q.r=lerpn(30*Math.min(1,q.t/6),5,e);q.a+=.2*(1-e);if(q.t>28)free()}}
  if(one()&&k.fin&&!S.dead&&!S.talk&&!SC5.END.on())win()}return r};
 const h0=hud;hud=function(sx,sy){h0(sx,sy);if(S&&SE&&SC5.world())draw()}}
// ---- the end of it. her word for it is the one on the title, so it gets the same cut
function draw(){const g=ctx,q=SE,u=q.u||0,w=q.k==='w',a=ez(u/26),k=k9(),r=rec(),RC=w?'#c9a24a':RED;g.save();g.globalAlpha=1;g.fillStyle='#07040b';g.fillRect(0,0,W,H);const m=g.createRadialGradient(W/2,190,20,W/2,190,560);m.addColorStop(0,w?`rgba(150,110,40,${.34*a})`:`rgba(140,14,40,${.36*a})`);m.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=m;g.fillRect(0,0,W,H);
 // three sides of it. they come apart, or they close
 const f=w?1-ez(u/50):ez((u-6)/60),V=T5r(0,0,70),fall=w?0:f;for(let i=0;i<3;i++){const A=V[i],B=V[(i+1)%3],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;g.save();g.globalAlpha=a;g.translate(W/2+mx*(1+f*.5),176+my*(1+f*.35)+fall*[6,26,14][i]+Math.sin(u*.02+i*2)*3);g.rotate(f*[.16,-.3,.24][i]);g.shadowColor=RC;g.shadowBlur=w?26:16*(1-f*.5);for(const [lw,c] of [[15,'#12080e'],[8,w?RC:mixC(f)],[2.6,w?'#fff0c0':HOTP]])K5(g,c,lw,[[A[0]-mx,A[1]-my],[B[0]-mx,B[1]-my]]);g.restore()}
 g.globalAlpha=a;text(w?'It closed':'It’s over',W/2,322,60,'#fff3ee','center',SF,'700');text(w?'Scar mode, all the way through on one life':'One life. That was it',W/2,366,21,w?'#e8cf94':'#ff9aa8','center',SF,'italic 500');
 const F=[['Time',hmS((w?q.tm:q.t9||LS&&LS.t||0)/60)],...(w?[]:[['What did it',q.w||'']]),['Where',q.r||''],['Bosses beaten',String(q.n||0)],...(w?[['Yours now','Closed Wound, a colour for any outfit']]:[['Most bosses in one life',String(r.b||0)]])];
 F.forEach(([n,v],i)=>{const e=ez((u-30-i*6)/18),y=424+i*33;g.globalAlpha=e;text(n,W/2-22,y,20,'#a08c98','right',SF,'500');text(v,W/2+22,y,21,'#fff3ee','left',SF,'700')});
 g.globalAlpha=ez((u-60)/20);const L=opts();L.forEach((o,i)=>{const on=q.i===i,x=W/2+(i-.5)*230;text(o[0],x,630,27,on?'#fff':'#a08c98','center',SF,on?'700':'500');if(on){g.font=`700 27px ${SF}`;const n=g.measureText(o[0]).width/2+12;g.fillStyle=RC;g.beginPath();g.moveTo(x-n,652);g.lineTo(x+n*.4,648);g.lineTo(x+n,650);g.lineTo(x+n*.2,654);g.closePath();g.fill()}});g.restore()}
const mixC=f=>f>.8?'#a3142e':RED;
// ---- pause says which one it is
{const m0=menus;menus=function(){m0();if(S&&S.mode==='pause'&&SC5.world()&&SC5.sm&&k9())text('Scar mode   ·   '+(k9().smw?'it closed':'one life')+'   ·   '+hmS((k9().tm||0)/60),W-60,H-40,19,'#ff8a9a','right',SF,'600')}}
SC5.SM={one,rec,beat,q:()=>Q,se:()=>SE,go:f=>{if(SC5.world())leave();SC5.sm=1;SC5.tst=0;SC5.story(f)},
 at:m=>G.save.scars9?2:1,
 list:m=>[...(G.save.scars9s?[['Carry on',()=>fadeTo(()=>SC5.SM.go(0))],[m.nw?'Lose this run? Press again':'Start again',()=>{if(!m.nw){m.nw=1;return}m.nw=0;fadeTo(()=>SC5.SM.go(1))}]]:[['Begin',()=>fadeTo(()=>SC5.SM.go(1))]]),['Back',()=>{m.sm=0;m.nw=0;m.sel=SC5.SM.at(m)}]]};
}
