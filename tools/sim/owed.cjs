// nobody gets past a boss. a save that has is put back, one that hasn't is left alone.  node owed.cjs
const {game,run,base,prep}=require('./lib.cjs');let bad=0;const ck=(n,v,x)=>{if(!v)bad=1;console.log(n,v?'ok':'BAD',JSON.stringify(x))};
const g=prep(game('A'));run([g],5);const J=x=>JSON.parse(g.ev(`JSON.stringify((()=>{const s=S5(),sv=s.sv;return ${x}})())`)||'null');
const go=(o,n=420)=>{g.ev(`G.save.p5W2=${base({hp:20,max:20,pt:0,tr:{},...o})};Part5.start(null);1`);run([g],n);return J('[sv.ms.c,sv.ms.s,Object.keys(sv.ab).sort().join()]')};
const all={bram:'spare',vey:'spare',kerr:'hand',issa:1,none:1};let r;
r=go({ms:{c:5,s:0},bram:'spare',ab:{glide:1,ember:1,grip:1,sprint:1}});ck('ahead of Vey goes back to 3',r[0]===3&&r[2]==='sprint',r);
r=go({ms:{c:4,s:0},ab:{glide:1}});ck('ahead of Bram goes back to 2',r[0]===2&&r[2]==='',r);
r=go({ms:{c:6,s:0},...all,none:undefined,ab:{glide:1,ember:1,grip:1}});ck('a fair chapter 6 is left alone',r[0]===6&&r[2]==='ember,glide,grip',r);
r=go({ms:{c:7,s:2},...all,dad:1,fin:1,ab:{glide:1}});ck('a finished story is left alone',r[0]===7,r);
r=go({ms:{c:3,s:0},bram:'kill',ab:{}});ck('chapter 3 is left alone',r[0]===3,r);
process.exit(bad);
