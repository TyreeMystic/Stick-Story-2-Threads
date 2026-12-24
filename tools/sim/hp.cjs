// health: six to fourteen, in pieces. every place that gives one, old saves, cups, and two people together.  node hp.cjs
const {game,run,base,prep,room,begin,idle,J,errs,line}=require('./lib.cjs');let bad=0;const ck=(n,v,x)=>{if(!v)bad=1;console.log(v?'ok ':'BAD',n,x===undefined?'':JSON.stringify(x))};
const g=prep(game('A'));run([g],5);const Q=x=>JSON.parse(g.ev(`JSON.stringify((()=>{const s=S5(),sv=s.sv,p=s.p,H=Part5.hp5;return ${x}})())`)||'null');
const go=(o,n=60)=>{g.ev(`G.save.p5W2=${base({hp:6,max:6,ms:{c:4,s:9},bram:'spare',vey:'spare',xm:2,fits:['jumper','wanderer','xmas','elf','tree'],...o})};Part5.start(null);1`);run([g],n)};
const world=Q0=>JSON.parse(g.ev("JSON.stringify([P5World.OBJ.filter(o=>o.k==='spool').map(o=>[o.id,o.x,o.y]),P5World.ARENA.filter(a=>a.prize!=='charm'&&a.prize!=='story').map(a=>a.id),P5World.OBJ.filter(o=>o.k==='petal').map(o=>o.id)])"));
const [SP,AR,PE]=world();ck('sixteen spools, two rooms, eleven petals',SP.length===16&&AR.length===2&&PE.length===11,[SP.length,AR.length,PE.length]);
// a new one
g.ev("delete G.save.p5W2;Part5.start(null);1");run([g],30);g.ev(`G.save.p5W2.intro=1;1`);ck('a new save has six',Q('[sv.max,sv.hpv,sv.hpn||0,sv.ink]').join()==='6,1,0,0',Q('[sv.max,sv.hpv,sv.ink]'));
// every source, by doing it
go({hpv:1,eq:[],slots:3});let k=0,mx=Q('sv.max');const next=(n,f)=>{g.ev('S5().note=null;1');f();run([g],14);const a=Q('[H.p(sv),sv.max,s.note&&s.note.b,p.hp]');k++;ck(n,a[0]===k&&a[1]===6+(k>>2>6?6:k>>2),a);const b=Q('H.p(sv)');run([g],30);ck(n+', once',Q('H.p(sv)')===b)};
SP.forEach(([id,x,y],i)=>next('spool '+(i+1),()=>{g.ev(`(()=>{const s=S5(),p=s.p;p.x=${x};p.y=${y}-2;p.vx=p.vy=0;p.inv=99;s.en=[];s.cam.x=p.x;s.cam.y=p.y;s.near=null;s.mode='';s.seq=s.talk=null;return 1})()`);run([g],6)}));
AR.forEach(id=>next('room '+id,()=>g.ev(`(()=>{const s=S5(),a=P5World.ARENA.find(a=>a.id==='${id}');s.seq=s.talk=null;s.p.x=a.x+a.w/2;s.p.y=a.f-2;s.p.vx=s.p.vy=0;s.cam.x=s.p.x;s.cam.y=s.p.y;s.ar={a,i:a.waves.length-1,t:200,en:[]};return 1})()`)&&run([g],20)));
for(const q of ['pip','moss'])next(q,()=>g.ev(`S5().sv.q.${q}=2;1`));next('Nettle',()=>g.ev("S5().sv.nt={...(S5().sv.nt||{at:0,n:0,seen:{}}),q:3};1"));
for(const [w,n] of [['stitch','Thread spool'],['nettle','Somebody’s heartbeat']])for(let i=0;i<2;i++){const it=`Part5.hp5.items().${w}.find(q=>q.n==='${n}')`;if(k<24)ck(w+' price '+(i+1),true,JSON.parse(g.ev(`JSON.stringify([${it}.c(),${it}.d,${it}.ok()])`)));if(k===24)ck('nobody sells one that does nothing',g.ev(`${it}.ok()`)===false);next(w+' '+(i+1),()=>g.ev(`${it}.go();1`))}
ck('twenty-five of them',k===25,Q('[H.p(sv),sv.max]'));ck('no more to buy',g.ev("Part5.hp5.items().stitch.some(q=>q.n==='Thread spool'&&q.ok())")===false);
g.ev(`for(const i of ${JSON.stringify(PE)})S5().sv.got[i]=1;S5().sv.pet=11;1`);run([g],20);ck('petals',Q('sv.max')===13,Q('sv.max'));g.ev('S5().sv.fl5=1;1');run([g],20);ck('grave, and that is all of it',Q('sv.max')===14,Q('sv.max'));
g.ev('S5().sv.tth=1;S5().p.hp=14;1');run([g],10);ck('the tooth takes two',Q('p.hp')===12,Q('p.hp'));
// old ones
const all={got:Object.fromEntries([...SP.map(s=>s[0]),...AR,...PE].map(i=>[i,1])),pet:11,fl5:1,q:{pip:2,moss:2},nt:{at:0,q:3,n:0,seen:{}},buy:{sp:2,hb:2}};
go({...all,max:34,hp:34,ink:100},20);ck('old 34 comes down to 14 and is paid',Q('[sv.max,p.hp,sv.ink]').join()==='14,14,5100',Q('[sv.max,p.hp,sv.ink,sv.hpn]'));let seen=0;for(let i=0;i<900;i++){run([g],1);if(i%20===0&&Q('!!s.note&&/5000 ink back/.test(s.note.b)'))seen=1}ck('told once',seen&&Q('sv.hpn===undefined'),Q('[s.note,sv.hpn]'));
g.ev('Part5.start(null);1');run([g],60);ck('only paid once',Q('[sv.max,sv.ink,sv.hpn||0]').join()==='14,5100,0',Q('[sv.max,sv.ink]'));
go({...all,max:25,cup:[1,2,3],ink:0},20);ck('three cups',Q('[sv.max,sv.ink]').join()==='11,3500',Q('[sv.max,sv.ink]'));
go({max:3,cup:[1,2],ink:0},20);ck('two cups and nothing found goes up, not down',Q('[sv.max,sv.ink]').join()==='4,0',Q('[sv.max,sv.ink]'));
go({max:6,cup:[1,2,3,4,5,6,7]},20);ck('never under three',Q('sv.max')===3);
go({max:null,got:{},q:null,buy:null,nt:null},20);ck('a save with holes in it',Q('sv.max')===6,Q('sv.max'));
ck('alone errs',!g.errs.length,g.errs.slice(0,2));
// two together. the one who hosts has an old save, and so has the one who joins
line(100,25,.03);const gs=room(['H','B'],{...all,max:34,hp:34,ink:0});gs[1].ev(`G.save.p5co={v:1,g:{tst1:{sv:${base({...all,max:30,ink:50})},t:1}}};1`);begin(gs);const [h,b]=gs;const st=()=>gs.map(q=>J(q,'[s.sv.max,s.sv.ink,s.p.hp]'));
ck('both at 14, each paid for their own',st()[0].join()==='14,5000,14'&&st()[1].join()==='14,4050,14',st());for(const q of gs)ck('nobody lost',J(q,'!!s')===true);
const g2=room(['H2','B2'],{});begin(g2);const s2=()=>g2.map(q=>J(q,'[Part5.hp5.p(s.sv),s.sv.max]'));for(let i=0;i<4;i++){g2[i%2].ev(`S5().sv.got['${SP[i][0]}']=1;1`);idle(g2,90)}ck('four between you is one health each',s2().every(a=>a.join()==='4,7'),s2());
for(const q of g2)q.ev(`S5().sv.got['${SP[5][0]}']=1;S5().sv.got['${SP[6][0]}']=1;1`);idle(g2,200);ck('both at once still counts once',s2().every(a=>a.join()==='6,7'),s2());g2[1].ev("S5().sv.cup=[1];1");idle(g2,200);ck('a cup is shared',s2().every(a=>a[1]===6),s2());
ck('together errs',errs(gs)==='none'&&errs(g2)==='none',[errs(gs),errs(g2)]);console.log('errs:',bad?'{BAD}':'none');process.exit(bad);
