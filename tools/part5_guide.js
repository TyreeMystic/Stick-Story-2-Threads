// ================= where to go next, and something for looking everywhere =================
// joined into part5_game.js by build_game.py. sv.gd is all it keeps: q how often he has looked at the mission, f the places that are finished, o the outfits still owed, b n m things said once
// seven rooms up a chimney nobody can climb, with nothing in them, and the branch in the sunk street that goes away with the street. they don't count
const GDNO=new Set(['sec_40_-91','sec_-106_25','sec_78_55','sec_-76_-88','sec_484_23','sec_371_-15','sec_74_122','rest_snk']);
const gd5=()=>{const d=S.sv.gd&&typeof S.sv.gd==='object'?S.sv.gd:(S.sv.gd={});if(!d.f||typeof d.f!=='object')d.f={};d.q=d.q||0;return d};
const gdNew=last=>({k:'',t:0,n:0,h:0,last,lt:0,lw:0});let GDM=0,GDV=gdNew(0);
const GDQ=3,GDR1=18000,GDR2=54000; // looks before the button goes away, five minutes, a quarter of an hour
const gdOff=()=>noHint()||noCtl(),gdFree=()=>!S.seq&&!S.talk&&!S.mode&&!S.dead&&!S.in&&!S.born&&!(S.fade>.2),
 gdCalm=()=>gdFree()&&!S.lair&&!S.ar&&!S.pan&&!S.cl7&&!S.fs7&&!S.rc5&&!S.flm&&!S.ris&&!(S.bs&&S.bs.on)&&!threat(S.p.x,S.p.y);

// ---- the same goals, said so that somebody new knows where to walk
{const g0=goal5;goal5=function(){const g=g0();if(!g)return g;const m=S.sv.ms,c=m.c,s=m.s,H=W5.CHIM,R=W5.THR,to=(a,b,P)=>[a||g[0],b||g[1],P||g[2],g[3]];
 if(c===1){if(s===0){if(!c1())return to(0,'Lark, the lamp keeper, on Low Street. Walk up and talk');
   const q={[LM[0].n]:'The one on the roofs. Climb up, above the houses',[LM[1].n]:'The one on the water tower, over to the west',[LM[3].n]:'The one by Orr and the boat, at the east end','The Harbourmaster has the oil':'The Harbourmaster has the oil. Cut open the stitches by the houses'}[g[1]];if(q)return to(0,q);
   if(g[1]===LM[2].n)return to(0,'The one by the houses. Somebody is in, at the door next to it',()=>pt(DOOR5))}
  if(s===1)return to(0,'East, all the way along Low Street, past Orr and the boat');
  if(s===2)return to('Finish it at the table','They won’t stay sat down. The far east end of Low Street');
  if(s===3&&c1()&&c1().d<4)return to(0,'West along Low Street. He stopped to put the box down');
  if(s===3&&!down5(S.sv,2)&&!S.sv.bram)return to('Beat the Harbourmaster','Behind the stitches, by the houses on Low Street. Then follow the marks out');
  if(s===3)return to(0,'West, out of Low Street and into Rootlight')}
 if(c===2&&s===0){if(!had('shoes'))return to(0,'West of Low Street, in Rootlight. Under the shovel, by the first lamp');if(g[1]==='Old Hob took it')return to(0,'Old Hob took it. Cut open the stitches, far out west');if(g[1]===HOL[1].n)return to(0,'A hole with hoof marks, far out west')}
 if(c===3&&s===0&&!(c3()&&c3().k))return to(0,'Ask Pip. She’s on her ledge, high up in Rootlight');
 if(c===3&&S.chim)return to(0,'Straight down. Hold jump in the air to float',()=>[(H.x0+H.x1)/2,H.f]);
 if(c===4&&s===0&&!(c4()&&c4().k))return to(0,'Into the Cinderworks. A pipe is humming on the office wall, by the time cards');
 if(c===5&&s===0&&!(c5()&&c5().k))return to(0,'High above Low Street. There’s a little coat hung up by the tree');
 if(c===5&&S.thr)return to(0,'Up. Hold toward a wall to hold on, jump to let go',()=>[R.ex,R.ey]);
 if(c===7&&s<2)return to('Go back up to him','Stand under the big lamp in Low Street');
 return g}}

// ---- "last time". one line, once, when he picks it up again from the menu
const GDN=['none','one','two','three','four','five'];
function gdLast(){const sv=S.sv,m=sv.ms;if(!m)return '';const c=m.c,s=m.s;
 if(c===1){const q=c1();if(s===0){if(!q)return 'Your house burned down. You were on Low Street, looking for somebody to ask about it';const n=litN();if(sv.mb&&sv.mb.harb&&q.oil&&!q.l[3])return 'You had the Harbourmaster’s oil. The lamp by Orr still wants filling';if(q.oil&&!q.l[3])return 'The Harbourmaster took the oil out of the last lamp. You were going to go and get it back';if(q.kq&&!q.l[2])return q.kd.every(Boolean)?'The children are all in. You were going to knock, and tell the one who counts':'You were telling the children that tea’s ready. Some of them are still up on the roofs';return n?'You’ve lit '+GDN[n]+' of the four big lamps. The end of Low Street is still dark':'The four big lamps are out on Low Street. You said you’d light them'}
  if(s===1)return 'The lamps are lit. There’s a table at the end of the street, and nobody at it looked round';
  if(s===2)return 'The people at the table got up. You hadn’t finished with that';
  if(q&&q.d<4)return 'Somebody dragged a heavy box west from the table. You were following the marks';
  return down5(sv,2)||sv.bram?'The drag marks go out of Low Street and into Rootlight. You were going after them':'The marks go on into Rootlight. But the Harbourmaster is still behind his stitches, by the houses'}
 if(c===2){if(s===0)return !had('shoes')?'Somebody is digging in the roots. You were going to see who':'Somebody called Tam left things all over Rootlight. You’ve got '+GDN[haveN()]+' of the five'+(c2().hb&&!(sv.mb||{}).hob?', and Old Hob has the horse':'');
  if(s===1)return 'You’ve got all five of Tam’s things. The digger is under the first lamp in Rootlight';
  return 'The digging has stopped. You were taking Tam’s things to a good spot, with a view'}
 if(c===3){if(s===0)return ['Somebody keeps laughing, a long way up. You were going to ask Pip about it','The laughing went west, past Pip. You were going down to the bells to look for it','She wanted another game. The laughing went back towards Pip’s ledge','She said it was bedtime. You were looking for where she sleeps, over the bells','It isn’t a branch, it’s an antler, and she’s at the top. You were about to climb it'][c3()?clamp(c3().k|0,0,4):0];
  return 'It’s quiet on top of the antlers now. You were going to step off, and float down to the fires'}
 if(c===4){if(s===0)return ['It’s hot in the Cinderworks, and a pipe in the office is humming. You were going to see why','Kerr’s got a pan on. You were going to his kitchen, far over in the east','Kerr wants his crew in for their tea. You’ve found '+GDN[ladN()]+' of the four','You’ve got all four of their time cards. You were going to clock them in','Kerr went through the big door in his kitchen. You were going in after him'][c4()?clamp(c4().k|0,0,4):0];
  return 'Kerr’s kitchen is empty. The way on is his fire door, straight through the flames'}
 if(c===5){if(s===0)return ['The rain goes up in the Skywell. You were on your way there to see where it goes','Somebody asked for her buttons back. They fall up. You’ve got '+GDN[btN()]+' of the three','You’ve got three buttons and a very small coat. You were going to sew them on','She’s at the top of the well, listening for somebody. You were going up, quietly','Issa is at the end of the hall. She said please'][c5()?clamp(c5().k|0,0,4):0];
  if(s===1)return 'You’ve got one more button in your pocket. You were going to find out whose it is';
  return 'There’s a crack in the wall behind the coat hook, and it’s warm. You were about to climb in'}
 if(c===6){if(s===0)return ['There were a lot of empty chairs up there. You were going home to Low Street, and it’s gone quiet','There’s another Low Street under the first one. You’ve found '+GDN[n6()]+' of the four letters','You’ve got all four letters. You were going to stand under the big lamp and say it','No One is under the big lamp. You were about to go back in'][c6()?clamp(c6().k|0,0,3):0];
  return 'You had a name. You were going to say it out loud, under the big lamp'}
 if(sv.stay)return 'You stayed. The rest of the underground is still there, if you go and look';
 if(s>=2||sv.fin)return 'It’s over. There are still places down here you haven’t been';
 return ['He’s awake, and he had you in his hand. The way back up is under the big lamp','He’s awake, all of him, and you were fighting him. The way back up is under the big lamp','You were halfway up him. The way back is under the big lamp in Low Street','You were right at the top of him. The way back up is under the big lamp'][c7()?clamp(c7().k|0,0,3):0]}
{const o0=menuOpen;menuOpen=function(){GDM=1;return o0.apply(this,arguments)};
 const s0=start;start=function(done,opt){const r=s0(done,opt);if(opt&&opt.sv)return r;if(GDM)GDV=gdNew(1);else GDV.last=0;GDM=0;return r}}

// ---- the girl who sells things. somebody mentions her once, and once there's a note when the bell is close
const GDT4={lark:[['l','If you hear a little bell, look for snow.'],['y','Snow? Down here?'],['l','One patch of it, on the floor. There’s a girl stood in it. Horns like a goat, and a big suitcase.'],['y','And she’s alright, is she?'],['l','She sells things. I bought a spoon. It’s a good spoon.']],
 orr:[['o','There’s a girl about, with horns. If you hear a little bell, that’s her.'],['y','Does she need taking across?'],['o','She’s never once asked. She stands in a patch of snow and sells things out of a suitcase.'],['y','Where?'],['o','Wherever the bell is. It’s never the same place.']]};
{const t0=npcTalk;npcTalk=function(f){const sv=S.sv,k=f.k;if(!V5.on&&sv.ms&&sv.ms.c<6&&sv.talk[f.id]&&sv.rests.length&&!nt().met&&!gd5().n&&/^(lark|orr|pip|stitch|inch|moss|palm)$/.test(f.id)){gd5().n=1;S.tk={x:f.X,y:f.Y};say(GDT4[f.id]||[[k,'Have you met the girl with the horns yet?'],['y','…No. I’d have remembered.'],[k,'She sells things out of a suitcase. If you hear a little bell, look for snow on the floor. She’ll be stood in it.'],['y','A bell, and then snow. Alright.']],()=>{saveGame();t0(f)});return}return t0(f)}}
function gdBell(){const d=gd5(),n=nt(),D=Math.hypot(nettle.X-S.p.x,nettle.Y-S.p.y);
 if(!n.met&&!d.b&&(S.ntv||0)>.5&&D<1250){d.b=1;snd('bell',{v:.3,r:2.1,x:nettle.X,y:nettle.Y});note('A little bell, not far off','Look for the patch of snow. There’s a girl with horns in it, and she sells things');S.note.long=1;saveGame()}
 else if(n.met&&n.new&&!d.m&&D>640&&!before5()&&S.sv.ms.c<6){d.m=1;note('The girl with the horns has moved','When you hear the little bell, she’s close. She likes to be near a branch you’ve rested at');S.note.long=1;saveGame()}}

// ---- under the counter, a bit sooner. the bell and the goat from chapter two, the scarves from chapter three. everything strong still waits for four
const gdShelf=(n,c,own)=>{const it=ITEMS.nettle.find(i=>i.n===n);if(it)it.ok=()=>{const m=S.sv.ms;return (under5()||!!m&&m.c>=c)&&!own()}};
gdShelf('A Bell Like Hers',2,()=>S.sv.bl5);gdShelf(P5Rig.FITS.n_wool.name,2,()=>S.sv.fits.includes('n_wool'));gdShelf(P5Rig.FITS.n_scarves.name,3,()=>S.sv.fits.includes('n_scarves'));

// ---- six outfits to go with six of them. one idea each, and thin. he hasn't picked yet: they don't exist until GDFITS is true, and whoever was owed one gets it then
const GDFITS=false;
function gdFits(){const F=P5Rig.FITS,INK5='#150f1e',{pend}=P5Rig,
 P=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.closePath();g.fill()},
 L5=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.stroke()},
 dot=(g,c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},
 at5=(g,x,y,a,fn)=>{g.save();g.translate(x,y);g.rotate(a);fn(g);g.restore()},ang=(p,i)=>Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0]),
 // a strip of cloth off the hip: w is how wide it is all the way down
 strip=(g,p,w,c,hem)=>{const n=p.length,A=[],B=[];for(let i=0;i<n;i++){const q=p[Math.min(n-1,i+1)],r=p[Math.max(0,i-1)],dx=q[0]-r[0],dy=q[1]-r[1],m=Math.hypot(dx,dy)||1,k=w[i];A.push([p[i][0]-dy/m*k,p[i][1]+dx/m*k]);B.unshift([p[i][0]+dy/m*k,p[i][1]-dx/m*k])}
  g.strokeStyle=INK5;g.lineWidth=2.2;g.lineJoin='round';g.beginPath();[...A,...B].forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.stroke();P(g,c,[...A,...B]);if(hem){const a=A[n-1],b=B[0],u=A[n-2],v=B[1],m=(s,t,k)=>[s[0]+(t[0]-s[0])*k,s[1]+(t[1]-s[1])*k];P(g,hem,[a,b,m(b,v,.3),m(a,u,.3)])}},
 add=(id,name,how,flat,body)=>{F[id]={name,how:'Find everything in '+how,shirt:flat.shirt,body,cols:F.raincoat.cols,flat}},
 // a collar that stands up, cut to two points
 collar=(g,c,hi,h=6)=>{P(g,INK5,[[-6.8,3.8],[-8,-h-1.6],[-2,-2.4],[1.4,1.6],[4.4,-2.6],[8.6,-h-.6],[8.2,3.8],[1.6,6.8]]);P(g,c,[[-5.8,3],[-6.8,-h+.4],[-1.8,-.8],[1.2,3.2],[1,5.2]]);P(g,hi,[[1.9,5.2],[1.7,3],[4.8,-1],[7.5,-h+1.2],[7.2,3]])};
// the undertow: a boat jacket, and the rope that was for the boat
add('g_cork','Man Overboard','The Undertow',{coat:'#1f5f68',shade:'#123f49',inner:'#0c2b33',trim:'#1f5f68',sleeve:'#1f5f68',arm:.78,cuff:7.4,leg:'#f0e6d0',len:.72,flare:7,shoe:'#7a4a2a',sole:'#fff',shirt:'#f0e6d0',scarf:['#f0e6d0','#c2b08c','#1f5f68'],
 behind:g=>{const p=pend('fl',-6.6,21,15,6,{heavy:.8,drag:.9}),e=p[5];L5(g,INK5,4.2,p);L5(g,'#e2c07a',2.3,p);at5(g,e[0],e[1],ang(p,5)-1.57,g=>{P(g,INK5,[[-3.6,-1],[3.6,-1],[4.2,8.6],[-4.2,8.6]]);P(g,'#c98d50',[[-2.6,0],[2.6,0],[3.1,7.6],[-3.1,7.6]]);P(g,'#e8b67a',[[.8,0],[2.6,0],[3.1,7.6],[1,7.6]])})},
 deco:g=>collar(g,'#174d56','#2b7580',5),
 over:g=>{for(const [c,w] of [[INK5,5],['#e2c07a',2.9]])L5(g,c,w,[[-6.6,21.4],[1,23.6,7,21]]);for(let i=0;i<5;i++)L5(g,'#9c7434',.9,[[-5.4+i*2.6,21+i%4*.5],[-4.2+i*2.6,23.4]])}},[0,360,23,8.4,5,.9]);
// the glass orchard: plain and dark, and one sleeve that isn't
const GL=['#ff8fc8','#8fead6','#b48cff','#ffd890','#86c4ff'];
add('g_glass','One Glass Sleeve','The Glass Orchard',{coat:'#2a1b3d',shade:'#180e26',inner:'#180e26',trim:'#2a1b3d',sleeve:'#2a1b3d',arm:.98,cuff:7.4,leg:'#1d132c',len:.98,flare:6.4,shoe:'#120b1c',boot:1,shirt:'#2a1b3d',scarf:['#ff8fc8','#b04a90','#c8fff0'],
 sld:(g,L,q)=>{if(q)return;const w=4.8,k=L>13.2?0:2;g.save();g.beginPath();g.rect(-3,-4.5,L+3.4,9);g.clip();[[-1,.3,.5],[.3,.72,.42],[.72,1.1,.5]].forEach(([a,b,m],i)=>{a=Math.max(-.12,a)*L;b*=L;const o=i%2?2.6:-2.6;P(g,GL[(i+k)%5],[[a+(i?-o:0),-w],[b+o,-w],[b-o,w],[a+(i?o:0),w]]);P(g,GL[(i+k+3)%5],[[a+(i?o:0),w],[b-o,w],[a+(b-a)*m,.4]]);L5(g,'#2a1b3d',1.1,[[b+o,-w],[b-o,w]])});L5(g,'#fff',1.2,[[L*.08,-2.6],[L*.24,-2.6]]);g.restore()},
 deco:g=>collar(g,'#1d132c','#3c2856',6)},[0,360,25,8.4,5,.9]);
// the quiet: black, buttoned, and what's left of the curtain behind
add('g_curtain','Last Curtain','The Quiet',{coat:'#17131e',shade:'#0c0912',inner:'#b01c30',trim:'#17131e',sleeve:'#17131e',arm:.74,cuff:6.8,leg:'#17131e',len:.98,flare:6.4,shoe:'#0c0912',shirt:'#f6efe0',glove:'#f6efe0',scarf:['#e3b341','#a3741a','#fff0b8'],
 behind:g=>{strip(g,pend('cuB',-2.6,20,31,6,{heavy:.62,drag:.9}),[3,3.6,4.2,4.8,5.2,5.4],'#7a1022','#a3741a');strip(g,pend('cuA',-5.2,19,33,6,{heavy:.5,drag:.9}),[3,3.8,4.6,5.2,5.7,6],'#c4213a','#e3b341')},
 deco:g=>{P(g,'#f6efe0',[[0,1],[7,0],[5.6,13],[3.6,16]]);P(g,'#c4213a',[[1.6,3],[4.2,4.4],[6.8,3],[6.8,7],[4.2,5.6],[1.6,7]])}},[0,360,22,8.2,5,.9]);
// the long afternoon: his sleeves rolled up, and the tail of the kite. the rest of it got away
add('g_kite','The Kite Got Away','The Long Afternoon',{coat:'#fbf3df',shade:'#d3c4a0',inner:'#d3c4a0',trim:'#fbf3df',sleeve:'#fbf3df',arm:-.2,cuff:8.6,leg:'#2f4568',len:.62,flare:7.2,shoe:'#fbf3df',sole:'#e4572e',shirt:'#fbf3df',scarf:['#4aa3dc','#2a6ea6','#fbf3df'],
 behind:g=>{const p=pend('kq',-6.4,20,36,10,{heavy:.26,drag:.9});L5(g,INK5,3.2,p);L5(g,'#fbf3df',1.6,p);[3,6,9].forEach((i,k)=>at5(g,p[i][0],p[i][1],ang(p,i),g=>{for(const f of [-1,1]){P(g,INK5,[[0,0],[-4.4,f*7],[4.4,f*7]]);P(g,'#ff7a2e',[[0,f*.8],[-3,f*5.9],[3,f*5.9]])}}))},
 deco:g=>{P(g,'#ffc21a',[[2.4,-1],[7,-1],[4.6,8]]);L5(g,'#d3c4a0',1.1,[[2.2,-1],[4.6,8.4],[4.8,23]])}},[0,360,24,8.8,5,.85]);
// the last carnival: the blazer off the man who ran the stalls
const ST='#d42f3a';
add('g_prize','Prize Every Time','The Last Carnival',{coat:'#fbeed2',shade:'#fbeed2',inner:'#8a1a26',trim:'#fbeed2',sleeve:'#fbeed2',arm:.9,cuff:7.2,leg:'#2b2338',len:.94,flare:6.6,shoe:'#1a1424',shirt:'#fbeed2',scarf:['#2b2338','#171020','#ffc93c'],
 sld:(g,L)=>L5(g,ST,2.5,[[0,0],[L-1.2,0]]),
 deco:g=>{for(const x of [-3.4,1,5.4])L5(g,ST,2.2,[[x,1],[x*1.1,26]]);collar(g,'#d42f3a','#ee5058',3)}},[0,360,27,9,6,.85]);
// all of it: paper, and the way he went
add('g_map','The Way I Went','the whole underground',{coat:'#efe0b8',shade:'#cfb988',inner:'#6a2430',trim:'#efe0b8',sleeve:'#efe0b8',arm:.9,cuff:7.2,leg:'#2c2430',len:.98,flare:6.4,shoe:'#1c1620',boot:1,shirt:'#efe0b8',glove:'#2c2430',scarf:['#b81f33','#6e0d1e','#efe0b8'],
 behind:g=>{const p=pend('mp',-5,20,34,8,{heavy:.45,drag:.9});strip(g,p,[3.4,4.4,5.2,5.8,6.2,6.5,6.7,6.8],'#efe0b8');g.save();g.setLineDash([3,3]);L5(g,'#c4213a',2,p.slice(0,7).map((q,i)=>[q[0]+Math.sin(i*1.9)*2,q[1]]));g.restore();at5(g,p[7][0],p[7][1],ang(p,7),g=>{L5(g,'#c4213a',2.1,[[-6,-2.4],[-1.4,2.4]]);L5(g,'#c4213a',2.1,[[-6,2.4],[-1.4,-2.4]])})},
 sld:(g,L,q)=>{if(q)return;g.save();g.setLineDash([3,3]);L5(g,'#c4213a',2,[[1,0],[L*.5,1.4,L-1,0]]);g.restore()}},[0,360,25,8.6,5,.9])}
if(GDFITS)gdFits();

// ---- twelve finished places. what was left there, and what somebody who lived there had to say
CHB.push(['Slow Moss','Stand still and health grows back, up to half'],['Rain, Going Up','Get hit in the air, and you can jump again'],['Night Shift Coal','After ten quiet seconds, your next hit is harder'],['The Other Mitten','Most people who hit you go slow for a while'],['Page 212','A page turns when something’s near to be found'],['Slow Drum','With one health left, your mending fills itself']);
const GDP=[
 ['g_cork','The rope is for the boat. The cork is for whoever falls in. It was always me.','Tilda, who mended the nets'],
 ['Slow Moss','I planted beans the day we came down. They grew sideways. I still watered them.','Aldo, from the third hole along'],
 ['Rain, Going Up','I put my hat out to catch the rain, and it left. Fair enough.','Nan, who lived on the ledge'],
 ['g_glass','We sold the fruit until somebody asked what it was singing. After that we just listened.','One of the pickers'],
 ['Night Shift Coal','I kept one coal back for the walk home. It’s still warm. I never did the walk.','Somebody on nights'],
 ['g_curtain','I pulled it up every night. Nobody ever came. He bowed anyway.','The one who did the ropes'],
 ['The Other Mitten','I knitted the left one. She was doing the right one. She was always slower.','Found in a drawer, in Palefall'],
 ['g_kite','One more go, we said, and then home. That was the best one.','Two names, and one is rubbed out'],
 ['g_prize','I won. I’ve been carrying it about ever since. I don’t know where to put it down.','Number 88'],
 ['Page 212','I’ll finish this one tomorrow.','Written in the margin'],
 ['Slow Drum','It goes slower if you hum to it. So we took turns.','Scratched into the wall, low down'],
 ['g_map','I drew it from memory. You went and looked. Yours is better.','Inch']];
const gdPl=i=>i===11?'The Underground':REG[i].n;
function gdDone(i){if(!S.fog)return false;const F=found5();return (i===11?F.all:F.L[i].p)>=.9995}
// an outfit that isn't made yet: ink for now, and it's written down that he is owed one. the day it exists he gets it
const gdInkN=i=>i===11?1000:400,gdFit=k=>/^g_/.test(k),gdLate=k=>gdFit(k)&&!P5Rig.FITS[k];
function gdOwed(){const d=gd5(),sv=S.sv;for(const i in d.o||{}){const q=GDP[i];if(!q||!P5Rig.FITS[q[0]])continue;delete d.o[i];if(!sv.fits.includes(q[0]))sv.fits.push(q[0]);note(P5Rig.FITS[q[0]].name,'New outfit. It was left for you in '+gdPl(+i).replace(/^The /,'the '));S.note.long=1;snd('cloth',{v:.6});snd('chimes',{v:.6});saveGame();return 1}return 0}
function gdGive(i){const sv=S.sv,k=GDP[i][0],d=gd5();d.f[i]=1;if(gdLate(k)){(d.o||(d.o={}))[i]=1;sv.ink+=gdInkN(i)}else if(P5Rig.FITS[k]){if(!sv.fits.includes(k))sv.fits.push(k)}else{if(!sv.ch.includes(k))sv.ch.push(k);if(!sv.eq.includes(k)&&sv.eq.length<sv.slots)sv.eq.push(k)}saveGame()}
const gdGot=i=>!!S.sv.gd&&!!S.sv.gd.f&&!!S.sv.gd.f[i],GDL=560;
function gdStart(i){gdGive(i);const k=GDP[i][0];let b=null;if(P5Rig.FITS[k]){b=new Body(1);b.dress(k);b.scarf='red'}S.gdS={i,t:0,b};S.gl=null;snd('paper',{v:.9});snd('page',{v:.6})}
function gdStampTick(){const q=S.gdS;if(!q)return;q.t++;S.title=null;if(S.gl){S.gl=null;if(q.t>150&&q.t<GDL-30)q.t=GDL-30} // the goal is behind the card. asking for it puts the card away
 if(q.b){q.b.play('idle');q.b.update(0,0,1,{floor:0,wind:-.5-.5*Math.sin(q.t*.05)})}
 if(q.t===46){snd('knock',{v:1,r:.6});snd('thunk',{v:.9,r:.7});punch(0,5);buzz(130,.5,.4)}if(q.t===58){snd('chimes',{v:.8,r:q.i===11?.7:1});ring(S.p.x,S.p.y-46,'#ffe28a',q.i===11?300:170)}
 if((S.lair||S.ar||S.bs&&S.bs.on)&&q.t<GDL-30&&q.t>60)q.t=GDL-30;if(q.t>GDL){S.gdS=null;GDV.gp=1300}}
// a rubber stamp, a bit dry on one side
function gdInk(x,y,r,k=1,a=1,ro=-.2){const g=ctx;g.save();g.translate(x,y);g.rotate(ro);g.scale(k,k);g.globalAlpha*=a;g.strokeStyle='#b3202c';g.fillStyle='#b3202c';g.lineCap='round';for(const [q,w] of [[r,r*.09],[r*.8,r*.04]]){g.lineWidth=w;for(let i=0;i<9;i++){const s=i/9*TAU+.1;g.beginPath();g.arc(0,0,q,s,s+TAU/9*(H0(i,q|0,5)>.2?1:.72));g.stroke()}}
 // a needle and one stitch through it
 g.lineWidth=r*.12;g.beginPath();g.moveTo(-r*.42,r*.36);g.lineTo(r*.4,-r*.42);g.stroke();g.lineWidth=r*.06;g.beginPath();g.moveTo(r*.4,-r*.42);g.bezierCurveTo(r*.72,-r*.2,r*.1,r*.08,r*.42,r*.34);g.stroke();g.beginPath();g.moveTo(-r*.52,-r*.1);g.lineTo(-r*.2,-r*.34);g.moveTo(-r*.5,-r*.36);g.lineTo(-r*.2,-r*.08);g.stroke();g.restore()}
const gdWrap=(s,w,f)=>{ctx.font=f;const L=[];let q='';for(const o of s.split(' ')){const u=q?q+' '+o:o;if(ctx.measureText(u).width>w){L.push(q);q=o}else q=u}L.push(q);return L};
// what the charm looks like: a bit of felt with a thing sewn on it
function gdChip(i,x,y){const g=ctx,l=(c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,j)=>j?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.stroke()},c=['','#5f7f3c','#5a7fb0','','#8a3a24','','#7fa9c8','','','#8a6a3c','#7a2438'][i]||'#4a3570';g.save();g.translate(x,y);g.rotate(-.06);
 g.fillStyle='rgba(60,36,20,.35)';g.beginPath();g.arc(2,4,34,0,TAU);g.fill();g.fillStyle='#1a1018';g.beginPath();g.arc(0,0,35,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.arc(0,0,32,0,TAU);g.fill();g.setLineDash([5,5]);g.strokeStyle='#f3e6c8';g.lineWidth=2;g.beginPath();g.arc(0,0,26.5,0,TAU);g.stroke();g.setLineDash([]);const K5='#1a1018',O='#fbf0d6';
 for(const [w,q] of [[7.4,K5],[3.6,O]]){if(i===1){l(q,w,[[0,15],[0,-4]]);l(q,w,[[0,4],[-13,2,-13,-9]]);l(q,w,[[0,-3],[12,-5,12,-15]])}if(i===2)for(const [a,b] of [[-10,6],[0,-4],[10,6]]){l(q,w,[[a,b+9],[a,b-6]]);l(q,w,[[a-4,b-2],[a,b-7],[a+4,b-2]])}
  if(i===4){l(q,w,[[-13,8],[-10,-6],[2,-11],[13,-2],[11,10],[-2,13],[-13,8]]);l(q,w,[[-4,2],[2,-3],[5,5]])}if(i===6){l(q,w,[[-7,13],[8,13],[9,-5],[1,-15,-7,-6],[-7,13]]);l(q,w,[[-7,3],[-16,-1],[-13,-8],[-7,-4]])}
  if(i===9){l(q,w,[[0,-9],[-8,-14,-15,-10],[-15,10],[-8,6,0,11],[8,6,15,10],[15,-10],[8,-14,0,-9],[0,11]])}if(gdLate(GDP[i][0]))l(q,w,[[0,-16],[13,1,10,8],[7,15,0,15],[-7,15,-10,8],[-13,1,0,-16]]);if(i===10){l(q,w,[[-13,-6],[0,-13,13,-6],[13,8],[0,15,-13,8],[-13,-6],[0,1,13,-6]])}}g.restore()}
function gdStampDraw(){const q=S.gdS;if(!q||S.seq||S.talk||S.mode)return;const g=ctx,[k,line,who]=GDP[q.i],F=P5Rig.FITS[k],c=!F&&CHX(k),ow=gdLate(k),t=q.t,a=clamp(Math.min(t/22,(GDL-t)/26),0,1),e=1-Math.pow(1-a,3),w=640,h=186,x=W/2-w/2,y=66-(1-e)*30;g.save();g.globalAlpha=a;g.save();g.translate(4,7);tornBox(x,y,w,h,'rgba(0,0,0,.45)',q.i+3);g.restore();tornBox(x,y,w,h,'#e9d9b0',q.i+3);
 g.strokeStyle='rgba(90,60,30,.22)';g.lineWidth=1.4;for(const u of [x+w/3,x+w*2/3]){g.beginPath();g.moveTo(u,y+5);g.lineTo(u+1,y+h-5);g.stroke()}g.strokeStyle='rgba(120,80,40,.34)';g.lineWidth=1.2;g.beginPath();g.moveTo(x+126,y+16);g.lineTo(x+126,y+h-16);g.stroke();
 if(q.b&&q.b.j){g.save();g.beginPath();g.rect(x+5,y+5,w-10,h-10);g.clip();g.translate(x+66,y+h-24);g.scale(1.22,1.22);g.fillStyle='rgba(70,42,20,.25)';g.beginPath();g.ellipse(0,2,24,4,0,0,TAU);g.fill();q.b.draw(g,{rim:'#ffe9c4'});g.restore()}else gdChip(q.i,x+66,y+h/2);
 const X=x+146,R5=w-166;text(gdPl(q.i),X,y+37,31,'#2a1a14','left',SF,'700');text(q.i===11?'Every place. Nothing left to find':'You’ve seen it all, and found it all',X,y+63,15,'#6b4a30','left',SF,'italic 600');
 {const u=clamp((t-60)/20,0,1);g.globalAlpha=a*u;text(F?F.name:ow?'Somebody’s savings':k,X,y+93,20,'#8a1624','left',SF,'700');text(F?'New outfit. Change in Outfits, or at any branch':ow?gdInkN(q.i)+' ink, in a tin with a lid':c[1],X,y+115,15,'#4a3024','left',SF,'500')}
 {const u=clamp((t-95)/24,0,1);g.globalAlpha=a*u;const L=gdWrap('“'+line+'”',R5,`italic 600 16px ${SF}`);L.forEach((s,i)=>text(s,X,y+(L.length>1?139:144)+i*18,16,'#2a1c24','left',SF,'italic 600'));text(who,x+w-20,y+h-9,13,'#7a5a3c','right',SF,'600')}
 g.globalAlpha=a;if(t>38){const u=clamp((t-38)/8,0,1);gdInk(x+w-62,y+50,37,2.3-1.3*u*u,u*.92,-.24)}g.restore()}
// on the map: the stamp next to the name, and what was written there if you point at it
// the goal on the map, on its slip. a long one goes onto a second line, so that it never reaches the title
function gdSlip(g){const L=gdWrap(g[1]||'',470,`italic 500 14px ${SF}`);tornBox(20,84,Math.max(300,g[0].length*11.5+50,...L.map(q=>ctx.measureText(q).width+48)),58+(L.length-1)*18,'rgba(250,238,210,.92)',4);text(g[0],40,108,20,'#8a1624','left',SF,'700');L.forEach((q,i)=>text(q,40,129+i*18,14,'#5a4030','left',SF,'italic 500'))}
const gdMapS=(i,lx,ly,s)=>{if(!gdGot(i))return;const wd=ctx.measureText('100%').width/2;const x=lx+wd+18*s,y=ly+18*s;ctx.save();ctx.fillStyle='rgba(236,220,180,.86)';ctx.beginPath();ctx.arc(x,y,15*s,0,TAU);ctx.fill();ctx.restore();gdInk(x,y,13*s,1,1,-.2)},gdTip=(i,n)=>gdGot(i)?gdPl(i)+':  “'+GDP[i][1]+'”':n;
{const m0=goalMap;goalMap=function(mx,my){m0(mx,my);if(gdGot(11))gdInk(W/2+210,60,25,1,.92,-.24)}}

// ---- what the six new charms do
const gdNear=()=>{const p=S.p,sv=S.sv;let b=null,D=470;for(const o of W5.OBJ){if(sv.got[o.id]||GDNO.has(o.id)||o.pan||!(FND5.test(o.k)||o.k==='skill'&&!/glide|ember|grip/.test(o.skill)))continue;const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<D){D=d;b=[o.x,o.y-30]}}for(const c of SEC){if(sv.got[c.id]||GDNO.has(c.id))continue;const x=(c.x+c.w/2)*T,y=(c.y+c.h-1)*T,d=Math.hypot(x-p.x,y-p.y);if(d<D){D=d;b=[x,y]}}return b};
function gdCold(e){e.gdc--;if(S.t%14===0)puff(e.x+R(-12,12),e.y-e.h*R(.2,.9),1,['#eaf6ff','#b9dcf4'],1,{g:.03});return S.t%2===0}
function gdCharms(){const p=S.p,V=GDV,hurtN=V.of===S&&V.hp!=null&&p.hp<V.hp;
 if(hurtN&&has('Rain, Going Up')&&!p.g){p.dj=true;snd('drops',{v:.6,r:1.4});for(let i=0;i<9;i++)puff(p.x+R(-22,22),p.y-R(0,30),1,['#bfe0ff','#fff'],1,{vy:-4,g:-.04})}
 if(hurtN&&has('The Other Mitten')&&!S.lair){let b=null,D=230;for(const e of S.en)if(e.on&&e.hp>0&&!e.boss&&!e.mb){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<D){D=d;b=e}}if(b){b.gdc=300;snd('ld_snow',{v:.6});puff(b.x,b.y-b.h*.5,14,['#eaf6ff','#b9dcf4'],3,{g:.05})}}
 V.hp=p.hp;V.of=S;const calm=!threat(p.x,p.y)&&!S.lair&&!(S.bs&&S.bs.on);
 if(has('Slow Moss')&&calm&&p.g&&Math.abs(p.vx)<.2&&p.hp<Math.ceil(HM()/2)&&!S.talk){V.ms=(V.ms||0)+1;if(V.ms%90===0)puff(p.x+R(-20,20),p.y-3,2,['#8fbf5a','#cfe89a'],1,{vy:-1,g:-.01});if(V.ms>=720){V.ms=0;p.hp++;p.b.heal(1);snd('leaves',{v:.6});ring(p.x,p.y-40,'#a8de58',90)}}else V.ms=0;
 if(has('Night Shift Coal')){if(calm&&!p.atk)V.cl=Math.min(601,(V.cl||0)+1);if(V.cl===600){snd('match',{v:.5});puff(p.x,p.y-40,12,['#ff8a30','#ffd37a'],2,{g:-.05})}if(V.cl>=600&&S.t%16===0)puff(p.x+R(-8,8),p.y-R(20,56),1,['#ff8a30','#ffd37a'],.8,{g:-.04})}
 if(has('Slow Drum')&&p.hp===1&&p.mend<MC()){p.mend=Math.min(MC(),p.mend+.016);if(S.t%70===0)snd('soft',{v:.4,r:.5})}
 if(has('Page 212')&&S.t%60===30&&calm){V.pg=(V.pg||0)-1;if(V.pg<=0){const b=gdNear();if(b){V.pg=5;snd('page',{v:.55,r:1.1,x:b[0],y:b[1]});const a=Math.atan2(b[1]-p.y+40,b[0]-p.x);for(let i=0;i<5;i++)S.fx.push({k:'d',x:p.x+Math.cos(a)*(26+i*9),y:p.y-44+Math.sin(a)*(26+i*9),vx:Math.cos(a)*2,vy:Math.sin(a)*2,l:46+i*5,m:70,c:i%2?'#fff6dc':'#e8d8b0',s:3.2-i*.3,g:0})}}}}
{const e0=edge;edge=function(e,d,kind){d=e0(e,d,kind);if((GDV.cl||0)>=600&&kind!=='bind'&&has('Night Shift Coal')){d*=2;ring(e.x,e.y-e.h*.5,'#ff8a30',110);puff(e.x,e.y-e.h*.5,16,['#ff8a30','#ffd37a'],5,{g:-.03});snd('fire',{v:.7})}GDV.cl=0;return d}}

// ---- every frame that he is walking about
function gdTick(){const sv=S.sv;if(!sv.ms||V5.on||RU5)return;const V=GDV,d=gd5(),calm=gdCalm(),g=goal();gdCharms();gdStampTick();
 if(pressed('quest')&&S.gl&&!S.gl.t&&g&&g[0]){d.q++;V.t=0;if(d.q===GDQ)saveGame()}
 // the button, small, until he knows it
 V.h=clamp(V.h+(calm&&d.q<GDQ&&g&&g[0]&&!S.gl&&!S.note&&!S.title&&!S.gdS&&!V.last&&!gdOff()?.02:-.08),0,1);
 // last time
 if(V.last){if(calm&&!S.note&&(!S.title||S.title.t>150)&&++V.lt>50){V.last=0;const l=gdLast();if(l){note('Last time',l);S.note.long=1;snd('paper',{v:.5})}}else if(++V.lw>3600)V.last=0;return}
 // the same goal for a long time, and nothing going on
 const key=g&&g[0]?sv.ms.c+'.'+sv.ms.s+g[0]:'';if(key!==V.k){V.k=key;V.t=V.n=0}
 if(key&&calm){if(S.gl){if(!S.gl.rm&&S.gl.t>0)V.t=0}else if(++V.t>(V.n?GDR2:GDR1)&&!S.note&&!S.title&&!S.gdS&&!gdOff()){V.t=0;V.n++;S.gl={t:0,rm:1};snd('paper',{v:.35,r:1.1})}}
 if(calm&&!S.note&&S.t%30===0)gdBell();
 if(V.gp>0)V.gp--; // somebody who had already done it all gets them one at a time, with a bit of walking about in between
 if(!V.gp&&calm&&!S.note&&!S.gdS&&!S.title&&S.t%120===60&&!gdOwed())for(let i=0;i<12;i++)if(!d.f[i]&&gdDone(i)){gdStart(i);break}}
{const s0=supTick;supTick=function(){s0();if(S&&!S.seq)gdTick()};
 const d0=goalDraw;goalDraw=function(sx,sy){d0(sx,sy);if(V5.on||RU5||!S.sv.ms)return;const q=S.gl,y=S.sv.gad.length?186:134,V=GDV;
  if(q&&q.t>0&&(q.rm||S.sv.gd&&S.sv.gd.q<GDQ)&&!gdOff()&&gdFree()&&!S.lair&&!S.ar&&!S.pan&&!(S.bs&&S.bs.on)){const g=goal();if(g&&g[0]){ctx.save();ctx.globalAlpha=.8*clamp(Math.min(q.t/26,(520-q.t)/50),0,1);hint(['@quest','shows you this'],74,y+(g[1]?49:28),'left','#d8cbb8',14);ctx.restore()}}
  if(V.h>.02&&!q&&gdFree()){ctx.save();ctx.globalAlpha=V.h*.72;ctx.shadowColor='#000';ctx.shadowBlur=8;hint(['@quest','where to go next'],36,y,'left','#e9dcc4',15);ctx.restore()}
  gdStampDraw()}}
const GDT={fits:()=>gdFits(),rgn:()=>rgn5(),hid:()=>SEC,no:GDNO,V:()=>GDV,last:()=>gdLast(),goal:()=>goal(),give:i=>gdStart(i),P:GDP,near:()=>gdNear(),
 shelf:()=>ITEMS.nettle.filter(i=>i.ok()).map(i=>i.n),stamp:()=>S.gdS};
