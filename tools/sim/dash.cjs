// one dash in the air, and the ground, a wall or a ring gives it back.  node dash.cjs
const {game,run,base,prep}=require('./lib.cjs');let bad=0;const ck=(n,v,x)=>{if(!v)bad=1;console.log(n,v?'ok':'BAD',x)};
const fly=tr=>{const g=prep(game('A'));run([g],5);g.ev(`G.save.p5W2=${base({hp:20,max:20,ms:{c:4,s:9},pt:0,tr})};Part5.start(null);1`);run([g],300);const J=x=>JSON.parse(g.ev(`JSON.stringify((()=>{const s=S5(),p=s.p;return ${x}})())`)||'null');
 g.ev("(()=>{const s=S5(),p=s.p;s.seq=s.talk=null;s.mode='';s.en=[];p.x=11513;p.y=-2114;p.vy=-6;p.g=false;p.coy=0;p.mend=0;s.near=null;s.cam.x=p.x;return 1})()");let n=0,was=0;for(let i=0;i<150&&!J('p.g');i++){g.keys(i%3===0?['dash']:[]);run([g],1);const d=J('p.dash');if(d>was)n++;was=d}for(let i=0;i<60;i++){g.keys([]);run([g],1)}const b=J('p.ad|0');const e=g.errs.length;return [n,b,e]};
const a=fly({}),b=fly({g1:1});ck('one in the air',a[0]===1&&!a[2],a);ck('two with Second Step',b[0]===2&&!b[2],b);process.exit(bad);
