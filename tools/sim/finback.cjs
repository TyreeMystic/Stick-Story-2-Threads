// dying in the last winter puts him back in the same part of it, and the kills only count if he chose them.  node finback.cjs
const {game,run,base,prep}=require('./lib.cjs');let bad=0;const ck=(n,v,x)=>{if(!v)bad=1;console.log(n,v?'ok':'BAD',JSON.stringify(x))};const K={bram:'kill',vey:'kill',kerr:'let',issa:'kill',none:'kill'};
const mk=(o,n='A')=>{const g=prep(game(n));run([g],5);g.ev(`G.save.p5W2=${base({hp:12,max:12,pt:0,tr:{},...K,c7:{k:4,mt:1,nw:3},ms:{c:7,s:1},nt:{at:0,q:0,n:0,seen:{},met:1},...o})};Part5.start(null);1`);run([g],200);return g};
const J=(g,x)=>JSON.parse(g.ev(`JSON.stringify((()=>{const s=S5(),p=s.p;return ${x}})())`));
let g=mk({});g.ev('Part5.go7();1');run([g],30);ck('goes back into the third part',J(g,'s.en[0].ph')===3&&J(g,'s.lair.id')==='nettle',J(g,'[s.en[0].ph,s.lair.id,s.en[0].hp/s.en[0].max]'));
g.ev('(()=>{const s=S5();s.p.inv=0;s.p.hp=1;return 1})()');for(let i=0;i<4000&&!J(g,'!!s.dead');i++){g.keys([]);run([g],1)}ck('she can kill him',J(g,'!!s.dead'),J(g,'s.p.hp'));
for(let i=0;i<900&&J(g,'!!s.dead||!!s.lair');i++){g.keys(i%8<3?['confirm']:[]);run([g],1)}run([g],60);ck('and he wakes up at a branch, whole',!J(g,'!!s.lair')&&J(g,'p.hp===s.sv.max'),J(g,'[p.hp,s.sv.max,s.sv.c7]'));
g.ev('Part5.go7();1');run([g],30);ck('and it is still the third part',J(g,'s.en[0]&&s.en[0].ph')===3,J(g,'s.sv.c7'));
g=mk({c7:{k:3},issa:1,none:1},'B');g.ev('Part5.go7();1');run([g],30);g.ev('Part5.dadEnd(S5().en[0]);1');let asked=0;for(let i=0;i<3000&&!J(g,'!!s.sv.fin');i++){if(J(g,"s.mode==='ask'"))asked=1;g.keys(i%70<60?['back']:[]);run([g],1)}ck('an old save with the old two in it is not asked',!asked&&J(g,'!!s.sv.fin'),asked);
g=mk({ms:{c:3,s:1},c7:undefined,kerr:undefined,issa:undefined,none:undefined,rests:['rest_10_15','rest_48_15']},'C');run([g],200);ck('two kills, she still sells things',J(g,'!s.lair'),0);
for(const q of [g])if(q.errs.length){bad=1;console.log(q.errs.slice(0,3))}process.exit(bad);
