// kill everybody, all the way to the end of the world.  node fin.cjs [skip]
const {game,run,base,prep}=require('./lib.cjs');const skip=process.argv[2]==='skip';const g=prep(game('A'));run([g],5);
g.ev(`G.save.p5W2=${base({hp:12,max:12,pt:0,tr:{},bram:'kill',vey:'kill',kerr:'let',issa:'kill',none:'kill',c7:{k:3},ms:{c:7,s:1},nt:{at:0,q:0,n:0,seen:{},met:1}})};Part5.start(null);1`);run([g],300);
const st=()=>JSON.parse(g.ev("(()=>{const s=S5(),e=s.en[0];return JSON.stringify([s.lair&&s.lair.id,e&&e.m,e&&e.ph,!!s.seq,!!s.talk,s.mode,s.p.hp,s.sv.c7&&s.sv.c7.k,s.sv.wint||0,s.lair&&s.lair.after])})()"));
g.ev("Part5.go7();1");let last='',t=0;
for(;t<90000;t++){const s=st();if(s[0]==='dad'&&s[1]!=='end'&&!s[3]&&!s[5])g.ev("(()=>{const e=S5().en[0];if(e&&S5().lair&&e.hp>1){e.hp=1;Part5.dadEnd(e)}return 1})()");
 if(s[5]==='ask'){g.ev("(()=>{const q=S5().ask;q.i=Math.max(0,q.L.findIndex(o=>o.k==='end'));q.t=99;return 1})()");g.keys(t%8<3?['confirm']:[])}
 else if(s[3]||s[4])g.keys(skip?(t%70<60?['back']:[]):t%8<3?['confirm']:[]);
 else{g.keys([]);if(s[0]==='nettle'&&s[1]!=='turn'&&s[1]!=='end'&&t%40===0)g.ev("(()=>{const e=S5().en[0],n=e.ph;S5().p.hp=12;if(n<5)Part5.nwTurn(e,n+1,()=>{e.m='idle';e.s=30});else Part5.nwEnd(e);return 1})()")}
 run([g],1);const k=JSON.stringify([s[0],s[1],s[2],s[5],s[7],s[8]]);if(k!==last){console.log(t,k);last=k}if(s[8]&&!s[3])break}
run([g],60);console.log('end',st(),t,'frames');console.log(g.errs.slice(0,3));process.exit(g.errs.length||!st()[8]?1:0);
