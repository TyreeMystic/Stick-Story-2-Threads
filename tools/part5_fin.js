// ================= nobody left =================
// everybody he met on the way down is dead, and he did it. so she comes
W5.LAIR.nettle=W5.LAIR.dad;
MB.nettle={hard:1,vh:1,n:'Nettle',s:'nobody has told it to stop',fit:'bone',sc:1,hp:620,c:'#c9dbe8',d:'#4a86a8',e:'#8fe4f0',h:'slits',w:0,pc:'#dff4ff',ps:'ice',mv:[],ink:0,z:[''],a:[['w','…']],q:[['w','…']]};
const INK9={bram:'#e8293f',vey:'#ff9ad4',kerr:'#ffb066',issa:'#9fd0ff',none:'#b9b0ff',dad:'#c9b0ff'},SN9=[0,.12,.38,.64,.88,1],HG9=[0,.05,.25,.5,.8,1],HP9=[1,1,.8,.6,.4,.16],IN9=[[],ORD5,ORD5,['kerr','issa','none','dad'],['none','dad'],[]];
// if you've killed every one of them so far, she isn't anywhere. not even to sell you things
const gone9=()=>{const w=ORD5.slice(0,5).filter(k=>S.sv[k]);return w.length>=3&&w.every(slain5)};
{const w0=AT5.w;AT5.w=()=>{const e=S.lair&&S.lair.id==='nettle'&&S.en.find(e=>e.mb==='nettle');return e?[e.x,e.y-(e.lf||0)-(e.pose==='kneel'||e.pose==='heavy'?118:146)]:w0?w0():[nettle.X,nettle.Y-150]}}
const pz9=(e,p)=>{if(e.pose!==p){e.pose=p;e.pk=0}else e.pk++};
// she comes in at phase ph (1 to 5). also how a retry starts
function nwIn(ph=1){const A5=W5.LAIR.nettle,p=S.p;S.snk=0;S.cl7=null;S.lair={id:'nettle',ox:91*T,oy:15*T,A:A5,t:0,st:2,card:S.t,sn:SN9[ph],hg:HG9[ph],ik:[],wolf:ph>3?1:0,crk:ph>=4?1:0};S.en=[];S.pr=[];S.mbp=[];S.bx=[];S.gone=[];S.hn6=S.sc6=S.eye6=S.ch6=null;S.talk=S.note=S.title=S.tk=null;S.noteQ=[];S.wx={k:'calm',p:0,r:11,left:1e9,n:0};go5((A5.x0+A5.x1)/2-320,A5.f-2);p.f=1;p.hp=HM();
 const m=MB.nettle,e=foe('mini',(A5.x0+A5.x1)/2+220,A5.f);Object.assign(e,{boss:1,mb:'nettle',hp:Math.round(m.hp*(1+.09*IK())),h:92,w:26,f:-1,m:'idle',s:60,k5:0,ph,po:0,hitd:0,vis:1,on:true,pose:'stand',pk:0,lf:0,hg:HG9[ph],ink:IN9[ph].slice()});e.max=e.hp;e.hp=e.max*HP9[ph];e.b=new Body(1);e.b.scarf=null;e.b.update(e.x,e.y,-1,{floor:A5.f});S.en=[e];return e}
const nwBack=()=>{const c=c7();if(!c.mt){nwMeet();return}nwIn(clamp(c.nw||1,1,5));S.fade=1;note('She’s still there','');};
const nwSong=()=>{const e=S.en[0];return !e||S.lair.hush||S.lair.st===3||e.ph===5?SONG[6]:'giantB'};
// ---- what the scenes share. the world carries on getting whiter while they talk
function each9n(e,o={}){const Q=S.lair;pose5({wind:o.wind!=null?o.wind:-.5-Q.sn*1.4});e.t++;if(e.hit)e.hit--;e.vx=e.vy=0;for(const q of Q.ik)q.t++;Q.ik=Q.ik.filter(q=>q.t<q.l);if(o.pose)pz9(e,o.pose);else e.pk++;e.y=S.lair.A.f;e.on=true}
const T9=(e,q,cam,to,o={})=>({d:60,talk:1,cam,to,each:()=>each9n(e,o),on:()=>{o.on&&o.on();say(q)}});
// one line of ink. it runs over the snow, in or out. up is when it leaves her for good
function ink9(e,k,out){const Q=S.lair,sd=['bram','kerr','none'].includes(k)?-1:1;Q.ik.push({k,c:INK9[k],sd,out:out?1:0,t:0,l:out?150:120,s:Math.random()*9});snd('ink',{v:.9,r:out?1.2:.6});if(out){e.ink=e.ink.filter(q=>q!==k);snd('chimes',{v:.35,r:.8})}}
function finDraw(L,sx,sy,z){const Q=S.lair,g=ctx,e=S.en[0];if(!Q||!e)return;
 for(const q of Q.ik){const F=Q.A.f,ex=e.x,ey=F-46-(e.lf||0),N=46,k=q.t/q.l,P=[];
  if(!q.out){// along the ground, then up the front of her coat
   const X0=ex+q.sd*980,hd=clamp(k*1.35,0,1),tl=clamp(k*1.35-.38,0,1);for(let i=0;i<=N;i++){const u=lerpn(tl,hd,i/N),v=clamp((u-.86)/.14,0,1),x=lerpn(X0,ex+q.sd*(12-10*v),Math.min(1,u/.86)),w=Math.sin(u*34+q.s+q.t*.12)*(1-v)*7;P.push([x,F-3-Math.abs(w)*.6-v*46])}}
  else{// up, turning, and by the top it's white
   const hd=clamp(k*1.5,0,1),tl=clamp(k*1.5-.5,0,1);for(let i=0;i<=N;i++){const u=lerpn(tl,hd,i/N),a=u*7+q.s,r=26+u*150;P.push([ex+Math.cos(a)*r*q.sd+q.sd*u*120,ey-u*620-Math.sin(a)*14])}}
  const w5=i=>{const m=i/N;return Math.sin(Math.min(1,m*1.6)*Math.PI*.5)*Math.sin(Math.min(1,(1-m)*5)*Math.PI*.5)};g.save();g.beginPath();g.rect(Q.A.x0-30,F-1400,Q.A.x1-Q.A.x0+60,1402);g.clip();g.lineCap='round';for(const [b,c] of [[5,'#0b0810'],[0,q.c]])for(let i=1;i<P.length;i++){const u=q.out?lerpn(clamp(k*1.5-.5,0,1),clamp(k*1.5,0,1),i/N):0;g.strokeStyle=c;g.globalAlpha=q.out?clamp(1.6-u*1.5,0,1):1;g.lineWidth=1+(9*w5(i)+b)*(b?1:.8);g.beginPath();g.moveTo(...P[i-1]);g.lineTo(...P[i]);g.stroke()}g.restore();const h=P[P.length-1];L.push([sx(h[0]),sy(h[1]),150*z*.7,q.c,.8]);if(!S.paused&&q.t%2===0)S.fx.push({k:'d',x:h[0],y:h[1],vx:R(-1,1),vy:q.out?R(.2,1.4):R(-2,-.4),l:50,m:50,c:q.out&&k>.45?'#fff':q.c,s:R(1.6,3.6),g:.03})}
 // when she goes, they stay
 if(Q.stump!=null&&Q.after==null){const k=Math.min(1,(S.t-Q.stump)/50),u=k*k*(3-2*k),F=Q.A.f;g.save();g.beginPath();g.rect(Q.tx-1000,F-1500,2000,1500);g.clip();g.translate(Q.tx,lerpn(F-72,F+52,u));g.rotate(.05*u);g.scale(1-.08*u,1-.08*u);nwHorns(g,1,{t:S.t*.3,sw:Math.sin(S.t*.4)*.12*(1-k),ic:0,rot:.05*u,ice:1,yc:.94});g.restore()}}
// the last of him. a red end of a scarf, and snow
function bed9(g,Q){const p=S.p,F=Q.A.f,k=clamp(Q.bed,0,1),u9=clamp(k/.7,0,1),v9=clamp((k-.74)/.26,0,1),w=96*(.5+.5*u9),h=lerpn(98*u9*u9*(3-2*u9),50,v9*v9*(3-2*v9));if(k<=0)return;const x=p.x-p.f*6;g.save();for(const [e,c] of [[2,'#7f9cc4'],[0,'#dfe8fb']]){g.fillStyle=c;g.beginPath();g.moveTo(x-w-e,F+2);g.quadraticCurveTo(x-w*.55,F-h*.86-e,x-6,F-h-e);g.quadraticCurveTo(x+w*.6,F-h*.8-e,x+w+e,F+2);g.fill()}g.fillStyle='rgba(140,162,214,.5)';g.beginPath();g.moveTo(x-w+4,F+1);g.quadraticCurveTo(x-w*.3,F-h*.35,x+w*.3,F-h*.2);g.quadraticCurveTo(x+w*.6,F-h*.1,x+w-6,F+1);g.fill();
 if(k>.8){const t=S.t,s=clamp((k-.8)/.18,0,1);g.globalAlpha=s;g.lineCap=g.lineJoin='round';for(const [lw,c] of [[13,'#101624'],[8,'#c4182e'],[2.4,'#ff7480']]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(x+20,F-h*.72);g.quadraticCurveTo(x+44,F-h*.95-6*s,x+66*s+Math.sin(t*.07)*3+10,F-h*.6-12*s+Math.sin(t*.09)*4);g.stroke()}}g.restore()}
// ================= the last of the ink =================
function dadKill(M,F,each){const p=S.p,b=p.b,Q=S.lair,A5=Q.A,sv=S.sv;Q.kd=1;
 // he never wakes up. nobody says anything
 shots([{d:40,keep:1,cam:[p.x,F-124,1.8],each:k=>{each();S.fade=k}},
 {d:230,keep:1,cam:[M,F-300,.8],to:[M,F-392,.64],on:()=>{Q.top=0;Q.sl=1;Q.aw=0;Q.em=Q.ev=null;Q.hd={x:M,y:300,s:1,hit:0};S.gls=[];S.bx=[];S.fade=1;p.x=M-330;p.y=F;p.f=1;p.vx=p.vy=0;b.play('idle');snd('wind',{v:.4,r:.5})},each:(k,n)=>{each();S.fade=Math.max(0,1-n/50);Q.hd.y=300-e7(Math.min(1,k*1.2))*170}},
 {d:170,keep:1,cam:[M-300,F-70,2.2],to:[M-200,F-74,2.4],each:(k,n)=>{p.x=lerpn(M-330,M-210,k);b.play('walk');b.ph=(b.ph+.0125)%1;each();if(n%44===20)snd('soft',{v:.25,r:1.2})}},
 {d:110,keep:1,cam:[M-200,F-64,2.7],to:[M-200,F-68,3.1],each:(k,n)=>{if(n===1)b.play('idle');if(n===60){b.play('guard');snd('cloth',{v:.5,r:.8})}each()}},
 {d:70,keep:1,cam:[M,F-392,.66],to:[M,F-396,.7],each:(k,n)=>{each()}},
 {d:60,keep:1,cam:[M-200,F-70,2.6],to:[M-190,F-90,2.1],each:(k,n)=>{if(n===22){b.play('lash4',true);snd('whoosh',{v:1,r:.6})}each();if(n===34){S.white=18;S.stop=16;snd('whip',{v:1,r:.5});snd('hard',{v:1,r:.6});sfx('boom');punch(12,24)}}},
 {d:200,keep:1,cam:[M,F-396,.68],to:[M,F-410,.62],on:()=>{b.play('stance');Q.hd.hit=9},each:(k,n)=>{each();S.shake=Math.max(S.shake,2.5*(1-k));if(n%30===0)snd('ink',{v:.8,r:.4+k*.4});for(let i=0;i<4;i++)S.fx.push({k:'d',x:M+R(-260,260),y:F-R(380,760),vx:R(-1,1),vy:R(-6,-2),l:R(60,130)|0,m:130,c:n>90&&i%2?'#fff':i%3?'#0b0810':'#c9b0ff',s:R(2,7),g:-.02});if(n===150)b.play('idle')}},
 {d:260,keep:1,cam:[M,F-380,.66],to:[M,F-300,.74],on:()=>{Q.aw=null;Q.sl=1;snd('v_big',{v:.8,r:.3})},each:(k,n)=>{each();const u=Math.max(0,(n-50)/200);Q.hd.y=130+u*u*1500;Q.hd.r=u*.16;S.shake=Math.max(S.shake,1+u*13);if([60,110,150,180,205,228].includes(n)){thud6(1+u*.5);snd('rock',{v:1,r:.35+u*.2})}if(n>40)for(let i=0;i<3+u*4;i++)S.fx.push({k:'d',x:M+R(-900,900),y:F-R(500,900),vx:R(-1,1),vy:R(2,7),l:100,m:100,c:i%3?'#eef6fc':'#3a2a34',s:R(2,9),g:.1});if(n>210)S.fade=Math.min(1,(n-210)/40)}}],()=>{const c=c7();c.k=4;c.nw=1;c.mt=0;delete c.in;saveGame();S.yf='';black7([[20,240,'He never woke up.',34,0,'#fff3dc'],[262,430,'It starts to snow.',30,0,'#dff4ff']],440,nwMeet)})}
// ================= there's one left =================
function nwMeet(){const p=S.p,b=p.b,e=nwIn(1),Q=S.lair,F=Q.A.f,M=mid5(),YX=M-150,NX=M+96;p.th=p.zip=p.atk=null;p.dash=p.sprint=p.dive=0;b.lash=null;Q.st=1;Q.card=0;Q.hush=1;Q.sn=.02;e.m='turn';e.gon=1;e.ink=[];e.hg=0;e.x=NX;e.f=-1;e.case=1;S.fade=1;
 const N1=[NX-20,F-76,2.5],N2=[NX-16,F-82,2.8],Y1=[YX+10,F-64,2.6],Y2=[YX+12,F-68,2.9],MID=[M-24,F-84,1.9],MD2=[M-24,F-88,2.05],t9=(q,a,b2,o)=>T9(e,q,a,b2,o);
 shots([{d:230,keep:1,cam:[M,F-330,.62],to:[YX+30,F-150,1.05],on:()=>{p.x=YX;p.y=F;p.f=1;p.vx=p.vy=0;b.play('idle');snd('wind',{v:.7,r:.7})},each:(k,n)=>{each9n(e);S.fade=Math.max(0,1-n/80);Q.sn=.02+k*.03;if(n===206)snd('bell',{v:.4,r:2.1})}},
 t9([['n','It’s very quiet. There’s nobody left to make any noise.'],['n','Something cold lands on your hand.'],['y','…Snow.']],Y1,Y2),
 {d:110,keep:1,cam:[YX+20,F-80,2],to:[M+20,F-90,1.7],on:()=>{e.gon=0;snd('bell',{v:.5,r:2.1})},each:()=>each9n(e,{pose:'stand'})},
 t9([['w','You’re late.'],['y','For what?'],['w','…'],['w','I know what for, now. I didn’t before.']],MID,MD2,{pose:'stand'}),
 t9([['y','Nettle.'],['w','I’ve been counting. I’m quite good at it.'],['w','Bram. Vey. Kerr. Issa. The one who couldn’t remember.'],['w','My dad.']],N1,N2,{pose:'stand'}),
 t9([['w','That’s everybody, Yellow. That’s all the ones there were.'],['y','…']],[M-30,F-110,1.5],[M-30,F-116,1.6],{pose:'stand'}),
 t9([['w','He used to say that winter’s only a thing that hasn’t got anybody to tell it to stop.'],['w','I thought that was a joke. He did do jokes.']],N1,N2,{pose:'stand'}),
 {d:300,keep:1,cam:[M-10,F-130,1.35],to:[M+40,F-150,1.15],on:()=>{e.case=0;snd('eerie',{v:.8,r:.6});p.f=-1},each:(k,n)=>{each9n(e,{pose:n<40?'stand':'raise'});const i=(n-24)/36;if(i>=0&&i<6&&Number.isInteger(i))ink9(e,ORD5[i]);for(const q of Q.ik)if(!q.out&&!q.in&&q.t>q.l*.76){q.in=1;e.ink.push(q.k);e.hit=6;snd('squish',{v:.4,r:.6});punch(2,5);ring(e.x,F-50,q.c,70)}if(n===120)p.f=1;Q.sn=.05+k*.07}},
 t9([['n','All of the ink you let out of them. It’s been following you.'],['y','Don’t. Nettle, don’t. It hurts people.'],['w','I know what it does. I was there for all of them.']],MID,MD2,{pose:'stand'}),
 t9([['w','We only grow when we’ve got to.'],['w','I’m not going to. I’m staying six.']],N1,N2,{pose:'hum'}),
 t9([['w','Something else can do the growing.']],[NX-10,F-96,2.6],[NX-10,F-104,2.4],{pose:'stand'}),
 {d:150,keep:1,cam:[NX-10,F-104,2.3],to:[M,F-230,.85],on:()=>{snd('creak',{v:1,r:.5});snd('rock',{v:.8,r:.8})},each:(k,n)=>{each9n(e,{pose:n<70?'curl':'raise'});const u=clamp((n-20)/90,0,1);e.hg=HG9[1]*u;S.shake=Math.max(S.shake,1+u*4);if(n===70){S.white=10;snd('gong',{v:1,r:.5});snd('wind',{v:1,r:.8});punch(8,18);buzz(500,.9,.7);puff(e.x,F,60,['#fff','#dff4ff'],11,{vy:-6})}if(n>70){e.lf=lerpn(e.lf,46,.06);if(n%18===0)snd('glass',{v:.4,r:.7})}}}],()=>{const c=c7();c.mt=1;c.nw=1;saveGame();Q.hush=0;Q.st=2;Q.card=S.t;e.m='idle';e.s=50;b.play('idle')})}
// ================= in between =================
function nwTurn(e,ph,done){const p=S.p,b=p.b,Q=S.lair,F=Q.A.f,M=mid5();if(!Q||Q.id!=='nettle'){done();return}S.bx=[];S.pr=[];S.mbp=[];p.th=p.zip=p.atk=null;p.dash=p.sprint=p.dive=0;b.lash=null;p.inv=60;c7().nw=ph;saveGame();Q.card=0;const s0=Q.sn,h0=e.hg,l0=e.lf,X=clamp(e.x,Q.A.x0+420,Q.A.x1-420),sd=p.x<X?-1:1,PX=X+sd*230,zz=ph>3?.68:ph>2?.8:1,N1=[X+sd*20,F-62-30/zz,2.1*zz],N2=[X+sd*16,F-66-32/zz,2.35*zz],Y1=[PX,F-64,2.5],Y2=[PX,F-68,2.8];
 // the horns come on, and the snow with them
 const grow=(d,pose,cam,to,more)=>({d,keep:1,cam,to,on:()=>{snd('creak',{v:1,r:.45});snd('wind',{v:1,r:.7})},each:(k,n)=>{each9n(e,{pose});const u=k*k*(3-2*k);e.hg=lerpn(h0,HG9[ph],u);Q.sn=lerpn(s0,SN9[ph],u);S.shake=Math.max(S.shake,1+3*Math.sin(k*Math.PI));if(n%26===8)snd(n%52===8?'rock':'glass',{v:.6,r:.5+k*.3});if(n%3===0)puff(X+R(-90,90),F-R(80,260)*e.hg-60,1,'#fff',1.6,{vy:1,g:.03});more&&more(k,n)}}),
  first={d:54,keep:1,cam:[X,F-120,1.3],to:N1,on:()=>{p.x=PX;p.y=F;p.f=-sd;p.vx=p.vy=0;b.play('kneel');e.gon=0;e.x=X;e.f=sd;S.white=6;snd('gong',{v:.7,r:.6})},each:k=>{each9n(e,{pose:'stand'});e.lf=lerpn(l0,0,k)}},
  out=(k,cam,to)=>({d:150,keep:1,cam,to,each:(q,n)=>{each9n(e,{pose:'raise'});if(n===10)ink9(e,k[0],1);if(n===46)ink9(e,k[1],1);if(n===20)b.play('idle')}});
 const V={2:[first,T9(e,[['w','Bram carried me over a river once.'],['w','He didn’t ask why I was on my own. He only asked if my feet were wet.']],N1,N2,{pose:'stand'}),T9(e,[['y','I’m sorry.'],['w','Say it to him.']],Y1,Y2,{pose:'stand',on:()=>b.play('idle')}),grow(190,'raise',[X,F-150,1.4],[X,F-260,.8])],
  3:[first,out(['bram','vey'],[X,F-190,1.1],[X,F-300,.8]),T9(e,[['n','Two of them go out of her. It comes down again as snow.'],['w','Vey used to do me the upside-down face. I never laughed.'],['w','I should’ve laughed. It was quite good.']],N1,N2,{pose:'stand'}),T9(e,[['w','Dad said that there’s a dog that runs after the sun.'],['w','He said not to worry. It’s never once caught it.']],[X+sd*20,F-110,1.7],[X+sd*10,F-130,1.5],{pose:'point'}),
   grow(330,'raise',[M,F-300,.78],[M,F-400,.6],(k,n)=>{Q.wolf=clamp((n-30)/250,0,1);if(n%24===0&&n<250)thud6(.3+Q.wolf*.5);if(n===250){S.white=12;snd('boom',{v:1,r:.35});snd('gong',{v:1,r:.35});buzz(900,1,.9)}}),T9(e,[['w','It only had to be lucky the one time.']],N1,N2,{pose:'stand'})],
  4:[first,out(['kerr','issa'],[X,F-190,1.1],[X,F-300,.8]),T9(e,[['w','Issa used to hum when she did my coat up. So that I wouldn’t notice the cold bit.'],['w','I always noticed. I only pretended, for her.']],N1,N2,{pose:'hum'}),
   grow(250,'slam',[X,F-200,.95],[M,F-330,.66],(k,n)=>{Q.crk=clamp((n-20)/160,0,1);if([30,80,130,180].includes(n))thud6(.7+k*.6)}),T9(e,[['w','That’s his hand. He’s still trying to hold it all up.'],['w','He doesn’t know how to do anything else.'],['y','Let him lie down, Nettle.'],['w','You didn’t.']],[X+sd*90,F-110,1.6],[X+sd*90,F-116,1.75],{pose:'stand',on:()=>b.play('idle')})],
  5:[first,out(['none','dad'],[X,F-210,1],[X,F-320,.74]),{d:120,keep:1,cam:[X,F-200,.95],to:[X+sd*20,F-120,1.6],on:()=>{Q.hush=1},each:(k,n)=>{each9n(e,{pose:n<40?'raise':'heavy',wind:-1.8*(1-k)-.2});Q.sn=lerpn(s0,1,k);e.hg=lerpn(h0,HG9[5],k);if(n===44){snd('soft',{v:1,r:.5});snd('creak',{v:.8,r:.4});punch(4,9)}}},
   T9(e,[['n','The wind stops.'],['w','That’s all of them. There’s only me now.'],['y','You can stop. You can stop now, Nettle.'],['w','I’m not doing it any more. It’s just going.']],[X+sd*96,F-90,1.8],[X+sd*96,F-94,1.95],{pose:'heavy',wind:-.2,on:()=>b.play('idle')}),T9(e,[['w','…My head’s really heavy.']],N1,N2,{pose:'heavy',wind:-.2})]}[ph];
 shots(V,()=>{e.ph=ph;Q.sn=SN9[ph];e.hg=Q.hg=HG9[ph];e.ink=IN9[ph].slice();e.lf=0;if(ph===3)Q.wolf=1;if(ph===4)Q.crk=1;b.play('idle');p.inv=60;done()})}
// ================= the end of it =================
function nwEnd(e){const p=S.p,b=p.b,Q=S.lair,F=Q.A.f,X=clamp(e.x,Q.A.x0+560,Q.A.x1-1080),sd=p.x<X?-1:1,PX=X+sd*84,N1=[X+sd*20,F-60,2.6],N2=[X+sd*20,F-62,3];S.bx=[];S.pr=[];S.mbp=[];p.th=p.zip=p.atk=null;p.dash=p.sprint=p.dive=0;b.lash=null;Q.st=3;Q.hush=1;Q.card=0;Q.tx=X;e.m='end';e.gon=0;e.lf=0;const o={pose:'kneel',wind:-.15};
 shots([{d:130,keep:1,cam:[X,F-140,1.1],to:[X+sd*60,F-90,1.7],on:()=>{p.x=X+sd*240;p.y=F;p.f=-sd;p.vx=p.vy=0;b.play('stance');e.x=X;e.y=F;e.f=sd;S.white=8;snd('soft',{v:1,r:.5})},each:(k,n)=>{each9n(e,{pose:n<30?'heavy':'kneel',wind:-.15});if(n===50)b.play('idle')}},
 T9(e,[['w','Is it still snowing?'],['y','No.'],['w','Oh. I can’t tell.']],[X+sd*110,F-84,1.8],[X+sd*110,F-88,1.95],o),
 {d:120,keep:1,cam:[X+sd*110,F-80,1.9],to:N1,each:(k,n)=>{if(n<76){p.x=lerpn(X+sd*240,PX,Math.min(1,n/74));b.play('walk');b.ph=(b.ph+.019)%1}else if(n===78)b.play('kneel');each9n(e,o)}},
 T9(e,[['n','Her top button has come undone.'],['y','Hold still.']],N1,N2,o),
 {d:110,keep:1,cam:[X+sd*26,F-52,3],to:[X+sd*26,F-50,3.5],each:(k,n)=>{each9n(e,o);if(n===30)snd('cloth',{v:.6});if(n>30&&n%26===0)snd('chimes',{v:.3,r:.6+(n%78)*.004})}},
 T9(e,[['w','It’s too tight.'],['y','It isn’t.'],['w','…No. It isn’t.']],[X+sd*24,F-54,3],[X+sd*24,F-56,3.4],o),
 T9(e,[['w','Are you cold?'],['y','Yeah.'],['w','Good. That means you’re still there.']],N1,N2,o),
 T9(e,[['w','You should go home.'],['y','There isn’t one.'],['w','…'],['w','Go that way, then.']],N1,N2,{...o,pose:'kneel'}),
 {d:210,keep:1,cam:[X+sd*20,F-64,2.6],to:[X,F-210,.95],each:(k,n)=>{each9n(e,{pose:n<120?'hum':'gone',wind:-.15});if(n===20)snd('chimes',{v:.5,r:.5});if(n>50&&n<150)for(let i=0;i<5;i++)S.fx.push({k:'d',x:X+R(-26,26),y:F-R(0,100),vx:R(-.8,.8)-.6,vy:R(-1.6,-.2),l:R(70,150)|0,m:150,c:i%3?'#fff':'#bfe8f4',s:R(1.4,4),g:-.004});if(n===120){Q.stump=S.t;S.shake=3;snd('creak',{v:.7,r:.4});e.gon=1;snd('soft',{v:.9,r:.7});puff(X,F-50,70,['#fff','#eef6fc'],5,{vy:-1.2,g:.02})}if(n===150)b.play('sigh')}},
 T9(e,[['y','…Nettle?'],['n','It’s only snow.']],[PX,F-60,2.7],[PX,F-62,3],{wind:-.15}),
 {d:50,keep:1,cam:[PX,F-62,3],each:k=>{each9n(e,{wind:-.15});S.fade=k}}],()=>after9(e))}
// he goes that way
function after9(e){const p=S.p,b=p.b,Q=S.lair,A5=Q.A,F=A5.f,M=mid5(),X0=Q.tx+110,X1=Q.tx+760,CX=x=>Math.min(x,A5.x1-790);Q.after=0;Q.bed=null;e.gon=1;e.m='end';S.fx=[];S.dec=[];
 const walk=(a,c,v)=>(k,n)=>{p.x=lerpn(a,c,k);b.play('walk');b.ph=(b.ph+v)%1;each9n(e,{wind:-1.2})};
 shots([{d:420,keep:1,cam:[X0+20,F-150,1.3],to:[CX(X0+190),F-290,.86],on:()=>{p.x=X0;p.y=F;p.f=1;p.hp=Math.max(1,p.hp);S.fade=1;snd('wind',{v:.6,r:.6})},each:(k,n)=>{walk(X0,X0+400,.0135)(k,n);S.fade=Math.max(0,1-n/80);if(n%150===90)snd('wind',{v:.4,r:.5})}},
 {d:300,keep:1,cam:[X1-270,F-90,1.7],to:[X1-60,F-80,2],each:(k,n)=>{walk(X1-250,X1,.0118)(k,n)}},
 T9(e,[['y','…'],['y','Don’t wait up.']],[X1-10,F-64,2.5],[X1-10,F-66,2.8],{wind:-1,on:()=>b.play('idle')}),
 {d:150,keep:1,cam:[X1-10,F-60,2.5],to:[X1-10,F-50,2.3],each:(k,n)=>{if(n===20)b.play('sigh');if(n===60){b.play('kneel');snd('soft',{v:.6,r:.7})}each9n(e,{wind:-.7*(1-k)-.1})}},
 {d:330,keep:1,cam:[X1-10,F-52,2.3],to:[CX(X1-10),F-170,.95],each:(k,n)=>{each9n(e,{wind:-.1});Q.bed=clamp((n-20)/240,0,1);if(Q.bed>.71)S.yf='opacity(0)';if(n%3===0)S.fx.push({k:'d',x:p.x+R(-300,300),y:F-R(200,420),vx:R(-.5,.2),vy:R(.8,1.8),l:150,m:150,c:'#fff',s:R(1.4,3.4),g:0})}},
 {d:560,keep:1,cam:[CX(X1-10),F-170,.95],to:[CX(Q.tx+140),F-300,.84],each:(k,n)=>{each9n(e,{wind:-.1});Q.after=clamp((n-60)/460,0,1);if(n===470)snd('chimes',{v:.8,r:1})}},
 {d:130,keep:1,cam:[CX(Q.tx+140),F-300,.84],each:(k,n)=>{each9n(e,{wind:-.1});Q.after=1;S.fade=clamp((n-70)/56,0,1)}}],()=>{S.yf='';black7([[20,250,'The ones who are still here',26,-20,'#ffb27a'],[110,250,'…',34,40,'#b9adbf'],[300,520,'Something is growing. It’s quite small.',28,0,'#a8e0a0']],560,()=>{const sv=S.sv,c=c7();sv.wint=1;c.k=3;delete c.nw;delete c.mt;S.lair=null;S.en=[];S.fx=[];S.reg=0;S.mix=1;S.wx={k:'calm',p:0,r:0,left:900,n:0};go5(91*T,15*T-2);p.hp=HM();saveGame();b.play('idle');note('That was the worst way for it to go','He’s still up there, if you want to go back');S.note.long=1})})}
// ================= Issa, and how he does it =================
// she's asked him to. he can do what she asked, or he can just finish it
{const free0=issaEnd;issaEnd=function(e){S.ask={f:{n:'She’s got her eyes shut',c:'#9fd0ff'},L:[{k:'free',t:'Cut the thread'},{k:'kill',t:'Cut her down'}],i:0,t:0,pick:k=>k==='kill'?issaKill(e):free0(e)};S.mode='ask'}}
function issaKill(e){const p=S.p,b=p.b,A5=S.lair.A,F=A5.f,X=e.x,sd=p.x<X?-1:1;p.th=p.zip=null;p.dash=p.sprint=p.dive=0;isAt=[X-sd*20,F-228];const each=()=>pose5(),T1=(q,cam,to,on)=>({d:60,talk:1,cam,to,each,on:()=>{on&&on();say(q)}});
 shots([{d:80,keep:1,cam:[X,F-110,1.5],to:[X,F-100,1.8],on:()=>{p.x=X+sd*110;p.y=F;p.vx=p.vy=0;p.f=-sd;b.play('guard');e.sh=1},each:(k,n)=>{each();if(n===54){b.play('lash4',true);snd('whoosh',{v:1,r:.6})}if(n===66){S.white=18;S.stop=20;snd('whip',{v:1,r:.5});snd('hard',{v:1});punch(12,24);e.m='fall'}}},
 T1([['is','Oh.'],['is','…I did say please.']],[X+sd*20,F-76,2.4],[X+sd*20,F-70,2.8],()=>b.play('idle')),
 {d:110,keep:1,cam:[X,F-110,1.6],to:[X,F-150,1.3],each:(k,n)=>{each();if(n===20){e.m='gone5';snd('ink',{v:1,r:.6})}if(n>=20&&n<50)for(let i=0;i<5;i++)S.fx.push({k:'d',x:X+R(-60,60),y:F-R(0,150),vx:R(-2,2),vy:R(-3,1),l:R(40,90)|0,m:90,c:i%2?'#0b0810':'#9fd0ff',s:R(2,5),g:.2});if(n>60)S.rdn=Math.min(1,(n-60)/40);if(n===66){snd('thunder',{v:.6});snd('drip',{v:1})}}},
 T1([['n','The hand that has been closed the whole time comes open. A button rolls out of it.'],['n','You pick it up. You don’t ask who it’s for.'],['y','…']],[p.x,F-60,2.7],[p.x,F-58,3],()=>{S.rdn=1;b.play('kneel')}),
 {d:40,keep:1,cam:[X,F-140,1.4],to:[X,F-160,1.2],each:(k,n)=>{each();S.fade=clamp((n-6)/30,0,1)}}],()=>issaDone('kill'))}
// nobody comes for it
{const but0=nettleBut;nettleBut=function(){if(S.sv.issa!=='kill'&&!gone9())return but0();const p=S.p,b=p.b,X=COT.x+80,F=COT.y,each=()=>pose5(),sd=p.x<X?-1:1,C=[X+sd*20,F-56,2.5],D=[X+sd*20,F-58,2.8],T1=(q,on)=>({d:60,talk:1,cam:C,to:D,each,on:()=>{on&&on();say(q)}});
 shots([{d:60,keep:1,cam:[X,F-80,1.7],to:C,each,on:()=>{p.x=X+sd*50;p.y=F;p.vx=p.vy=0;p.f=-sd;b.play('idle')}},
 T1([['y','Nettle? I’ve got something of yours, I think.'],['n','It’s only the rain.'],['n','There is a bit of snow by the little coat. There isn’t anybody stood in it.']]),
 {d:80,keep:1,cam:D,to:[X+sd*8,F-40,3],each:(k,n)=>{each();if(n===8)b.play('kneel');if(n===50)snd('drip',{v:.6})}},
 T1([['n','You put the button down in the snow. It’s very small.'],['n','You look away, and you look back. The snow’s gone. So is the button.'],['y','…I didn’t have to do it like that.'],['n','Nobody says anything. The crack behind the coat is open.']])],()=>{b.play('idle');S.sv.nf='none';S.sv.ms.s=2;S.gl={t:0};saveGame()})}}
