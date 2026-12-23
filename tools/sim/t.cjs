// team attacks: clothesline, together, +35%, arena
const {net,run,line,idle,room,begin,put,J,errs,say}=require('./lib.cjs');line(120,20,.02);
const gs=room(['A','B'],{ab:{swing:1}});begin(gs);const [A,B]=gs;gs.forEach(g=>g.ev('S5().sv.ms.s=9;1'));
const E=J(A,"s.en.filter(e=>e.on||1).slice(0,400).map(e=>[e.k,e.x|0,e.y|0,e.hp,e.h|0])");say('foes',E.length);
const g0=E.filter(e=>e[3]>0&&e[3]<40);let ok=0;
const near=(g,x,y)=>g.ev(`(()=>{let b=null,d=300;for(const e of S5().en){if(!(e.hp>0))continue;const D=Math.hypot(e.x-${x},e.y-${y});if(D<d){d=D;b=e}}window.TG=b;return b?JSON.stringify([b.k,b.x|0,b.y|0,b.hp]):'null'})()`);
for(const e of g0.slice(0,40)){put(A,e[1]-70,e[2]-4);put(B,e[1]+70,e[2]-4);run(gs,40);const a=near(A,e[1],e[2]),b=near(B,e[1],e[2]);if(a==='null'||b==='null')continue;if(!J(A,'p.g')||!J(B,'p.g'))continue;
 const M=()=>[A.ev('TG.hp'),B.ev('TG.hp')];say('target',[a,b]);
 for(let i=0;i<8;i++){for(const g of gs)g.ev("(()=>{const p=S5().p;p.hp=S5().sv.max;p.inv=0;p.f=TG.x>p.x?1:-1;return 1})()");A.keys(['attack']);B.keys(['attack']);run(gs,4);A.keys([]);B.keys([]);run(gs,26);say('hit '+i,M());if(M().some(h=>h<=0))break}
 if(++ok>=3)break}
say('log',gs.map(g=>g.ev("JSON.stringify(Object.keys(N5._t||{}))")));say('errs',errs(gs));say('oops',gs.map(g=>g.ev('N5.oopsN')))
