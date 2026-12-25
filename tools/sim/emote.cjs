// emotes, drawings above the head, carrying, and the things bosses only do to two.  node emote.cjs [lat]
const {room,begin,idle,run,J,errs,line,put}=require('./lib.cjs');let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok ':'BAD',n,x===undefined?'':JSON.stringify(x))};
line(+process.argv[2]||80,20,.02);let gs=room(['A','B'],{bram:'spare',ms:{c:3,s:9},hp:12,max:12});begin(gs);idle(gs,120);let [a,b]=gs;const Q=(g,x)=>J(g,`(q=>${x})([...N5.pl.values()][0])`);
put(a,330,598);put(b,420,598);idle(gs,60);const tap=(g,k)=>{g.keys([k]);run(gs,3);g.keys([]);run(gs,3)};
tap(a,'emote');ok('wheel',J(a,'s.mode')==='emo',J(a,'[s.mode,p.g,!!s.talk]'));a.ev('Part5._em.pick(3);1');run(gs,40);ok('dancing',J(a,'p.b.name')==='e_dance');ok('they see it',Q(b,'q.b.name')==='e_dance',Q(b,'q.b.name'));
a.keys(['right']);run(gs,12);a.keys([]);ok('walking ends it',J(a,'p.em5')===null&&J(a,'p.b.name')!=='e_dance');run(gs,20);ok('for them too',Q(b,'q.b.name')!=='e_dance');
ok('pack',a.ev("(()=>{const L=[{c:3,w:1,p:[[0,0],[255,191],[100,50]]},{c:7,w:2,p:[[5,5]]}];const r=Part5._em.read(Part5._em.pack(L));return JSON.stringify(r)===JSON.stringify(L)})()"));
ok('rubbish is turned away',a.ev("[null,5,'','99AAA','31AA','31ZZZ','31AAA.','<b>',{},'31'+'AAA'.repeat(900)].every(v=>Part5._em.read(v)===null)"));
a.ev("N5._out('_dr',Part5._em.pack([{c:1,w:1,p:[[10,10],[90,90]]}]));1");run(gs,20);ok('drawing arrives',Q(b,'!!q.dr'));
a.ev("N5._out('_dr','rubbish');N5._out('_ca',[9,1]);N5._out('_ca',null);N5._out('_du',['x',0,1,2,'q']);N5._out('_dx',null);N5._out('_dh',1);1");run(gs,20);
// carrying
put(a,330,598);put(b,370,598);idle(gs,40);b.ev("(()=>{const p=S5().p;p.inv=0;S5().dead=1;p.hp=0;return 1})()");run(gs,60);ok('B is down',Q(a,'q.down')&&J(b,'!!N5.dn'));
put(a,372,598);run(gs,10);a.keys(['up']);run(gs,3);a.keys([]);run(gs,30);ok('picked up',J(a,'!!N5.ca')&&J(b,'N5.dn&&N5.dn.cb')===0,[J(a,'!!N5.ca'),J(b,'N5.dn'),J(a,'N5._pr()'),J(a,'[p.x|0,p.y|0,p.g]')]);
const x0=J(b,'p.x');a.keys(['right']);run(gs,90);a.keys([]);run(gs,30);ok('they come along',J(b,'p.x')-x0>120&&Math.abs(J(b,'p.x')-J(a,'p.x'))<30,[x0|0,J(b,'p.x|0'),J(a,'p.x|0')]);ok('held',J(b,'p.b.name')==='e_held'&&Q(a,'q.b.name')==='e_held',[J(b,'p.b.name'),Q(a,'q.b.name')]);
a.keys(['attack']);run(gs,6);ok('no fighting with your hands full',!J(a,'!!p.atk'));a.keys([]);
a.keys(['dash']);run(gs,3);a.keys([]);run(gs,40);ok('put down',!J(a,'!!N5.ca')&&J(b,'N5.dn&&N5.dn.cb')===null&&J(b,'p.b.name')==='kneel',[J(b,'N5.dn')]);
a.keys(['up']);run(gs,3);a.keys([]);run(gs,30);ok('again',J(a,'!!N5.ca'));a.keys(['heal']);run(gs,110);a.keys([]);run(gs,20);ok('got up out of it',!J(b,'!!N5.dn')&&J(b,'p.hp')>0&&!J(a,'!!N5.ca'),[J(b,'N5.dn'),J(b,'p.hp'),J(a,'!!N5.ca')]);idle(gs,60);ok('B can walk',(()=>{const x=J(b,'p.x');b.keys(['left']);run(gs,30);b.keys([]);return Math.abs(J(b,'p.x')-x)>20})());
// a boss
const who='harb',inn=g=>J(g,`!!(s.lair&&s.lair.id==='${who}'&&s.lair.st===2&&!s.seq)`),k=()=>gs.forEach(g=>g.ev("S5()&&!S5().dead&&(S5().p.hp=12);S5()&&S5().en.forEach(e=>{if(e.boss){e.hp=e.max}});1"));
gs[0].ev(`N5._enter('l:${who}');1`);for(let i=0;i<500&&!gs.every(inn);i++){idle(gs,6);k()}ok('in a boss fight',gs.every(inn));
const du=g=>JSON.parse(g.ev("JSON.stringify((u=>u&&{k:u.k,a:u.a,b:u.b,t:u.t,on:u.on||0,hp:u.hp})(Part5._em.du()))")),clr=()=>{for(let i=0;i<120&&gs.some(g=>du(g));i++){run(gs,5);k()}gs.forEach(g=>g.ev('S5().du9=S5().t+99999;S5().en.forEach(e=>{e.x=S5().lair.A.x0+40});1'))},hold=n=>{for(let i=0;i<n;i+=5){run(gs,5);k()}};
let t=0;for(;t<1600&&!du(a);t+=5){run(gs,5);k()}run(gs,15);ok('it does one by itself',!!du(a)&&!!du(b)&&du(a).k===du(b).k,[t,du(a),du(b)]);clr();
const own=()=>J(a,'s.en.find(e=>e.boss).n5.ow'),mid=J(a,'(s.lair.A.x0+s.lair.A.x1)/2'),f=J(a,'s.lair.A.f');const safe=on=>gs.forEach(g=>g.ev(`S5().p.inv=${on?9999:0};S5().en.forEach(e=>{if(e.boss){e.m='rec';e.s=9999}});S5().pr=[];S5().mbp=[];S5().hz=[];1`));
const set=(x,y)=>{put(a,mid+x,f-2);put(b,mid+y,f-2)},hp=()=>gs.map(g=>J(g,'p.hp'));
// tied: running apart
safe(1);set(-60,60);run(gs,20);a.ev("Part5._em.duGo('tie',0,1,2);1");run(gs,70);ok('tied',du(b)&&du(b).k==='tie');safe(0);a.keys(['left']);b.keys(['right']);let r=0;for(;r<200&&du(a);r++)run(gs,1);a.keys([]);b.keys([]);run(gs,20);ok('run apart and it snaps',r<150&&!du(b)&&hp().every(h=>h===6),[r,hp(),J(a,'p.x|0'),J(b,'p.x|0')]);
safe(0);set(-60,60);run(gs,10);a.ev("Part5._em.duGo('tie',0,1,2);1");run(gs,470);ok('stand there and it hurts, once each',hp().join()==='5,5'&&!du(a)&&!du(b),hp());k();
// split
safe(0);set(-30,30);run(gs,60);a.ev("Part5._em.duGo('split',0,1,1);1");run(gs,130);ok('stood still: hit',hp().every(h=>h<6),hp());k();run(gs,90);safe(0);set(-200,200);run(gs,20);a.ev("Part5._em.duGo('split',0,1,1);1");run(gs,56);a.keys(['left']);b.keys(['right']);run(gs,60);a.keys([]);b.keys([]);ok('moved: missed',hp().every(h=>h===6),hp());k();clr();
// grabbed, friend cuts
safe(0);set(-40,40);run(gs,20);b.ev('S5().p.f=-1;1');b.ev('S5().p.b.f=-1;1');a.ev("Part5._em.duGo('grab',0,1,1);1");run(gs,110);ok('A is tied up',du(a)&&du(a).on===1&&J(a,'p.b.name')==='e_tied'&&Q(b,'q.b.name')==='e_tied',[du(a),J(a,'p.b.name'),Q(b,'q.b.name')]);
r=0;b.keys(['left']);run(gs,3);b.keys([]);for(;r<30&&du(a);r++){b.keys(['attack']);run(gs,3);b.keys([]);run(gs,14)}ok('B cuts A free',!du(a)&&!du(b)&&hp()[0]===6&&r<14,[r,hp(),J(b,'p.x|0'),J(a,'p.x|0'),J(b,'p.f')]);run(gs,60);ok('A is down on the floor again',J(a,'p.g')&&J(a,'p.b.name')!=='e_tied');
set(-40,300);run(gs,80);safe(0);a.ev("Part5._em.duGo('grab',0,1,1);1");run(gs,90);for(r=0;r<40&&du(a);r++){a.keys(['jump']);run(gs,2);a.keys([]);run(gs,3)}ok('or wriggles out',!du(a)&&r<34,[r,hp()]);run(gs,60);
set(-40,300);run(gs,80);safe(0);a.ev("Part5._em.duGo('grab',0,1,1);1");run(gs,64);a.keys(['left','dash']);run(gs,30);a.keys([]);run(gs,20);ok('or dashes out of it',!du(a)&&!du(b)&&hp()[0]===6,[du(a),hp()]);
set(-40,300);run(gs,80);safe(0);a.ev("Part5._em.duGo('grab',0,1,1);1");run(gs,520);ok('nobody comes: it hurts',!du(a)&&!du(b)&&hp()[0]===5,[du(a),hp()]);
ok('errors',errs(gs)==='none',errs(gs));process.exit(bad?1:0);
