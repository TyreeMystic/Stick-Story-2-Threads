// down in a boss fight: you watch, they win and you're back in there, they fall and you both start again.  node watch.cjs [boss] [lat]
const {room,begin,idle,run,J,errs,line}=require('./lib.cjs');let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok ':'BAD',n,x===undefined?'':JSON.stringify(x))};
const who=process.argv[2]||'nettle',sv={hp:12,max:12,xm:2,...(who==='nettle'?{bram:'kill',vey:'kill',kerr:'let',issa:'kill',none:'kill',dad:'kill',c7:{k:4,mt:1,nw:1},ms:{c:7,s:1,wait:0,nell:'true'}}:{bram:'spare',ms:{c:3,s:9}}),hpv:1,ab:{swing:1,ember:1,drop:1,grip:1}};
for(const [dn,end] of [[1,'win'],[0,'win'],[1,'fall'],[0,'fall']]){line(+process.argv[3]||80,20,.02);const gs=room(['A','B'],sv);begin(gs);idle(gs,60);const D=gs[dn],U=gs[1-dn],inn=g=>J(g,`!!(s.lair&&s.lair.id==='${who}'&&s.lair.st===2&&!s.seq)`);
 const k=()=>gs.forEach(g=>g.ev(`S5()&&!S5().dead&&(S5().p.hp=12,S5().p.inv=60);S5()&&S5().talk&&Part5._tk&&0;1`));
 gs[0].ev(`N5._enter('l:${who}');1`);for(let i=0;i<500&&!gs.every(inn);i++){idle(gs,6);k()}if(!gs.every(inn)){for(const g of gs)if(!inn(g))g.ev(`N5._enter('l:${who}');1`);for(let i=0;i<500&&!gs.every(inn);i++){idle(gs,6);k()}}
 ok(end+' '+dn+': both in there',gs.every(inn));idle(gs,60,k);const st=g=>J(g,"[s.dead,N5.dn&&[N5.dn.t,N5.dn.wn,N5.dn.off],s.lair&&s.lair.id+s.lair.st,p.hp,p.x|0,s.cam.x|0,!!s.seq]");
 D.ev("(()=>{const p=S5().p;p.inv=0;S5().dead=1;p.hp=0;return 1})()");U.ev("S5().p.x=S5().lair.A.x0+300;1");for(let i=0;i<20;i++){run(gs,10);U.ev("S5().p.hp=12;S5().p.inv=60;1")}
 const a=st(D);ok('watching the other one',a[0]===1&&!!a[1]&&!!a[1][1]&&Math.abs(a[5]-J(U,'s.cam.x'))<420,[a,J(U,'s.cam.x|0')]);D.keys(['jump']);for(let i=0;i<20;i++){run(gs,10);U.ev("S5().p.hp=12;S5().p.inv=60;1")}D.keys([]);ok('no giving up by accident',!!J(D,'N5.dn'));
 if(end==='win'){for(let i=0;i<200;i++){U.ev("(()=>{const s=S5();s.p.hp=12;s.p.inv=60;return 1})()");if(i===0)for(const g of gs)g.ev("(()=>{const s=S5();for(const e of s.en)if(e.boss)e.hp=0;s.en=s.en.filter(e=>!e.boss);return 1})()");run(gs,5);if(!J(D,'s.dead'))break}
  const b=st(D);ok('back up, in there',!b[0]&&b[3]>0&&String(b[2]).startsWith(who),[b,st(U)])}
 else{U.ev("(()=>{const p=S5().p;p.inv=0;S5().dead=1;p.hp=0;return 1})()");let t=0,L=[null,null];for(;t<900&&!(L[0]&&L[1]);t+=5){run(gs,5);gs.forEach((g,i)=>{if(!L[i]&&J(g,"!s.dead&&!s.lair&&p.hp>0"))L[i]=t})}ok('both start again, together',!!L[0]&&!!L[1]&&Math.abs(L[0]-L[1])<120,[L,gs.map(st)])}
 ok('errors',errs(gs)==='none'||!errs(gs).length,errs(gs))}
process.exit(bad?1:0);
