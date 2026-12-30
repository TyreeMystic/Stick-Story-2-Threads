// Scars with two people in it.  node tools/sim/two.cjs [land] : same fight, same story, one walks off and comes back
const {game,run,prep,errs,say,line}=require('./lib.cjs');line(60,15,.01);const land=process.argv[2]||'wood';
const gs=['A','B'].map(n=>prep(game(n)));run(gs,20);const [a,b]=gs;for(const g of gs)g.ev("SC5=Part5.crew.SC5;1");
a.ev(`G.save.scars9={v:1,k9:{b:[],t:{},mum:1,pst:0,te:50,own:['own'],fit:['own',0],dy:{},dyo:['none'],j:{},gt:[],tri:1,mi:{done:1},ba:{in:1},wp:['knife','sword','chain','bow'],hw:'chain'},x:100,y:33,rg:['${land}']};N5.setLook({c:'yellow',name:'Host'});N5.host('coop');1`);run(gs,20);
b.ev(`N5.setLook({c:'ida',name:'Ida'});N5.join('${a.ev('N5.code')}');1`);run(gs,150);say('in',gs.map(g=>g.ev('N5.on+" "+N5.pl.size')));a.ev('SC5.CO.host();1');run(gs,300);
const st=g=>g.ev("(()=>{const s=S5();if(!s)return 'menu';const c=SC5.CO.st();return [SC5.CO.place(),c&&c.g?'guest':'host','te'+s.sv.k9.te,'max'+s.sv.max,s.sv.wep,'en'+s.en.length,'dead'+s.dead,s.seq?'seq':'',s.talk?'talk':'',[...N5.pl.values()].map(q=>q.pl9+' '+(q.b.k9b?'Kira':q.look.c)+' '+(q.f9&&q.f9.w)+(q.f9&&q.f9.ao?'+':'-')).join()].join(' ')})()");
say('begun',gs.map(st));const near=g=>g.ev("(()=>{const s=S5(),L=s.en.filter(e=>e.mb==='lan9'&&e.hp>0&&e.b);const e=L[2]||L[0];return e?e.w9?e.w9.id:e.lt+' '+Math.round(e.x)+' '+Math.round(e.y):'none'})()");
say('somebody to hit',gs.map(near));const pos=a.ev("(()=>{const L=S5().en.filter(e=>e.mb==='lan9'&&e.hp>0&&e.b),e=L[2]||L[0];return e?JSON.stringify([e.x,e.y]):'null'})()");const P=JSON.parse(pos);
if(P){for(const [i,g] of gs.entries())g.ev(`SC5.E.put(${P[0]}+${i?120:-120},${P[1]}-2,${i?-1:1});S5().p.inv=1e6;1`);let off=0,n=0,ow=new Set;for(let i=0;i<600;i++){run(gs,1);if(i%10===0&&i>60){const r=gs.map(g=>JSON.parse(g.ev("JSON.stringify(S5().en.filter(e=>e.w9&&e.hp>0&&Math.abs(e.x-"+P[0]+")<600).map(e=>[e.w9.id,e.x,e.y,e.hp,e.w9.ow,e.m]))")));for(const e of r[0]){const o=r[1].find(q=>q[0]===e[0]);if(o){n++;off+=Math.hypot(o[1]-e[1],o[2]-e[2]);ow.add(e[4]+'/'+o[4])}else n+=.001}}}
 say('how far apart the two copies are',(off/Math.max(1,n)).toFixed(1)+'px over '+Math.round(n)+' looks, owners '+[...ow]);
 // B does the hitting, A should see it go
 const id=b.ev("(()=>{const s=S5(),L=s.en.filter(e=>e.w9&&e.hp>0).sort((x,y)=>Math.abs(x.x-s.p.x)-Math.abs(y.x-s.p.x));return L[0]?L[0].w9.id:''})()");for(let i=0;i<9;i++){b.ev(`(()=>{const e=S5().en.find(e=>e.w9&&e.w9.id==='${id}');if(e)Part5._hit(e,2,3);return 1})()`);run(gs,16)}run(gs,30);
 say('B killed '+id+', still standing',gs.map(g=>g.ev(`S5().en.some(e=>e.w9&&e.w9.id==='${id}'&&e.hp>0)`)))}
a.ev("S5().sv.k9.zz9=[1,2];S5().sv.k9.t.q1=7;S5().sv.k9.te=77;1");run(gs,60);say('story the same',b.ev("JSON.stringify([S5().sv.k9.zz9,S5().sv.k9.t.q1,S5().sv.k9.te])"));b.ev("S5().sv.k9.t.q2=3;1");run(gs,60);say('and back',a.ev("S5().sv.k9.t.q2"));
b.ev("SC5.L.off();SC5.H.redo();S5().en=[];SC5.E.put(SC5.H.X(100),SC5.H.Y(33),1);1");run(gs,90);say('B went to town',gs.map(st));b.ev("SC5.CO.to([...N5.pl.values()][0]);1");run(gs,90);say('and came back',gs.map(st));
b.ev("SC5.keep();1");say('saves',[a.ev("G.save.scars9.k9.te+' '+!!G.save.scars9co"),b.ev("!!G.save.scars9+' '+JSON.stringify(G.save.scars9co).slice(0,120)")]);
a.ev("N5.leave();1");run(gs,60);say('A left',gs.map(st));say('oops',gs.map(g=>g.ev('N5.oopsN')));say('errs',errs(gs));
