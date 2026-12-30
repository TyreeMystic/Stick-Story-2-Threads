// ================= from one fire to another. sit at a red one, look into it, and come out of a different one =================
{
const {X,Y,OX,OY,K5,INKW}=SC5.H,Lz=SC5.L,k9=()=>S.sv.k9,FR=SC5.R.FR;
// a piece of a heart in every room somebody hid
for(const id in Lz.REG)for(const h of Lz.REG[id].hid||[]){if(h.id==='r_red'||/^d_/.test(h.id))continue;const R=Lz.REG[id],[x,y,w,q]=h.rm;(R.finds||(R.finds=[])).push(['h',+(x+w/2+.2).toFixed(1),y+q-2])}
const key=o=>(o.l||'town')+':'+Math.round(o.x/T-OX),know=()=>k9().fs||(k9().fs=[]),ORD=['town','crown','mine','works','high','snow','wood','under'];
const TOWN=['Button Street','Molar Market','Behind the Eyes','The Crown Stairs'];
const HM=FR[6],home=()=>!!((k9().ba||{}).in);
const nm=o=>{if(o===HM)return'The Shrine';if(!o.l){const t=FR.filter(q=>!q.l&&!q.w).indexOf(o);return TOWN[t]||'Button Street'}const R=Lz.REG[o.l],x=o.x/T-OX,r=o.ry;let b=null,d=1e9;for(const h of R.halls)if(x>=h.x0&&x<h.x1){const c=Lz.st9(h.c,Math.floor(x)),f=Lz.st9(h.f,Math.floor(x)),m=Math.max(0,c-r)+Math.max(0,r-f);if(m<d){d=m;b=h}}return b?R.places[b.p].n:R.n};
const area=o=>o===HM?'Home':o.l?Lz.REG[o.l].n:'The Crown Town';
// which ones she's been to. walking past is enough, it only has to have seen her
// the one in the Shrine is always there, once there's a Shrine
const L9=()=>[...(home()?[HM]:[]),...FR.filter(o=>!o.w&&know().includes(key(o))&&(o.l||!SC5.AF.on()||SC5.AF.ok())&&(!o.l||SC5.AF.ok()||Lz.on()||home())).sort((a,b)=>ORD.indexOf(a.l||'town')-ORD.indexOf(b.l||'town')||a.x-b.x)];
let U=null;
const GO=SC5.GO={n:()=>S&&S.sv.k9?L9().length:0,on:()=>!!U,name:nm,
 open(){const L=L9(),at=SC5.R.at();U={t:0,L,at,s:Math.max(0,L.indexOf(at)),go:0};snd('fire',{v:.5,r:.7});snd('magic',{v:.4,r:.7})},
 to(o){SC5.R.stop();S.en=[];const p=S.p;if(o===HM){if(Lz.on())Lz.off();SC5.X.enter(6);SC5.E.put(o.x-32,o.y,1)}else{if(SC5.X.on()){k9().mi={done:1};SC5.X.off();SC5.W9.arm();SC5.H.redo()}
 if(o.l){Lz.enter(o.l,o.x/T-OX-.8,o.ry);Lz.st().cp=[o.x-32,o.y]}else{if(Lz.on())Lz.off();SC5.H.redo();S.pr=[];S.fx=[];S.lair=null;SC5.E.put(o.x-32,o.y,1);k9().fr=o.i}}p.f=1;p.hp=S.sv.max;p.b.play('kneel',true);S.fade=1;S.white=0;ring(p.x+32,p.y-50,'#ff5a66',120);puff(p.x,p.y-40,18,['#ff5a66','#7d1026','#ffd0c0'],5);snd('fire',{v:.8,r:.9});SC5.keep()},
 step(){const q=U;q.t++;if(q.go){if(++q.go>34){const o=q.L[q.s];U=null;GO.to(o)}return}if(q.t<8)return;const d=(pressed('down')?1:0)-(pressed('up')?1:0);if(d){q.s=(q.s+d+q.L.length)%q.L.length;sfx('blip')}
  if(pressed('confirm')||pressed('jump')){if(q.L[q.s]===q.at){sfx('clang');q.no=20;return}q.go=1;snd('magic',{v:.7,r:.6});snd('fire',{v:.9,r:.6})}else if(pressed('back')||pressed('pause')||pressed('map')){U=null;sfx('select');Input.prev={...Input.held}}}};
{const t0=SC5.R.tick;SC5.R.tick=function(){if(S&&S.sv.k9)for(const o of FR)if(o.v>.55&&!o.w&&!know().includes(key(o)))know().push(key(o));
 if(U){const p=S.p;p.vx=0;p.inv=Math.max(p.inv||0,3);if(!SC5.R.on()){U=null;return}const pr=Input.prev;GO.step();Input.prev={...Input.held};const r=t0.call(this);Input.prev=U?{...Input.held}:pr;return r}
 if(SC5.R.wait()&&!SC5.K.open()&&pressed('map')&&GO.n()>1){GO.open();Input.prev={...Input.held};return}return t0.call(this)}}
{const h0=hud;hud=function(sx,sy){if(!U||!SC5.world())return h0(sx,sy);const g=ctx,q=U,a=clamp(q.t/12,0,1),n=q.L.length,V=9,o0=clamp(q.s-4,0,Math.max(0,n-V)),hh=52,y0=H/2-Math.min(n,V)*hh/2+30;q.o=q.o==null?o0:lerpn(q.o,o0,.3);g.save();
 SC5.R.fog(sx,sy);g.globalAlpha=a;g.fillStyle='rgba(16,3,10,.72)';g.fillRect(0,0,W,H);text('Look for another fire',W/2,84,40,'#fff0e2','center',SF,'italic 700');text('It’s the same one, really',W/2,114,18,'#d8a4b0','center',SF,'italic 500');
 g.beginPath();g.rect(0,y0-44,W,Math.min(n,V)*hh+22);g.clip();let was='';q.L.forEach((o,i)=>{const y=y0+(i-q.o)*hh,on=i===q.s,A9=area(o);if(y<y0-70||y>y0+V*hh+40){was=A9;return}if(on){g.fillStyle='rgba(255,90,115,.16)';g.beginPath();g.roundRect(W/2-330,y-32,660,46,8);g.fill();K5(g,'#ff5a73',3,[[W/2-330,y+14],[W/2-330+Math.min(1,q.t/20)*300,y+13]])}SC5.R.tri(g,W/2-60,y-8,on?1.05:.8,on?.95:.4);text(nm(o),W/2-34,y,on?27:23,on?'#fff6ea':'#cdb4bc','left',SF,on?'700':'500');if(A9!==was||i===Math.ceil(q.o))text(A9,W/2-92,y,17,on?'#ffb3bf':'#a07884','right',SF,'italic 600');if(o===q.at)text('Here',W/2+310,y,17,'#a9c9a0','right',SF,'600');was=A9});g.restore();
 g.save();g.globalAlpha=a;hint(['@up','@down','choose','@confirm','go','@back','stay'],W/2,H-42,'center','#ffd1dc',18);if(q.go){g.globalAlpha=clamp(q.go/30,0,1);const m=g.createRadialGradient(W/2,H/2,10,W/2,H/2,W*.7);m.addColorStop(0,'#ff8a7a');m.addColorStop(.35,'#a3172f');m.addColorStop(1,'#1a0410');g.fillStyle=m;g.fillRect(0,0,W,H)}g.restore()}}
}
