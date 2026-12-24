// the last fight.  node nell.cjs [phase]
const {game,run,base,prep}=require('./lib.cjs');const g=prep(game('A'));run([g],5);g.ev(`G.save.p5W2=${base({hp:20,max:20,pt:0,tr:{},dad:'kill',bram:'kill',vey:'kill',kerr:'let',issa:'kill',none:'kill',c7:{k:4},ms:{c:7,s:1}})};Part5.start(null);1`);run([g],300);g.ev(`Part5.nellIn(${+process.argv[2]||1});1`);run([g],300);
console.log(g.ev("(()=>{const s=S5(),e=s.en[0];return JSON.stringify([s.lair.id,e.mb,e.ph,e.m,e.hp,s.p.hp,s.sv.max])})()"),g.errs.slice(0,3));
