// an ambush keeps what you beat until you rest.  node ambush.cjs
const {game,run,base,prep,J}=require('./lib.cjs');let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok ':'BAD',n,JSON.stringify(x))};
const g=prep(game('A'));run([g],5);g.ev(`G.save.p5W2=${base({hp:12,max:12,ms:{c:3,s:9},bram:'spare',hpv:1})};Part5.start(null);1`);run([g],200);
const A="P5World.ARENA.find(a=>a.waves.length>1&&a.waves[0].length>1&&!a.end)",go=()=>{g.ev(`(()=>{const s=S5(),p=s.p,a=${A};s.seq=s.talk=null;p.x=a.x+a.w/2;p.y=a.f-2;p.g=true;p.vx=p.vy=0;p.inv=9999;s.en=[];s.cam.x=p.x;s.cam.y=p.y;s.near=null;return 1})()`);run([g],75)},st=()=>J(g,'s.ar&&[s.ar.i,s.ar.en.filter(e=>e.hp>0).length]');
go();const a=st(),n=J(g,`${A}.waves.map(w=>w.length)`);g.ev('S5().ar.en[0].hp=0;1');run([g],5);g.ev('Part5.start(null);1');run([g],150);go();const b=st();ok('die after beating one: he stays beaten',a.join()==='0,'+n[0]&&b.join()==='0,'+(n[0]-1),[n,a,b]);
g.ev('for(const e of S5().ar.en)e.hp=0;1');run([g],70);const c=st();g.ev('Part5.start(null);1');run([g],150);go();const d=st();ok('die in the second: back in the second',c[0]===1&&d.join()==='1,'+n[1],[c,d]);
g.ev('Part5._sit();1');run([g],60);g.ev('Part5.start(null);1');run([g],150);go();ok('after a rest they are all back',st().join()==='0,'+n[0],st());ok('errors',!g.errs.length,g.errs.slice(0,2));process.exit(bad?1:0);
