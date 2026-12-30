// ================= what the triangle can turn into. it starts as a chain, and it learns the rest where somebody last used them =================
{
const {X,Y,K5,INKW}=SC5.H,Lz=SC5.L,k9=()=>S.sv.k9,kn=(a,b)=>{note(a,b||'');S.note.kr=1},R9=(a,b)=>a+Math.random()*(b-a);
const ORD=['knife','chain','bow','daggers','sword','scythe','bnc'];
// where each one is waiting. area, x, the row to look down from
const AT={bow:['mine',318,44],daggers:['works',182,38],sword:['high',352,31],scythe:['snow',286,37]};
const N9={chain:['The Chain','It reaches a long way'],bow:['The Bow','For anything too far away to reach'],daggers:['Twin Daggers','They hold on to walls'],sword:['The Big Sword','Slow, but it goes through ice'],scythe:['The Scythe','Dash through crystal with it'],bnc:['The Triangle','Not something she’s holding']};
const SAY={bow:[['kr','That’s not a chain.'],['kr','…How many things are you?']],daggers:[['kr','There’s two of you now. Great.']],sword:[['kr','Fuck, you’re heavy.'],['kr','Good. That door’s been pissing me off.']],scythe:[['kr','I know this one. From the dream.']]};
const own=()=>{const k=k9(),w=k.wp||[];return ORD.filter(i=>i==='knife'?!k.mi||!!(k.ba&&k.ba.f):i==='chain'?!!k.tri:w.includes(i)).sort((a,b)=>{const o=k.wo||[],p=q=>o.includes(q)?o.indexOf(q):50+ORD.indexOf(q);return p(a)-p(b)})};
const two=()=>{const L=own(),a=(S.sv.wep||'').slice(3),i=L.indexOf(a);S.sv.wep2=L.length>1?'kr_'+L[(i+1)%L.length]:''};
const W=SC5.W9={own,AT,has:i=>own().includes(i),next:two,
 // puts what's hers in her hands. w = the one to hold
 arm(w){const L=own();if(!L.length)return;const k=k9(),i=L.includes(w)?w:L.includes(k.hw)?k.hw:L.includes('chain')?'chain':L[0];S.sv.kr5=L;S.sv.wep='kr_'+i;k.hw=i;two();if(S.kr){S.kr.skin=null;S.kr.on=0;S.kr.v=0}if(SC5.X.on())SC5.X.st().tool=i},
 show(i){S.kr.on=150;S.kr.v=0;S.kr.tl={};S.kr.s=null;kn(N9[i][0],N9[i][1]);if(own().length>1&&i!=='chain')LT=S.t+330},
 // the first one. it comes out of her hand and it doesn't ask
 chain(done){const p=S.p;W.arm('chain');snd('chain',{v:1});snd('magic',{v:.5,r:.8});sfx('heal');ring(p.x+p.f*18,p.y-46,'#ff5a66',90);puff(p.x+p.f*18,p.y-46,16,['#ff5a66','#ffd0c0'],4);punch(3,6);S.kr.on=200;say([['kr','…It’s a chain.']],()=>{W.show('chain');done&&done()})},
 take(i){const p=S.p,b=p.b,[,x]=AT[i],o=spot(i),u=X(x);p.vx=0;p.f=u>=p.x?1:-1;p.x=u-p.f*46;hush();let q=0;shots([{d:70,cam:[u-p.f*30,p.y-70,1.7],to:[u-p.f*26,p.y-74,2.4],on:()=>b.play('v_touch',true),each:(k,n)=>{b.update(p.x,p.y,p.f,{floor:p.y});o.k=k;if(n%14===5)snd('chimes',{v:.2+.3*k,r:.7+k*.4})}},{d:64,cam:[u-p.f*26,p.y-74,2.4],to:[p.x,p.y-60,1.9],on:()=>{const k=k9();(k.wp||(k.wp=[])).push(i);q=1;W.arm(i);S.white=3;S.flash=.5;punch(7,14);snd('hard',{v:.8,r:.7});snd('fire',{v:.9,r:.8});snd('magic',{v:.6,r:.7});for(const r of [70,130,220])ring(u,p.y-60,'#ff6a72',r);puff(u,p.y-60,26,['#ff5a66','#ffd0c0','#7d1026'],6);b.play('idle');S.kr.on=200},each:()=>b.update(p.x,p.y,p.f,{floor:p.y})}],()=>say(SAY[i],()=>{W.show(i);SC5.keep()}))}};
let LT=0;const SP={},spot=i=>SP[i]||(SP[i]={k:0,y:null}),here=()=>Lz.on()&&!SC5.X.on()?Object.keys(AT).filter(i=>AT[i][0]===Lz.id()&&!(k9().wp||[]).includes(i)&&SC5.BW.wp(i)):[];
for(const i in AT){const [ar,x,r]=AT[i],G=Lz.REG[ar];(G.use||(G.use=[])).push({x,r,w:70,l:'Reach into it',if:()=>!SC5.tst&&!(k9().wp||[]).includes(i)&&!!k9().tri&&SC5.BW.wp(i)&&!SC5.MN.on(),go:()=>W.take(i)})}
// it hangs there burning, the shape of the thing and nothing else
const l0=SC5.R.live;SC5.R.live=function(vis,L,sx,sy,z){l0(vis,L,sx,sy,z);if(LT&&S.t>LT&&!S.talk&&!S.seq){LT=0;kn('More than one now','change weapon');S.note.c='wswap'}if(SC5.tst||!k9().tri)return;const g=ctx,t=S.t;for(const i of here()){const o=spot(i),[,x,r]=AT[i];if(o.y==null)o.y=Lz.floorAt(x,r);const u=X(x),f=Y(o.y),v=f-66+Math.sin(t*.03)*5;if(!vis(u,v,260))continue;g.save();g.globalCompositeOperation='lighter';const m=g.createRadialGradient(u,v,6,u,v,130);m.addColorStop(0,`rgba(255,70,84,${.42+.08*Math.sin(t*.07)+o.k*.3})`);m.addColorStop(1,'rgba(255,40,60,0)');g.fillStyle=m;g.fillRect(u-130,v-130,260,260);g.restore();
  // where the light lands
  g.save();g.globalAlpha=.4;g.fillStyle='#ff5a66';g.beginPath();g.ellipse(u,f-1,52+4*Math.sin(t*.06),5,0,0,TAU);g.fill();g.restore();
  g.save();g.translate(u,v);g.rotate(i==='bow'?Math.sin(t*.02)*.08:-Math.PI/2+.5+Math.sin(t*.02)*.06);const s=i==='sword'?1.15:1.3;g.scale(s,s);g.translate(i==='bow'?0:-22,0);g.shadowColor='#ff3a50';g.shadowBlur=18;SC5.kit.wput(g,i);g.restore();
  if(t%5===0)S.fx.push({k:'d',x:u+R9(-26,26),y:f-R9(6,30),vx:R9(-.2,.2),vy:-R9(.7,1.9),l:52,m:52,c:t%2?'#ff5a62':'#ff9a8a',s:R9(.9,2),g:-.01});if(t%80===0)snd('fire',{v:.14,r:1.2,x:u,y:v});L.push([sx(u),sy(v),260*z*.7,'#ff4a58',.95])}};
}
