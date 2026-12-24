// the last fight, played by a bot that only knows what is drawn.  node nell.cjs [phase 1..5 or 0 for all of it] [seed] [quiet] [move to look at]
const {game,run,base,prep}=require('./lib.cjs');const ph=process.argv[2]==null?1:+process.argv[2],seed=+process.argv[3]||1,only=process.argv[4]||'';
const g=prep(game('A'));run([g],5);
g.ev(`(()=>{let q=${seed*7919}>>>0;Math.random=()=>{q=(q+0x6D2B79F5)>>>0;let t=Math.imul(q^q>>>15,1|q);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();G.save.p5W2=${base({hp:20,max:20,sharp:+process.env.SHARP||3,pt:0,tr:{},dad:'kill',bram:'kill',vey:'kill',kerr:'let',issa:'kill',none:'kill',c7:{k:4},ms:{c:7,s:1}})};Part5.start(null);1`);
run([g],300);g.ev(`Part5.nwIn(${ph||1});1`);
g.ev(`window.BOT=(()=>{const DS=[5,13,21,21,20,18.5,16.5,14,11.5,9.5,8,7,6],C={plan:null,n:0};
const C0=[['s',0],['l',-1],['r',1],['j',0,1],['jl',-1,1],['jr',1,1],['dl',-1,0,1],['dr',1,0,1],['g',0,0,0,1],['hl',-1,1,0,0,9],['hr',1,1,0,0,9]];
return ()=>{const s=S5(),p=s.p,e=s.en.find(e=>e.mb);if(!e||s.seq||s.dead)return {};const A=s.lair.A,F=A.f,k={};C.n++;
 const H=[];for(const o of s.bx||[]){if(o.age==null)o.age=0;o.age++;if(o.age<14&&!(o.d>30))continue;if(o.off||o.cd>30)continue;if(o.dz)H.push(o);else if(o.rg)H.push(o)}
 const cone=(s.bx||[]).find(o=>o.cone),lamp=(s.bx||[]).filter(o=>o.lamp&&!(o.d>24)).sort((a,b)=>b.t-a.t).pop(),cold=(s.bx||[]).some(o=>o.cold),kn=(s.bx||[]).filter(o=>o.knot&&!o.tie&&o.t<o.l-24);
 const open=/idle|rec|knee/.test(e.m)&&!e.gon&&(e.lf||0)<60,last=e.mv==='nwlast'&&e.m==='act',sd=p.x<e.x?-1:1;let tx=open||last?e.x+sd*52:clamp5(e.x+sd*230,A.x0+60,A.x1-60);function clamp5(a,b,c){return Math.max(b,Math.min(c,a))}
 if(cone){const c=cone.cone(cone);if(c[1])tx=e.x-c[0]*60}if(lamp&&cold)tx=lamp.x;if(e.m==='act'&&e.mv==='nwheavy'&&!open)tx=e.x+sd*250;if(p.dash>0)return C.plan||{};
 let best=null,bc=1e9;for(const c of C0){if(c[3]&&(p.dcd>0||p.dash>0||!p.g&&(p.ad|0)>0))continue;if(c[2]&&!p.g)continue;if(c[4]&&(!p.g||p.gm<.4))continue;let x=p.x,y=p.y,vx=p.vx,vy=p.vy,gr=p.g,inv=p.inv,dh=c[3]?13:0,cost=0,jt=0;if(c[2]){vy=-12.3;gr=false}
  for(let n=1;n<=46;n++){if(dh>0){const q=12-(--dh);vx=c[1]*DS[Math.max(0,Math.min(12,q))];inv=Math.max(inv,3);x+=vx;if(!dh)vx=c[1]*6}else{const w=c[4]&&n<14?0:c[1]*6*(p.atk&&p.g&&n<8?.12:1);vx+=(w-vx)*(gr?(c[1]?.17:.24):(c[1]?.11:.03));if(last&&!c[4])vx-=(e.sd3||1)*(e.gu?1.25:.56);x+=vx;if(!gr){jt++;const hold=c[2]?jt<(c[5]||99):1;vy+=vy<0&&!hold?1:vy>0?.62:.5;y+=vy;if(y>=F){y=F;vy=0;gr=true}}}
   x=Math.max(A.x0+14,Math.min(A.x1-14,x));if(inv>0)inv--;const px=p.x;for(const o of H){const t=o.t+Math.max(0,n-(o.d||0));if(o.d>n||t>=o.l)continue;let hit=0;if(o.rg){if(o.hh)continue;const q=o.rg(t);if(Math.abs(Math.hypot(x-q[0],y-42-q[1])-q[2])<20)hit=1}else{p.x=x;const L=o.dz(o,t);p.x=px;if(L)for(const r of L)if(x+15>r[0]&&x-15<r[1]&&y-6>r[2]&&y-75<r[3]){hit=1;break}}
    if(hit){if(inv>1&&!(dh>5&&0))continue;if(c[4]&&!o.red&&n<40){if(n<11&&n>1)cost-=2;continue}cost+=(o.n>1?1500:1000)-n*12;n=99;break}}}
  for(const q of kn)if(Math.abs(q.X-x)<20&&gr)cost+=30;cost+=Math.abs(x-tx)*.06+(c[3]?9:0)+(c[2]?5:0)+(c[4]?14:0);if(cost<bc){bc=cost;best=c}}
 const c=best||C0[0];if(c[1]<0)k.left=true;if(c[1]>0)k.right=true;if(c[2]||!p.g&&p.vy<0&&!(C.sh&&p.vy>-7))k.jump=true;C.sh=c[2]?c[5]:C.sh;if(c[3])k.dash=C.n%2===0;if(c[4])k.parry=true;
 const D=Math.abs(p.x-e.x);if(!e.gon&&D<92&&(c[0]==='s'||c[1]===Math.sign(e.x-p.x)||(e.lf>50&&!p.g))&&bc<700&&!c[4]&&(e.lf||0)<150&&(open||last||p.g)){if(c[1]===0&&p.f!==Math.sign(e.x-p.x))k[e.x>p.x?'right':'left']=true;else if(C.n%6<3)k.attack=true}
 C.plan=k;return k}})();window.STAT={hit:{},n:0,t:0,mv:{},kn:0,turn:[],dmg:0};1`);
if(only)g.ev(`(()=>{const o0=1;window.ONLY='${only}'})();1`);
let t=0,ph0=ph||1,done=false,start=0;const L=[];const lim=+process.env.N||30000;
while(t<lim&&!done){run([g],1);const r=g.ev(`(()=>{const s=S5(),p=s.p,e=s.en.find(e=>e.mb),q=STAT;if(!e)return JSON.stringify({x:'gone'});if(window.ONLY&&e.m==='idle'&&e.s<=1){e.nx5=ONLY;if(e.hp<e.max*.45)e.hp=e.max*.55}if(q.hp!=null&&p.hp<q.hp){const k=(e.m==='turn'?'turn':(e.mv||'?'))+'/'+e.ph;q.hit[k]=(q.hit[k]||0)+q.hp-p.hp;q.n++;q.dmg+=q.hp-p.hp}if(p.hp<8)p.hp=20;q.hp=p.hp;const id=e.tn;if(q.id!==id){q.id=id;q.mv[e.mv]=(q.mv[e.mv]||0)+1}if(e.m==='knee'&&q.m!=='knee')q.kn++;q.m=e.m;__k=BOT();return JSON.stringify({ph:e.ph,m:e.m,hp:e.hp/e.max,st:s.stop})})()`);const o=JSON.parse(r);t++;
 if(t%7===0&&!process.env.NODRAW)g.draw();
 if(o.ph!==ph0||o.m==='end'){const q=JSON.parse(g.ev('JSON.stringify(STAT)'));L.push({ph:ph0,sec:+((t-start)/60).toFixed(1),hits:q.n,dmg:q.dmg,by:q.hit,knees:q.kn,mv:q.mv});g.ev('STAT={hit:{},n:0,t:0,mv:{},kn:0,dmg:0};1');start=t;ph0=o.ph;if(ph||o.m==='end')done=true}}
if(!done){const q=JSON.parse(g.ev('JSON.stringify(STAT)'));L.push({ph:ph0,OPEN:1,sec:+((t-start)/60).toFixed(1),hits:q.n,dmg:q.dmg,by:q.hit,knees:q.kn,mv:q.mv})}
for(const q of L)console.log(JSON.stringify(q));if(!ph)console.log('total',(t/60).toFixed(0)+'s','hits',L.reduce((a,b)=>a+b.hits,0),'damage',L.reduce((a,b)=>a+b.dmg,0));console.log('errs',JSON.stringify([...new Set(g.errs)].slice(0,3)));process.exit(0);
