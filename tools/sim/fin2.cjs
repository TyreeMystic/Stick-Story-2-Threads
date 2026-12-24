// two of them at the end of the world.  node fin2.cjs
const {run,line,idle,room,begin,put,J,errs}=require('./lib.cjs');line(80,20,.02);let bad=0;const K={bram:'kill',vey:'kill',kerr:'let',issa:'kill',none:'kill'};
const gs=room(['A','B'],{...K,brM:1,ms:{c:7,s:1,wait:0,nell:'true'},c7:{k:4,mt:0,nw:1},nt:{at:0,q:0,n:0,seen:{},met:1}});begin(gs);gs.forEach((g,i)=>put(g,900+i*40,598));run(gs,60);
const st=()=>gs.map(g=>J(g,"[s.lair&&s.lair.id,!!s.seq,s.mode,(e=>e&&[e.m,e.ph,Math.round(e.hp),e.ink&&e.ink.length])(s.en.find(e=>e.mb==='nettle')),s.sv.c7&&s.sv.c7.k,s.sv.wint||0,s.p.hp,s.dead|0]"));
gs[0].ev('Part5.go7();1');let last='';const until=(f,n)=>{for(let i=0;i<n;i+=6){idle(gs,6);for(const g of gs)g.ev("(()=>{const p=S5().p;p.hp=Math.max(p.hp,S5().sv.max);return 1})()");const k=JSON.stringify(st().map(q=>[q[0],q[1],q[3]&&q[3][0]+q[3][1],q[4],q[5]]));if(k!==last){last=k;if(process.argv[2])console.log(i,k)}if(f())return i}return -1};
const ck=(n,v)=>{if(v===false||v===-1)bad=1;console.log(n,v===-1||v===false?'BAD':'ok',JSON.stringify(st()))};
ck('both meet her',until(()=>gs.every(g=>J(g,"!!s.lair&&s.lair.id==='nettle'&&!s.seq&&s.en[0]&&s.en[0].ph===1")),6000));
for(let ph=1;ph<5;ph++){let n=-1;for(let i=0;i<80&&n<0;i++){for(const g of gs)g.ev(`(e=>{if(e&&!S5().seq&&e.ph===${ph}&&!/turn|end/.test(e.m)&&!(e.n5&&e.n5.ow!==N5.me))Part5._hitN?0:Part5.nwHit(e,40)})(S5().en.find(e=>e.mb==='nettle'));1`);n=until(()=>gs.every(g=>J(g,`(e=>e&&e.ph===${ph+1}&&!s.seq&&!/turn/.test(e.m))(s.en.find(e=>e.mb==='nettle'))`)),30)}ck('both into part '+(ph+1),n)}
let n=-1;for(let i=0;i<120&&n<0;i++){for(const g of gs)g.ev("(e=>{if(e&&!S5().seq&&!/turn|end/.test(e.m)&&!(e.n5&&e.n5.ow!==N5.me))Part5.nwHit(e,40)})(S5().en.find(e=>e.mb==='nettle'));1");n=until(()=>gs.every(g=>J(g,"!!s.sv.wint&&!s.seq&&!s.lair")),60)}ck('and both to the end',n);
console.log(JSON.stringify(errs(gs)),gs.map(g=>g.ev('N5.oopsN')));process.exit(bad);
