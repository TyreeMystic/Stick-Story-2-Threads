// what Discord is told.  node disc.cjs
const {game,run,base,prep,room,begin}=require('./lib.cjs');let bad=0;const ck=(n,g,want)=>{const v=g.ev('JSON.stringify(Part5.disc())');const ok=want.test(v);if(!ok)bad=1;console.log(n,ok?'ok':'BAD',v)};
const g=prep(game('A'));run([g],5);ck('menu',g,/In the menu/);
for(const c of [1,3,7]){g.ev(`G.save.p5W2=${base({hp:20,max:20,ms:{c,s:9},bram:'spare',vey:'spare',kerr:'spare',issa:1,none:1,pt:0,tr:{}})};Part5.start(null);1`);run([g],300);ck('chapter '+c,g,new RegExp('Chapter '+c+': .*In '))}
for(const [b,w] of [['vey','Fighting'],['none','Fighting No One'],['dad','In a big fight']]){g.ev(`S5().en=[Object.assign(Part5.foe('mini',S5().p.x+900,S5().p.y),{mb:'${b}',boss:1})];1`);ck(b,g,new RegExp(w))}
g.ev("S5().en=[];S5().mode='pause';1");ck('paused',g,/Paused/);
g.ev("Part5.menu({});Part5.V5.start({bots:3,solo:1,lv:2});1");run([g],60);ck('versus',g,/Versus/);
const r=room(['H','B'],{});ck('lobby',r[0],/In the lobby.*"party":\[2,8\]/);begin(r);ck('two of them, playing',r[0],/Chapter.*"party":\[2,8\]/);ck('the other one',r[1],/"party":\[2,8\]/);
process.exit(bad);
