// climbing him, alone: a vein left behind can always be gone back for, nothing carries you off, the top always takes you on.  and nobody gets out of an ambush.  node climb.cjs
const {game,run,base,prep,J}=require('./lib.cjs');let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok ':'BAD',n,JSON.stringify(x))};
const g=prep(game('A'));run([g],5);const sv={hp:20,max:20,ms:{c:7,s:0,wait:0,nell:'true'},c7:{k:2,in:1},bram:'spare',vey:'spare',kerr:'let',issa:'let',none:'let',hpv:1,pan:[0,1,2,3,4,5,6,7,8,9],ab:{swing:1,ember:1,drop:1,grip:1,glide:1,bomb:1,latch:1}};
g.ev(`G.save.p5W2=${base(sv)};Part5.start(null);1`);run([g],300);const C=JSON.parse(g.ev('JSON.stringify(Part5._CL)'));
const st=()=>J(g,'[s.cl7?1:0,s.lair&&s.lair.id+(s.lair.top||0),!!s.seq,!!s.talk,p.x|0,p.y|0,p.g,p.hp,s.cl7&&s.cl7.ink|0,s.cl7&&s.cl7.t]'),at=(x,y)=>g.ev(`(()=>{const p=S5().p;p.x=${x};p.y=${y};p.vx=p.vy=0;p.inv=0;return 1})()`),talk=n=>{for(let i=0;i<n;i++){g.ev('S5().p.hp=20;1');const t=J(g,'!!s.talk');g.keys(t?['confirm']:[]);run([g],4);g.keys([]);run([g],16)}};
g.ev('Part5._climb();1');talk(30);ok('climbing',J(g,'s.cl7.t')>10,st());
at(C.ex,C.ey-2);for(let i=0;i<50;i++){run([g],50);g.ev('S5().p.hp=20;1')}let a=st();ok('up there with all three lit: the ink waits under the lowest',a[8]>C.V[0][1]+100&&a[7]>0,a);
for(const [x,y] of C.V){at(x,y-2);run([g],20);ok('a lit vein can be stood at',J(g,`Math.abs(p.y-(${y}))<60&&p.y<s.cl7.ink`),st())}
at(C.x1+200,C.f-900);run([g],40);a=st();ok('off the side: put back',a[4]>C.x0&&a[4]<C.x1,a);
g.ev('S5().cl7.V.forEach(v=>v.hp=0);1');at(C.ex,C.ey-2);run([g],10);ok('the top takes you on',J(g,'!!s.seq'),st());talk(130);a=st();ok('on his head',a[1]==='dad1'&&!a[2]&&!a[3],a);
g.ev('S5().p.hp=0;Part5.start(null);1');run([g],200);g.ev('Part5.go7();1');talk(12);a=st();ok('die up there, go back up',a[1]==='dad1'&&!a[2],a);
g.ev('Part5.start(null);1');run([g],150);
const A="P5World.ARENA[0]";g.ev(`(()=>{const s=S5(),p=s.p,a=${A};s.seq=s.talk=null;p.x=a.x+a.w/2;p.y=a.f-2;p.g=true;p.inv=99999;s.en=[];s.near=null;s.cam.x=p.x;s.cam.y=p.y;return 1})()`);run([g],75);const e=()=>J(g,`(()=>{const a=${A};return s.ar&&s.ar.en.map(e=>e.hp>0&&e.x>a.x&&e.x<a.x+a.w&&e.y<a.f+140&&e.y>a.y-30)})()`);
ok('ambush on',!!e(),e());g.ev(`(()=>{const L=S5().ar.en,a=${A};L[0].x=a.x+a.w+900;if(L[1]){L[1].y=a.f+900}return 1})()`);run([g],40);ok('they stay in',(e()||[]).length&&e().every(Boolean),e());
ok('errors',!g.errs.length,g.errs.slice(0,2));process.exit(bad?1:0);
