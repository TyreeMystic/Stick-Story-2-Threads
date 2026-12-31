// ================= from one fire to another. sit at a red one, look into it, and come out of a different one =================
{
const {X,Y,OX,OY,K5,INKW}=SC5.H,Lz=SC5.L,k9=()=>S.sv.k9,FR=SC5.R.FR;
// a piece of a heart in every room somebody hid
for(const id in Lz.REG)for(const h of Lz.REG[id].hid||[]){if(h.id==='r_red'||/^d_/.test(h.id))continue;const R=Lz.REG[id],[x,y,w,q]=h.rm;(R.finds||(R.finds=[])).push(['h',+(x+w/2+.2).toFixed(1),y+q-2])}
const key=o=>(o.l||'town')+':'+Math.round(o.x/T-OX),know=()=>k9().fs||(k9().fs=[]),ORD=['town','crown','mine','works','high','snow','wood','under'];
const TOWN=['Button Street','Molar Market','Behind the Eyes','The Crown Stairs'];
const HM=FR[6],home=()=>!!((k9().ba||{}).in);
const plc=o=>{const R=Lz.REG[o.l],x=o.x/T-OX,r=o.ry;let b=null,d=1e9;for(const h of R.halls)if(x>=h.x0&&x<h.x1){const c=Lz.st9(h.c,Math.floor(x)),f=Lz.st9(h.f,Math.floor(x)),m=Math.max(0,c-r)+Math.max(0,r-f);if(m<d){d=m;b=h}}return b?R.places[b.p]:null},nm=o=>{if(o===HM)return'The Shrine';if(!o.l){const t=FR.filter(q=>!q.l&&!q.w).indexOf(o);return TOWN[t]||'Button Street'}return(plc(o)||Lz.REG[o.l]).n},
 // which patches of the jacket it could be on, best first
 TWM={'Behind the Eyes':'The Eyes','The Crown Stairs':'Throat Stair','The Shrine':'Shrine'},pn=o=>o.l?[nm(o),(plc(o)||{}).big||'',...Object.values(Lz.REG[o.l].places).flatMap(q=>[q.n,q.big||''])]:[TWM[nm(o)]||nm(o)];
const area=o=>o===HM?'Home':o.l?Lz.REG[o.l].n:'The Crown Town';
// which ones she's been to. walking past is enough, it only has to have seen her
// the one in the Shrine is always there, once there's a Shrine
const L9=()=>[...(home()?[HM]:[]),...FR.filter(o=>!o.w&&know().includes(key(o))&&(o.l||!SC5.AF.on()||SC5.AF.ok())&&(!o.l||SC5.AF.ok()||Lz.on()||home())).sort((a,b)=>ORD.indexOf(a.l||'town')-ORD.indexOf(b.l||'town')||a.x-b.x)];
let U=null;
const GO=SC5.GO={n:()=>S&&S.sv.k9?L9().length:0,on:()=>!!U,name:nm,
 open(){const L=L9(),at=SC5.R.at();U={t:0,L,at,s:Math.max(0,L.indexOf(at)),go:0,P:SC5.P.tv(L,pn)};snd('paper',{v:1,r:.85});snd('fire',{v:.5,r:.7});snd('magic',{v:.4,r:.7})},
 to(o){SC5.R.stop();S.en=[];const p=S.p;if(o===HM){if(Lz.on())Lz.off();SC5.X.enter(6);SC5.E.put(o.x-32,o.y,1)}else{if(SC5.X.on()){k9().mi={done:1};SC5.X.off();SC5.W9.arm();SC5.H.redo()}
 if(o.l){Lz.enter(o.l,o.x/T-OX-.8,o.ry);Lz.st().cp=[o.x-32,o.y]}else{if(Lz.on())Lz.off();SC5.H.redo();S.pr=[];S.fx=[];S.lair=null;SC5.E.put(o.x-32,o.y,1);k9().fr=o.i}}p.f=1;p.hp=S.sv.max;p.b.play('kneel',true);S.fade=1;S.white=0;ring(p.x+32,p.y-50,'#ff5a66',120);puff(p.x,p.y-40,18,['#ff5a66','#7d1026','#ffd0c0'],5);snd('fire',{v:.8,r:.9});SC5.keep()},
 // the nearest one that way
 nx(P,s,dx,dy){let b=s,m=1e9;P.forEach((p,i)=>{if(i===s)return;const x=p[0]-P[s][0],y=p[1]-P[s][1],f=x*dx+y*dy,o=Math.abs(x*dy)+Math.abs(y*dx);if(f<6||o>f*2.6)return;const d=f+o*1.7;if(d<m){m=d;b=i}});return b},get P(){return U&&U.P},get s(){return U&&U.s},
 step(){const q=U;q.t++;if(q.go){if(++q.go>34){const o=q.L[q.s];U=null;GO.to(o)}return}if(q.t<8)return;const dy=(pressed('down')?1:0)-(pressed('up')?1:0),dx=dy?0:(pressed('right')?1:0)-(pressed('left')?1:0),ck=takeClick();if(dx||dy){const n=GO.nx(q.P,q.s,dx,dy);if(n!==q.s){q.s=n;sfx('blip')}}let hit=0;if(ck&&q.wx!=null){const i=q.P.findIndex(p=>Math.hypot(p[0]-q.wx+W/2-ck.x,p[1]-q.wy+H/2-ck.y)<22);if(i>=0){if(i===q.s)hit=1;else{q.s=i;sfx('blip')}}}
  if(hit||pressed('confirm')||pressed('jump')){if(q.L[q.s]===q.at){sfx('clang');q.no=20;return}q.go=1;snd('magic',{v:.7,r:.6});snd('fire',{v:.9,r:.6})}else if(pressed('back')||pressed('pause')||mapHit5){U=null;sfx('select');Input.prev={...Input.held}}}};
{const t0=SC5.R.tick;SC5.R.tick=function(){if(S&&S.sv.k9)for(const o of FR)if(o.v>.55&&!o.w&&!know().includes(key(o)))know().push(key(o));
 if(U){const p=S.p;p.vx=0;p.inv=Math.max(p.inv||0,3);if(!SC5.R.on()){U=null;return}const pr=Input.prev;GO.step();Input.prev={...Input.held};const r=t0.call(this);Input.prev=U?{...Input.held}:pr;return r}
 if(SC5.R.wait()&&!SC5.K.open()&&mapHit5&&GO.n()>1){GO.open();Input.prev={...Input.held};return}return t0.call(this)}}
{const h0=hud;hud=function(sx,sy){if(!U||!SC5.world())return h0(sx,sy);const g=ctx,q=U,a=clamp(q.t/12,0,1);SC5.P.tvDraw(q,nm,area);
 g.save();g.globalAlpha=a;hint(['@left','@right','@up','@down','choose','@confirm','travel','@back','stay'],W/2,H-26,'center','#ffd1dc',18);if(q.go){g.globalAlpha=clamp(q.go/30,0,1);const m=g.createRadialGradient(W/2,H/2,10,W/2,H/2,W*.7);m.addColorStop(0,'#ff8a7a');m.addColorStop(.35,'#a3172f');m.addColorStop(1,'#1a0410');g.fillStyle=m;g.fillRect(0,0,W,H)}g.restore()}}
}
