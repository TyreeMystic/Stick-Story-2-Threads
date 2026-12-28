// ================= arenas =================
// whoever you beat in an ambush stays beaten if you die or leave. only a rest brings them back
let arK={sv:null,m:{}};const arKp=()=>{if(arK.sv!==S.sv)arK={sv:S.sv,m:{}};return arK.m},arOn=a=>!S.hr&&!a.ed&&!a.end;
// is a body standing here partly inside the rock?
const inWall=(x,y,w,h)=>[-.35,0,.35].some(s=>solidAt(x+s*w,y-Math.min(30,h*.5)));
// the nearest place to (x,y), between l and r, where it isn't. walkers also need ground under them
function freeSpot(x,y,w,h,fly,l,r){if(!inWall(x,y,w,h))return [x,y];const y0=fly?y:Math.round(y/T)*T;
  for(let d=0;d<=8;d++)for(let i=-d;i<=d;i++){const j=d-Math.abs(i);for(const dy of j?[-j,j]:[0]){const nx=clamp(x+i*T,l,r),ny=y0+dy*T;if(!inWall(nx,ny,w,h)&&(fly||floorY(nx,ny+2,1)===ny))return [nx,ny]}}
  return [x,y]}
// the trap holds you in, but never by pushing you into the floor or a wall
function arHold(r,a){const p=S.p,x=clamp(p.x,a.x+16,a.x+a.w-16),hard=y=>[1,4,7,8].includes(at(Math.floor(p.x/T),Math.floor(y/T)));p.x=x;
  if(hard(p.y-4)||hard(p.y-30)){[p.x,p.y]=r.ok||freeSpot(p.x,p.y,20,90,0,a.x+60,a.x+a.w-60);p.vx=p.vy=0}else r.ok=[p.x,p.y]}
// and they can't get out either, or it would never be over
function arPen(r,a){const l=a.x+30,h=a.x+a.w-30;for(const e of r.en){if(!(e.hp>0)||!S.en.includes(e)||e.n5&&N5.on&&e.n5.ow!=null&&e.n5.ow!==N5.me)continue;if(e.x<l||e.x>h){e.x=clamp(e.x,l,h);e.vx*=-.4}if(e.hx!=null)e.hx=clamp(e.hx,l,h);
  const top=Math.max(a.y+50,a.f-520),out=e.y>a.f+130||e.y<a.y-20,wall=!e.fly&&solidAt(e.x,e.y-Math.min(30,e.h*.5));if(e.fly&&e.y<top&&!out){e.y=top;if(e.vy<0)e.vy*=-.3}
  e.lo5=out||wall?(e.lo5||0)+1:0;if(e.lo5>(out?10:90)){let x=clamp((l+h)/2+(e.ai5||0)*60-60,l,h),y=floorY(x,a.f-140,9);if(y==null)y=a.f;[x,y]=freeSpot(x,e.fly?y-170:y,e.w,e.h,e.fly,l,h);puff(e.x,e.y-20,12,['#120d18','#2f2640'],4);e.x=x;e.y=y;if(e.hx!=null)e.hx=e.x;if(e.hy!=null)e.hy=e.y;e.vx=e.vy=0;e.lo5=0;puff(x,e.y-20,18,['#120d18','#2f2640'],5)}}}
// once an ambush is beaten, the ones who live in that room stay gone as well, until a rest
const arWon=q=>{const K=arKp();return W5.ARENA.some(a=>K['won:'+a.id]&&q[1]>a.x-60&&q[1]<a.x+a.w+60&&q[2]>a.y&&q[2]<a.f+60)};
function arenas(){const p=S.p;if(!S.ar){if(S.huf>.15)return;for(const a of W5.ARENA)if(!S.sv.got[a.id]&&p.g&&p.x>a.x+150&&p.x<a.x+a.w-150&&p.y>a.f-190&&p.y<a.f+120){S.ar={a,i:arOn(a)&&arKp()[a.id]?arKp()[a.id].i-1:-1,t:0,en:[]};sfx('roar');punch(4,14);buzz(300,.8,.6);note('They were waiting','Nobody leaves until it is quiet')}return}
 const r=S.ar,a=r.a;r.t++;if(p.y<a.y-160||p.y>a.f+260){for(const e of r.en)e.hp=0;S.ar=null;return}arHold(r,a);arPen(r,a);if(r.t%5===0)for(const x of [a.x,a.x+a.w])puff(x,a.f-R(0,150),1,'#120d18',2,{vy:-1});if(r.i>=0&&r.en.length&&arOn(a)){const K=arKp()[a.id],k=new Set(K&&K.i===r.i?K.k:[]);for(const e of r.en)if(e.hp<=0||!S.en.includes(e))k.add(e.ai5);arKp()[a.id]={i:r.i,k:[...k]}}if(r.t>50&&r.en.every(e=>e.hp<=0||!S.en.includes(e))){r.i++;r.t=30;if(r.i>=a.waves.length){S.ar=null;if(a.end){S.white=4;a.end();return}S.sv.got[a.id]=1;arKp()['won:'+a.id]=1;bud(1);S.white=4;sfx('heal');ring(p.x,p.y-50,'#ffe28a',260);dropInk(p.x,p.y-80,26);if(a.prize==='charm'){const c=giveCharm();if(c)note(c[0],c[1])}else hpGot('Thread spool');saveGame();return}
  const K5=arOn(a)&&arKp()[a.id],G5=K5&&K5.i===r.i&&K5.k.length<a.waves[r.i].length?K5.k:[];r.en=a.waves[r.i].map((k,i)=>[k,i]).filter(q=>!G5.includes(q[1])).map(([k,i])=>{let x=clamp(p.x+(i%2?1:-1)*(210+i*70),a.x+60,a.x+a.w-60),y=floorY(x,a.f-140,9);if(y==null)y=a.f;const big=k.endsWith('!');if(big)k=k.slice(0,-1);const fl=FT[k].ty==='fly',e=foe(k,...freeSpot(x,fl?y-170:y,FT[k].w,FT[k].h,fl,a.x+60,a.x+a.w-60));if(big){e.el={name:'Somebody’s Father',ink:0,story:1};e.hp=e.max=34;e.sc=1.5;e.w*=1.3;e.h*=1.5}e.ai5=i;e.s=-20;puff(x,y-40,30,['#120d18','#2f2640'],6,{vy:-2});ring(x,y-50,'#ff4a5e',90);return e});S.en.push(...r.en);sfx('dash')}}
function drawArena(){const r=S.ar;if(!r)return;for(const X0 of [r.a.x,r.a.x+r.a.w]){ctx.fillStyle='#0b0810';for(let i=0;i<9;i++){const y=r.a.f-i*34+20,w=Math.min(1,r.t/40+(r.i>=0?1:0))*(16+Math.sin(S.t*.1+i)*5);poly(ctx,[[X0-w,y],[X0+w,y-8],[X0+4,y-52]],'#0b0810');ctx.strokeStyle='#c4182e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X0-w*.6,y-6);ctx.quadraticCurveTo(X0,y-24,X0+w*.5,y-14);ctx.stroke()}}}

