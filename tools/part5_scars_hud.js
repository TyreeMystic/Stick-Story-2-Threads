// ================= the corner of the screen, when it's hers. her own ring: every heart is a piece of it, and the ice takes them one at a time =================
{
const {K5,F5}=SC5.kit,mix=A.mix,h9=(a,b,c=0)=>H0(a+411,b+197,c+17),IN='#150d20',CX=66,CY=66,RO=43,RI=25,PK='#ffd1dc',PK2='#dc9fab';
let U=null;
const seg=(g,a,b,ro,ri)=>{g.beginPath();g.arc(CX,CY,ro,a,b);g.arc(CX,CY,ri,b,a,true);g.closePath()};
SC5.hud=()=>{const g=ctx,p=S.p,sv=S.sv,n=sv.max,t=S.t;if(!U||U.s!==S||U.b.length!==n)U={s:S,b:Array.from({length:n},(_,i)=>i<p.hp?0:1),f:Array(n).fill(0),hp:p.hp,k:0,m:0,q:[]};
 if(p.hp<U.hp){U.k=16;for(let i=Math.max(0,p.hp);i<U.hp&&i<n;i++)U.f[i]=1}else if(p.hp>U.hp)for(let i=U.hp;i<p.hp&&i<n;i++)U.f[Math.max(0,i)]=1;U.hp=p.hp;
 // it's drawn as often as the screen likes, but it only moves on when the game does
 const go=clamp(t-(U.t==null?t-1:U.t),0,8);U.t=t;for(let z=0;z<go;z++){if(U.k>0)U.k--;U.m+=(p.mend/MX()-U.m)*.14;for(let i=0;i<n;i++){U.b[i]+=((i<p.hp?0:1)-U.b[i])*.13;if(U.f[i]>0)U.f[i]=Math.max(0,U.f[i]-.045)}for(const e of U.q){e.x+=e.vx;e.y+=e.vy;e.vy+=.09;e.l--}}
 const low=p.hp<=2&&p.hp>0,pu=low?.5+.5*Math.sin(t*.16):0,ready=p.mend>=MC(),w=TAU/n,at=i=>-Math.PI/2+(n-1-i)*w,Q=n>12?.018:.034;
 g.save();if(U.k)g.translate(Math.sin(U.k*2.3)*U.k*.34,Math.cos(U.k*3.1)*U.k*.2);g.lineJoin=g.lineCap='round';
 if(low){const m=g.createRadialGradient(CX,CY,RI,CX,CY,82);m.addColorStop(0,`rgba(255,60,70,${.2+.26*pu})`);m.addColorStop(1,'rgba(255,60,70,0)');g.fillStyle=m;g.fillRect(CX-82,CY-82,164,164)}
 g.fillStyle=IN;g.beginPath();g.arc(CX,CY,RO+5,0,TAU);g.fill();
 // the middle. it fills with whatever it is that keeps her going
 g.save();g.beginPath();g.arc(CX,CY,RI-2,0,TAU);g.clip();g.fillStyle='#24131f';g.fillRect(CX-30,CY-30,60,60);{const y=CY+RI-2-U.m*(RI*2-4),wv=(o,a)=>{g.beginPath();g.moveTo(CX-30,CY+30);for(let x=-30;x<=30;x+=4)g.lineTo(CX+x,y+Math.sin(x*.16+t*.06+o)*a);g.lineTo(CX+30,CY+30);g.closePath();g.fill()};if(U.m>.01){g.fillStyle='#8d2c45';wv(2,2.6);const q=g.createLinearGradient(0,y,0,CY+RI);q.addColorStop(0,ready?'#ffb3a8':'#f07086');q.addColorStop(1,ready?'#ff4a5e':'#b83a55');g.fillStyle=q;wv(0,1.9);for(let i=0;i<4;i++){const u=(t*.007*(1+i*.2)+i*.27)%1,v=CY+RI-u*(RI*2);if(v>y+3){g.fillStyle='rgba(255,226,220,.7)';g.beginPath();g.arc(CX+Math.sin(i*2.4+t*.02)*13,v,1.2+i%2,0,TAU);g.fill()}}}}
 g.restore();
 for(let i=0;i<n;i++){const on=i<p.hp,a=at(i)+Q,b=at(i)+w-Q,k=U.b[i],out=U.f[i]*(on?2:3.4),m=(a+b)/2;g.save();g.translate(Math.cos(m)*out,Math.sin(m)*out);
  seg(g,a,b,RO,RI+1.4);const q=g.createLinearGradient(CX-RO,CY-RO,CX+RO,CY+RO);q.addColorStop(0,mix(mix(PK,'#ffffff',.5),'#d8f2fb',k));q.addColorStop(.5,mix(PK,'#93c8e2',k));q.addColorStop(1,mix(PK2,'#5f9cc4',k));g.fillStyle=q;g.fill();
  // where it's gone it's frozen over, the way half of her was. it creeps in from one end, then it cracks
  if(k>.03){g.save();seg(g,a,b,RO,RI+1.4);g.clip();const P=(u,v)=>{const e=a+(b-a)*u,d=RI+1+(RO-RI-1)*v;return[CX+Math.cos(e)*d,CY+Math.sin(e)*d]},po=(c,al,L)=>{g.globalAlpha=al;g.fillStyle=c;g.beginPath();L.forEach((p,z)=>g[z?'lineTo':'moveTo'](...P(...p)));g.closePath();g.fill()},e1=.3+h9(i,1)*.18,e2=.62+h9(i,2)*.16;
   po('#7fb8d8',k*.8,[[0,0],[e1,0],[e1+.1,.5],[e1-.12,1],[0,1]]);po('#e6f8fd',k*.8,[[e1,0],[e2,0],[e1+.1,.5]]);po('#a9d8ec',k*.8,[[e1+.1,.5],[e2,0],[1,.1],[e2+.05,.62]]);po('#f3fcff',k*.75,[[e2+.05,.62],[1,.5],[1,1],[e2-.04,1]]);
   const c=clamp((k-.35)*1.7,0,1);if(c>0){g.globalAlpha=c;g.strokeStyle='#2f5a82';g.lineWidth=1.6;for(const L of [[[e1,0],[e1+.1,.5],[e1-.12,1]],[[e1+.1,.5],[e2+.05,.62],[1,.42]],[[e2+.05,.62],[e2-.04,1]]]){g.beginPath();L.forEach((p,z)=>g[z?'lineTo':'moveTo'](...P(...p)));g.stroke()}}
   g.globalAlpha=k*.9;g.strokeStyle='#eafaff';g.lineWidth=1.5;g.beginPath();g.arc(CX,CY,RO-1.6,a+.04,b-.04);g.stroke();g.globalAlpha=1;g.restore();
   if(U.f[i]>.05&&!on){g.globalAlpha=U.f[i];g.strokeStyle='#c9f2ff';g.lineWidth=3.4;seg(g,a,b,RO,RI);g.stroke();g.globalAlpha=1}}
  if(k<.5){g.strokeStyle=`rgba(255,255,255,${.7*(1-k*2)})`;g.lineWidth=2.2;g.beginPath();g.arc(CX,CY,RO-4.4,a+.05,Math.max(a+.05,b-.05));g.stroke()}
  if(U.f[i]>0){g.globalAlpha=U.f[i]*(on?.9:.6);g.fillStyle=on?'#fff':'#dff6ff';seg(g,a,b,RO,RI+1.4);g.fill();g.globalAlpha=1}
  if(go&&!on&&U.f[i]>.5&&t%2===0)U.q.push({x:CX+Math.cos(m)*34,y:CY+Math.sin(m)*34,vx:Math.cos(m)*1.4+(Math.random()-.5)*1.6,vy:Math.sin(m)*1.4-1,l:26,a:Math.random()*6});g.restore()}
 for(const e of U.q){if(e.l<=0)continue;g.globalAlpha=e.l/26;g.fillStyle=e.l%3?'#a8dcf0':'#f0fcff';g.save();g.translate(e.x,e.y);g.rotate(e.a+e.l*.12);g.beginPath();g.moveTo(-3,1.4);g.lineTo(.6,-2.6);g.lineTo(3,1.8);g.closePath();g.fill();g.restore()}g.globalAlpha=1;U.q=U.q.filter(e=>e.l>0);
 g.strokeStyle=IN;g.lineWidth=2.6;g.beginPath();g.arc(CX,CY,RI,0,TAU);g.stroke();
 if(ready&&p.hp<n){g.globalAlpha=.45+.4*Math.sin(t*.12);g.strokeStyle='#ffd9d0';g.lineWidth=2.4;g.beginPath();g.arc(CX,CY,RI-3,0,TAU);g.stroke();g.globalAlpha=1}
 g.restore();
 if(SC5.world()){SC5.H.tooth(g,136,62,10.4);text(String(sv.k9?sv.k9.te:0),156,55,27,'#fff0dc','left',SF,'700')}
 if(ready&&p.hp<HM())hint(['@heal','heal'],SC5.world()?126:128,SC5.world()?96:66,'left','#ffc9c0',16)};
}
