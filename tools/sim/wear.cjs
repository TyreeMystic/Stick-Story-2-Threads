// change clothes in the middle of an online story and everybody else sees it.  node wear.cjs
const {run,line,idle,room,begin,J,errs}=require('./lib.cjs');line(80,15,.02);let bad=0;const gs=room(['A','B','C'],{});begin(gs);const [A,B,C]=gs;
gs.forEach((g,i)=>g.ev(`G.save.p5on={look:{c:'${['yellow','ida','morrow'][i]}',fit:'wanderer',name:'P${i}'}};1`));run(gs,120);
const fits=JSON.parse(A.ev("JSON.stringify(Object.keys(P5Rig.FITS).filter(k=>!P5Rig.FITS[k].crew))"));
// one that nobody has found stays on the rail
{C.ev(`S5().mode='fit';S5().pbk='';S5().pick=Object.keys(P5Rig.FITS).indexOf('${fits[20]}')+1;1`);run(gs,4);C.keys(['confirm']);run(gs,2);C.keys([]);run(gs,20);const w=J(C,'G.save.p5on.look.fit');if(w!=='wanderer')bad=1;console.log('locked',w==='wanderer'?'ok':'BAD',w);C.ev("S5().mode='';1")}
// found in the story we're all in: everybody can wear it
A.ev(`S5().sv.fits.push('${fits[7]}','${fits[20]}','${fits[33]}','${fits[60]}');1`);run(gs,120);
for(const [g,n] of [[B,7],[C,20],[A,33],[B,60]]){g.ev(`S5().mode='fit';S5().pbk='';1`);const s=gs.indexOf(g);const at=g.ev(`(()=>{const L=Object.keys(P5Rig.FITS),o=G.save.p5on.look.c==='yellow'?0:1;S5().pick=L.indexOf('${fits[n]}')+o;return S5().pick})()`);run(gs,4);g.keys(['confirm']);run(gs,2);g.keys([]);run(gs,60);
 const see=gs.filter(o=>o!==g).map(o=>J(o,`(q=>q&&[q.look.c,q.look.fit])(Part5.N5.list().find(q=>q.slot===${J(g,'Part5.N5.me')}))`)),mine=J(g,'[G.save.p5on.look.fit,s.mode]');const ok=mine[0]===fits[n]&&see.every(v=>v&&v[1]===fits[n]);if(!ok)bad=1;console.log('player',s,fits[n],ok?'seen by everybody':'BAD',JSON.stringify([mine,see]))}
console.log('errs:',errs(gs));process.exit(bad);
