// ================= the story: chapters, goals, and what happened at supper =================
// joined into part5_game.js by build_game.py, so everything in there is in reach here
const CHAPS=[null,['CHAPTER ONE','Low Street','They sat a whole street down to supper'],['CHAPTER TWO','Nearly Done, Tam','Somebody is digging in the roots'],['CHAPTER THREE','The Laughing One','']];
const SUP={x0:139*T,x1:162.5*T,f:15*T,tx:150*T,nell:156.6*T};
const GOAL={1:[
 ['Find somebody to ask','The lamp keeper on Low Street',()=>{const f=FOLK.find(f=>f.id==='lark');return [f.X,f.Y]}],
 ['Go to the table past Orr’s boat','The far end of Low Street',()=>[SUP.tx,SUP.f]],
 ['Get away from the table','',()=>[SUP.tx,SUP.f]],
 ['Follow the drag marks to the roots','Rootlight, back the way you came and west',()=>[-22*T,16*T]]],
 2:[['Find whoever is digging','Under the shovel, by the first lamp in Rootlight',()=>[-24*T,16*T]],
  ['Take his things to the digger','Down under the first lamp in Rootlight, where the shovel is',()=>[-40*T,29*T]],
  ['Take Tam’s things to a good spot','The edge with the view, in the big hollow',()=>pt(SPOT)],['','',null]],
 3:[['Vey is up in the antlers','This chapter is still being made. The rest of the underground is open.',null]]};
function step5(s){const m=S.sv.ms;m.s=s;S.gl={t:0};snd('paper',{v:.8});saveGame()}
// every chapter ends with somebody. if they're still standing, it hasn't ended
const BOSS5={2:['harb','The Harbourmaster'],3:['bram','Bram'],4:['vey','Vey'],5:['kerr','Old Kerr'],6:['issa','Issa'],7:['none','No One']},AB5={vey:'glide',kerr:'ember',issa:'grip',none:'unseen'},
 down5=(sv,n)=>{const b=BOSS5[n];return !b||(b[0]==='harb'?!!(sv.mb&&sv.mb.harb):!!sv[b[0]])};
// a story that has got ahead of itself goes back to whoever it walked past
function owed5(){const sv=S.sv,m=sv.ms;if(!m||N5.on||V5.on||sv!==G.save.p5W2||sv.fin||sv.stay||sv.dad||m.late&&m.c<4||S.seq||S.lair||S.talk||S.mode)return;for(let n=3;n<=Math.min(7,m.c);n++)if(!down5(sv,n)){sv.ms={...m,c:n-1,s:0,wait:0};for(const k in AB5)if(!sv[k])delete sv.ab[AB5[k]];S.gl={t:0};saveGame();note(BOSS5[n][1]+' is still down here','You can’t go round. Finish it first');S.note.long=1;return}}
function chapter(n,done){if(!N5.on&&n>1&&!S.sv.ms.late&&!down5(S.sv,n)){S.fade=1;note(BOSS5[n][1]+' first','Then the next chapter');S.note.long=1;S.gl={t:0};saveGame();return}const m=S.sv.ms;m.c=n;m.s=0;m.wait=0;saveGame();S.p.vx=0;shots([{d:250,cam:[S.cam.x,S.cam.y,S.cam.z],each:(k,i)=>{S.card5={n,t:i};if(n===7)prep7();if(i===26){sfx('boom');snd('chain',{v:.5,r:.6})}}}],()=>{S.card5=null;S.gl={t:0};S.fade=1;done&&done();if(S&&n>1)S.noteQ=(S.noteQ||[]).concat([[160,()=>{note('The tree has grown','There’s new things to grow on it. Sit at any branch');S.note.long=1;snd('creak',{v:.6,r:.7})}]])})}
K.RIG.guest={cyc:62};
NAMES.nl=['Nell','#e8b7a0'];NAMES.dn=['A woman at the table','#b9b2a8'];NAMES.gf=['Something in his coat','#ff7a86'];NAMES.kr=['Old Kerr','#ffb066'];NAMES.vy=['Vey','#e08cff'];NAMES.is=['Issa','#9fd0ff'];NAMES.no=['No One','#f1e6d6'];
const AT5={nl:()=>[SUP.nell,SUP.f-112],dn:()=>[SUP.tx-140,SUP.f-118],gf:()=>[SUP.tx+20,SUP.f-190],kr:()=>[MW.x-60,MW.f-228],vy:()=>[MW.x+80,MW.f-180],is:()=>[MW.x-330,MW.f-240],no:()=>[MW.x-190,MW.f-226]};
// they are only visible where they are standing, so nobody talks out of an empty chair
const nellIn=()=>{const m=S.sv.ms;return !!m&&(m.c>1||m.s>=0)};
function supTick(){const p=S.p,sv=S.sv,free=!S.seq&&!S.talk&&!S.mode&&!S.dead;if(S.gl&&++S.gl.t>520)S.gl=null;if(pressed('quest')&&!S.seq&&!S.mode&&!S.dead&&!S.in){const g=goal();if(g&&g[0]&&!S.lair&&!S.ar&&!S.pan&&!(S.bs&&S.bs.on)){S.gl=S.gl&&S.gl.t>26&&S.gl.t<470?{t:470}:{t:0};snd('paper',{v:.6,r:1.1})}else{sfx('blip');note(S.lair||S.ar||S.bs&&S.bs.on?'Get out of this alive':S.pan?'Keep going up':'Nowhere to be right now','That’s all there is to do')}}
 if(!sv.ms){if(!sv.pw||!free||!p.g)return;sv.ms={c:1,s:0};if(sv.bram)sv.ms.late=1;chapter(1);return}
 if(S.t%90===45)owed5();const m=sv.ms;if(free&&p.g&&Math.abs(p.vx)<.2&&!p.atk){S.idle5=(S.idle5||0)+1;if(S.idle5===260&&!S.gl)S.gl={t:60}}else S.idle5=0;
 if(m.c===1){
  chap1(free);if(!S||S.seq)return;
  if(m.s===1&&free&&p.g&&p.x>SUP.x0+60&&p.x<SUP.x1&&Math.abs(p.y-SUP.f)<30){supper();return}
  if(m.s===2&&!S.ar&&free&&p.x>SUP.x0+60&&p.x<SUP.x1&&Math.abs(p.y-SUP.f)<30)guests();
  if(m.s===3&&(!c1()||c1().d>=4)&&(down5(sv,2)||sv.bram||N5.on)&&free&&S.reg===1&&p.g&&!threat(p.x,p.y)&&Math.abs(p.y-15*T)<120){meanwhile();return}}
 if(m.c===2)chap2(free);if(m.c===3)chap3(free);if(m.c===4)chap4(free);if(m.c===5)chap5(free);if(m.c===6)chap6(free);if(m.c===7)chap7(free);snkTick();chimTick();fireTick();thrTick();
}
// ---- things to press up on
function supProps(){const p=S.p,m=S.sv.ms;if(!m||Math.abs(p.y-SUP.f)>40)return;const near=(x,d=56)=>Math.abs(p.x-x)<d;
 if(m.nell&&near(SUP.nell)&&(m.c>1||m.s>2))prompt={x:SUP.nell,y:SUP.f-118,l:'Talk to Nell',go:()=>{S.tk={x:SUP.nell,y:SUP.f};const L=m.nell==='son'?[
   [['nl','There you are. Sit down, love, it’s getting cold.'],['y','I can’t stop, Mum.'],['nl','No. You never can. I’ll keep it warm.']],
   [['nl','You’re so thin. Are they feeding you up there?'],['y','…Yeah. They’re feeding me.']],
   [['nl','Your chair’s still there. I told them. I said that one’s taken.'],['y','Thanks, Mum.']]]
  :[[['nl','I put a candle for each of them. I couldn’t remember all the names. Orr helped.'],['y','It looks good, Nell.'],['nl','It looks like a table with candles on. But they’re off it. That’s what matters.']],
   [['nl','I threw his plate in the water. Then I sat down and had a cry about the plate.'],['y','That’s about right. That’s how it goes.']],
   [['nl','You didn’t have to tell me the truth, you know. You could’ve just been nice.'],['y','I know. I’m sorry.'],['nl','No. I’m saying thank you.']]];
   m.nt=(m.nt==null?-1:m.nt)+1;say(L[m.nt%L.length],()=>saveGame())}};
 else if(m.nell&&(m.c>1||m.s>2)&&near(SUP.tx-300,46))prompt={x:SUP.tx-300,y:SUP.f-100,l:'The place they laid for you',go:()=>{S.tk={x:SUP.tx-300,y:SUP.f};say([['n','A card with YELLOW on it. The handwriting is neat, and patient, and it has been here for nine days.'],['y','They knew I’d come before I did.']])}}}
// ---- the supper
const pose5=(o={})=>S.p.b.update(S.p.x,S.p.y,S.p.f,{floor:S.p.y,wind:-.15,...o});
function supper(){const p=S.p,m=S.sv.ms,F=SUP.f,X=SUP.tx;p.y=F;p.vx=0;p.th=p.zip=p.atk=null;p.sprint=p.dash=0;S.sup={up:0,look:0};
 const q=a=>a.map(s=>({...s,each:(k,n)=>{pose5(s.walk?{}:{});s.each&&s.each(k,n)}}));
 shots(q([
 {d:150,cam:[SUP.x0+120,F-120,1.1],to:[X-60,F-110,1.15],on:()=>{p.b.play('idle');snd('match',{v:.5})}},
 {d:90,walk:1,keep:1,cam:[X-330,F-70,1.9],to:[X-310,F-74,2.1],on:()=>{p.x=X-470;p.f=1;p.b.play('walk')},each:(k,n)=>{if(n<66){p.x+=1.7;if(n%22===0)foot(p.x,F,.5)}else if(n===66)p.b.play('idle')}},
 {d:60,talk:1,cam:[X-330,F-64,2.4],to:[X-326,F-66,2.6],on:()=>say([['y','Hello? …Sorry. I didn’t mean to walk in on your tea.']])},
 {d:110,keep:1,cam:[X-160,F-84,2.4],to:[X+190,F-84,2.4],on:()=>snd('creak',{v:.7,r:.7})},
 {d:60,talk:1,cam:[X-140,F-84,3],to:[X-140,F-86,3.3],on:()=>say([['dn','Isn’t this lovely. Isn’t it lovely, all of us together.'],['dn','He’s just gone to wash his hands. He’ll be right back.']])},
 {d:60,talk:1,cam:[p.x,F-62,2.8],to:[p.x,F-66,3],on:()=>say([['y','Who will?'],['dn','He’s just gone to wash his hands. He’ll be right back.']])},
 {d:96,keep:1,cam:[X-160,F-60,3.4],to:[X-150,F-58,4.2],on:()=>{S.sup.look=1;snd('ink',{v:.6})}},
 {d:60,talk:1,cam:[p.x,F-62,2.9],to:[p.x,F-66,3.2],on:()=>say([['y','It’s ink. They’ve all been drinking ink.']])},
 {d:120,keep:1,cam:[X-292,F-58,3.4],to:[X-300,F-54,5],on:()=>snd('chain',{v:.4,r:.5}),each:(k,n)=>{if(n===50){S.white=2;sfx('boom')}}},
 {d:60,talk:1,cam:[p.x,F-62,2.6],to:[p.x+4,F-66,3],on:()=>say([['n','An empty chair. A full cup. A little card, folded, with YELLOW written on it.'],['y','…They set a place for me.']])},
 {d:60,talk:1,cam:[SUP.nell-20,F-70,2.4],to:[SUP.nell-24,F-72,2.7],on:()=>{S.sup.up=1;say([['nl','Danny?']])}},
 {d:60,talk:1,cam:[SUP.nell-30,F-72,2.2],to:[SUP.nell-34,F-74,2.5],on:()=>{p.x=SUP.nell-118;p.f=1;p.b.play('idle');say([['nl','I didn’t drink mine. The tall lady said if I drank it you’d come. But I thought, no, he’ll come anyway, he’s only late. You’re always late.'],['y','…How long have you been sat here?'],['nl','Since supper. Take your coat off, Danny. Say something. You’ve gone all quiet.']])}},
 {d:30,keep:1,cam:[SUP.nell-60,F-72,2.4],to:[SUP.nell-60,F-74,2.5]}
 ]),()=>{S.ask={f:{n:'She thinks you’re her son',c:'#ffd9a0'},L:[{k:'son',t:'“I’m home, Mum.”'},{k:'true',t:'“I’m not him. I’m sorry.”'}],i:0,t:0,pick:k=>nellPick(k)};S.mode='ask'})}
function nellPick(k){const p=S.p,m=S.sv.ms,F=SUP.f,X=SUP.tx,c=[SUP.nell-60,F-72,2.4],t=[SUP.nell-60,F-76,2.8];m.nell=k;const each=()=>pose5();
 shots([...(k==='son'?[
  {d:60,talk:1,cam:c,to:t,each,on:()=>say([['y','…I’m home, Mum.'],['nl','I knew it. I told them. I said, that chair’s taken.'],['nl','Give me your hand. You’re freezing. You never wear a proper coat.'],['y','I know. Sorry. I’m going to get you away from this table, alright?']])}]
 :[{d:60,talk:1,cam:c,to:t,each,on:()=>say([['y','I’m not him. I’m sorry. My name’s Yellow.'],['nl','…'],['nl','No. No, you’re too short.'],['nl','He’s not late, is he.'],['y','No.'],['nl','I think I knew when I didn’t pick the cup up. I think that’s why I didn’t pick it up.']])}]),
 {d:70,keep:1,cam:[X+60,F-90,1.8],to:[X+40,F-96,2],on:()=>{S.sup.shake=1;snd('glass',{v:.6});snd('creak',{v:1,r:.6})},each:(k2,n)=>{pose5();if(n%9===0){punch(0,3);snd('knock',{v:.4,r:1.6,x:X,y:F})}}},
 {d:60,talk:1,cam:[X-60,F-86,2.2],to:[X-60,F-90,2.5],each,on:()=>say([['dn','Oh! Here he comes. Here he comes, everyone.']])},
 {d:80,keep:1,cam:[X+20,F-100,1.6],to:[X+20,F-120,1.35],on:()=>{S.sup.shake=0;S.sup.rise=1;sfx('roar');snd('ink',{v:1});punch(5,14)},each:(k2,n)=>{pose5();S.sup.rise=k2;if(n%3===0)puff(X+R(-240,240),F-70,3,['#0b0810','#2a0a18'],4,{vy:-3})}},
 {d:60,talk:1,cam:[X+20,F-120,1.7],to:[X+20,F-124,1.9],each,on:()=>say([['gf','WHO LET YOU LEAVE THE TABLE?']])},
 {d:50,talk:1,cam:[p.x,F-62,2.6],to:[p.x,F-66,2.9],each,on:()=>{p.f=-1;say([['y','Nell. Get behind me.']])}}
 ],()=>{S.sup.rise=0;step5(2);guests()})}
function guests(){const p=S.p;p.f=p.x>SUP.tx?-1:1;S.near=[];S.ar={a:{id:'arena_supper',x:SUP.x0,y:SUP.f-10*T,w:SUP.x1-SUP.x0,f:SUP.f,waves:[['guest','guest'],['guest','guest','guest'],['guest!']],prize:'story',end:supAfter},i:-1,t:20,en:[]};sfx('roar')}
function supAfter(){const p=S.p,m=S.sv.ms,F=SUP.f,X=SUP.tx,son=m.nell==='son';S.sup=null;p.th=p.zip=p.atk=null;p.vx=p.vy=0;const orr=FOLK.find(f=>f.id==='orr'),ox=orr.X,each=()=>{pose5();orr.on=orr.X!==ox;orr.f=p.x>orr.X?1:-1;if(orr.b)orr.b.update(orr.X,orr.Y,orr.f,{floor:orr.Y,wind:-.1})};
 shots([
 {d:80,keep:1,cam:[X,F-110,1.2],to:[X,F-100,1.4],each,on:()=>{p.x=X-60;p.y=F;p.f=1;p.b.play('idle');snd('soft',{v:.8})}},
 {d:60,talk:1,cam:[X-120,F-80,2.4],to:[X-130,F-82,2.7],each,on:()=>say([['y','Hey. Hey, come on. It’s done. You can get up now.'],['dn','He’s just gone to wash his hands.'],['y','…']])},
 {d:60,talk:1,cam:[X+40,F-86,2],to:[X+40,F-90,2.2],each,on:()=>{orr.X=X+90;orr.Y=F;p.f=1;say([['o','They’ll breathe. They’ll eat, if you hold the spoon. They won’t come back.'],['y','How many?'],['o','Nineteen. I’ve taken fourteen across already. I carried the plates for this, you know. They asked me nicely.'],['y','You couldn’t have known.'],['o','I’m a ferryman. I know what it looks like when people are being taken somewhere.']])}},
 {d:60,talk:1,cam:[p.x+10,F-64,2.7],to:[p.x+6,F-68,3],each,on:()=>say([['y','What did they say it was? The cup.'],['o','“One drink, and whoever you miss the most sits down next to you.”'],['y','And you’ve got somebody you miss.'],['o','Everybody at my age has. I was driving the boat, so I didn’t. That’s all it was. I was driving.']])},
 {d:60,talk:1,cam:[X+60,F-86,1.9],to:[X+60,F-90,2.1],each,on:()=>say([['o','They went west. Into the roots. The big one was dragging a box. You’ll see the marks.'],['o','I’ll take these across. It’s what the boat’s for.'],['y','I came down here for my house.'],['o','And now?'],['y','…I don’t know. I can’t leave it like this.']])},
 ...(son?[{d:60,talk:1,cam:[SUP.nell-30,F-72,2.4],to:[SUP.nell-30,F-76,2.8],each,on:()=>{orr.X=X-90;p.x=SUP.nell-100;p.f=1;say([['nl','You’re off again, aren’t you.'],['y','Yeah. I won’t be long.'],['nl','You always say that. Here. It’s still warm. Mind the plate.']])}}]
 :[{d:60,talk:1,cam:[SUP.nell-30,F-72,2.4],to:[SUP.nell-30,F-76,2.8],each,on:()=>{orr.X=X-90;p.x=SUP.nell-100;p.f=1;say([['nl','I’m going to clear this table.'],['y','You don’t have to do that tonight.'],['nl','Nine days, I’ve looked at that cup. Hold this.']])}},{d:60,keep:1,cam:[SUP.nell-30,F-72,2.4],to:[SUP.nell-40,F-60,2.8],each,on:()=>{snd('glass',{v:1});puff(SUP.nell-20,F-8,16,['#e9e2d2','#0b0810'],4,{vy:-3});punch(2,5)}}]),
 {d:44,keep:1,cam:[X,F-100,1.6],to:[X,F-110,1.4],each:(k,n)=>{each();S.fade=k}}
 ],()=>{orr.X=ox;orr.Y=15*T;const sv=S.sv,c=CHB[son?2:3];if(!sv.ch.includes(c[0]))sv.ch.push(c[0]);if(sv.eq.length<sv.slots)sv.eq.push(c[0]);p.hp=sv.max;p.b.heal();note(c[0],c[1]);S.note.long=1;S.near=null;step5(3);S.gl={t:-260}})}
// ---- meanwhile, a long way down
const MW={x:-35*T,f:172*T};
function meanwhile(){const p=S.p,sv=S.sv,m=sv.ms,px=p.x,py=p.y,r0=S.reg,x=MW.x,F=MW.f;A.want(10);const ps=()=>pose5(),wx=S.wx;
 const back5=()=>{S.mw=null;S.reg=r0;S.mix=1;S.wx=wx;p.x=px;p.y=py;S.cam.x=px;S.cam.y=py-90;S.fade=1};
 shots([
 {d:40,keep:1,cam:[px,py-90,1.7],each:(k,n)=>{ps();S.fade=k}},
 {d:130,keep:1,cam:[x-80,F-150,.95],to:[x-20,F-140,1.15],on:()=>{S.reg=10;S.mix=1;S.mw={t:0,k:0,pour:0};S.wx={k:'calm',p:0,r:10,left:1e9,n:0};snd('drip',{v:.8})},each:(k,n)=>{S.fade=Math.max(0,1-n/40);if(n%50===20)snd('drip',{v:.6,r:.8})}},
 {d:60,talk:1,cam:[x-190,F-150,1.7],to:[x-190,F-156,1.9],on:()=>say([['no','Low Street is finished. Nineteen cups.'],['is','Nineteen people.'],['no','Nineteen people who got somebody back. Pour it, Issa.']])},
 {d:110,keep:1,cam:[x-150,F-150,1.4],to:[x+40,F-110,1.5],on:()=>{S.mw.pour=1;snd('ink',{v:1,r:.7})},each:(k,n)=>{if(n%26===0)snd('ink',{v:.6,r:.7})}},
 {d:60,talk:1,cam:[x+20,F-140,1.7],to:[x+24,F-146,1.9],on:()=>{S.mw.pour=0;say([['vy','Ha! It just drinks it. It just drinks it! Look at it go!'],['kr','It’s cold in here. It shouldn’t be so cold. He’ll wake up cold.'],...(sv.bram?[['kr','…Where’s Bram?'],['no','Bram has put his box down.'],['kr','He’d never.'],['no','No. So somebody did it for him.']]:[['kr','Bram should be here. He’s good at carrying.'],['no','Bram is digging. Leave him. He is happier when he is digging.']])])}},
 {d:60,talk:1,cam:[x-190,F-156,2],to:[x-190,F-160,2.3],on:()=>say([['no','The yellow one came to the table. I laid him a place.'],['is','Did he drink?'],['no','No.'],['no','He will. He has the best reason of anybody.']])},
 {d:120,keep:1,cam:[x+110,F-90,1.5],to:[x+120,F-84,1.9],on:()=>{S.mw.wake=1;snd('rock',{v:1,r:.5});snd('creak',{v:1,r:.4});punch(3,10);buzz(500,.8,.6)},each:(k,n)=>{if(n===54){sfx('boom');punch(5,20)}if(n%6===0&&n<70)puff(x+R(60,300),F-R(0,90),2,['#8a6a6a','#3a2028'],3,{vy:-1})}},
 {d:60,talk:1,cam:[x+20,F-150,1.7],to:[x+20,F-154,1.9],on:()=>say([['kr','…It moved. Did you see? He moved his finger.'],['is','…He used to do that when he was dreaming.'],['no','Of course he moved. He is somebody’s, too.']])},
 {d:56,keep:1,cam:[x-20,F-150,1.1],to:[x-20,F-170,.9],each:(k,n)=>{S.fade=k}}
 ],()=>{back5();if(m.c===1)chapter(sv.bram?3:2)})}
// ---- drawing. everybody at the table is a real person from this town with the colour gone out of them
const SEATS=[[-226,0,'#6b8f8a','#c98a5a',1],[-140,1,'#8a7a6a','#b05a5a',.96],[-54,2,'#5f7a94','#c9a24a',1.04],[34,0,'#7a6a86','#7fae8a',.72],[116,1,'#8c8a6a','#a05a7a',1]];
const CLOTH='#d9d2c2';
function tableArt(g,o){const {P,L,Q,E}=K;for(const x of [-250,-90,70,196])L(g,'#4a3426',[[x,-4],[x,-48]],9,8);P(g,CLOTH,[[-292,-56],[232,-56],[238,-26],[214,-19],[190,-27],[160,-18],[120,-26],[84,-17],[40,-26],[-6,-18],[-48,-27],[-96,-17],[-140,-26],[-190,-18],[-236,-27],[-272,-19],[-298,-27]]);P(g,'#a8a092',[[-292,-56],[-270,-56],[-276,-20],[-298,-27]]);P(g,'#f4eddc',[[-296,-62],[236,-62],[234,-54],[-294,-54]]);
 if(o==='sit'){for(const x of [-262,-196,-110,-24,62,144])P(g,'#0b0810',[[x-4,-44],[x+5,-46],[x+3,-30],[x,-22],[x-3,-32]]);for(const [x] of SEATS){P(g,'#b9b2a4',[[x+14,-62],[x+42,-62],[x+38,-67],[x+18,-67]]);cup5(g,x+2,-62)}P(g,'#b9b2a4',[[-300+20,-62],[-300+50,-62],[-300+46,-67],[-300+24,-67]]);cup5(g,-296+14,-62);P(g,'#fff8e6',[[-262,-62],[-238,-62],[-241,-78],[-259,-78]]);Q(g,'#c4182e',2,[[-257,-70],[-243,-70]]);for(const [x,h] of [[-92,20],[80,15],[-184,13]]){L(g,'#efe6d2',[[x,-62],[x,-62-h]],6,5)}P(g,'#7a4a36',[[-14,-62],[22,-62],[17,-76],[-8,-77]]);P(g,'#4a2a20',[[-14,-62],[-6,-62],[-4,-76],[-8,-77]])}
 else for(let i=0;i<19;i++){const x=-276+i*27.6,h=10+(i*7%5)*2.6;L(g,'#efe6d2',[[x,-62],[x,-62-h]],5.4,4.4)}}
function cup5(g,x,y){const {P,E,Q}=K;P(g,'#e9e2d2',[[x-7,y-11],[x+7,y-11],[x+5,y],[x-5,y]]);P(g,'#b3ab9a',[[x-7,y-11],[x-3,y-11],[x-2,y],[x-5,y]]);E(g,'#0b0810',x,y-11,7,2.2);Q(g,'#0b0810',1.6,[[x-5,y-10],[x-5.4,y-5]])}
const chair5=g=>{const {L,P}=K;L(g,'#3a2a20',[[-14,0],[-13,-34]],5,5);L(g,'#3a2a20',[[14,0],[13,-34]],5,5);P(g,'#5e4330',[[-18,-34],[18,-34],[16,-40],[-16,-40]]);L(g,'#4a3426',[[-14,-38],[-16,-86]],5,5);L(g,'#4a3426',[[14,-38],[16,-86]],5,5);P(g,'#5e4330',[[-19,-86],[19,-86],[17,-72],[-17,-72]])};
function supDraw(vis,L,sx,sy,z){const m=S.sv.ms,F=SUP.f,X=SUP.tx;if(!vis(X,F,520)||S.reg!==0)return;const cleared=m&&m.nell==='true'&&(m.c>1||m.s>2)&&!S.seq,gone=m&&(m.c>1||m.s>2)&&!S.seq,U=S.sup||{},t=S.t;const dim=[];
 // the empty chair they kept for him
 const put=(id,fn,r,x,y,fl=1)=>{ctx.save();ctx.translate(x,y);ctx.scale(fl,1);ctx.drawImage(pchip(id+S.reg,fn,r),-r,-r*1.36,r*2,r*2);ctx.restore()};
 if(!cleared){put('chair5',chair5,60,X-300,F+3);for(const [x] of SEATS)put('chair5',chair5,60,X+x,F+3)}
 if(!gone)for(const [x,r,c,a,s] of SEATS){const j=U.shake?Math.sin(t*1.3+x)*1.6:0,i=((t+x)/46|0)&1,h=S.ar?9:0;ctx.save();ctx.filter='saturate(.28) brightness(.86)';put('dr'+r+c+i,g=>{PF.person(g,{r,c,a,s,j:''},'sit',i,'h');const {Q}=K;for(const k of [-1,1])Q(g,'#0b0810',2.2,[[k*5.5+2,-64*s],[k*6+2,-52*s],[k*5+2,-44*s]])},84,X+x+j,F-26+h);ctx.restore()}
 ctx.save();ctx.translate(X+(U.shake?Math.sin(t*1.7)*1.4:0),F+3);const r=330;ctx.drawImage(pchip('tab5'+(cleared?'c':'s')+S.reg,g=>tableArt(g,cleared?'c':'sit'),r),-r,-r*1.36,r*2,r*2);ctx.restore();
 // candle flames
 const fl=cleared?Array.from({length:19},(_,i)=>[-276+i*27.6,-62-10-(i*7%5)*2.6]):[[-92,-82],[80,-77],[-184,-75]];for(const [x,y] of fl){const w=Math.sin(t*.21+x)*1.1-(S.wind||0)*.5;ctx.fillStyle='#ff9a3a';ctx.beginPath();ctx.moveTo(X+x-3,F+y+2);ctx.quadraticCurveTo(X+x-3.4,F+y-4,X+x+w*1.5,F+y-11);ctx.quadraticCurveTo(X+x+3.4,F+y-4,X+x+3,F+y+2);ctx.fill();ctx.fillStyle='#fff3c0';ctx.beginPath();ctx.ellipse(X+x,F+y-2,1.5,3.2,0,0,TAU);ctx.fill();if(!cleared)L.push([sx(X+x),sy(F+y-6),210*z*.7,'#ffb466',.8+.1*Math.sin(t*.3+x)])}
 if(cleared)for(const x of [-220,-80,60,190])L.push([sx(X+x),sy(F-80),210*z*.7,'#ffb866',1]);
 // the names they never got to say, standing up out of the cups
 if(U.rise>0)for(const [i,[x]] of SEATS.entries()){const h=U.rise*(i===2?150:96);ctx.fillStyle='#0b0810';ctx.beginPath();ctx.moveTo(X+x-8,F-72);for(let k=0;k<=8;k++){const u=k/8;ctx.lineTo(X+x-8*(1-u*.4)-Math.sin(u*5+t*.13+i)*7*u,F-72-h*u)}for(let k=8;k>=0;k--){const u=k/8;ctx.lineTo(X+x+8*(1-u*.4)+Math.sin(u*4+t*.11+i)*7*u,F-72-h*u)}ctx.fill();ctx.fillStyle='#d81f3c';for(const s of [-1,1]){ctx.beginPath();ctx.arc(X+x+s*3.6-Math.sin(5+t*.13+i)*5*U.rise,F-72-h*.93,1.8*U.rise,0,TAU);ctx.fill()}}
 // Nell
 const sit=!cleared&&!U.up&&!S.ar&&!(S.seq&&m&&m.nell),nx=SUP.nell,face=S.p.x<nx?-1:1,ph=S.ar?'cower':sit?'sit':'idle',i=(t/30|0)&1;if(sit)put('chair5',chair5,60,nx,F+3);put('nell'+ph+i,g=>{PF.person(g,{r:0,c:'#9a5a52',a:'#e8b7a0',s:.98,j:''},ph,i,ph==='cower'?'s':'o');K.P(g,'#efe6d8',[[-9,-30],[9,-30],[11,-12],[-11,-12]])},84,nx,sit?F-26:F+3,face);if(ph==='cower'&&!S.seq&&t%260<120){}}
// the four of them, and what they are feeding
function mwDraw(L,sx,sy,z){const w=S.mw;if(!w)return;w.t++;const t=w.t,x=MW.x,F=MW.f;w.k+=((w.wake?1:0)-w.k)*.03;const {P}=K,jerk=w.wake&&w.k>.75?Math.sin(t*.5)*1.2:0;
 ctx.save();ctx.translate(x+190,F+4);const tip=-.10*w.k*1+jerk*.004;ctx.rotate(tip);ctx.drawImage(objSprite('finger5',g=>{P(g,'#6b4a4c',[[210,6],[206,-116],[120,-140],[20,-134],[-76,-110],[-126,-66],[-138,-28],[-120,6]]);P(g,'#8f6a68',[[204,-112],[120,-138],[20,-132],[-76,-108],[-122,-66],[-40,-82],[60,-96],[204,-84]]);P(g,'#e2d3c0',[[-134,-30],[-124,-66],[-84,-98],[-40,-92],[-52,-48],[-96,-22]]);P(g,'#b8a693',[[-134,-30],[-96,-22],[-52,-48],[-60,-36],[-98,-10],[-130,-14]]);const {Q}=K;Q(g,'#4a2f34',5,[[70,-132],[84,-90],[76,-40]]);Q(g,'#4a2f34',4,[[92,-134],[104,-94],[98,-50]]);Q(g,'#4a2f34',3.4,[[-20,-118],[-8,-92]]);Q(g,'#0b0810',6,[[-60,-20],[0,-34],[60,-22],[140,-36],[206,-24]]);Q(g,'#0b0810',4,[[20,-32],[50,-70],[110,-82]])},260),-260,-260*1.36,520,520);ctx.restore();
 const pos={issa:-330,none:-190,kerr:-60,vey:80};for(const id of ['issa','kerr','vey','none']){if(w.only&&(id==='kerr'||id==='vey'||w.one&&id==='issa'))continue;const q=K.GANG.findIndex(g=>g.id===id),G=K.GANG[q],bob=Math.sin(t*.035+q*1.9);ctx.save();ctx.translate(x+pos[id],F+3);ctx.scale(id==='none'&&!w.pour?1:1,1+bob*.008);ctx.rotate(id==='vey'?Math.sin(t*.16)*.02:0);ctx.drawImage(objSprite('g5'+id,c=>G.p(c,0),230),-230,-230*1.36,460,460);ctx.restore()}
 if(w.pour){ctx.fillStyle='#0b0810';ctx.beginPath();const X0=x-300,Y0=F-120;ctx.moveTo(X0,Y0);ctx.bezierCurveTo(X0+80,Y0-20,X0+110,F-20,X0+120,F-2);ctx.lineTo(X0+142,F-2);ctx.bezierCurveTo(X0+130,F-30,X0+96,Y0-34,X0,Y0-10);ctx.fill();if(t%2)puff(X0+130,F-4,2,'#0b0810',2.5,{vy:-2})}
 {const g=Math.min(1,(w.pour||w.wet?(w.wet=(w.wet||0)+.011):0));if(g>0){ctx.fillStyle='#0b0810';ctx.beginPath();ctx.ellipse(x-170+g*150,F+2,20+g*190,5+g*3,0,0,TAU);ctx.fill();ctx.strokeStyle='#c4182e';ctx.lineWidth=2;ctx.globalAlpha=.7;ctx.beginPath();ctx.ellipse(x-170+g*150,F+1,14+g*170,3+g*2,0,.3,2.6);ctx.stroke();ctx.globalAlpha=1}}
 L.push([sx(x-120),sy(F-160),460*z*.7,'#ff9a70',.9]);L.push([sx(x+180),sy(F-90),340*z*.7,'#ff6a6a',.7]);L.push([sx(x-190),sy(F-190),190*z*.7,'#ffe9d0',.8])}
// ---- a guest: what came when they were called. the face is the photograph they kept of him
function guestPose(g,m,i,n){const {P,L,E,Q,inkhand}=K,p=i/n*Math.PI*2,s=Math.sin(p),wk=m==='walk'?1:0,T5=m==='tell'?(i+1)/n:0,K5=m==='hit'?[1,.95,.6,.2][i]:0,B='#0b0810',bob=m==='idle'?s*1.6:-Math.abs(s)*3*wk,ln=-.16*T5+.34*K5;
 for(const d of [-1,1]){const k=wk*s*d*17,l=wk*Math.max(0,Math.cos(p)*d)*8;L(g,d<0?'#050308':B,[[d*6,-50+bob],[d*7+k*.6+4,-26-l],[d*7+k,-3-l]],11,6);P(g,'#241a26',[[d*7+k-6,-l],[d*7+k+13,-l],[d*7+k+9,-7-l],[d*7+k-5,-8-l]])}
 g.save();g.translate(0,-50+bob);g.rotate(ln);
 const arm=(x,a,b,c,k)=>{const ex=x+Math.sin(a)*30,ey=-38+Math.cos(a)*30,hx=ex+Math.sin(b)*34,hy=ey+Math.cos(b)*34;L(g,c,[[x,-38],[ex,ey],[hx,hy]],10,6);inkhand(g,hx,hy,-b,k)};
 arm(-10,-.35-s*.3*wk-T5*1.2,-.1-T5*1.6,'#050308',.62);
 P(g,'#2c2431',[[-16,-46],[14,-47],[19,-20],[17,14],[4,8],[-2,18],[-9,8],[-18,14],[-17,-14]]);P(g,'#4a3d50',[[2,-46],[14,-47],[19,-20],[17,14],[8,9],[9,-18]]);P(g,'#d9d2c2',[[-3,-46],[7,-46],[3,-22]]);P(g,'#c4182e',[[0,-43],[5,-43],[4,-24],[2,-20],[0,-25]]);Q(g,'#0b0810',2,[[-8,8],[-10,24]]);Q(g,'#0b0810',2,[[10,8],[11,20]]);
 L(g,B,[[1,-46],[2,-56]],8,7);
 g.save();g.translate(3,-76);g.rotate(.06*s-.16*T5+.12*K5);P(g,'#8a6426',[[-21,-25],[21,-25],[21,25],[-21,25]]);P(g,'#d9ab4e',[[-21,-25],[21,-25],[17,-20],[-17,-20],[-17,20],[-21,25]]);P(g,'#d8c39a',[[-16,-20],[16,-20],[16,20],[-16,20]]);P(g,'#a98f66',[[-12,20],[-9,8],[9,8],[12,20]]);E(g,'#efdfb8',0,-3,9.4,11.5);P(g,'#5a4630',[[-10,-6],[-9,-15],[0,-18],[9,-15],[10,-6],[4,-12],[-5,-12]]);
 const red=T5>0||K5>0;for(const d of [-1,1]){E(g,red?'#e8293f':'#2a1c18',d*3.8+1,-4,red?2.2:1.5,red?2.6:1.9);Q(g,B,1.6,[[d*3.8+1,-2],[d*4+1,6+Math.abs(s)*4],[d*3.6+1,13]])}
 if(red){P(g,B,[[-6,2],[8,2],[6,4+T5*8+K5*9],[1,6+T5*10+K5*11],[-4,4+T5*8+K5*9]]);for(let k=0;k<4;k++)P(g,'#efe6d2',[[-5+k*3.3,2],[-2.4+k*3.3,2],[-3.6+k*3.3,6]])}else Q(g,'#5a3a30',1.6,[[-3,2.4],[1,5,5,2.4]]);
 Q(g,'#fff6e0',1.2,[[-13,-17],[-4,-6]]);Q(g,'#0b0810',1.3,[[16,-20],[6,-10],[9,-6]]);g.restore();
 arm(12,.4+s*.3*wk-T5*2.5+K5*1.5,.15-T5*2.3+K5*1.6,B,.8);g.restore()}
// ---- on the screen
function cardDraw(){const c=S.card5;if(!c)return;const q=CHAPS[c.n],t=c.t,a=clamp(Math.min(t/22,(250-t)/34),0,1),e=u=>1-Math.pow(1-clamp(u,0,1),3);ctx.fillStyle=`rgba(5,3,8,${t<200?1:a})`;ctx.fillRect(0,0,W,H);ctx.save();ctx.globalAlpha=a;
 const k=e((t-14)/120);ctx.lineCap='round';for(const [col,w,o] of [['#5a0f1c',7,2],['#d8243c',3.6,0]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();for(let i=0;i<=80*k;i++){const u=i/80,x=W*.5+(u-.5)*760,y=H*.62+Math.sin(u*9+t*.02)*9*(1-Math.abs(u-.5)*1.2)+(u>.44&&u<.56?Math.sin((u-.44)/.12*TAU)*26:0);i?ctx.lineTo(x,y+o):ctx.moveTo(x,y+o)}ctx.stroke()}
 ctx.globalAlpha=a*clamp((t-24)/26,0,1);text(q[0],W/2,H*.36,20,'#d8a08a','center',SF,'600');ctx.globalAlpha=a*clamp((t-34)/30,0,1);text(q[1],W/2,H*.49-(1-e((t-34)/50))*14,78,'#fff3dc','center',SF,'700');ctx.globalAlpha=a*clamp((t-90)/34,0,1);if(q[2])text(q[2],W/2,H*.71,21,'#b9adbf','center',SF,'italic 500');ctx.restore()}
function goalDraw(sx,sy){const g=goal(),q=S.gl;if(q&&S.title&&q.t>=0){q.t=Math.min(q.t,1);return}if(!g||!g[0]||!q||q.t<0||S.seq||S.mode||S.talk||S.in||S.ar||S.lair||S.pan||S.bs&&S.bs.on)return;const p=S.p,a=clamp(Math.min(q.t/26,(520-q.t)/50),0,1),x=40,y=S.sv.gad.length?186:134;ctx.save();ctx.globalAlpha=a;ctx.shadowColor='#000';ctx.shadowBlur=10;const P=g[2]&&g[2]();
 ctx.save();ctx.translate(x+10,y);if(P){const d=Math.atan2(P[1]-p.y,P[0]-p.x);ctx.rotate(Math.hypot(P[0]-p.x,P[1]-p.y)<260?Math.PI/2:d);poly(ctx,[[13,0],[-7,-9],[-3,0],[-7,9]],'#e8293f')}else{ctx.fillStyle='#e8293f';ctx.beginPath();ctx.arc(0,0,6,0,TAU);ctx.fill()}ctx.restore();
 text(g[0],x+34,y-1,23,'#fff3dc','left',SF,'700');if(g[1])text(g[1],x+34,y+23,15,'#d8cbb8','left',SF,'italic 500');ctx.restore()}
function goalMap(mx,my){const g=goal(),P=g&&g[2]&&g[2]();if(!P)return;for(const [X,Y] of g[3]||[]){const x=mx(X),y=my(Y);ctx.lineWidth=3;ctx.strokeStyle='#d8243c';ctx.beginPath();ctx.moveTo(x-6,y-12);ctx.lineTo(x+6,y);ctx.moveTo(x+6,y-12);ctx.lineTo(x-6,y);ctx.stroke()}const x=mx(P[0]),y=my(P[1]),r=13+Math.sin(S.t*.1)*3;ctx.lineWidth=3.4;ctx.strokeStyle='#d8243c';ctx.beginPath();ctx.arc(x,y-6,r,0,TAU);ctx.stroke();poly(ctx,[[x-7,y-34-r*.3],[x+7,y-34-r*.3],[x,y-22]],'#d8243c')}
