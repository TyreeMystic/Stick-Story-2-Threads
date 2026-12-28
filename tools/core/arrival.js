// ================= arrival, played live in the world =================
function shots(q,done){const c=S.cam;S.seq={q,i:0,t:0,done,ox:0,oy:0,from:S.in||S.fade>.5?null:[c.x,c.y,c.z]};S.p.vx=0}
// where a shot is looking right now. talking shots drift for as long as the talking lasts, and lean over to whoever is speaking
function camAt(q){const s=q.q[q.i],k=clamp(q.t/(q.D||s.d),0,1),e=k*k*(3-2*k),a=typeof s.cam==='function'?s.cam():s.cam,b=s.to||a;let C=[lerpn(a[0],b[0],e),lerpn(a[1],b[1],e),lerpn(a[2],b[2],e)];
 if(q.from&&q.i===0){const u=clamp(q.t/34,0,1),v=u*u*(3-2*u);if(Math.hypot(q.from[0]-C[0],q.from[1]-C[1])<900)C=C.map((x,i)=>lerpn(q.from[i],x,v))}
 return [C[0]+q.ox,C[1]+q.oy,C[2],(s.roll||0)*(1-k*.4)]}
function lean5(q){const t=S.talk;let X=0,Y=0;if(t){const [w,l]=t.q[t.i],s=spk5(w);if(s){const o=[q.ox,q.oy];q.ox=q.oy=0;const [cx,cy,z]=camAt(q);[q.ox,q.oy]=o;const h=W/2-250,x=(s[0]-cx)*z,ln=Math.ceil(l.length/36)*30+28,y=(s[1]-cy)*z+H/2-ln-10;X=x>h?(x-h)/z:x<-h?(x+h)/z:0;Y=y<112?(y-112)/z:0}}const e=q.t<2?1:.09;q.ox+=(X-q.ox)*e;q.oy+=(Y-q.oy)*e}
function director(){const q=S.seq,s=q.q[q.i],p=S.p;
 if(!q.t){q.D=s.d;if(s.on){const x=p.x,y=p.y;s.on();if(Math.hypot(p.x-x,p.y-y)>80)p.b.warp(p.x-x,p.y-y)}if(S.talk)q.D=Math.max(s.d,Math.min(900,S.talk.q.reduce((a,l)=>a+lineT(l[1],l[0]),0)))}
 if(s.each)s.each(Math.min(1,q.t/s.d),q.t);if(S.seq!==q)return;lean5(q);q.t++;
 if(q.t>=s.d&&!(s.talk&&S.talk)||pressed('confirm')&&q.t>26&&!S.talk&&!s.keep){q.t=Math.min(q.t,q.D);const C=camAt(q);q.i++;q.t=0;if(q.i>=q.q.length){S.seq=null;if(Math.hypot(C[0]-p.x,C[1]-p.y)<700)[S.cam.x,S.cam.y,S.cam.z]=C;q.done&&q.done()}}}
function arrive(){const p=S.p,b=p.b;p.x=230;p.y=600;S.reg=0;const fi=FROMINTRO;FROMINTRO=0;p.y=-900;shots([
 ...(fi?[]:[{d:110,cam:[2300,120,.6],to:[1300,300,.72],on:()=>{p.y=-900}}]),
 ...(fi?[{d:58,keep:1,cam:[560,120,.72],to:[470,250,.84],on:()=>{S.fade=1;p.y=-760;b.play('air');snd('whoosh',{v:.9,r:.7,gap:0})},each:(k,n)=>{S.fade=Math.max(0,1-n/22);p.y=Math.min(598,-760+n*24);b.vy=16;b.tilt=70+n*2;b.update(p.x,p.y,1,{air:true,wind:.2,gale:2});if(n===56){b.tilt=0;S.white=3}}}]:[
 {d:60,cam:()=>[p.x+16,p.y-50,2.7],roll:.16,on:()=>{p.y=-760;b.play('air')},each:(k,n)=>{p.y+=7;b.vy=14;b.update(p.x,p.y,1,{air:true,wind:0});if(n%2)S.fx.push({k:'v',x:p.x+R(-240,240),y:p.y+240,vx:0,vy:-24,g:0,l:26,m:26})}},
 {d:24,cam:[250,540,1.25],roll:-.05,on:()=>{p.y=140},each:(k,n)=>{p.y=Math.min(600,p.y+5+n*1.7);b.vy=15;b.update(p.x,p.y,1,{air:true})}}]),
 {d:70,cam:[236,566,2.2],to:[236,556,2],on:()=>{b.tilt=0;p.y=600;p.g=true;b.play('heavyland',true);b.land(14);punch(8,20,0,18);ring(230,598,'#dff',130);puff(230,600,46,['#c4cfc6','#8ea39e','#1a1222'],8,{vy:-3});sfx('boom');snd('splash',{v:.8})},each:(k,n)=>{if(n<38)b.t=Math.min(b.t,6);b.update(p.x,600,1,{floor:600})}},
 {d:120,cam:[330,470,1.3],to:[620,390,.9],on:()=>b.play('idle'),each:()=>b.update(p.x,600,1,{floor:600,wind:-.3})},
 ...(fi&&!S.sv.fl5?[{d:60,talk:1,cam:[248,548,2.6],to:[250,550,3],on:()=>{S.fl8=1;say([['y','Still got it. Not a petal gone.'],['y','I’m taking this back up to her.']])},each:()=>b.update(p.x,600,1,{floor:600,wind:-.3})}]:[])
 ],()=>{S.fl8=0;powers()})}
// Yellow copies every power he sees. Down here everything he sees is ink, and ink copies back.
const bolt=(x,y,a,L,c,w=2.4)=>{const n=6,P=[[x,y]];for(let i=1;i<=n;i++)P.push([x+Math.cos(a)*L*i/n+R(-7,7),y+Math.sin(a)*L*i/n+R(-7,7)]);S.fx.push({k:'bolt',P,c,w,l:4,m:4,x:0,y:0,vx:0,vy:0,g:0})};
function powers(){if(S.sv.pw){region(S.reg,true);return}const p=S.p,b=p.b,x=p.x,y=p.y,air=(o={})=>b.update(p.x,p.y,1,{floor:p.y,wind:-.25,...o}),hand=()=>b.j.aF[2],rise=()=>{b.grip={x:p.x+150,y:p.y-112}};
 const D=S.dbl={x:x+128,y,b:new Body(1),k:0,arm:0};D.b.dress(S.sv.fit);D.b.scarf='red';
 const dbl=()=>{D.b.play('idle');D.b.grip=D.arm?{x:D.x-150,y:D.y-112}:null;D.b.update(D.x,D.y,-1,{floor:D.y,wind:-.2})};
 shots([
 {d:70,talk:1,cam:[x+20,y-52,2.5],to:[x+14,y-56,2.9],on:()=>{p.f=1;b.play('idle');say([['y','Too dark. Alright. Blue’s lightning, just for a second.']])},each:()=>air()},
 {d:64,keep:1,cam:[x+16,y-76,3.3],to:[x+16,y-80,3.6],on:()=>sfx('tool'),each:(k,n)=>{rise();air();const h=hand();if(n>16&&n%2===0)for(let i=0;i<3;i++)bolt(...h,R(0,TAU),R(16,46)*k+10,i?'#7fd4ff':'#ffffff');if(n>16)S.lit=[h[0],h[1],'#7fd4ff',k];if(n%9===0)sfx('blip')}},
 {d:74,keep:1,cam:[x+18,y-80,3.8],to:[x+14,y-72,4.1],roll:-.05,on:()=>{sfx('roar');punch(6,10);S.white=4;buzz(300,.7,.7)},each:(k,n)=>{rise();air();b.ink=k;const h=hand();if(n%2===0)for(let i=0;i<3;i++)bolt(...h,R(0,TAU),R(20,54),i?'#0b0810':'#d0213c',3.4);S.lit=[h[0],h[1],'#d0213c',.8];if(n%4===0)stain(x+R(-14,14),y,R(4,9),1)}},
 {d:96,keep:1,cam:[x+62,y-62,2.3],to:[x+66,y-66,2.1],on:()=>{sfx('heavy');puff(D.x,y,40,['#0b0810','#1c1528'],6,{vy:-3})},each:(k,n)=>{rise();air();D.k=clamp(n/46,0,1);D.arm=n>56?1:0;dbl();const h=hand();if(n%3===0)bolt(...h,R(0,TAU),R(16,40),'#0b0810',3);if(D.arm&&n%2===0)bolt(...D.b.j.aF[2],R(0,TAU),R(16,48),n%4?'#d0213c':'#0b0810',3);if(n<50&&n%3===0)puff(D.x+R(-20,20),y,3,'#0b0810',3,{vy:-2})}},
 {d:60,talk:1,cam:[x+64,y-66,2.2],to:[x+58,y-66,2.4],on:()=>say([['y','…It’s copying me.']]),each:(k,n)=>{rise();air();D.arm=1;dbl();if(n%5===0)bolt(...D.b.j.aF[2],R(0,TAU),R(14,38),'#d0213c',2.6)}},
 {d:34,keep:1,cam:[x+30,y-60,2.9],roll:.06,on:()=>{b.grip=null;b.ink=0;b.play('yank',true);D.arm=0;sfx('slash');punch(7,12);S.white=4;ring(x+14,y-60,'#fff',90);buzz(200,1,.4)},each:(k,n)=>{air();D.k=1-clamp(n/16,0,1);dbl();if(n<16)puff(D.x+R(-16,16),y-R(0,80)*D.k,4,'#0b0810',4,{vy:1});if(n===16){puff(D.x,y,40,'#0b0810',6,{vy:-3});sfx('boom');for(let i=0;i<4;i++)stain(D.x+R(-40,40),y-4,R(8,16),1)}}},
 {d:60,talk:1,cam:[x+18,y-56,2.6],to:[x+12,y-60,2.9],on:()=>{S.dbl=null;b.play('idle');say([['y','The ink is too strong down here. Me copying it helps it spread to my other powers.'],['y','The more I use it, the more the ink spreads.'],['y','Then no powers. Not until I’m out of here… I’ll manage.']])},each:()=>air()},
{d:60,talk:1,cam:[x-10,y-50,2.7],to:[x-6,y-56,2.5],on:()=>say([['y','The scarf… it moved on its own.']]),each:(k,n)=>{air({wind:-.4});b.tether={x:x-46+Math.sin(n*.05)*10,y:y-66+Math.sin(n*.083)*16,tail:0,wave:7,slack:0}}},
 {d:60,talk:1,cam:[x+18,y-66,2.3],to:[x+24,y-70,2.6],on:()=>say([['y','I can… control it.'],['y','How did you do this, Vi?']]),each:(k,n)=>{air({wind:-.3});const q=Math.floor(n/34)%3,T=[[x-62,y-60],[x+70,y-58],[x+16,y-142]][q],o=S.sp||(S.sp=[x-46,y-60]);o[0]+=(T[0]-o[0])*.16;o[1]+=(T[1]-o[1])*.16;b.tether={x:o[0],y:o[1]+Math.sin(n*.2)*3,tail:0,wave:4,slack:0};if(n%34===3)sfx('dash')}},
 {d:60,talk:1,cam:[x+4,y-54,3],to:[x,y-52,3.5],on:()=>{b.tether=null;S.sp=null;say([['y','Could she heal objects to have souls?'],['y','I feel like I’m losing it. I should ask somebody who knows more about threads.']])},each:()=>air({wind:-.5})},
 {d:60,talk:1,cam:[x-4,y-50,3.3],to:[x-10,y-48,3.7],on:()=>say([['y','I can use this to fight for now.'],['y','…Still looking after me, Vi. I need to get rid of the mask wearers.']]),each:()=>air({wind:-1})}
 ],()=>{S.dbl=null;S.sp=null;b.grip=b.tether=null;b.ink=0;S.sv.pw=1;saveGame();region(S.reg,true);note('Move, jump, dash, fight','Everything is open. Go anywhere.');S.note.long=1})}

