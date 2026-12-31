// the fight ring: two people through the lobby, a stake, a fight, and one walks out.  node tools/sim/ring.cjs
const {game,run,prep,errs,say}=require('./lib.cjs');const gs=['A','B'].map(n=>prep(game(n)));run(gs,420);const [a,b]=gs;
for(const [i,g] of gs.entries()){g.ev(`G.save.scars9={v:1,k9:{te:${i?30:90}}};SC5B=1;1`)}
const L=g=>g.ev("(()=>{const o=Part5.crew.u;return o?o.pg+'|'+Part5.crew.items(o).map(q=>q.n+(q.v!=null?'='+q.v:'')+(q.tick?'*':'')).join(','):'none'})()");
const ringUp=g=>{g.ev("Part5.crew.SC5.RING.open(Part5.m,'ring');1");run(gs,8)};
const tap=(g,k)=>{g.keys([k]);run(gs,2);g.keys([]);run(gs,3)};
const to=(g,n,k='confirm')=>{for(let i=0;i<30;i++){const s=g.ev(`(()=>{const o=Part5.crew.u,q=Part5.crew.items(o);return o.sel===q.findIndex(z=>z.n.startsWith('${n}'))})()`);if(s)break;tap(g,'down')}tap(g,k)};
for(const g of gs)g.ev("Part5.m.page='on';Part5.m.vs=0;1");run(gs,5);say('home',L(a));ringUp(a);ringUp(b);say('ring',L(a));
to(a,'Weapon','right');to(a,'Host');run(gs,60);say('room',L(a));const code=a.ev('N5.code');
to(b,'Weapon','left');to(b,'Join');b.ev(`Part5.crew.u.code='${code}';Part5.N5.join('${code}');Part5.crew.u.pg='wait';Part5.crew.u.kind='join';Part5.crew.u.wt=0;1`);run(gs,200);say('B in',L(b));
to(a,'On it','right');run(gs,20);say('A stake',L(a));to(a,'On it','right');run(gs,20);to(a,'On it','right');run(gs,40);say('60 refused, B sees',L(b));to(a,'On it','right');run(gs,20);
to(a,'Not ready');to(b,'Not ready');run(gs,30);say('ready',L(a));to(a,'Start');run(gs,260);
say('match',gs.map(g=>g.ev("V5=Part5.V5;V5.on+' '+V5.s.ph+' bet'+V5.s.c.bet+' ring'+V5.s.c.ring+' '+V5.s.F.map(f=>f.w).join()")));
b.ev('V5.stop(true);Part5.N5.leave();1');run(gs,120);say('B walked out',gs.map(g=>g.ev("[V5.on,V5.on&&V5.s.ph,G.save.scars9.k9.te].join()")));run(gs,300);say('A gets',a.ev("[V5.on,V5.on&&V5.s.ph,G.save.scars9.k9.te].join()"));say('errs',errs(gs));
