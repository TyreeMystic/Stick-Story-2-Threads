// friends: ask, accept, see each other, invite in the middle of a story, ask to join, pretending to be somebody, remove, block.  node friends.cjs [lat]
const {game,run,base,prep,idle,J,errs,line,net}=require('./lib.cjs');let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok ':'BAD',n,x===undefined?'':JSON.stringify(x))};
line(+process.argv[2]||80,20,.02);const [a,b,c]=['A','B','C'].map(n=>prep(game(n)));const gs=[a,b,c];run(gs,420);
gs.forEach((g,i)=>g.ev(`G.save.p5on={look:{c:'yellow',fit:'wanderer',name:'${['Tyree','Sam','Mia'][i]}'}};1`));
ok('sha',a.ev("Part5._fr.sha('abc')")===require('crypto').createHash('sha256').update('abc').digest('hex')&&a.ev("Part5._fr.sha('x'.repeat(200))")===require('crypto').createHash('sha256').update('x'.repeat(200)).digest('hex'));
run(gs,200);ok('no wire until somebody opens Friends',gs.every(g=>!g.ev('!!Part5._fr.fr.p')));
const code=gs.map(g=>g.ev('Part5._fr.make().code'));ok('codes',code.every(q=>/^[B-Z]{8}$/.test(q)),code);run(gs,200);
const F=g=>JSON.parse(g.ev("JSON.stringify([Object.values(G.save.p5fr.f).map(q=>q.n),Object.keys(G.save.p5fr.in).length,Object.keys(G.save.p5fr.out).length])")),of=(g,q)=>JSON.parse(g.ev(`JSON.stringify(Part5._fr.of('${code[q]}'))`)),pop=g=>JSON.parse(g.ev("JSON.stringify((q=>q&&[q.k,q.n,q.w])(Part5._fr.fr.q[0])||null)"));
a.ev("Part5._fr.set('data:image/jpeg;base64,'+'A'.repeat(400));1");ok('add',a.ev(`Part5._fr.add('${code[1]}')`)==='');run(gs,200);ok('Sam is asked',(pop(b)||[])[0]==='ask'&&pop(b)[1]==='Tyree',pop(b));ok('Tyree sees nothing yet',of(a,1)===null&&F(a)[0].length===0,F(a));
b.ev('Part5._fr.yes();1');run(gs,200);ok('friends, both ways',F(a)[0].join()==='Sam'&&F(b)[0].join()==='Tyree'&&!!of(a,1)&&!!of(b,0),[F(a),F(b),of(a,1),of(b,0)]);ok('the picture came over',b.ev(`G.save.p5fr.f['${code[0]}'].p.length`)>400);
b.ev(`G.save.p5W2=${base({ink:7,ms:{c:3,s:9},bram:'spare'})};Part5.start(null);1`);run(gs,260);ok('what they are doing',/^In /.test((of(a,1)||{}).w||'')&&of(a,1).w!=='In the menu',of(a,1));
a.ev("N5.setLook({c:'yellow',fit:'wanderer',name:'Tyree'});N5.host('coop');1");run(gs,120);ok('invite',a.ev(`Part5._fr.inv('${code[1]}')`)===true);run(gs,60);ok('the card, in the middle of a story',(pop(b)||[])[0]==='inv',pop(b));
b.ev('Part5._fr.yes();1');run(gs,30);const u=JSON.parse(b.ev('JSON.stringify(Part5._fr.u())'));ok('pick what to bring first',u&&u.pg==='join'&&u.inv.name==='Tyree'&&!b.ev('!!Part5.s'),u);ok('their story was kept',b.ev('G.save.p5W2.ink')===7);
b.keys(['confirm']);run(gs,3);b.keys([]);run(gs,200);ok('in the room',b.ev('N5.list().length')===1&&a.ev('N5.list().length')===1);
ok('add another',c.ev(`Part5._fr.add('${code[0]}')`)==='');run(gs,200);a.ev('Part5._fr.yes();1');run(gs,240);ok('three',F(a)[0].sort().join()==='Mia,Sam'&&(of(c,0)||{}).j===1,[F(a),of(c,0)]);
c.ev(`Part5._fr.join('${code[0]}');1`);run(gs,60);ok('asked to be let in',(pop(a)||[])[0]==='jr',pop(a));a.ev('Part5._fr.yes();1');run(gs,60);const v=JSON.parse(c.ev('JSON.stringify(Part5._fr.u())'));ok('let in',v&&v.pg==='join'&&v.inv.code===a.ev('N5.code'),v);
// somebody else puts on Sam's code
const d=prep(game('D'));const all=[...gs,d];run(all,420);b.ev('Part5._fr.fr.p.destroy();Part5._fr.fr.p=null;Part5._fr.fr.nx=1e15;for(const x of [...Part5._fr.fr.L])x.c.close();1');run(all,120);
d.ev(`G.save.p5on={look:{c:'yellow',fit:'wanderer',name:'Fake'}};G.save.p5fr={code:'${code[1]}',f:{'${code[0]}':{n:'x',s:'${'0'.repeat(32)}'}},out:{},in:{},bl:[]};1`);run(all,2200);ok('a fake Sam gets nowhere',of(a,1)===null&&d.ev(`!!Part5._fr.of('${code[0]}')`)===false&&F(a)[0].includes('Sam'),[of(a,1),F(a)]);
a.ev(`Part5._fr.rm('${code[2]}',1);1`);run(all,200);ok('blocked',!F(a)[0].includes('Mia')&&F(c)[0].length===0,[F(a),F(c)]);c.ev(`Part5._fr.add('${code[0]}');1`);run(all,300);ok('and can’t ask again',F(a)[1]===0&&pop(a)===null,F(a));
ok('errors',errs(all)==='none',errs(all));process.exit(bad?1:0);
