// ================= Nettle =================
// she is somewhere else every time. she knows things nobody told her. she has never once been seen arriving
FOLK.push({id:'nettle',k:'w',r:6,n:'Nettle',c:'#bfe8f4',X:1,Y:1,when:()=>S.ntv>.2,q:[[['w','You’re late.'],['y','For what?'],['w','I don’t know. I only know that you are.'],['y','…Have we met?'],['w','You have. I haven’t yet. I’m Nettle.']],[['w','Still here. Sort of.']]]});
NAMES.w=['Nettle','#bfe8f4'];quit5.nettle='I’ll see you before you see me.';
CHB.push(['Left Horn','Things thrown at you slow down when they get close'],['Two Pockets','Fall again, and the old ink joins the new pile'],['Snow in a Jar','Everything near you moves a little slower']);
const nt=()=>S.sv.nt||(S.sv.nt={at:0,q:0,n:0,seen:{}}),nettle=FOLK[FOLK.length-1];
const NQ=[
 {n:'Is it all the same lady?',w:'Sit under five different branches. Tell Nettle if it smells the same.',c:()=>[S.sv.rests.length,5],
  ask:[['w','There’s a lady in the branches. I want to know if she’s the same one in all of them.'],['y','How would I find that out?'],['w','Sit under five. Then tell me if it smells the same.'],['y','…It’d be a coat. It smells like her coat.'],['w','Don’t tell me NOW. Do it properly.']],
  mid:[['w','That isn’t five. I’d have heard five.']],
  fin:[['y','Same one. All five.'],['w','Oh, good. I was worried there were lots of her, and they were all on their own.'],['y','…No. Just the one. She gets about.'],['w','Like me. Here. It fell off. I’ve got another.']],give:()=>{charm5('Left Horn')}},
 {n:'Three quiet rooms',w:'Beat three of the people who were sewn in.',c:()=>[beat(),3],
  ask:[['w','There are people sewn into the walls. I can hear them being brave.'],['y','How many?'],['w','Too many. It keeps me asleep.'],['y','Don’t you mean awake?'],['w','No.'],['w','Do three. You don’t have to be nice about it. Just let them stop.']],
  mid:[['w','They’re still going. The big one keeps saying “halt”.']],
  fin:[['w','It’s quieter. Did they say anything?'],['y','Mostly they asked if they’d done alright.'],['w','What did you say?'],['y','I said yes.'],['w','Was it true?'],['y','I think so.']],give:()=>bud(3,'Nettle had them in her pocket. She doesn’t know why')},
 {n:'Is he cold?',w:'Sit and look at five of the big things. Tell Nettle if he’s cold.',c:()=>[S.sv.vw.length,5],
  ask:[['w','Somebody big lives under everything. Will you check if he’s cold?'],['y','How do you check a thing like that?'],['w','Sit down. Look at him. Five different bits. You’ll know.']],
  mid:[['w','You haven’t looked at enough of him. It’s rude to guess.']],
  fin:[['y','I don’t think he’s cold. He’s just very still.'],['w','He’s pretending. He does that when he’s frightened.'],['y','What’s somebody that size got to be frightened of?'],['w','Being woken up.']],give:()=>{S.sv.max++;S.p.hp=S.sv.max;note('Thread spool','One more stitch of health')}},
 {n:'Six bits of a lady',w:'Find six of Violet’s petals.',c:()=>[cnt('petal'),6],
  ask:[['w','The lady dropped six flowers. Well, more than six. She’d like you to have them, but she’s shy about saying.'],['y','She was never shy in her life.'],['w','People get shy after.']],
  mid:[['w','She says you walked right past one.'],['y','Course she does.']],
  fin:[['w','You found them. She’s pleased. She’s doing the thing with her hands.'],['y','…What thing?'],['w','Like this. Like she’s pulling a thread tight.'],['y','Yeah. That’s her. That’s— yeah.'],['w','You can have this. You need somewhere to put things.']],give:()=>{S.sv.slots++;note('Charm pocket','You can wear one more charm')}},
 {n:'A thing that’s hers',w:'Bring Nettle 1000 ink, for a coat of her own.',c:()=>[Math.min(1000,S.sv.ink),1000],
  ask:[['w','Can I have something? I’ve never had a thing.'],['y','What sort of thing?'],['w','A coat. This one’s borrowed. I don’t know who from.'],['y','How much is a coat down here?'],['w','A thousand. I asked. The lady with the needles said a thousand and then she cried, so it might be less.']],
  mid:[['w','It’s alright. I’m used to this one.']],
  fin:[['y','There you go. A thousand. Get a warm one.'],['w','It’s MINE?'],['y','It’s yours.'],['w','What do I do when it’s over? With a thing that’s mine?'],['y','When what’s over?'],['w','…Nothing. You have the old one. Somebody should.']],give:()=>{S.sv.ink-=1000;nt().coat=1;if(!S.sv.fits.includes('nettle'))S.sv.fits.push('nettle');note('The borrowed coat','New outfit. Nobody knows who from');S.note.long=1}}];
QU.nettle={get n(){return NQ[Math.min(4,nt().q)].n},get w(){return NQ[Math.min(4,nt().q)].w},get ask(){return NQ[Math.min(4,nt().q)].ask},get mid(){return NQ[Math.min(4,nt().q)].mid},get fin(){return NQ[Math.min(4,nt().q)].fin},c:()=>NQ[Math.min(4,nt().q)].c(),give:()=>{NQ[nt().q].give();nt().q++;S.sv.q.nettle=nt().q>4?2:0;nt().go=1}};
const charm5=c=>{if(!S.sv.ch.includes(c))S.sv.ch.push(c);if(S.sv.eq.length<S.sv.slots&&!S.sv.eq.includes(c))S.sv.eq.push(c);note(c,CHX(c)[1]);S.note.long=1};
// what she knows, and could not know
const KN=[
 ['xm',s=>s.fit==='xmas',()=>[['w','Nice hat.'],['y','It was a present.'],['w','I know. I forgot to put my name on it.']]],
 ['d1',s=>s.deaths>0,()=>[['w','You came apart the other day. Red bits everywhere.'],['y','You were watching?'],['w','No. I was asleep.']]],
 ['bk',s=>s.bram==='kill',()=>[['w','Bram’s shovel is cold.'],['y','…Yeah.'],['w','I’m not cross. I thought you’d want to know that somebody noticed.']]],
 ['bs',s=>s.bram==='spare',()=>[['w','Bram bought milk. He hasn’t bought milk in seven years.'],['y','How do you know that?'],['w','It’s loud when somebody stops being sad. Like when a fridge goes off.']]],
 ['nt',s=>s.ms&&s.ms.nell==='true',()=>[['w','You told Nell the truth. It made a noise like a plate.'],['y','You weren’t there.'],['w','No. She keeps the pieces, you know. She’s gluing it.']]],
 ['ns',s=>s.ms&&s.ms.nell==='son',()=>[['w','You let Nell have him for one more night.'],['y','It seemed kinder.'],['w','It was. It’s only that she’ll ask you again.']]],
 ['m1',s=>beat()>0,s=>{const k=MBN.filter(k=>s.mb[k]).pop();return [['w',MB[k].n.replace(/,.*/,'')+' has gone quiet.'],['y','You could hear that from here?'],['w','I could hear it from before.']]}],
 ['b3',s=>(s.sat5||0)>4,()=>[['w','She hums. The lady in the branches.'],['y','I know. Her name’s Violet.'],['w','She told me. She told me yours, too. She says it differently from everyone else.']]],
 ['d9',s=>s.deaths>=10,s=>[['w',s.deaths+' times, now. Do you keep count?'],['y','I try not to.'],['w','That’s alright. I’ve got it.']]],
 ['ik',s=>s.ink>1200,()=>[['w','Your pockets are loud.'],['y','I’m saving up.'],['w','For after? People always save up for after.']]],
 ['mw',s=>(s.rg||[]).includes(10),()=>[['w','It’s warm in the Marrow because he’s breathing. Did you put your hand on the wall?'],['y','No. I had a feeling I shouldn’t.'],['w','It’s alright. He thought you were a moth.']]],
 ['al',s=>beat()>=MBN.length&&!(s.mb||{}).under,()=>[['w','There’s one more. In The Quiet. He thinks nobody knows he’s there.'],['y','Do you know who he is?'],['w','No. That’s the saddest thing about him.']]],
 ['un',s=>(s.mb||{}).under,()=>[['w','You can do what he does now. Go on, then.'],['y','You’d still see me.'],['w','Well, YES.']]],
 ['g1',s=>1,()=>[['w','Do you dream?'],['y','Not if I can help it.'],['w','Lucky. I’ve never done anything else.']]],
 ['g2',s=>1,()=>[['w','Somebody’s about to ask you how you are.'],['y','…Who?'],['w','Me. How are you?'],['y','I’m alright, Nettle.'],['w','You say that every time.'],['y','We’ve talked about four times.'],['w','Have we? Only four?']]],
 ['g3',s=>1,()=>[['w','I was stood here for a hundred years, and then you walked in, and it was only a minute.']]],
 ['g4',s=>nt().q>2,()=>[['w','When he rolls over, I’ll be somewhere else. Or I won’t be.'],['y','Who rolls over?'],['w','Never mind. Do you want to see what’s in the suitcase?']]]];
ASK.nettle=[
 ['what','What are you, exactly?',0,[['y','What are you? If that’s not rude.'],['w','Short.'],['y','Nettle.'],['w','I don’t know. It got dark and I was here. What are you?'],['y','…Fair enough.']]],
 ['horn','Are those real?',0,[['y','Are the horns real?'],['w','Are you?'],['y','Mostly.'],['w','Same, then.']]],
 ['move','How do you get around?',0,[['y','I’ve seen you at opposite ends of this place in one afternoon.'],['w','I don’t go anywhere. I think of somewhere, and then I’ve been there for ages.']]],
 ['know','How do you know all this?','what',[['y','How do you know the things you know?'],['w','Somebody tells me. He talks in his sleep.'],['y','Who does?'],['w','You’re stood on him.']]],
 ['case','Where do you find this stuff?',()=>nt().sh,[['y','Where does all this come from?'],['w','People put things down and don’t come back. I’m only looking after it.'],['y','And charging for it.'],['w','They might want the money.']]],
 ['wake','What happens when he wakes up?','know',[['y','What happens if he wakes up?'],['w','You’d get to go home, I think. Everybody would.'],['y','And you?'],['w','I’d rather not say. You’ll only be nice about it.']]]];
// under the counter. it comes out from the fourth chapter on, it costs a stupid amount, and she won't say where any of it is from
const under5=()=>{const m=S.sv.ms;return !!m&&(m.c>=4||S.sv.fin||S.sv.stay)};
const wear5=(k,c,d)=>({fit:k,n:P5Rig.FITS[k].name,d,c:()=>c,ok:()=>under5()&&!S.sv.fits.includes(k),go:()=>{S.sv.fits.push(k);note(P5Rig.FITS[k].name,'New outfit. Change at any branch');S.note.long=1}}),
 DSN5={n_scarves:['cloth',1.3],n_wool:['bell',1.4],n_snow:['ld_snow',1],n_lake:['glass',.8],n_ski:['ld_snow',1.4],n_walk:['whip',1.1],n_sword:['swing',1.5],n_crow:['cloth',1.7]},dashSnd5=()=>{const q=DSN5[S.sv.fit];if(q&&!(N5.on&&S.p.b.cw&&S.p.b.cw.neck!==1))snd(q[0],{v:.55,r:q[1]})};
ITEMS.nettle=[
 {n:'The Bit of Moon',d:'Weapon. Throws itself at the end of a combo, hangs there cutting, then comes home.',c:()=>9000,ok:()=>under5()&&!S.sv.buy.moon,go:()=>{S.sv.buy.moon=1}},
 {n:'The Long Icicle',d:'Weapon. Four hits freeze them. The next one breaks them.',c:()=>8000,ok:()=>under5()&&!S.sv.buy.icicle,go:()=>{S.sv.buy.icicle=1}},
 {n:'Somebody’s Umbrella',d:'Weapon. Opens at the end of a combo. Sends people back, and whatever they threw.',c:()=>8500,ok:()=>under5()&&!S.sv.buy.brolly,go:()=>{S.sv.buy.brolly=1}},
 {n:'The Goat’s Other Horn',d:'Weapon. Hold attack, let go, and go straight through everybody.',c:()=>10000,ok:()=>under5()&&!S.sv.buy.hornw,go:()=>{S.sv.buy.hornw=1}},
 {n:'A Whole Winter',d:'Weapon. Slow and huge. Ice runs along the ground at the end of a combo.',c:()=>16000,ok:()=>under5()&&!S.sv.buy.winter,go:()=>{S.sv.buy.winter=1}},
 wear5('n_scarves',4000,'Outfit. She made it. She says finding them was the hard part.'),
 wear5('n_wool',3500,'Outfit. She made it. Don’t ask her whose.'),
 wear5('n_snow',7000,'Outfit. She made it. It shouldn’t hold together.'),
 wear5('n_crow',6000,'Outfit. She made it. Feathers where the scarf goes.'),
 wear5('n_walk',5000,'Outfit. She found it. It was walking.'),
 wear5('n_lake',5500,'Outfit. She found it. Some of the lake came too.'),
 wear5('n_ski',4500,'Outfit. She found it. Halfway up something.'),
 wear5('n_sword',9000,'Outfit. She found it. The sword wouldn’t stay behind.'),
 {n:'Nettle’s Way of Walking',d:'Down twice leaves some snow. Down twice again and you’re back there. Anybody near it freezes.',c:()=>12000,ok:()=>under5()&&!S.sv.buy.snow,go:()=>{S.sv.buy.snow=1}},
 {n:'A Very Small Cloud',d:'One more jump, after the second one. It’s only a small cloud.',c:()=>11000,ok:()=>under5()&&!S.sv.buy.cloud,go:()=>{S.sv.buy.cloud=1}},
 {n:'Shoes With No Feet In',d:'One more dash in the air. Somebody is still using them a bit.',c:()=>14000,ok:()=>under5()&&!S.sv.buy.shoe,go:()=>{S.sv.buy.shoe=1}},
 {n:'Upside Down Snow',d:'Hold up against a ceiling and run along it, for about three seconds.',c:()=>13000,ok:()=>under5()&&!S.sv.buy.ceil,go:()=>{S.sv.buy.ceil=1}},
 {n:'More Scarf Than There Was',d:'The scarf reaches a lot further. Don’t measure it.',c:()=>10000,ok:()=>under5()&&!S.sv.buy.scarf,go:()=>{S.sv.buy.scarf=1}},
 {n:'Next Tuesday',d:'Once per rest, the hit that would kill you hasn’t happened yet.',c:()=>15000,ok:()=>under5()&&!S.sv.buy.tue,go:()=>{S.sv.buy.tue=1}},
 {n:'Somebody Else’s Shadow',d:'When you’re nearly dead it gets up and helps. It won’t say whose.',c:()=>9000,ok:()=>under5()&&!S.sv.buy.shad,go:()=>{S.sv.buy.shad=1}},
 {n:'A Tooth That Isn’t Hers',d:'Hitting people heals you a bit. You can carry three stitches less. She’ll take it back any time.',c:()=>S.sv.buy.tooth?0:12000,ok:()=>under5()&&!S.sv.tth,go:()=>{S.sv.buy.tooth=1;S.sv.tth=1;S.p.hp=Math.min(S.p.hp,HM())}},
 {n:'Give the tooth back',d:'You get your three stitches back. She keeps it for you.',c:()=>0,ok:()=>!!S.sv.tth,go:()=>{S.sv.tth=0}},
 {n:'A Bell Like Hers',d:'Goes on the end of your scarf. It rings when you run. That’s all it does.',c:()=>S.sv.buy.bell?0:3000,ok:()=>under5()&&!S.sv.bl5,go:()=>{S.sv.buy.bell=1;S.sv.bl5=1}},
 {n:'Take the bell off',d:'She looks at you like she knew you would.',c:()=>0,ok:()=>!!S.sv.bl5,go:()=>{S.sv.bl5=0}},
 {n:'Goat Horns',d:'For you. She says they look bad on you. She says it twice.',c:()=>S.sv.buy.horns?0:6000,ok:()=>under5()&&!S.sv.hn5,go:()=>{S.sv.buy.horns=1;S.sv.hn5=1}},
 {n:'Take the horns off',d:'“Good.”',c:()=>0,ok:()=>!!S.sv.hn5,go:()=>{S.sv.hn5=0}},
 {n:'Snow in a Jar',d:'Charm. Everything near you moves a little slower.',c:()=>1800,ok:()=>!S.sv.ch.includes('Snow in a Jar'),go:()=>charm5('Snow in a Jar')},
 {n:'Two Pockets',d:'Charm. Fall again, and the old ink joins the new pile.',c:()=>1500,ok:()=>!S.sv.ch.includes('Two Pockets'),go:()=>charm5('Two Pockets')},
 {n:'The names on the doors',d:'Marks every room that was sewn shut, anywhere you have a map.',c:()=>1200,ok:()=>!S.sv.buy.doors,go:()=>{S.sv.buy.doors=1}},
 {n:'A bell for a goat',d:'She wears it. You can always find her on the map. She isn’t happy about it.',c:()=>700,ok:()=>!S.sv.buy.goat,go:()=>{S.sv.buy.goat=1}},
 {n:'Two old needles',d:'Stitch would know what to do with these.',c:()=>900,ok:()=>(S.sv.buy.ndl||0)<3,go:()=>{S.sv.buy.ndl=(S.sv.buy.ndl||0)+1;S.sv.nd+=2}},
 {n:'Somebody’s heartbeat',d:'One more stitch of health. It’s still warm.',c:()=>(S.sv.buy.hb||0)?4200:2800,ok:()=>(S.sv.buy.hb||0)<2,go:()=>{S.sv.buy.hb=(S.sv.buy.hb||0)+1;S.sv.max++;S.p.hp=S.sv.max}},
 {n:'A pocket with no coat',d:'Wear one more charm at once.',c:()=>3500,ok:()=>!S.sv.buy.sl2,go:()=>{S.sv.buy.sl2=1;S.sv.slots++}}];
const NSP=W5.NETT;
function nettleMove(r,near){const n=nt();let L=NSP.map((q,i)=>i).filter(i=>i!==n.at&&Math.hypot(NSP[i][0]-S.p.x,NSP[i][1]-S.p.y)>520);if(near)L.sort((a,b)=>Math.hypot(NSP[a][0]-S.p.x,NSP[a][1]-S.p.y)-Math.hypot(NSP[b][0]-S.p.x,NSP[b][1]-S.p.y));else{const k=L.filter(i=>NSP[i][2]===r);if(k.length&&Math.random()<.6)L=k}n.at=near?L[0]:L[Math.random()*L.length|0];n.new=1;n.go=0}
function nettleTick(){const sv=S.sv,p=S.p;if(!sv.rests)sv.rests=[];const n=nt(),BF=before5(),q=BF||NSP[n.at]||NSP[0],btn=sv.ms&&(sv.ms.c>5||sv.ms.c===5&&sv.ms.s>=2);nettle.X=q[0];nettle.Y=q[1];const d=Math.hypot(q[0]-p.x,q[1]-p.y),in5=(BF||sv.rests.length>=2||sv.ms&&sv.ms.c===5)&&!S.lair&&!gone9(),hid=!in5||!btn&&threat(q[0],q[1],420)||S.dead;
 const v0=S.ntv||0;S.ntv=clamp(v0+(hid?-.03:.03),0,1);if(d<700&&(v0>.5)!==(S.ntv>.5)){for(let i=0;i<26;i++)puff(q[0]+R(-24,24),q[1]-R(0,110),1,['#fff','#dff4ff'],2,{g:0});snd('chimes',{v:.35,r:1.7,x:q[0],y:q[1]})}
 if(!hid&&d<1300&&S.t%210===0&&(n.new||sv.buy.goat))snd('bell',{v:.28,r:2.1,x:q[0],y:q[1]});if(n.go&&!BF&&d>640&&!S.talk&&S.mode!=='ask')nettleMove(S.reg)}
// after a rest she might be close by. if you did what she asked, she will be
const nettleRest=()=>{const n=nt();if(S.sv.rests.length<2)return;const w=S.sv.q.nettle===1,[a,b]=QU.nettle.c();if(w&&a>=b||!n.met)nettleMove(0,1);else if(Math.random()<.5)nettleMove(regAt(S.p.x,S.p.y-20))};
function nettleTalk(f){S.tk={x:f.X,y:f.Y};const sv=S.sv,n=nt();if(!n.met){n.met=1;n.new=0;n.go=1;sv.talk.nettle=1;say(f.q[0],()=>askOpen(f,1));saveGame();return}if(bfTalk5(f))return;if(n.new){n.new=0;n.go=1;const k=KN.find(k=>!n.seen[k[0]]&&k[1](sv));if(k){n.seen[k[0]]=1;say(k[2](sv),()=>askOpen(f));saveGame();return}}n.go=1;askOpen(f)}
// ---- how she looks. nothing about her keeps quite still
const cr5=(g,P,w0,w1,c)=>{g.lineCap='round';g.strokeStyle=c;for(let i=1;i<P.length;i++){g.lineWidth=lerpn(w0,w1,i/P.length);g.beginPath();g.moveTo(...P[i-1]);g.lineTo(...P[i]);g.stroke()}};
function nettleArt(g,t=0,w=0,o={}){nlBody(g,nlIdle(t,w,{...o,cs:!o.nocase,ev:o.ev||(S&&S.st9?['',0,1]:null)}),{t,own:o.own,case:!o.nocase,w,still:o.still})}
K.PALS.nettle=g=>{g.save();g.scale(1.12,1.12);nettleArt(g,20,.12,{own:S&&S.sv&&S.sv.nt&&S.sv.nt.coat,still:1});g.restore()};
// what she's noticed. he's turned up, he's landed, he's gone round the other side
const nlSee={t:-1,d:1,q:1,near:0,air:0,jump:null};
function nlLook(f){const n=nlSee,t=S.t,p=S.p,dx=Math.abs(p.x-f.X),by=Math.abs(p.y-f.Y)<70,k=clamp(t-n.t,0,4);if(k){n.t=t;const d=p.x<f.X?-1:1,a=n.q+k*(d>0?1:-1)/11;if(Math.abs(p.x-f.X)>10||Math.abs(n.q)<1)n.q=clamp(a,-1,1);if(k>3)n.q=d;n.near+=((by&&dx<120?1:0)-n.near)*.06;if(n.jump!=null&&(n.jump+=k)>60)n.jump=null;if(!p.g)n.air=(n.air||0)+k;else{if(n.air>16&&dx<95&&by&&n.jump==null)n.jump=0;n.air=0}}return n}
function nettleDraw(f,L,sx,sy,z){const t=S.t,p=S.p,v=S.ntv||0,n5=nlLook(f),d=n5.q<0?-1:1;ctx.save();ctx.globalAlpha*=v;ctx.translate(f.X,f.Y+1);
 // frost where she stands. it was not there before her
 for(let i=0;i<9;i++){const x=-38+i*9.6,h=(3+H0(i,7)*7)*v;L5(ctx,'rgba(223,244,255,.8)',1.4,[[x,0],[x+(i%2?2:-2),-h]]);L5(ctx,'rgba(223,244,255,.6)',1,[[x+(i%2?1:-1),-h*.6],[x+(i%2?4:-4),-h*.9]])}ctx.save();ctx.scale(d,1);nettleArt(ctx,t,(S.wind||0)*d*.5,{own:nt().coat,look:clamp(Math.abs(p.x-f.X)/200,0,1),near:n5.near,jump:n5.jump,tq:nwE(Math.abs(n5.q)),tr:(n5.q+1)/2});ctx.restore();
 for(let i=0;i<10;i++){const u=(t*.0035+i*.1)%1,x=Math.sin(i*2.4+t*.008)*52+(S.wind||0)*30*u,y=-140+u*140;ctx.globalAlpha=v*Math.sin(u*Math.PI)*.95;E5(ctx,'#fff',x,y,1.3+i%3*.6)}ctx.restore();L.push([sx(f.X),sy(f.Y-60),170*z*.7*v,'#9fd4ea',.4])}
function nettleMap(mx,my,known){const sv=S.sv;if(sv.buy.goat&&sv.rests.length>1){const x=mx(nettle.X),y=my(nettle.Y)-6;for(const [c,w] of [['#2a1a14',4.4],['#6fc4d8',2.2]])for(const s of [-1,1]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=14;i++){const u=i/14,a=-2+u*6,r=6*(1-u*.7);ctx.lineTo(x+s*(6+Math.cos(a)*r),y+Math.sin(a)*r)}ctx.stroke()}}}
