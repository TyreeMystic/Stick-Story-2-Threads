// ================= the opening: one night, out in the weather =================
const IG=-8080,IHX=1380,IW=[[-158,-88,34,46],[-86,-88,42,44],[110,-88,42,44],[-22,-214,38,34]];let FROMINTRO=0;
const NOTE5=['Yellow,','Happy birthday. You will say you forgot. I know.','You always carry everyone and pretend it is light.','I see it. I love you for it, and I love you when you','cannot do it at all.','Thank you for every night you sat up with me.','','It has two tails. One for you, one for me.','You hold onto my heart and yours.','','All of it, always,','Violet'];
const LT5=Math.ceil(NOTE5.reduce((a,l)=>a+l.length+7,0)/.72)+40;
function intro(replay){start(null,{x:2166,y:IG});const p=S.p,b=p.b;S.in={ph:'stone',wx:'calm',wd:1,song:null,burn:0,gx:3000,gs:0,t:0,replay,who:{}};if(replay)S.sv=JSON.parse(JSON.stringify(S.sv));S.title=S.note=null;S.fade=1;S.reg=11;S.mix=1;S.en=[];S.ringL=[];S.near=W5.OBJ.filter(o=>['stone','pipe'].includes(o.k)&&o.x>300&&o.x<4900&&Math.abs(o.y-IG)<300);b.scarf='old';p.y=IG;p.g=true;p.f=1;p.hp=6;S.wx={k:'calm',p:0,r:11,left:1e9,n:0};
 if(!TW)town();for(const h of TW.H){h.on=h.r===11;h.in=h.on?2:0;h.lit=h.on?1:0;if(h.on)for(const v of h.who)v.in=true}A.want(11);[9,6,2,3,0].forEach(r=>A.want(r));
 const st=(o={})=>b.update(p.x,p.y,p.f,{floor:p.y,wind:S.wind*.42,gale:Math.abs(S.wind)*.5,wet:S.wetC||0,...o});S.in.st=st;
 shots([
 {d:190,cam:[3250,-8620,.6],to:[2560,-8470,.74],on:()=>{S.in.song='above';S.in.wx='rain';S.in.card={t:0,a:'Seven years after the war',b:'It has not stopped raining since'};b.play('kneel')},each:()=>st()},
 {d:80,talk:1,cam:[2186,-8128,2.5],to:[2192,-8134,2.9],roll:.03,on:()=>say([['y','They’re running out of flowers. Sorry Vi, it’ll have to be a different colour next time.']]),each:()=>st()},
 {d:60,talk:1,cam:[2206,-8116,3.7],to:[2208,-8120,4],on:()=>say([['y','I’ll fix the leak in the roof soon, I promise… Goodnight, Vi.']]),each:()=>st()},
 {d:60,talk:1,cam:[2150,-8150,1.9],to:[2130,-8160,1.6],on:()=>{b.play('idle');S.wgo=-1;S.in.wd=-1;S.gust=1;say([['y','I feel like the storm is getting worse.'],['y','I should get inside.']])},each:()=>st()}
 ],()=>{S.in.ph='walk';p.f=-1;S.in.hint=[['@left','@right','walk home']]})}
const petal5=(n,w)=>{const p=S.p;for(let i=0;i<n;i++)S.fx.push({k:'d',x:p.x+R(-60,60),y:p.y-R(10,120),vx:R(w*.4,w),vy:R(-2,.4),l:R(50,100)|0,m:100,c:i%2?'#ff8a98':'#ffd0c8',s:R(1.6,3.2),g:.01})};
const flash5=(a,v,dl=0)=>{S.fl=a;S.far={x:R(200,W-200),t:16,s:Math.random()*999|0};thunder(dl,v)};
function introStep(){const p=S.p,I=S.in,b=p.b;I.t++;prompt=null;S.near=S.near||[];if(I.ph!=='fight'){p.guard=0;p.th=null}
 if(I.ph==='mem'){if(S.talk){p.vx=0;p.buf=0;if(p.y<IG)p.y=Math.min(IG,p.y+7);else p.g=true;b.play('idle');I.st()}else control();p.atk=null;b.lash=null;p.th=null;p.dash=0;p.x=clamp(p.x,1330,2440);memStep();return}
 control();if(I.ph!=='fight'){p.atk=null;b.lash=null;p.th=null;b.tether=null}else foes();p.x=clamp(p.x,I.ph==='fight'?1215:1330,I.ph==='fight'?1960:2420);
 if(I.ph==='walk'){if(p.x>2404&&!I.nw&&!S.talk){I.nw=1;say([['y','The base is gone. There is nothing this way.']])}if(!I.a&&p.x<1980){I.a=1;I.at=0;flash5(.95,.4,1.9);I.wx='storm'}if(I.a){I.at++;if(I.at===420){flash5(1,.7,.7);punch(1,5)}}
  if(p.x<1478&&!S.talk&&p.g){I.ph='step';I.hint=null;parcel()}}
 if(I.ph==='fight'){p.hp=Math.max(3,p.hp);if(!I.wave){I.wave=1;I.wt=0;wave5(['jaw','jaw'])}I.wt++;const al=S.en.filter(e=>e.hp>0).length;if(!al&&I.wt>40){I.wt=0;I.gap=(I.gap||0)+1;if(I.wave===1){I.wave=2;wave5(['jaw','jaw','jaw']);I.hint=[['@dash','get out of the way'],['@parry','block just before it lands']]}else if(I.wave===2){I.wave=3;wave5(['seed','jaw','jaw']);I.hint=[['@tool','throw the scarf and pull']]}else if(I.wave===3){I.ph='hand';I.hint=null;theHand()}}}}
function wave5(L){L.forEach((k,i)=>{const x=clamp(S.p.x+(i%2?-1:1)*(210+i*46),1240,1940),e=foe(k,x,IG);e.on=true;S.en.push(e);puff(x,IG,34,['#ff8a30','#0b0810','#2a0a18'],6,{vy:-3});snd('squish',{x,y:IG,v:.9});for(let q=0;q<3;q++)stain(x+R(-30,30),IG-3,R(6,14),1)});punch(3,8)}
function parcel(){const p=S.p,b=p.b,I=S.in,st=I.st,X=1450;
 shots([
 {d:96,talk:1,cam:()=>[p.x-14,IG-72,2.3],to:[X-6,IG-66,2.9],on:()=>b.play('walk'),each:(k,n)=>{const d=X-2-p.x;p.f=-1;p.x+=clamp(d,-1.7,1.7);b.play(Math.abs(d)>3?'walk':'idle');if(Math.abs(d)>3)b.ph=(b.ph+.018)%1;p.y+=((p.x<X+38?IG-23:IG)-p.y)*.3;st();if(n===44){snd('wood',{v:1,r:.62,gap:0});b.land(3);say([['y','Still creaks. …I know, Vi. I won’t touch it.']])}}},
 {d:58,keep:1,cam:[X-2,IG-54,3.2],to:[X+4,IG-40,3.7],on:()=>{flash5(1,1,.02);snd('wood',{v:.9,r:.5,gap:0})},each:(k,n)=>{if(n===12){I.plank=1;I.box=1;snd('wood',{v:1.3,r:.8,gap:0});snd('rock',{v:.7,r:1.3});punch(5,12,0,8);buzz(200,.8,.4);b.play('air');for(let i=0;i<16;i++)S.fx.push({k:'chip',x:X+R(-22,22),y:IG-24,vx:R(-4,4),vy:R(-7,-2),g:.45,l:46,m:46,a:R(0,6),va:R(-.3,.3),s:R(2,6),c:i%2?'#77604e':'#4b3c33'})}if(n>=12&&n<22){p.y=Math.min(IG,p.y+3.2)}if(n>=20){p.x+=clamp(X+48-p.x,-3.4,3.4);b.play(Math.abs(X+48-p.x)>4?'walk':'stance');b.ph=(b.ph+.03)%1}st()}},
 {d:80,talk:1,cam:[X+10,IG-20,4.4],to:[X+4,IG-14,5.2],on:()=>{I.song=null;p.y=IG;say([['y','…There’s something under there.']])},each:()=>{b.play('idle');st()}},
 {d:80,talk:1,cam:[X+26,IG-46,3.2],to:[X+22,IG-50,3.7],roll:-.05,on:()=>{b.play('kneel');snd('paper',{v:.6});say([['y','That’s my name. That’s her handwriting.'],['y','She made me promise never to fix this step. She said she liked the creak.'],['y','…You hid this. All this time, and I never looked.']])},each:()=>st()},
 {d:LT5+330,keep:1,cam:[X+22,IG-50,3.6],to:[X+20,IG-54,4],on:()=>{I.letter=1;I.box=2;I.song='above';snd('tear',{v:.9});snd('paper',{v:.8,w:.3})},each:()=>{const go=I.letter>30&&(pressed('confirm')||pressed('jump'));if(I.letter<LT5){I.letter=go?LT5:I.letter+1;S.seq.t=I.letter}else if(I.letter===LT5&&!go)S.seq.t=LT5;else{if(I.letter===LT5)snd('drops',{v:.6});I.letter++}st()}},
 {d:70,talk:1,cam:[X+30,IG-58,3.4],to:[X+30,IG-62,3.8],on:()=>{I.letter=0;b.play('idle');say([['y','The rain’s getting on it. Damn it…'],['y','A new scarf. With two ends.']])},each:()=>st()},
 {d:96,keep:1,cam:[X+34,IG-66,4.2],to:[X+34,IG-64,3.9],on:()=>b.play('mend',true),each:(k,n)=>{I.box=0;st();if(n===44){b.scarf='red';snd('cloth',{v:1});snd('flap',{v:1,r:.8});S.gust=1;S.white=3;ring(p.x,p.y-62,'#ff8a98',90);petal5(46,-7);punch(2,6)}if(n>44&&n%6===0)petal5(1,-4)}},
 {d:110,talk:1,cam:[X+30,IG-80,2.6],to:[X+50,IG-130,1.5],roll:-.05,on:()=>{b.play('idle');I.wd=1;S.wgo=1;say([['y','One for the both of us…'],['y','Woah. The wind isn’t pulling it that way.']])},each:(k,n)=>{st();if(n>70)b.tether={x:p.x+58+Math.sin(n*.09)*5,y:p.y-74+Math.sin(n*.13)*8,tail:0,wave:4,slack:4}}},
 // lightning. nothing there. lightning. five of them
 {d:74,cam:[1760,IG-120,1.45],to:[1800,IG-124,1.4],on:()=>{b.tether=null;p.f=1;I.song=null;I.gs=0;b.play('idle')},each:(k,n)=>{st();if(n===34)flash5(.9,.6,.2)}},
 {d:52,cam:[1830,IG-126,1.4],to:[1836,IG-126,1.42],each:(k,n)=>{st();if(n===6){I.gx=2560;I.gs=1;flash5(1,.75,.05)}if(n===26)I.gs=0}},
 {d:46,cam:[1850,IG-126,1.5],to:[1856,IG-126,1.55],each:(k,n)=>{st();if(n===8){I.gx=2280;I.gs=1;flash5(1,.95);punch(2,8);snd('v_creep',{v:.8,r:.7})}if(n===22)I.gs=0}},
 {d:90,cam:[1900,IG-130,1.35],to:[1880,IG-132,1.5],on:()=>{I.gx=2040;I.gs=2;I.song='marrow';flash5(1,1);punch(4,14);buzz(300,.8,.6);b.play('stance')},each:()=>st()}
 ],gang5)}
function gang5(){const p=S.p,b=p.b,I=S.in,st=I.st,w=I.who;w.a=['Bram','#c9b48a',()=>[2050,IG-205]];w.e=['No One','#efe6d2',()=>[2040-140,IG-262]];w.d=['Issa','#e8b0a8',()=>[2040+150,IG-240]];for(const k in w)NAMES['g'+k]=[w[k][0],w[k][1]];
 const near=()=>[2080,IG-150,1.75];
 shots([
 {d:70,talk:1,cam:near(),to:[2060,IG-150,1.9],on:()=>say([['ga','Hey, Hero. You home?'],['y','I’m right here. What do you want?']]),each:()=>st()},
 {d:70,talk:1,cam:[1914,IG-196,2.9],to:[1908,IG-200,3.3],roll:.06,on:()=>{flash5(.9,.6,.3);say([['ge','We brought you a friend’s face.']])},each:(k,n)=>{st();if(n%9===0)S.fx.push({k:'gore',x:1900+R(-8,8),y:IG-176,vx:0,vy:1,l:60,m:60,c:'#8a0d20',s:R(1.4,2.6),g:.3})}},
 {d:70,talk:1,cam:[p.x+20,IG-62,3],to:[p.x+24,IG-66,3.5],roll:-.05,on:()=>say([['y','My friend’s face?'],['y','That’s Sombra’s scar on your mask. Take it off.']]),each:()=>st()},
 {d:70,talk:1,cam:[2170,IG-190,2.1],to:[2160,IG-196,2.4],on:()=>say([['gd','He is still in it. All of them are. If you drink enough, you can hear who it used to be.'],['gd','You fought longest. So you are the deepest cup.']]),each:()=>st()},
 {d:60,talk:1,cam:[p.x+16,IG-60,3.4],to:[p.x+16,IG-64,3.8],on:()=>say([['y','Go home. All of you. I’m only going to ask once.']]),each:()=>st()},
 {d:66,keep:1,cam:[1900,IG-190,1.5],to:[1640,IG-200,1.6],on:()=>{I.bot={t:0};snd('swish',{v:1,r:.7})},each:(k,n)=>{st();const B=I.bot;if(B){B.t=Math.min(1,n/46);if(n===46){I.bot=null;I.burn=.06;S.white=7;punch(9,24);buzz(320,1,.7);sfx('boom');snd('glass',{v:1});snd('match',{v:1,r:.6});I.song='skirmish';for(let i=0;i<70;i++)S.fx.push({k:'d',x:IHX-60+R(-30,30),y:IG-70+R(-30,30),vx:R(-9,9),vy:R(-9,3),l:60,m:60,c:i%3?'#ffb347':'#cfe8ff',s:R(2,5),g:.2});b.play('yank',true)}}}},
 {d:110,cam:[1420,IG-150,1.3],to:[1470,IG-170,1.1],each:(k,n)=>{I.burn=Math.min(.7,I.burn+.0062);st();if(n%30===0)snd('wood',{v:.7,r:.7})}},
 {d:390,cam:[676,IG-90,1.9],to:[672,IG-80,2.4],on:()=>{I.sub={t:0,s:'Four doors down, somebody hears it.'}},each:(k,n)=>{st();if(n===210){const h=TW.H.find(h=>h.r===11);h.in=0;h.lit=0;snd('lever',{v:.7});I.sub={t:0,s:'They turn off the light.'}}}},
 {d:70,talk:1,cam:[p.x+10,IG-58,3.2],to:[p.x+10,IG-62,3.7],roll:.07,on:()=>{b.play('stance');say([['y','That was her house too.'],['y','……']])},each:()=>st()}
 ],()=>{I.ph='fight';I.gx=2180;S.en=[];p.f=1;I.hint=[['@attack','fight']];S.gust=1})}
function theHand(){const p=S.p,b=p.b,I=S.in,st=I.st;p.atk=null;b.lash=null;S.pr=[];
 shots([
 {d:60,talk:1,cam:[1950,IG-170,2],to:[1930,IG-180,2.4],on:()=>{I.song=null;I.gx=2040;say([['ge','There. Now it can smell you.']])},each:()=>{b.play('stance');st()}},
 {d:210,keep:1,view:1,cam:[2000,IG,1],on:()=>{I.song='marrow';snd('v_creep',{v:1,r:.45,gap:0})},each:(k,n)=>{st();if([12,74,120,158].includes(n)){S.fl=1;thunder(0,n>100?1:.7);punch(2,9)}if(n===74||n===120||n===158){snd('bone',{v:1,r:.42});snd('rock',{v:.8,r:.5})}}},
 {d:60,talk:1,cam:[p.x+14,IG-62,3.1],to:[p.x+14,IG-66,3.6],on:()=>say([['y','That hand hasn’t moved in seven years.'],['y','WHAT is going on.']]),each:()=>st()},
 {d:62,keep:1,cam:()=>[p.x+20,IG-190,1.15],to:[p.x+20,IG-250,.95],on:()=>{I.hx=p.x+30;I.slam=.001;sfx('roar');b.play('stance')},each:(k,n)=>{I.slam=n/62;S.shake=Math.max(S.shake,n*.12);st();if(n%6===0)puff(I.hx+R(-240,240),IG,3,'#1a1f2c',3,{vy:-1})}},
 {d:66,keep:1,cam:()=>[p.x+12,IG-110+Math.max(0,p.y-IG-30)*.96,1.5+S.seq.t*.004],on:()=>{I.slam=1;I.hole=1;I.burn=2;S.white=9;S.fl=1;punch(14,40,0,20);buzz(500,1,1);sfx('boom');snd('rock',{v:1,r:.6,gap:0});snd('thunder',{v:1.2,gap:0});puff(I.hx,IG,90,['#1a1f2c','#4a5446','#8b929c'],14,{vy:-5});for(let i=0;i<46;i++)S.fx.push({k:'chip',x:I.hx+R(-190,190),y:IG+R(-10,20),vx:R(-10,10),vy:R(-16,-3),g:.5,l:110,m:110,a:R(0,6),va:R(-.3,.3),s:R(6,22),c:['#23262c','#3c414b','#4a5446'][i%3]});b.play('air')},each:(k,n)=>{p.y+=2+n*.34;b.vy=12;b.tilt=n*1.4;b.update(p.x,p.y,p.f,{air:true});if(n>40)I.slab=[(n-66)/26,-1]}}
 ],fall5)}
// one drop, never cut. every world is a room with a floor, and he goes through all of them
const FL=[9,6,2,3,0],FN=[104,96,96,270,200],FT0=FN.reduce((a,v,i)=>(a.push((a[i]||0)+v),a),[0]),TILT=[[0,92],[40,64],[86,58],[118,250],[150,420],[196,436],[236,560],[290,640],[334,692],[400,704],[436,712],[462,742],[520,730],[552,712],[566,716],[610,722],[636,720],[668,720],[695,790],[766,880]];
const tiltAt=n=>{for(let i=1;i<TILT.length;i++)if(n<TILT[i][0]){const [a,v]=TILT[i-1],[b,w]=TILT[i],k=(n-a)/(b-a);return lerpn(v,w,k*k*(3-2*k))}return TILT[TILT.length-1][1]};
// how fast the world's going by. it nearly stops, for the flower
const ez5=k=>{k=clamp(k,0,1);return k*k*(3-2*k)},VF=[],VS=(()=>{const a=[0];for(let m=0;m<270;m++){const v=lerpn(1,.13,ez5((m-8)/28))+.87*ez5((m-212)/34);VF.push(v);a.push(a[m]+v)}return a})();
