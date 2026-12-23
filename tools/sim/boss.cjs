// a boss has to move on everybody's screen, menu open or not, and you can give up when you're down.  node boss.cjs <who> <lag> <clock skew>
const L=require('./lib.cjs');const {net,run,line,idle,room,begin,put,J,errs}=L;line(+process.argv[3]||60,15,.02);net.skew=process.argv[4]?{A:+process.argv[4],B:5}:{};
const k=process.argv[2],C={bram:'spare',c2:{t:{shoes:1,horse:1,whistle:1,letter:1,coat:1},pl:5},brM:1};
const c={harb:2,vey:3,kerr:4,issa:5,none:6,bram:2}[k]||2;
const sv={...(k==='bram'?{c2:C.c2}:C),...(c>3?{vey:'spare'}:{}),...(c>4?{kerr:'hand'}:{}),...(c>5?{issa:1}:{}),ms:{c,s:k==='bram'?1:0,wait:0,nell:'true'},['c'+c]:c===2?C.c2:{k:4,up:1,l:[1,1,1,1],t:{pell:1,marge:1,fitch:1,dunn:1},b:{a:1,b:1,c:1}}};
const gs=room(['A','B'],{max:20,...sv});begin(gs);gs.forEach((g,i)=>put(g,900+i*40,598));run(gs,60);const [A,B]=gs;
if(k==='bram')for(const g of gs)g.ev("(()=>{const b=P5World.BOSS.bram,p=S5().p;p.x=b.x1-120;p.y=b.f-2;S5().reg=1;p.safe=[p.x,p.y];return 1})()");else A.ev(`N5._enter('l:${k}');1`);
let i=0;while(i<4000&&!gs.every(g=>J(g,k==='bram'?"!!(s.bs&&s.bs.on)":"!!(s.lair&&s.lair.st===2)"))){if(k==='bram')A.hold=i>30&&i<90?['left']:[];idle(gs,6);i+=6}A.hold=[];console.log('in after',i);

let bad=0;const X=g=>J(g,"(e=>e&&[e.x,e.m,e.mv||'',e.n5&&e.n5.ow])(s.en.find(e=>e.boss))");
// how far apart the two pictures of it are, over a while
const watch=(n,name,each)=>{const h=[[],[]],mv=[new Set(),new Set()];run(gs,n,i=>{gs.forEach((g,q)=>{g.ev("S5().p.hp=20;1");const e=X(g);h[q].push(e?e[0]:0);if(e)mv[q].add(e[1]+e[2])});each&&each(i)});const go=h.map(a=>{let d=0;for(let i=1;i<a.length;i++)d+=Math.abs(a[i]-a[i-1]);return Math.round(d)});let still=0,run0=0;for(let i=10;i<n;i++){let near=1e9;for(let j=0;j<45&&i-j>=0;j++)near=Math.min(near,Math.abs(h[0][i-j]-h[1][i]),Math.abs(h[1][i-j]-h[0][i]));if(near>120){run0++;still=Math.max(still,run0)}else run0=0}
 const ok=(k==='bram'||go[0]>60&&go[1]>60)&&still<60&&mv.every(m=>m.size>2);if(!ok)bad=1;console.log(name,ok?'ok':'BAD','moved',go,'apart for',still,'frames; moves',mv.map(m=>m.size))};
gs.forEach(g=>g.keys([]));watch(1200,'both playing');
A.keys(['pause']);run(gs,2);A.keys([]);console.log('A paused',J(A,'s.mode'));watch(900,'A in the menu');if(J(A,'s.mode')!=='pause'){bad=1;console.log('menu shut BAD')}
const t0=J(A,'s.t'),hp0=J(A,'s.p.hp');A.keys(['pause']);run(gs,2);A.keys([]);run(gs,5);if(J(A,'s.mode')){bad=1;console.log('did not come back BAD')}
B.keys(['pause']);run(gs,2);B.keys([]);watch(900,'B in the menu');B.keys(['pause']);run(gs,2);B.keys([]);
A.ev("S5().p.inv=0;S5().p.hp=0;S5().dead=1;1");run(gs,60);console.log('A down',J(A,"!!Part5.N5.dn"),'B sees',J(B,"Part5.N5.list()[0].down"));watch(300,'A down');A.keys(['jump']);let n=0;while(n++<400&&J(A,"!!Part5.N5.dn"))run(gs,1);A.keys([]);run(gs,500);const back=J(A,"[!!Part5.N5.dn,s.dead|0,s.p.hp]");console.log('gave up after',n,'frames, then',back);if(n>80||back[0]||back[1])bad=1;
// and straight back into it, while it is still going
B.ev("(e=>{e.hp=Math.round(e.max*.6)})(S5().en.find(e=>e.boss));1");n=0;const inn=()=>k==='bram'?J(A,"!!(s.bs&&s.bs.on)"):J(A,"!!(s.lair&&s.lair.st===2&&!s.seq)");while(n++<900&&!inn()){B.ev("S5().p.hp=20;1");run(gs,1)}run(gs,90);const hp=gs.map(g=>J(g,"(e=>e&&Math.round(e.hp))(s.en.find(e=>e.boss))"));console.log('A back in the fight',inn(),'after',n,'boss hp',hp);if(!inn()||Math.abs(hp[0]-hp[1])>5)bad=1;else watch(700,'A back in');
gs.forEach(g=>{if(J(g,"Part5.N5.oopsN"))bad=1});console.log('errs:',JSON.stringify(errs(gs)).replace(/^"none"$/,'none'));process.exit(bad);
