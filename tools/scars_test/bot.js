// The test bot. Everything it has learnt about playing Scars lives in here and in bot_memory.json, so it never starts from nothing.
// Used by bench.py. Not part of the game.
const X=v=>(150+v)*40,Y=v=>(-256+v)*40,tx=()=>+(S.p.x/40-150).toFixed(1),ty=()=>+(S.p.y/40+256).toFixed(1),k=()=>S.sv.k9;
const chat=()=>{let i=0;while(S.talk&&i++<900)st(i%8===0?['confirm']:[]);run(3)};
const go=(x,y)=>{S.p.x=X(x);S.p.y=Y(y);S.p.vx=S.p.vy=0;S.cam.x=S.p.x;S.cam.y=S.p.y-90;run(16)};
// what it knows: how to be somewhere in the story without playing up to it
const KNOWS={arena:['works',152,20],all:['bow','daggers','sword','scythe'],main:['over','range','third','beast','rime'],
 // foes that don't get pulled, thrown or launched
 heavy:['driller','sawyer','stag']};
const ready=(o={})=>{SC5.OPN&&SC5.OPN.off();const q=k();q.tri=1;q.mi={done:1};q.ba={in:1,f:1,ar:[]};q.out=1;q.gt=q.gt||[];if(o.weps!==0)q.wp=KNOWS.all.slice();if(o.bw)q.bw=o.bw;if(o.first)q.bw=[...KNOWS.main,'first'];SC5.tst=o.tst||0};
const quiet=()=>{S.noteQ=[];S.note=S.title=null;if(S.talk)chat()};
// the arena: one long flat floor with nobody on it
const arena=(o={})=>{ready(o);const [a,x,r]=o.at||KNOWS.arena;SC5.L.enter(a,x,r);run(8);chat();S.en=[];const y=SC5.L.floorAt(x,r);S.p.x=X(x);S.p.y=Y(y);S.p.vx=S.p.vy=0;S.cam.x=S.p.x;S.cam.y=S.p.y-90;S.p.f=1;run(4);S.en=[];SC5.W9.arm(o.wep||'chain');quiet();S.fade=0};
// summon(kind, how many tiles away, how many of them)
const summon=(t,d=4,n=1,gap=2)=>{const L=[],r=Math.round(S.p.y/40+256),F=SC5.L.FT[t];for(let i=0;i<n;i++){const e=SC5.L.spawn(t,tx()+S.p.f*(d+i*gap),F.fly?r-3:r-4);L.push(e)}st([]);quiet();return n===1?L[0]:L};
const hold=(wep)=>{SC5.W9.arm(wep);S.kr.on=60;S.kr.v=1};
// how it fights: walk in, hit, get out of the way when something winds up. returns what happened
const fight=(max=1500,say)=>{const p=S.p,h0=p.hp=S.sv.max;let n=0,hurtN=0,last=p.hp;while(S.en.some(e=>e.hp>0)&&n<max){const e=S.en.filter(e=>e.hp>0).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0],dx=e.x-p.x,D=Math.abs(dx),w=[],danger=/tell/.test(e.m)&&e.s>12||e.m==='hit'&&e.s<10;if(danger&&D<170){if(n%14===0)w.push('dash',dx>0?'left':'right');else w.push(dx>0?'left':'right')}else if(D>70)w.push(dx>0?'right':'left');else if(n%5===0)w.push('attack',...(Math.sign(dx)!==p.f?[dx>0?'right':'left']:[]));st(w);quiet();n++;if(p.hp<last){hurtN+=last-p.hp;p.hp=S.sv.max}last=p.hp;say&&say(n,e)}return{win:!S.en.some(e=>e.hp>0),ticks:n,hurt:hurtN}};
// pictures as she moves: strip('name', keys-per-tick function, how many ticks, which ticks to keep)
const strip=(name,f,n,keep)=>{for(let i=0;i<n;i++){st(f(i)||[]);quiet();draw();if(keep.includes(i))shot(name+i)}};
