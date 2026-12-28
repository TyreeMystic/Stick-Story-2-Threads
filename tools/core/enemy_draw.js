const warmDone=new Set();
let warmPending=false,warmChecked=new WeakMap();
function warm(){
 if(S.built||warmPending)return;
 const warmTick=warmChecked.get(S.en);
 if(S.t>=warmTick&&S.t-warmTick<8)return;
 const rim=REG[S.reg].rim,p=S.p;
 let next=null,best=Infinity;
 for(const e of S.en){
  if(e.hp<=0||e.boss||!FT[e.k])continue;
  const dx=Math.abs(e.x-p.x),dy=Math.abs(e.y-p.y);
  if((!e.on&&(dx>1450||dy>850))||warmDone.has(e.k+rim))continue;
  // Prepare a fallback for each approaching species before filling its cycle.
  const score=dx+dy+(SPR.has(e.k+'idle0'+rim)?3000:0);
  if(score<best){best=score;next=e}
 }
 if(!next){warmChecked.set(S.en,S.t);return}
 const state=S,k=next.k,fly=next.fly;
 function prepare(){
  warmPending=false;
  if(S!==state||REG[S.reg].rim!==rim)return;
  if(!SPR.has(k+'idle0'+rim)){sprite(k);return}
  for(const m of fly?['fly','tell','hit']:['idle','walk','tell','hit']){
   for(let i=0;i<FR[m];i++)if(!SPR.has(k+m+i+rim)){sprite(k,m,i);return}
  }
  warmDone.add(k+rim);
 }
 if(typeof window.requestIdleCallback==='function'){
  warmPending=true;
  window.requestIdleCallback(deadline=>{
   if(deadline.timeRemaining()<3){warmPending=false;return}
   prepare()
  },{timeout:150})
 }else prepare()
}
// the Marrow goes down head last and comes up all at once. how much of it is out of the ground, 0 to 1
function worm5(e){const d=clamp(S.t-(e.rT==null?S.t:e.rT),0,5),tg=e.un?(e.st==='tell'&&e.s>9?.24+.05*Math.sin(e.s*.9):0):1;e.rT=S.t;if(e.rz==null){e.rz=tg;return}if(e.rz<tg){const was=e.rz;e.rz=Math.min(tg,e.rz+d*(tg<1?.03:.11));if(was<.4&&tg===1){for(let i=0;i<5;i++)puff(e.x+R(-26,26),e.y-4,2,['#5c0a1a','#8a2434','#c4a98a'],6,{vy:-6})}}else if(e.rz>tg){e.rz=Math.max(tg,e.rz-d*.07);if(S.t%2===0)puff(e.x+R(-24,24),e.y,1,['#5c0a1a','#8a2434'],3,{vy:-3})}}
function drawFoe(e,L,sx,sy,z){if(e.mb)return miniDraw(e,L,sx,sy,z);if(e.hid6){if(!(e.v6>.02)){if(e.st==='tell'){for(const d of [-1,1]){ctx.fillStyle='#ff2a3e';ctx.beginPath();ctx.arc(e.x+e.f*4+d*4,e.y-82,2.6,0,TAU);ctx.fill()}L.push([sx(e.x),sy(e.y-82),70*z*.7,'#ff5a6a',.9,1])}return}}else if(S.snk){L.push([sx(e.x+e.f*4),sy(e.y-e.h*.8),46*z*.7,'#ff8a96',.8,1])}if(e.boss)return bramDraw(e,L,sx,sy,z);if(e.k==='grub'){worm5(e);if(e.rz<=0)return}else if(e.un&&e.gon)return;const f=FT[e.k],t=e.t,g=ctx,sp=bloody(e,frame(e)),r=f.R;g.save();g.translate(e.x,e.y);
 let hop=0,rot=e.rot,sh=e.st==='tell'?R(-1.2,1.2):0;if(e.g&&!e.stun){const v=Math.abs(e.vx);hop=-Math.abs(Math.sin(e.wk*2.4))*Math.min(2.4,v*.7)}const br=1+Math.sin(t*.06)*.016;
 if(e.fly){hop+=Math.sin(t*.35)*3;rot+=Math.sin(t*.35)*.05}if(e.st==='hit'&&e.s<14&&!f.spin&&!e.fly)rot+=.05;
 if(f.ty==='ambush'){g.beginPath();g.rect(-r,-r*1.4,r*2,r*1.4+4);g.clip();g.fillStyle='#08060c';g.beginPath();g.ellipse(0,1,30+Math.sin(t*.1)*3,5,0,0,TAU);g.fill();g.translate(0,(1-e.up)*e.h*1.1)}
 if(e.k==='grub'&&e.rz<1){const u=e.rz,up=!e.un,k=up?1+2.1*Math.pow(u-1,3)+1.1*Math.pow(u-1,2):u*u*(3-2*u);g.beginPath();g.rect(-r*1.4,-r*2,r*2.8,r*2+3);g.clip();const w=30+10*Math.sin(u*Math.PI);g.fillStyle='#2a0510';g.beginPath();g.ellipse(0,2,w,7,0,0,TAU);g.fill();g.fillStyle='#5c0a1a';for(let i=0;i<7;i++){const X=(i-3)*w*.32,h=5+4*Math.abs(Math.sin(i*2.3+u*9));g.beginPath();g.moveTo(X-7,3);g.lineTo(X+Math.sin(i)*3,-h);g.lineTo(X+7,3);g.fill()}
  g.translate(Math.sin(t*.9)*3*(1-u),(1-k)*e.h*1.2);g.rotate(Math.sin(t*(up?.55:.8))*(up?.16:.24)*(1-u)*e.f);g.scale(1-.14*Math.sin(u*Math.PI),1+(up?.2:.1)*Math.sin(u*Math.PI))}
 g.translate(sh,hop);if(f.spin){g.translate(0,-50);g.rotate(e.roll||0);g.translate(0,50)}g.scale((2-e.sq)*e.f/br*(e.sc||1),e.sq*br*(e.sc||1));if(!f.spin)g.rotate(rot*e.f);if(e.fly)g.translate(0,f.oy);if(e.hit>4)g.filter='brightness(2.6) saturate(.3)';g.drawImage(sp,-r,-r*1.36,r*2,r*2);g.restore();
 const m=[sx(e.x),sy(e.y-e.h*.55)];L.push([m[0],m[1],({jaw:210,nun:260,hound:190}[e.k]||140)*z*.7,{jaw:'#ff9a55',nun:'#ffb04a',hound:'#ff8a3a',shard:'#ffb3dc'}[e.k]||'#e8eef4',e.k==='jaw'||e.k==='nun'?1:.6]);
 if(e.stun>24)for(let i=0;i<3;i++){const a=S.t*.13+i*2.1;ctx.fillStyle='#ffe0a0';ctx.fillRect(e.x+Math.cos(a)*18,e.y-Math.min(e.h,120)-14+Math.sin(a)*5,3,3)}}
