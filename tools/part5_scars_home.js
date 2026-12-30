// ================= her window. the sun comes in and finds the picture, then the quilt. after the fire it comes in just the same and there's nothing left for it to find =================
{
const {X,Y,OX,mix,h9,K5,INKW}=SC5.H,k9=()=>S.sv.k9,TA=Math.PI*2,ez=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
const WX=X(28.5),WY=Y(20.55),R0=66,F0=Y(24),BX=X(21);
// t: how far through the morning it is. -1 is any other day
let M=-1,Q=0,LV=0,LK=0,V9={};
const burnt=()=>SC5.AF&&SC5.AF.on(),near=()=>S&&S.p&&Math.abs(S.p.x-WX)<1100&&Math.abs(S.p.y-Y(24))<700,inside=()=>S.p.x>X(20)&&S.p.x<X(40)&&S.p.y>Y(17)&&S.p.y<Y(25);
const HM=SC5.HM9={st:()=>({M,Q,LK}),set:(m,q)=>{M=m;if(q!=null)Q=q}};
{const w0=SC5.OPN.wake;SC5.OPN.wake=function(...a){M=0;Q=1;return w0.apply(this,a)}}
{const o0=SC5.OPN.off;SC5.OPN.off=function(...a){M=-1;Q=0;LK=0;return o0.apply(this,a)}}
// ---- what's out there. the same roofs both times
const view=kind=>{if(V9[kind])return V9[kind];const c=document.createElement('canvas');c.width=c.height=400;const g=c.getContext('2d');g.scale(400/160,400/160);g.translate(80,80);const D=kind==='red',P=D?['#3a0c18','#8a1c20','#dc4a2c','#ffb060']:['#262a3c','#3c4358','#6b7488','#a9adb4'];
 const m=g.createLinearGradient(0,-70,0,40);P.forEach((q,i)=>m.addColorStop(i/3,q));g.fillStyle=m;g.fillRect(-80,-80,160,160);for(let i=0;i<130;i++){const x=h9(i,1,711)*170-85,y=h9(i,2,712)*110-80,a=-.25+(h9(i,3,713)-.5)*.5,l=14+h9(i,4,714)*30;g.strokeStyle=P[clamp(((y+70)/110*4+h9(i,5,715)-.5)|0,0,3)];g.globalAlpha=.2;g.lineWidth=2+h9(i,6,716)*4;g.lineCap='round';g.beginPath();g.moveTo(x-Math.cos(a)*l/2,y-Math.sin(a)*l/2);g.lineTo(x+Math.cos(a)*l/2,y+Math.sin(a)*l/2);g.stroke()}g.globalAlpha=1;
 // the inside of his head, going round
 g.strokeStyle=D?'#2a0a14':'#1c1f2e';g.lineWidth=13;g.beginPath();g.ellipse(4,-22,66,56,0,Math.PI*.98,Math.PI*2.02);g.stroke();g.strokeStyle=D?'rgba(255,150,90,.5)':'rgba(180,190,210,.25)';g.lineWidth=1.4;g.beginPath();g.ellipse(4,-22,59,49,0,Math.PI,TA);g.stroke();
 const roofs=(y,c,n,s,seed,lit)=>{for(let i=0;i<n;i++){const w=s*(.8+h9(i,seed,7)*.5),x=-84+i*(168/n)+h9(i,seed,8)*6,h=s*(.8+h9(i,seed,9)*1.3),gone=!D&&h9(i,seed,13)<.62;g.fillStyle=c;g.beginPath();
   if(gone){g.moveTo(x,60);g.lineTo(x,y-h*.7);g.lineTo(x+w*.16,y-h*.9);g.lineTo(x+w*.3,y-h*.45);g.lineTo(x+w*.55,y-h*.3);g.lineTo(x+w*.68,y-h*.62);g.lineTo(x+w*.8,y-h*.5);g.lineTo(x+w,y-h*.8);g.lineTo(x+w,60)}else{g.moveTo(x,60);g.lineTo(x,y-h);g.lineTo(x-w*.1,y-h);g.lineTo(x+w*(.4+h9(i,seed,10)*.2),y-h-w*.6);g.lineTo(x+w*1.1,y-h);g.lineTo(x+w,y-h);g.lineTo(x+w,60)}g.fill();if(!gone){g.strokeStyle=D?'rgba(255,170,100,.6)':'rgba(190,196,210,.3)';g.lineWidth=1;g.beginPath();g.moveTo(x+w*.45,y-h-w*.55);g.lineTo(x+w*1.08,y-h);g.stroke()}
   if(lit&&D){g.fillStyle='#ffd48a';for(let j=0;j<2;j++)if(h9(i,j,seed+11)<.7)g.fillRect(x+w*(.2+j*.4),y-h*.6+h9(i,j,12)*5,2.4,3.6)}}};
 roofs(22,D?'#6c1c24':'#4a5064',11,13,3);roofs(38,D?'#3a1018':'#2c3040',8,19,5,1);roofs(62,D?'#1c0810':'#181a26',5,30,6,1);
 // the washing line. it's still up. nobody's put anything on it
 g.strokeStyle=D?'#14060c':'#0f1018';g.lineWidth=1;g.beginPath();g.moveTo(-66,14);g.quadraticCurveTo(-8,30,60,10);g.stroke();if(D)for(let i=0;i<5;i++){g.fillStyle=['#c25a58','#e8c8a8','#8a5a80','#d98a6a','#e8d8c8'][i];g.fillRect(-46+i*17,21-Math.abs(i-2)*.8,8,10+i%2*4)}
 return V9[kind]=c};
const bars=g=>{for(const P of [[[WX,WY-R0],[WX,WY+R0]],[[WX-R0,WY+10],[WX+R0,WY+10]]]){K5(g,INKW,9,P);K5(g,'#b9a89c',4.6,P)}};
// a slab of light, from the glass to wherever it's got to
const beam=(g,x,y,w,h,c,a)=>{if(a<.01)return;g.save();g.globalCompositeOperation='lighter';const m=g.createLinearGradient(WX,WY,x,y);m.addColorStop(0,`rgba(${c},${a*.5})`);m.addColorStop(1,`rgba(${c},${a*.16})`);g.fillStyle=m;g.beginPath();g.moveTo(WX-R0*.4,WY-R0*.8);g.lineTo(x-w*.5,y-h*.5);g.lineTo(x+w*.1,y+h*.5);g.lineTo(WX+R0*.1,WY+R0*.86);g.closePath();g.fill();const q=g.createRadialGradient(0,0,2,0,0,1);g.translate(x,y);g.scale(w*.62,h*.62);const p=g.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,`rgba(${c},${a})`);p.addColorStop(.55,`rgba(${c},${a*.55})`);p.addColorStop(1,`rgba(${c},0)`);g.fillStyle=p;g.fillRect(-1,-1,2,2);g.restore()};
const motes=(g,x,y,c,a)=>{g.save();g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const u=h9(i,1,731),t=S.t*(.0012+h9(i,2,732)*.001)+h9(i,3,733),v=t%1,X9=lerpn(WX,x,u)+Math.sin(S.t*.013+i)*9,Y9=lerpn(WY,y,u)+(h9(i,4,734)-.5)*70+v*34-17;g.globalAlpha=a*Math.sin(v*Math.PI)*(.4+.6*h9(i,5,735));g.fillStyle=c;g.beginPath();g.arc(X9,Y9,.8+h9(i,6,736)*1.2,0,TA);g.fill()}g.restore()};
// the quilt, while there's somebody under it, and then while there isn't
const quilt=(g,q,t)=>{const x=BX,w=172,f=F0,C=['#a83f58','#d98a96','#6a5a96','#ead0bc','#7c2f4c','#a893b8'],up=q<1?Math.sin(q*Math.PI)*26:0,off=q<1?(1-q)*52*Math.sin(Math.min(1,(1-q)*1.3)*Math.PI*.5):0,br=Math.sin(t*.04)*1.8;
 // where the top of it is, all the way along. she's thin but she's there
 const top=u=>{const lie=q>=1?1:Math.max(0,q*1.6-.6);return f-68-Math.sin(u*Math.PI)*6-lie*(13*Math.exp(-((u-.24)**2)/.03)+(8+br)*Math.exp(-((u-.5)**2)/.05)+11*Math.exp(-((u-.86)**2)/.006))-up*Math.exp(-((u-(1-q))**2)/.05)-(q<1?Math.sin(u*9-t*.22)*2.4*Math.sin(q*Math.PI):0)},bot=u=>f-18+Math.sin(u*Math.PI)*7+(q<1?Math.sin(u*11+t*.2)*2*Math.sin(q*Math.PI):0),x0=x+46+off,x1=x+w-9,N=22;
 g.save();g.beginPath();for(let i=0;i<=N;i++){const u=i/N;g.lineTo(lerpn(x0,x1,u),top(u))}for(let i=N;i>=0;i--){const u=i/N;g.lineTo(lerpn(x0-3,x1+4,u),bot(u))}g.closePath();g.lineJoin='round';g.fillStyle='#a83f58';g.fill();g.strokeStyle=INKW;g.lineWidth=4.4;g.stroke();g.clip();
 const n=7,m=3;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const P=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>{const u=a/n,v=b/m;return [lerpn(x0,x1,u),lerpn(top(u),bot(u),v)]});g.beginPath();P.forEach((p,z)=>z?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=C[(i*3+(j+1)*5)%6];g.fill();g.strokeStyle='rgba(255,238,222,.5)';g.lineWidth=1;g.setLineDash([3,3]);g.stroke();g.setLineDash([])}
 for(let i=0;i<9;i++){const u=.08+i*.105;g.strokeStyle=i%2?'rgba(30,6,26,.3)':'rgba(255,236,220,.2)';g.lineWidth=5+h9(i,1,741)*5;g.beginPath();g.moveTo(lerpn(x0,x1,u),top(u)+3);g.quadraticCurveTo(lerpn(x0,x1,u)+8,(top(u)+bot(u))/2,lerpn(x0,x1,u)+(h9(i,2,742)-.5)*20,bot(u));g.stroke()}
 const s=g.createLinearGradient(0,f-86,0,f-12);s.addColorStop(0,'rgba(255,220,200,.16)');s.addColorStop(.4,'rgba(20,6,30,0)');s.addColorStop(1,'rgba(20,6,30,.5)');g.fillStyle=s;g.fillRect(x,f-120,w+20,130);g.restore();
 // the edge she's pulled over
 g.save();g.lineCap='round';K5(g,INKW,11,[[x0+1,top(0)],[x0-3,bot(0)-2]]);K5(g,'#ead0bc',6,[[x0+1,top(0)+1],[x0-3,bot(0)-3]]);g.restore()};
const room=g=>{if(!SC5.world()||SC5.alt()||SC5.N.on()||SC5.L.on()||!near())return;const t=S.t;
 if(!burnt()){const a=M>=0?ez((M-20)/260):0;if(LV>.01||M>=0){g.save();g.beginPath();g.arc(WX,WY,R0-1,0,TA);g.clip();g.drawImage(view('red'),WX-80,WY-80,160,160);
   // it comes up behind the roofs
   const y=WY+34-40*ez((M<0?900:M)/760),m=g.createRadialGradient(WX+14,y,2,WX+14,y,74);g.globalCompositeOperation='lighter';m.addColorStop(0,'rgba(255,236,190,.95)');m.addColorStop(.12,'rgba(255,190,110,.75)');m.addColorStop(1,'rgba(255,80,40,0)');g.fillStyle=m;g.globalAlpha=.35+.65*a;g.fillRect(WX-80,WY-80,160,160);g.restore();bars(g)}
  if(Q>0)quilt(g,Q,t);
  if(M>=0){const k=1-ez((M-1500)/500),px=X(21.3)+84,py=Y(20.3)-30;
   // first the picture. then down the wall, and along the quilt
   const u=ez((M-120)/430),x=lerpn(px,BX+112,u),y=lerpn(py,F0-58,u);beam(g,x,y,lerpn(74,150,u),lerpn(86,70,u),'255,150,84',.62*a*k);motes(g,x,y,'#ffd9a0',.8*a*k)}}
 else{const px=X(24.6),py=F0-24;beam(g,px,py,96,60,'150,176,214',.34*(.8+.2*Math.sin(t*.011)));motes(g,px,py,'#cfd6e4',.5);
  // ash. it's still coming down
  g.save();for(let i=0;i<34;i++){const v=(S.t*(.0011+h9(i,1,751)*.0012)+h9(i,2,752))%1,x=X(21)+h9(i,3,753)*(X(39)-X(21))+Math.sin(S.t*.017+i*2)*16,y=lerpn(Y(18.2),F0-2,v);g.globalAlpha=.55*Math.min(1,(1-v)*8);g.fillStyle=i%4?'#8d868c':'#d8d0cc';g.beginPath();g.ellipse(x,y,1.7,.9,S.t*.03+i,0,TA);g.fill()}g.restore()}};
{const r0=roomsDraw;roomsDraw=function(...a){const r=r0.apply(this,a);if(S&&S.p&&SC5.world())room(ctx);return r}}
{const l0=live;live=function(...q){const r=l0(...q);if(!S||!S.p||!SC5.world()||SC5.OPN.on())return r;const p=S.p;
 if(M>=0){M++;if(M===70)snd('creak',{v:.16,r:.7});if(M===130)snd('v_soft',{v:.16,r:1.1});if(M>172&&Q>0){if(Q===1)snd('cloth',{v:.5,r:.8});Q=Math.max(0,Q-1/46)}if(M>2000||!SC5.world())M=-1;LV=1}else{Q=0;const w=!burnt()&&!SC5.AF?0:0;LV+=(1-LV)*.02}
 // the first time she stands in what's left, it looks where it used to look
 if(burnt()&&inside()&&!SC5.L.on()&&!SC5.N.on()){const k=k9();if(!k.wnd9){k.wnd9=1;LK=300;try{snd('wind',{v:.3,r:.6})}catch(e){}SC5.keep&&SC5.keep()}}
 if(LK>0){LK--;if(!inside()||p.atk||S.talk)LK=Math.min(LK,30)}
 return r}}
// ---- the camera. waking up, and the time she comes back, are the same shot
{const c0=camGo5;let k=0;camGo5=function(p,...a){const c=S.cam,b=[c.x,c.y,c.z],r=c0.call(this,p,...a);if(!SC5.world||!SC5.world()||S.seq){k=0;return r}
 const on=M>=0&&M<230||LK>0;k+=((on?1:0)-k)*(on?.2:.04);if(k>.004){const X9=WX-62,Y9=Y(21.2),z=1.98,m=M>=0&&M<3?1:.03;const t=[lerpn(c.x,b[0]+(X9-b[0])*m,k),lerpn(c.y,b[1]+(Y9-b[1])*m,k),lerpn(c.z,b[2]+(z-b[2])*m,k)];c.x=t[0];c.y=t[1];c.z=t[2]}
 // ---- and in a big fight: her and it, both, with the floor where it was. only as far back as it has to go
 const B=SC5.MN&&SC5.MN.st&&SC5.MN.st(),e=B&&B.st==='on'&&!S.talk&&B.E&&B.E.filter(e=>e&&e.hp>0&&isFinite(e.x)).sort((u,v)=>Math.abs(u.x-p.x)-Math.abs(v.x-p.x))[0];
 if(e&&B.A){const A=B.A,dx=Math.abs(e.x-p.x),up=Math.max(0,A.f-p.y-150,A.f-e.y-170),z=clamp(Math.min(W/(dx+500),H/(470+up*.8)),B.i==='beast'?1.24:.92,b[2]>1.4&&dx<160?1.42:1.36),dz=z-b[2];c.z=b[2]+dz*(dz<0?.06:.018);const hw=W/2/c.z;let x=lerpn(p.x,e.x,.44)+clamp(p.vx||0,-9,9)*5;x=clamp(x,p.x-hw+150,p.x+hw-150);if(isFinite(A.x0)&&A.x1-A.x0>hw*2)x=clamp(x,A.x0+hw-70,A.x1-hw+70);c.x=b[0]+(x-b[0])*.09;const y=A.f-H/2/c.z+118/c.z*1.1;c.y=b[1]+(Math.min(y,p.y+20)-b[1])*.09}
 return r}}
}
