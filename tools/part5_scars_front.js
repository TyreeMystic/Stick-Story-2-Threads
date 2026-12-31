// ================= her menus. it's dark, it's red, and there's a triangle cut in it =================
{
const {RED,HOTP,K5,T5r}=SC5.kit,k9=()=>S&&S.sv&&S.sv.k9,ez=v=>{v=clamp(v,0,1);return 1-Math.pow(1-v,3)};
let L9=null,LG=null;const lay=()=>{if(!L9){L9=P5FX.mk(W,H);LG=L9.getContext('2d')}LG.setTransform(1,0,0,1,0,0);LG.globalCompositeOperation='source-over';LG.globalAlpha=1;LG.clearRect(0,0,W,H);return LG};
const TR=(cx,cy,r,a)=>[0,1,2].map(i=>[cx+Math.cos(a-Math.PI/2+i*TAU/3)*r,cy+Math.sin(a-Math.PI/2+i*TAU/3)*r]),pth=(g,P)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()};
// everything goes dark but the bit inside the triangle, and that goes red. o: x y r, k how far open, d how dark
SC5.MB=(g,t,o={})=>{const k=ez(o.k==null?1:o.k),x=o.x||930,y=o.y||410,r=(o.r||400)*(.72+.28*k),V=TR(x,y,r,Math.sin(t*.006)*.03+(1-k)*.3);g.save();
 g.fillStyle=`rgba(5,2,8,${o.d||.93})`;g.beginPath();g.rect(0,0,W,H);V.slice().reverse().forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill('evenodd');
 g.save();pth(g,V);g.clip();const m=g.createLinearGradient(0,V[0][1],0,V[1][1]);m.addColorStop(0,'rgba(120,8,28,.5)');m.addColorStop(.55,'rgba(96,6,24,.72)');m.addColorStop(1,'rgba(16,2,8,.97)');g.fillStyle=m;g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x+30,y-60,10,x+30,y-60,r*.8);q.addColorStop(0,`rgba(255,50,76,${.3+.05*Math.sin(t*.03)})`);q.addColorStop(1,'rgba(255,30,60,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore();
 // it isn't a tidy cut
 g.lineJoin='miter';g.save();g.shadowColor=RED;g.shadowBlur=34;g.strokeStyle='#c01a34';g.lineWidth=3;pth(g,V);g.stroke();g.restore();for(let i=0;i<3;i++){const a=V[i],b=V[(i+1)%3],n=[(b[1]-a[1])/Math.hypot(b[0]-a[0],b[1]-a[1]),-(b[0]-a[0])/Math.hypot(b[0]-a[0],b[1]-a[1])],u=[.1,.52,.3][i],v=u+[.44,.4,.5][i],p=s=>[a[0]+(b[0]-a[0])*s+n[0]*9,a[1]+(b[1]-a[1])*s+n[1]*9];K5(g,'rgba(255,74,98,.5)',1.4,[p(u),p(v)])}K5(g,HOTP,1,V,1);
 const w=g.createLinearGradient(0,0,620,0);w.addColorStop(0,'rgba(5,2,8,.96)');w.addColorStop(.7,'rgba(5,2,8,.6)');w.addColorStop(1,'rgba(5,2,8,0)');if(!o.flip){g.fillStyle=w;g.fillRect(0,0,620,H)}g.restore()};
// her, close. lit from behind by the thing she carries about
SC5.BIG=(g,b,x,y,z,o={})=>{if(!b||!b.j)return;const h=lay(),px=o.px||0,py=o.py||0;h.save();h.translate(x,y);h.scale(z*(o.f||1),z);h.translate(-px,-py);b.draw(h,{rim:'#ff5a72',rd:1.2,color:'#ffd1dc',back:'#dc9fab',...o.b});h.restore();h.globalCompositeOperation='source-atop';let m=h.createLinearGradient(x-34*z,0,x+30*z,0);m.addColorStop(0,'rgba(12,2,14,.72)');m.addColorStop(.5,'rgba(30,4,20,.34)');m.addColorStop(1,'rgba(255,40,70,.12)');h.fillStyle=m;h.fillRect(0,0,W,H);m=h.createLinearGradient(0,y-86*z,0,Math.min(H,y));m.addColorStop(.25,'rgba(8,2,10,0)');m.addColorStop(1,'rgba(6,2,9,.9)');h.fillStyle=m;h.fillRect(0,0,W,H);
 g.save();g.globalAlpha=o.a==null?1:o.a;g.shadowColor='rgba(255,36,66,.75)';g.shadowBlur=26;g.drawImage(L9,0,0);g.restore()};
SC5.SLASH=(g,x,y,w,k)=>{if(k<=0)return;const e=x+(w+96)*k;g.save();g.shadowColor=RED;g.shadowBlur=16;g.fillStyle='#8a0e26';g.beginPath();g.moveTo(x-30,y+4);g.lineTo(x+(e-x)*.24,y-18);g.lineTo(e,y-7);g.lineTo(x+(e-x)*.84,y+13);g.lineTo(x+(e-x)*.14,y+18);g.closePath();g.fill();g.restore();K5(g,'#ff5a70',1.6,[[x-30,y+4],[x+(e-x)*.24,y-18],[e,y-7]])};
const tri=(g,x,y,r,a=Math.PI/2)=>{const V=T5r(x,y,r,a);K5(g,'#12080e',r*.7,V,1);K5(g,RED,r*.36,V,1);K5(g,HOTP,r*.13,V,1)};
let P9={t:0,s:-1,a:0,l:0};
{const m0=menus;menus=function(){if(!(SC5.world&&SC5.world()&&S&&S.mode==='pause'&&k9()&&!N5.on))return m0();const g=ctx,t=S.t,k=k9();// S.t keeps going in here, so it's the clock. drawing it more often doesn't hurry it
  if(S.t-P9.l>4||P9.m!==S.sv)P9={t0:S.t-1,s:-1,m:S.sv};P9.l=S.t;if(P9.s!==S.sel){P9.s=S.sel;P9.a0=S.t-1}P9.t=S.t-P9.t0;P9.a=S.t-P9.a0;const n=P9.t,q=ez(n/16);
 SC5.MB(g,n,{k:n/16});SC5.BIG(g,S.p.b,925+(1-q)*70,862,7.6,{px:S.p.x,py:S.p.y,a:q});
 if(k.tri){const x=700-(1-q)*40,y=214+Math.sin(n*.04)*7;P5FX.add(x,y,120,RED,.4*q);g.save();g.globalAlpha=q;tri(g,x,y,30,Math.sin(n*.03)*.16);g.restore()}
 g.save();g.globalAlpha=q;const rg=SC5.L.on()&&S.sv.rg&&SC5.L.REG[S.sv.rg[0]],nm=rg?rg.n:REG[S.reg].n;text(nm,96,112,44,'#fff1ec','left',SF,'italic 700');text([(k.mh||6)+' hearts',(k.te||0)+' teeth',(k.mw||[]).length?(k.mw||[]).length+' of them dead':'' ,k.tm&&!k.tmx?hmS(k.tm/60):''].filter(Boolean).join('   ·   '),98,146,17,'#b98f9c','left',SF,'500');g.restore();
 const PL=pv5(),st=Math.min(52,380/PL.length);PL.forEach(({l,i:si},i)=>{const on=S.sel===si,e=ez((n-3-i*2)/12),y=232+i*st,x=102-(1-e)*40,s=l==='Options'?'Settings':l;g.save();g.globalAlpha=e;g.font=`700 29px ${SF}`;if(on){SC5.SLASH(g,x,y,g.measureText(s).width,ez(P9.a/8));tri(g,x-13,y,6)}text(s,x+(on?12:0),y,on?29:27,on?'#fff':'#a8929e','left',SF,on?'700':'500');g.restore()});
 hint(['@up','@down','choose','@confirm','select','@back','close'],96,H-48,'left');if(SC5.sm)text('Scar mode   ·   '+(k.smw?'it closed':'one life')+'   ·   '+hmS((k.tm||0)/60),W-60,H-40,19,'#ff8a9a','right',SF,'600')}}
}
