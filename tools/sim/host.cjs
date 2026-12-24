// online on the host's own story: it is the same save, the friend's own story is never touched, unlocks and quests go both ways, and the long swings hold you.  node host.cjs [lat]
const {game,run,base,prep,room,begin,idle,J,errs,line}=require('./lib.cjs');let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok ':'BAD',n,x===undefined?'':JSON.stringify(x))};
line(+process.argv[2]||80,20,.02);const sv={hp:12,max:12,xm:2,ms:{c:3,s:9},bram:'spare',hpv:1,ink:77,ab:{swing:1,ember:1,drop:1,grip:1},fits:['jumper','wanderer','xmas','elf','tree','hoodie'],wpn:['metro'],wx2:{spade:1},ch:['Round We Go'],q:{pip:1}};
const gs=room(['A','B'],sv),[a,b]=gs;b.ev(`G.save.p5W2=${base({ink:5,ms:{c:2,s:1},fits:['jumper','wanderer','xmas','elf','tree']})};1`);const mine=b.ev('JSON.stringify(G.save.p5W2)');begin(gs);
ok('the host is in their own story',a.ev('Part5.s.sv===G.save.p5W2'));ok('a copy from before is kept',J(a,'[G.save.p5co.bk.sv.ink,G.save.p5co.bk.sv.ms.c]').join()==='77,3');
ok('the friend is not in theirs',b.ev('Part5.s.sv!==G.save.p5W2'));
ok('the friend has what the host unlocked',J(b,"[s.sv.wpn,s.sv.wx2&&s.sv.wx2.spade,s.sv.fits.includes('hoodie'),s.sv.ch.includes('Round We Go'),s.sv.q.pip,s.sv.ms.c]").join()==='metro,spade,1,true,true,1,3',J(b,"[s.sv.wpn,s.sv.wx2,s.sv.fits,s.sv.ch,s.sv.q,s.sv.ms]"));
ok('pockets are your own',J(b,'s.sv.ink')!==77,J(b,'s.sv.ink'));
b.ev("(()=>{const v=S5().sv;v.q.pip=2;v.q.moss=1;v.wpn.push('cradle');(v.wx2=v.wx2||{}).shears=1;v.fits.push('raincoat');v.ch.push('The Unlit Match');v.hu={...(v.hu||{}),2:{d:1}};return 1})()");idle(gs,120);
ok('what the friend did is in the host’s story',a.ev("(()=>{const v=G.save.p5W2;return [v.q.pip,v.q.moss,v.wpn.join('+'),v.wx2.shears,v.fits.includes('raincoat'),v.ch.includes('The Unlit Match'),!!(v.hu&&v.hu[2])].join()})()")==='2,1,metro+spade+cradle,1,true,true,true',J(a,'[s.sv.q,s.sv.wpn,s.sv.wx2,s.sv.hu]'));
ok('the friend’s own story is untouched',b.ev('JSON.stringify(G.save.p5W2)')===mine);
for(const r of [1,2]){a.ev(`Part5.pan(${r});1`);idle(gs,220);ok('go to a friend who is swinging '+r,b.ev('N5.goto(0)')===true);idle(gs,220);const f=g=>J(g,"[s.pan&&s.pan.r,p.g,P5World.at(Math.floor(p.x/40),Math.floor((p.y+6)/40))]").join();ok('both stand',f(a)===r+',true,1'&&f(b)===r+',true,1',[f(a),f(b)]);
 b.ev('N5.sf5();1');idle(gs,120);ok('still stand after the world is copied again',f(b)===r+',true,1',f(b));b.ev('S5().p.y+=2400;1');idle(gs,60);ok('falls, and is put back',f(b)===r+',true,1',f(b));for(const g of gs)g.ev('Part5._panOut();1');idle(gs,60)}
a.ev('N5.leave&&N5.leave();Part5.menu({});Part5.start(null);1');idle([a],120);ok('on their own again it is all there',J(a,"[s.sv.q.pip,s.sv.wpn.length>2,s.sv.fits.includes('raincoat'),s.sv.ink>=77]").join()==='2,true,true,true',J(a,'[s.sv===G.save.p5W2,s.sv.q,s.sv.wpn,s.sv.ink,s.sv.ms]'));
const c=prep(game('C'));run([c],5);ok('outfits: only what was found',c.ev(`(()=>{G.save.p5W2=${base({fits:['jumper','wanderer','hoodie']})};G.save.p5on={look:{c:'yellow',fit:'techwear',name:'Y'}};return 1})()`)===1);
const o=c.ev("(()=>{Part5.menu({});const F=Part5.c5F&&Part5.c5F();return JSON.stringify(F||0)})()");ok('drawer',o===JSON.stringify([['wanderer','jumper','hoodie'],'wanderer']),o);
ok('errors',errs(gs)==='none',errs(gs));console.log(bad?'{BAD}':'all ok');process.exit(bad?1:0);
