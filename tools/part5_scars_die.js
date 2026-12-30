// ================= how people die here. they go down like people, and it makes a mess =================
{
const SF5=()=>blood(),RD=['#8a0d20','#6a0a1a','#b0162c'];
// knocked off her feet (or his), onto the back, and that's that
const clip=(...K)=>{let p=P5Rig.S0;return K.map(([f,o,e])=>[f,p=P5Rig.np(o,p),e||'io'])};
P5Rig.CLIP.dead9=clip([0,{lean:-14,bend:-18,hd:-30,aF:70,xF:.8,aB:-60,xB:.8,fx:10,bx:-8},'l'],[5,{py:-10,lean:-26,bend:-24,hd:-46,aF:118,xF:1,aB:-126,xB:.95,fx:24,fy:14,bx:8,by:10,rot:-24},'o'],[14,{py:-3,lean:-18,bend:-14,hd:-26,aF:150,xF:1,aB:-30,xB:1,fx:16,fy:16,bx:-2,by:18,rot:-66},'l'],[20,{py:0,lean:-6,bend:2,hd:-6,aF:172,xF:1,aB:8,xB:.95,fx:6,fy:6,bx:-8,by:10,rot:-90},'s'],[25,{py:3,lean:-6,bend:-8,hd:-16,aF:150,xF:.95,aB:26,xB:.95,fx:8,fy:12,bx:-10,by:20,rot:-88},'o'],[33,{py:0,lean:-3,bend:3,hd:10,aF:166,xF:.97,aB:12,xB:.97,fx:5,fy:2,bx:-7,by:12,rot:-91},'io'],[60,{py:0,lean:-3,bend:3,hd:16,aF:168,xF:.97,aB:10,xB:.97,fx:5,fy:1,bx:-7,by:10,rot:-91},'io']);
// lying down puts the middle of you on the floor, not where it was when you stood
const sink=b=>{const k=clamp((b.t-7)/13,0,1);return k*k*(3-2*k)*32*b.s};
const burst=(x,y,k,d)=>{gore(x,y,1.1*k,Math.round(26*k),d);gore(x,y,.7*k,Math.round(12*k),-d);if(SF5()){puff(x,y,Math.round(14*k),RD,6*k,{vx:d*3,vy:-1.5,g:.22,s:1.3});for(let i=0;i<4*k;i++)stain(x+d*R(10,130),y+60,R(7,17))}};
const pool=(g,x,y,k,s=1)=>{if(!SF5()||k<=0)return;for(const [c,m,o] of [['#3c0610',1,0],['#6e0a1c',.88,-.6]]){g.fillStyle=c;g.beginPath();for(let i=0;i<=22;i++){const a=i/22*TAU,q=62*s*k*m*(.82+.16*Math.sin(a*3+x*.1)+.1*Math.sin(a*5+x*.07));g.lineTo(x+Math.cos(a)*q,y+1.6+o+Math.sin(a)*q*.115)}g.fill()}g.strokeStyle='rgba(255,170,170,.4)';g.lineWidth=1.6;g.beginPath();g.ellipse(x-12*s*k,y,24*s*k,2.2,0,3.5,5.4);g.stroke()};
SC5.pool9=pool;
// everything with a body: take it off the enemy, let it fall
SC5.fall9=(e,kx,o)=>{const d=sg(kx||-e.f||1),b=e.b;b.lash=b.trail=b.tether=null;b.play('dead9',true);const c={how:'body9',k:'mini',x:e.x,y:e.y,fy:e.y,h:e.h,f:-d,b,o:{...o},wp:o.weapon,vx:d*R(5,8),vy:-R(4.5,6.5),t:0,P:[],g:0};(S.gone||(S.gone=[])).push(c);if(S.gone.length>14)S.gone.shift();burst(e.x,e.y-54,1,d);snd('squish',{v:.9,r:.85,x:e.x,y:e.y});return c};
GL.body9=460;
const drip=(x,y,d,t,n)=>{if(t<n&&t%11<4){gore(x,y,.6*(1-t/n)+.2,1,d);if(SF5()&&t%11===0)snd('squish',{v:.16,r:1.4,x,y})}};
{const t0=goneTick;goneTick=function(){t0();for(const c of S.gone||[])if(c.how==='body9'){const q={x:c.x,y:c.y,vx:c.vx,vy:c.vy+.55,g:0};move(q,10,30);if(!c.g&&q.g){snd('soft',{v:1,r:.55,x:c.x,y:c.y});snd('squish',{v:.7,r:.7,x:c.x,y:c.y});gore(q.x,q.y-10,.6,9,sg(c.vx));gore(q.x,q.y-10,.5,7,-sg(c.vx));S.shake=Math.max(S.shake,3)}c.g=q.g;c.x=q.x;c.y=q.y;c.vx=q.vx*(q.g?.8:.985);c.vy=q.vy;c.b.update(c.x,c.y+sink(c.b),c.f,{air:true,floor:q.g?q.y:1e6});if(c.g)c.pl=Math.min(1,(c.pl||0)+(1-(c.pl||0))*.018+.0012);const m=c.b.j&&c.b.j.mid;if(m)drip(m[0],m[1]-4,-sg(c.f),c.t,90);
   // what was in the hand goes its own way
   if(c.t===5&&c.wp){c.o.weapon=null;const h=c.b.j&&c.b.j.aF[2]||[c.x,c.y-50];c.w={x:h[0],y:h[1],vx:-c.f*R(3,6),vy:-R(5,8),a:0,va:R(.2,.34)}}if(c.w&&!c.w.s){const w=c.w;w.vy+=.5;w.x+=w.vx;w.y+=w.vy;w.a+=w.va;const f=floorY(w.x,w.y-12,3);if(f!=null&&w.y>f-11&&w.vy>0){w.y=f-11;if(w.vy>4){w.vy*=-.3;w.vx*=.5;w.va*=.4;snd('clang',{v:.25,r:.8,x:w.x,y:w.y})}else{w.s=1;w.a=Math.round(w.a/Math.PI)*Math.PI}}}}
  else if(c.how==='pool9'&&S.p){const m=S.p.b.j&&S.p.b.j.mid;c.x=m?m[0]:S.p.x;c.y=S.p.y;if(S.p.g&&c.t>16)c.pl=Math.min(1,(c.pl||0)+(1-(c.pl||0))*.075)}}}
GL.pool9=200;
{const d0=goneDraw;goneDraw=function(vis,L,sx,sy,z){for(const c of S.gone||[])if((c.how==='body9'||c.how==='pool9')&&vis(c.x,c.y-40,300)){const g=ctx,lf=GL[c.how]-c.t,al=clamp(lf/36,0,1),ml=c.how==='body9'&&!c.keep?clamp((130-lf)/100,0,1):0;g.save();g.globalAlpha=al;const m=c.b&&c.b.j&&c.b.j.mid;pool(g,m?m[0]:c.x,c.y,(c.pl||0)*(1+.3*ml),c.how==='pool9'?1.15:1);if(ml>0){g.beginPath();g.rect(c.x-300,c.y-400,600,402);g.clip();g.translate(0,ml*ml*34);g.globalAlpha=al*(1-.25*ml)}if(c.b&&c.b.j){if(c.w){g.save();g.translate(c.w.x,c.w.y);g.rotate(c.w.a);c.wp(g);g.restore()}c.o.look?c.o.look(g,c):c.b.draw(g,c.o)}g.restore()}d0(vis,L,sx,sy,z)}}
// and her
const fx9=()=>{for(const f of S.fx){f.x+=f.vx||0;f.y+=f.vy||0;f.vy+=f.g||0;f.l--;if(f.k==='d'){f.vx*=.95;f.vy*=.97}if(f.k==='chip')f.a+=f.va;if(f.k==='gore'&&f.vy>0&&solidAt(f.x,f.y)){if(f.s>1.9)stain(f.x,f.y-8,f.s*1.9);f.l=0}}S.fx=S.fx.filter(f=>f.l>0)};
let LF=null,LL=0,LG=-1;
SC5.lie9=b=>b.name==='dead9'?sink(b):0;
SC5.die9=(n,p)=>{const b=p.b;if(n===1){const d=-(p.f||1);p.vx=d*5;p.vy=-5;p.g=false;burst(p.x,p.y-54,1.35,d);snd('squish',{v:1,r:.8});punch(7,14);b.play('dead9',true);S.gone=(S.gone||[]).filter(c=>c.how!=='pool9');S.gone.push({how:'pool9',x:p.x,y:p.y,h:60,P:[],t:0,fy:p.y})}else{b.play('dead9');const m=b.j&&b.j.mid;if(m)drip(m[0],m[1]-4,p.f,n,64);if(p.g&&!p.dn9&&n>6){p.dn9=1;gore(p.x,p.y-10,.7,14,1);gore(p.x,p.y-10,.7,14,-1);snd('soft',{v:1,r:.5});S.shake=Math.max(S.shake,5)}}if(n<3)p.dn9=0;
 // the rest of the world holds its breath while she's down. the blood doesn't
 const F0=S.fx[0],l0=F0&&F0.l;if(F0&&F0===LF&&l0===LL)fx9();LF=S.fx[0];LL=LF&&LF.l;const c=S.gone.find(c=>c.how==='pool9');if(c&&c.t===LG)goneTick();LG=c?c.t:-1};
}
