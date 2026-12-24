// ================= where to go next, and something for looking everywhere =================
// joined into part5_game.js by build_game.py. sv.gd is all it keeps: q how often he has looked at the mission, f the places that are finished, b n m things said once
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

// ---- the six coats that go with it
{const F=P5Rig.FITS,INK5='#150f1e',{pend,boing}=P5Rig,
 P=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.closePath();g.fill()},
 L5=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.stroke()},
 E=(g,c,x,y,a,b=a,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()},
 lim=(v,a,b)=>Math.max(a,Math.min(b,v)),ang=(p,i)=>Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0]),at5=(g,x,y,a,fn)=>{g.save();g.translate(x,y);g.rotate(a);fn(g);g.restore()},
 add=(id,name,how,flat,body,deco)=>{F[id]={name,how:'Find everything in '+how,shirt:flat.shirt,body,cols:F.raincoat.cols,flat:{...flat,deco}}},
 strip=(g,p,w,c,d)=>{for(const [o,q] of [[1.6,d],[0,c]]){g.strokeStyle=q;g.lineWidth=w+o;g.lineCap='butt';g.lineJoin='round';g.beginPath();p.forEach((k,i)=>i?g.lineTo(...k):g.moveTo(...k));g.stroke()}};
// the undertow: slabs of cork on a rope, and a float that goes everywhere a moment after he does
add('g_cork','Cork and Rope','The Undertow',{coat:'#a87c48',shade:'#6e4c28',inner:'#3a2818',trim:'#6e4c28',sleeve:'#efe6d2',arm:.72,cuff:9,leg:'#2f4a5c',len:.6,flare:10.6,shoe:'#d9a02c',boot:1,sole:'#8a5e14',shirt:'#efe6d2',scarf:['#2f6f78','#1b464e','#8fd0cc'],
 sld:(g,L)=>{for(let x=2;x<L-1;x+=4.6)L5(g,'#2f4a78',1.7,[[x,-4.2],[x+.6,4.2]])},legd:(g,L)=>{L5(g,'#1d3140',1,[[L*.1,-3],[L*.55,-2.4]]);P(g,'#46687c',[[L*.46,-5.6],[L*.62,-5.8],[L*.62,5.8],[L*.46,5.6]])},
 over:g=>{for(const s of [0,1]){const x=s?8.6:-6.6;L5(g,INK5,4.2,[[x-1,-2],[x,2],[x+.4,7]]);L5(g,'#e2cf9a',2.6,[[x-1,-2],[x,2],[x+.4,7]]);for(let i=0;i<3;i++)L5(g,'#a08848',.7,[[x-1.4+i*.3,-.4+i*2.4],[x+1.2,.6+i*2.4]])}
  const J=lim(boing('ck',.14,.84,0,.45),-3,3);for(let r=0;r<2;r++)for(let i=0;i<3;i++){const x=-8.4+i*6.2,y=5+r*10.6+J*(.3+r*.4);P(g,INK5,[[x-.9,y-.8],[x+6.1,y-1],[x+6.3,y+9.8],[x-.7,y+10]]);P(g,(i+r)%2?'#d8ac6c':'#c99a58',[[x,y],[x+5.3,y],[x+5.4,y+8.9],[x,y+9]]);P(g,'#ecca90',[[x+.5,y+.5],[x+4.8,y+.5],[x+4.6,y+2],[x+.6,y+2.2]]);for(const [a,b] of [[1.6,4],[3.8,6],[2,7.2],[4.2,3.4]])E(g,'#8a6030',x+a,y+b,.6,.4)}
  for(const y of [10.6,20.6]){L5(g,INK5,3.4,[[-9.4,y+J*.5],[1,y+1.6+J*.5,11,y+J*.5]]);L5(g,'#e2cf9a',2,[[-9.4,y+J*.5],[1,y+1.6+J*.5,11,y+J*.5]])}
  const p=pend('fl',9,20,19,5,{heavy:1.3,drag:.95}),e=p[4];L5(g,INK5,3,p);L5(g,'#e2cf9a',1.7,p);at5(g,e[0],e[1]+3,ang(p,4)-1.57,g=>{E(g,INK5,0,1,6.4,7.6);E(g,'#e8e0d0',0,1,5.2,6.4);P(g,'#d23c34',[[-5.1,0],[5.1,0],[4.9,3.4],[-4.9,3.4]]);P(g,'#d23c34',[[-4,-3.4],[0,-6.4,4,-3.4],[0,-2.6,-4,-3.4]]);E(g,'#fff',-1.8,-1,1,1.8)})}},
 [30,330,20,10.6,7,.8],g=>{P(g,'#efe6d2',[[-6.6,0],[8,0],[8.6,29],[-7,29]]);for(let y=3;y<28;y+=5)L5(g,'#2f4a78',1.8,[[-6.6,y],[1,y+1,8.2,y]])});
// the glass orchard: he picked it, against advice. every bit of it hangs on its own thread
const GLC=['#ff9ccf','#b98cf0','#8fe6d0','#ffd98a','#8cc4ff'],shard=(g,c,l,w,k)=>{P(g,INK5,[[0,-1.4],[w+1.3,l*.34],[w*.3,l+1.8],[-w-1.2,l*.46]]);P(g,c,[[0,0],[w,l*.36],[w*.3,l],[-w,l*.46]]);g.save();g.globalAlpha*=.34;P(g,'#fff',[[0,0],[w*.2,l*.4],[-w*.2,l*.8],[-w,l*.46]]);g.restore();L5(g,'#fff',.8,[[w*.1,1],[w*.8,l*.36],[w*.3,l*.9]])};
add('g_glass','Picked Glass','The Glass Orchard',{coat:'#3c2350',shade:'#241234',inner:'#6e3a78',trim:'#8a5aa8',sleeve:'#2c1a3e',arm:.96,cuff:7.2,leg:'#231531',len:.98,flare:7.2,shoe:'#160c20',shirt:'#3c2350',scarf:['#d873b0','#8a3a74','#ffd3ec'],
 legd:(g,L)=>{for(let i=0;i<3;i++)E(g,GLC[i],L*(.3+i*.24),i%2?1.4:-1.2,1)},
 over:(g,t)=>{const row=(n,y0,l,k,w,sp)=>{for(let i=0;i<n;i++){const u=n===1?.5:i/(n-1),x=-10.6+u*23.4,y=y0+Math.sin(u*Math.PI)*4,p=pend('gl'+k+i,x,y,l+(i*7%3)*2.2,3,{heavy:1.5+(i%3)*.4,drag:.9}),l5=l+(i*7%3)*2.2,a=lim(ang([[x,y],p[2]],1)-1.57,-1,.95),e=[x-Math.sin(a)*l5,y+Math.cos(a)*l5];L5(g,'#e8d8f4',.8,[[x,y],e]);at5(g,e[0],e[1]-1,a,g=>shard(g,GLC[(i*2+k)%5],sp+(i*5%3)*1.6,w,i))}};
  row(5,8,13,1,3.7,12);row(6,3,6,0,4,12);P(g,INK5,[[-9.4,-3.4],[11,-3.4],[14.6,4],[2,10.4,-12.4,4.4]]);P(g,'#5a3474',[[-8.6,-2.8],[10.2,-2.8],[13.2,3.4],[2,8.6,-11,3.8]]);for(let i=0;i<7;i++){const u=i/6,x=-9+u*20,y=2.6+Math.sin(u*Math.PI)*3.4;at5(g,x,y,(u-.5)*-.7,g=>{P(g,INK5,[[-2.4,-3],[2.4,-3],[1.8,2.6],[-1.8,2.6]]);P(g,GLC[(i*3)%5],[[-1.7,-2.3],[1.7,-2.3],[1.2,1.9],[-1.2,1.9]]);P(g,'#fff',[[-1.3,-1.9],[.2,-1.9],[-.7,.6]])})}
  const tw=(t*.013)%1,i=(t*.013|0)%6,x=-9+i*4,y=20+(i*7)%9;g.save();g.globalAlpha*=Math.sin(tw*Math.PI);L5(g,'#fff',1.1,[[x-3,y],[x+3,y]]);L5(g,'#fff',1.1,[[x,y-4],[x,y+4]]);g.restore()}},
 [18,342,27,10.4,7,.7],g=>{P(g,'#4a2c62',[[-6.4,0],[8,0],[8.4,27],[-6.8,27]]);for(let i=0;i<4;i++)L5(g,'#6e4a8a',.8,[[-5+i*4,6],[-5.4+i*4,26]])});
// the quiet: the curtain. all of it
add('g_curtain','Last Curtain','The Quiet',{coat:'#a8182c',shade:'#5c0a1a',inner:'#d8a63c',trim:'#e8bc4c',sleeve:'#17131e',arm:.98,cuff:6.8,leg:'#17131e',len:.98,flare:7.8,shoe:'#0c0a12',shirt:'#f3ecdc',glove:'#f3ecdc',scarf:['#e8bc4c','#a8791c','#fff0b8'],
 legd:(g,L)=>L5(g,'#3a3248',1.2,[[0,3],[L*.96,2.6]]),
 over:(g,t)=>{const J=lim(boing('cu',.1,.88,.2,.5),-5,5),M=lim(boing('cv',.08,.9,.7,0),-6,6);
  // the pelmet, in scallops, with a fringe on it
  for(let i=0;i<4;i++){const x=-12+i*6.8,y=1.6+Math.sin((i+.5)/4*Math.PI)*2.6,s=J*.5*(i%2?1:.7);for(let k=0;k<5;k++){const u=k/4,fx=x+u*7.6,fy=y+3+Math.sin(u*Math.PI)*(8+s);L5(g,INK5,2.4,[[fx,fy-1],[fx+M*.16,fy+4.6]]);L5(g,'#e8bc4c',1.3,[[fx,fy-1],[fx+M*.16,fy+4.2]])}P(g,INK5,[[x-.9,y-4],[x+8.4,y-4],[x+8,y+4.6],[x+3.8,y+17+s*2,x-.5,y+4.6]]);P(g,'#c2263a',[[x,y-3.4],[x+7.6,y-3.4],[x+7.2,y+4],[x+3.8,y+14.4+s*2,x+.3,y+4]]);P(g,'#e0485a',[[x+2.6,y-3],[x+5,y-3],[x+4.6,y+7]]);L5(g,'#7a1022',.9,[[x+1.4,y-2],[x+2.2,y+5]]);L5(g,'#7a1022',.9,[[x+6.4,y-2],[x+5.6,y+5]])}
  P(g,INK5,[[-12,-4],[13.4,-4.4],[15,2],[1.6,5.6,-13.4,2.4]]);P(g,'#a8182c',[[-11,-3.2],[12.4,-3.6],[13.6,1.4],[1.6,4.4,-12,1.6]]);L5(g,'#e8bc4c',1.5,[[-12.4,1.4],[1.6,4.4,13.8,1.2]]);
  // the rope that lifts it, and a tassel on each end
  for(const [x,y,l,k] of [[5.4,6,16,0],[9,5,10.6,1]]){const p=pend('ts'+k,x,y,l,5,{heavy:1.5,drag:.95}),e=p[4];L5(g,INK5,3.6,p);L5(g,'#e8bc4c',2.2,p);at5(g,e[0],e[1],ang(p,4)-1.57,g=>{P(g,INK5,[[-3.2,1],[3.2,1],[4.6,11.6],[-4.6,11.6]]);P(g,'#d8a63c',[[-2.4,1.6],[2.4,1.6],[3.6,10.8],[-3.6,10.8]]);for(const q of [-2,0,2])L5(g,'#8a6414',.7,[[q*.6,3.4],[q,10.4]]);E(g,INK5,0,.6,3.4);E(g,'#ffe08a',0,.4,2.5)})}}},
 [52,308,60,20,12,.1],g=>{P(g,'#17131e',[[-6.6,0],[8.2,0],[8.8,28],[-7,28]]);P(g,'#f3ecdc',[[-1.4,0],[6.6,0],[4.6,19],[1.8,21],[-.2,18]]);for(const y of [7,12,17])E(g,'#17131e',2.4,y,.9);P(g,'#c2263a',[[-1.6,2.4],[2.4,4],[6.2,2],[6.4,6.6],[2.4,5.4],[-1.4,7]])});
// the long afternoon: somebody's kite, still trying to go
const kite5=(g,k)=>{P(g,INK5,[[0,-31],[19.4,-7],[0,29],[-19.4,-7]]);P(g,'#39a6a0',[[0,-28.6],[-17,-6.8],[0,-6.8]]);P(g,'#f7e3a6',[[0,-28.6],[17,-6.8],[0,-6.8]]);P(g,'#f08a3c',[[0,-6.8],[-17,-6.8],[0,26.2]]);P(g,'#e0563c',[[0,-6.8],[17,-6.8],[0,26.2]]);L5(g,'#7a5230',1.5,[[0,-28],[0,26]]);L5(g,'#7a5230',1.5,[[-16.6,-6.8],[k*1.4,-9.4,16.6,-6.8]]);L5(g,'#fff6d8',1,[[-7,-15],[-3,-20]]);P(g,'#fff6d8',[[5,-3],[11,-3],[6,8],[2,8]])};
add('g_kite','Kite Weather','The Long Afternoon',{coat:'#f2ead6',shade:'#c2b592',inner:'#d8caa4',trim:'#39a6a0',sleeve:'#f2ead6',arm:-.08,cuff:10.4,leg:'#5a86b0',len:.12,flare:10.4,shoe:'#d8583c',sole:'#fff',shirt:'#f2ead6',sock:'#f7f0e0',scarf:['#e0563c','#93301e','#f7e3a6'],
 behind:(g,t)=>{const a=lim(boing('kt',.05,.93,.5,0)*.05,-.5,.5)+Math.sin(t*.045)*.07,y=lim(boing('ku',.06,.92,0,.6),-6,6);const A5=-.34+a,bx=-25-Math.sin(A5)*22,by=15-y+Math.cos(A5)*22,p=pend('kq',bx,by,21,9,{heavy:.55,drag:.93});L5(g,INK5,2.8,p);L5(g,'#f7e3a6',1.4,p);for(const i of [2,4,6,8]){at5(g,p[i][0],p[i][1],ang(p,i),g=>{const q=['#e0563c','#39a6a0','#f7c84a','#f08a3c'][i/2-1];for(const f of [-1,1]){P(g,INK5,[[-.8,0],[-4,f*6.4],[4,f*6.4]]);P(g,q,[[-.2,0],[-2.8,f*5.4],[2.8,f*5.4]])}E(g,INK5,0,0,1.7);E(g,'#fff6d8',0,0,1)})}
   g.save();g.translate(-25,15-y);g.rotate(A5);g.scale(.84,.84);kite5(g,lim(boing('kb',.2,.8,.4,.3),-3,3));g.restore()},
 over:g=>{for(const q of [[[-6.4,-2],[2,9,9.6,17]],[[9,-2.4],[1,9,-7.4,17]]]){L5(g,INK5,3.6,q);L5(g,'#a86a3c',2.2,q)}E(g,INK5,1.4,7.6,3);E(g,'#f7c84a',1.4,7.4,2.1);const p=pend('sp',8,20,10,4,{heavy:1.4});L5(g,'#fff6d8',1.2,p);at5(g,p[3][0],p[3][1]+2,ang(p,3)-1.57,g=>{P(g,INK5,[[-5,-3],[5,-3],[5,4.4],[-5,4.4]]);P(g,'#f7e3a6',[[-3,-2.2],[3,-2.2],[3,3.6],[-3,3.6]]);for(const x of [-4,2.6])P(g,'#a86a3c',[[x,-2.4],[x+1.5,-2.4],[x+1.5,3.8],[x,3.8]]);for(const y of [-1,1,2.8])L5(g,'#c2a860',.6,[[-2.4,y],[2.4,y-.6]])})}},
 [24,336,30,11.4,8,.45],g=>{P(g,'#f2ead6',[[-6.6,0],[8.2,0],[8.8,30],[-7,30]]);for(const y of [6,12,18,24])E(g,'#39a6a0',2.6,y,1.1);L5(g,'#c2b592',.9,[[4.4,1],[4.8,29]]);P(g,'#5a86b0',[[-7.2,26],[8.8,26],[9.2,33],[-7.6,33]])});
// the last carnival: every ticket he ever won, and the one prize
const tick5=(g,p,w)=>{strip(g,p,w,'#f4e6c4',INK5);for(let i=1;i<p.length;i++){const a=ang(p,i),m=[(p[i][0]+p[i-1][0])/2,(p[i][1]+p[i-1][1])/2],l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);at5(g,m[0],m[1],a,g=>{P(g,i%2?'#d8383c':'#f4e6c4',[[-l*.42,-w*.42],[l*.42,-w*.42],[l*.42,w*.42],[-l*.42,w*.42]]);L5(g,i%2?'#f4e6c4':'#d8383c',.8,[[-l*.2,0],[l*.2,0]])})}};
add('g_prize','Prize Every Time','The Last Carnival',{coat:'#2f7a5a',shade:'#1a4a38',inner:'#f0c24a',trim:'#f0c24a',edge:1,sleeve:'#f4e6c4',arm:.4,cuff:11,leg:'#f4e6c4',len:.92,flare:10,shoe:'#2a1a1e',shirt:'#f4e6c4',scarf:['#d8383c','#861a20','#f4e6c4'],
 sld:(g,L)=>{P(g,'#d8383c',[[L*.7,-5],[L*.96,-5],[L*.96,5],[L*.7,5]])},legd:(g,L)=>{for(const y of [-3.4,0,3.4])L5(g,'#d8383c',1.7,[[0,y],[L*.9,y*1.1]])},
 over:(g,t)=>{[[-9,2,24,0],[-4,6,19,1],[11.4,2,17,2]].forEach(([x,y,l,k])=>tick5(g,pend('tk'+k,x,y,l,6,{heavy:.6,drag:.9}),4.6));
  const Y=lim(boing('tb',.13,.85,0,.4),-3,3);for(const [q,r] of [[0,0],[1,4.4]]){const p=[];for(let i=0;i<8;i++){const u=i/7;p.push([-10.8+u*24,-1+r+Math.sin(u*Math.PI)*(5.4+Y*.5)+(q?1:0)])}tick5(g,p,4.8)}
  // the fish. it's fine. the water keeps level and the fish keeps going
  const p=pend('fs',8.6,16,15,5,{heavy:1.7,drag:.955}),e=p[4],a=ang(p,4)-1.57;L5(g,INK5,2.4,p);L5(g,'#fff',1.1,p);at5(g,e[0],e[1],a,g=>{const B=[[-2,0],[2,0],[3,3],[9.6,6,8.8,14],[7,20,0,20],[-7,20,-8.8,14],[-9.6,6,-3,3]];P(g,INK5,B.map(q=>q.map((v,i)=>v*1.13+(i%2?-.8:0))));P(g,'#dff3f6',B);g.save();g.beginPath();B.forEach((q,i)=>i?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.clip();g.save();g.translate(0,8);g.rotate(-a);P(g,'#7cc8e0',[[-16,0],[0,Math.sin(t*.09)*1.2,16,0],[16,24],[-16,24]]);g.restore();const f=Math.sin(t*.031),d=Math.cos(t*.031)>0?1:-1;g.translate(f*3.4,13.4+Math.sin(t*.07));g.scale(d,1);P(g,'#c8541c',[[-2.4,0],[-6,-3],[-5.2,0],[-6,3]]);E(g,'#ff8a30',0,0,3.6,2.4);E(g,'#ffc27a',.6,.8,2.2,1);E(g,INK5,2,-.5,.6);g.restore();L5(g,'#fff',1.2,[[-6,7],[-7.2,12]]);L5(g,'#d8383c',2.2,[[-2.4,1.4],[2.4,1.4]])})}},
 [26,334,30,13,8,.5],g=>{P(g,'#f4e6c4',[[-6.6,0],[8.2,0],[8.8,28],[-7,28]]);P(g,'#2f7a5a',[[-7,0],[-3,0],[-2,28],[-7.4,28]]);for(const y of [15,20,25])E(g,'#f0c24a',2,y,1.3)});
// all of it: inch's map, folded into something he can wear, with the way he went drawn on it
const way5=(g,p)=>{g.save();g.setLineDash([3,2.4]);L5(g,'#c4283a',1.6,p);g.restore()};
add('g_map','The Whole Map','the whole underground',{coat:'#e8d6a6',shade:'#bb9c62',inner:'#8a6a3c',trim:'#a3202c',sleeve:'#7a5a3c',arm:.9,cuff:8.2,leg:'#4a3a30',len:.9,flare:9,shoe:'#2c1f18',boot:1,shirt:'#e8d6a6',glove:'#2c1f18',scarf:['#a3202c','#5c0f18','#e8d6a6'],
 legd:(g,L)=>{P(g,'#6e5a48',[[L*.02,1],[L*.4,1],[L*.4,5],[L*.02,5]])},
 behind:g=>{const a=lim(boing('mr',.12,.86,.2,.3)*.06,-.3,.3);at5(g,-10,13,.42+a,g=>{P(g,INK5,[[-4.4,-19],[4.4,-19],[4.4,19],[-4.4,19]]);P(g,'#7a4a2c',[[-3.4,-14],[3.4,-14],[3.4,18],[-3.4,18]]);P(g,'#a3703f',[[.4,-14],[2.4,-14],[2.4,18],[.4,18]]);P(g,'#f4e6c0',[[-3,-18],[3,-18],[2.8,-13.6],[-2.8,-13.6]]);for(const y of [-9,12])P(g,'#e8bc4c',[[-3.6,y],[3.6,y],[3.6,y+2],[-3.6,y+2]])})},
 over:(g,t)=>{const J=lim(boing('mp',.18,.82,.1,.5),-4,4);
  // the front is one stiff sheet with folds in it. it flaps, it doesn't drape
  g.save();g.translate(1,2);g.transform(1,0,lim(boing('mq',.12,.86,.5,0),-3,3)*.03,1+J*.012,0,0);P(g,INK5,[[-13.4,-3],[13,-3.4],[17.4,33],[9.4,30.6],[1.4,34.6],[-7.4,31],[-16,33.6]]);const fo=['#f0e0b4','#dcc58e','#f0e0b4','#dcc58e'],X=[[-12.4,-14.8],[-5.6,-7],[.8,1.4],[6.6,9],[12,16]];for(let i=0;i<4;i++)P(g,fo[i],[[X[i][0],-2.4],[X[i+1][0],-2.4],[X[i+1][1],[32,29.6,33.2,29.6,31.4][i+1]],[X[i][1],[32,29.6,33.2,29.6,31.4][i]]]);
  L5(g,'rgba(120,84,40,.55)',.8,[[-13.4,10],[12.8,9.6]]);L5(g,'rgba(120,84,40,.55)',.8,[[-14,21],[14.4,20.6]]);
  for(const [c,p] of [['#5a8f94',[[-10,3],[-3,1],[-2,6],[-9,8]]],['#7fa05a',[[-12,13],[-5,11.6],[-4,18],[-11,19]]],['#c4683c',[[-11,23],[-3,22],[-2,28],[-10,28.4]]],['#9a78b0',[[4,2.4],[10,3],[10.4,8],[4.6,7.6]]],['#8f8a84',[[5,12.4],[11.4,12],[12,18.6],[5.4,19]]],['#c99a3c',[[4.4,23],[12,22.6],[12.6,27.4],[5,28]]]]){P(g,c,p);L5(g,'#4a2e1c',.9,[...p,p[0]])}
  way5(g,[[-7,5],[-1,10,-8,15],[-2,21,-6,25],[4,24,8,25],[4,19,9,15],[3,10,7,5]]);const x=7,y=5;L5(g,'#a3202c',1.5,[[x-2,y-2],[x+2,y+2]]);L5(g,'#a3202c',1.5,[[x+2,y-2],[x-2,y+2]]);g.restore();
  P(g,INK5,[[-11,-5],[12,-5.4],[16,4],[9,8],[2,2.4],[-6,8.4],[-13.4,3.6]]);P(g,'#f4e6c0',[[-10,-4.2],[1.6,-4.2],[1.4,1.6],[-6,6.8],[-12,3.2]]);P(g,'#dcc58e',[[2,-4.2],[11.4,-4.6],[14.6,3.4],[9,6.6],[2.2,1.4]]);
  const p=pend('cp',2,3,12,5,{heavy:1.7,drag:.95}),e=p[4];L5(g,INK5,2.6,p);L5(g,'#a3202c',1.4,p);E(g,INK5,e[0],e[1]+4,5.6);E(g,'#d8a63c',e[0],e[1]+4,4.6);E(g,'#fbf4e0',e[0],e[1]+4,3.3);at5(g,e[0],e[1]+4,Math.sin(t*.05)*.5+lim(boing('cn',.03,.95,.8,.3),-3,3),g=>{P(g,'#c4283a',[[0,-3],[1,0],[-1,0]]);P(g,'#2a1c24',[[0,3],[1,0],[-1,0]])})}},
 [40,320,36,15,7,.95],g=>{P(g,'#7a5a3c',[[-6.6,0],[8.2,0],[8.8,28],[-7,28]])});
}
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
function gdGive(i){const sv=S.sv,k=GDP[i][0];gd5().f[i]=1;if(P5Rig.FITS[k]){if(!sv.fits.includes(k))sv.fits.push(k)}else{if(!sv.ch.includes(k))sv.ch.push(k);if(!sv.eq.includes(k)&&sv.eq.length<sv.slots)sv.eq.push(k)}saveGame()}
const gdGot=i=>!!S.sv.gd&&!!S.sv.gd.f&&!!S.sv.gd.f[i],GDL=560;
function gdStart(i){gdGive(i);const k=GDP[i][0];let b=null;if(P5Rig.FITS[k]){b=new Body(1);b.dress(k);b.scarf='red'}S.gdS={i,t:0,b};S.gl=null;snd('paper',{v:.9});snd('page',{v:.6})}
function gdStampTick(){const q=S.gdS;if(!q)return;q.t++;S.title=null;if(q.b){q.b.play('idle');q.b.update(0,0,1,{floor:0,wind:-.5-.5*Math.sin(q.t*.05)})}
 if(q.t===46){snd('knock',{v:1,r:.6});snd('thunk',{v:.9,r:.7});punch(0,5);buzz(130,.5,.4)}if(q.t===58){snd('chimes',{v:.8,r:q.i===11?.7:1});ring(S.p.x,S.p.y-46,'#ffe28a',q.i===11?300:170)}
 if((S.lair||S.ar||S.bs&&S.bs.on)&&q.t<GDL-30&&q.t>60)q.t=GDL-30;if(q.t>GDL)S.gdS=null}
// a rubber stamp, a bit dry on one side
function gdInk(x,y,r,k=1,a=1,ro=-.2){const g=ctx;g.save();g.translate(x,y);g.rotate(ro);g.scale(k,k);g.globalAlpha*=a;g.strokeStyle='#b3202c';g.fillStyle='#b3202c';g.lineCap='round';for(const [q,w] of [[r,r*.09],[r*.8,r*.04]]){g.lineWidth=w;for(let i=0;i<9;i++){const s=i/9*TAU+.1;g.beginPath();g.arc(0,0,q,s,s+TAU/9*(H0(i,q|0,5)>.2?1:.72));g.stroke()}}
 // a needle and one stitch through it
 g.lineWidth=r*.12;g.beginPath();g.moveTo(-r*.42,r*.36);g.lineTo(r*.4,-r*.42);g.stroke();g.lineWidth=r*.06;g.beginPath();g.moveTo(r*.4,-r*.42);g.bezierCurveTo(r*.72,-r*.2,r*.1,r*.08,r*.42,r*.34);g.stroke();g.beginPath();g.moveTo(-r*.52,-r*.1);g.lineTo(-r*.2,-r*.34);g.moveTo(-r*.5,-r*.36);g.lineTo(-r*.2,-r*.08);g.stroke();g.restore()}
const gdWrap=(s,w,f)=>{ctx.font=f;const L=[];let q='';for(const o of s.split(' ')){const u=q?q+' '+o:o;if(ctx.measureText(u).width>w){L.push(q);q=o}else q=u}L.push(q);return L};
// what the charm looks like: a bit of felt with a thing sewn on it
function gdChip(i,x,y){const g=ctx,l=(c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,j)=>j?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.stroke()},c=['','#5f7f3c','#5a7fb0','','#8a3a24','','#7fa9c8','','','#8a6a3c','#7a2438'][i]||'#6b4a30';g.save();g.translate(x,y);g.rotate(-.06);
 g.fillStyle='rgba(60,36,20,.35)';g.beginPath();g.arc(2,4,34,0,TAU);g.fill();g.fillStyle='#1a1018';g.beginPath();g.arc(0,0,35,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.arc(0,0,32,0,TAU);g.fill();g.setLineDash([5,5]);g.strokeStyle='#f3e6c8';g.lineWidth=2;g.beginPath();g.arc(0,0,26.5,0,TAU);g.stroke();g.setLineDash([]);const K5='#1a1018',O='#fbf0d6';
 for(const [w,q] of [[7.4,K5],[3.6,O]]){if(i===1){l(q,w,[[0,15],[0,-4]]);l(q,w,[[0,4],[-13,2,-13,-9]]);l(q,w,[[0,-3],[12,-5,12,-15]])}if(i===2)for(const [a,b] of [[-10,6],[0,-4],[10,6]]){l(q,w,[[a,b+9],[a,b-6]]);l(q,w,[[a-4,b-2],[a,b-7],[a+4,b-2]])}
  if(i===4){l(q,w,[[-13,8],[-10,-6],[2,-11],[13,-2],[11,10],[-2,13],[-13,8]]);l(q,w,[[-4,2],[2,-3],[5,5]])}if(i===6){l(q,w,[[-7,13],[8,13],[9,-5],[1,-15,-7,-6],[-7,13]]);l(q,w,[[-7,3],[-16,-1],[-13,-8],[-7,-4]])}
  if(i===9){l(q,w,[[0,-9],[-8,-14,-15,-10],[-15,10],[-8,6,0,11],[8,6,15,10],[15,-10],[8,-14,0,-9],[0,11]])}if(i===10){l(q,w,[[-13,-6],[0,-13,13,-6],[13,8],[0,15,-13,8],[-13,-6],[0,1,13,-6]])}}g.restore()}
function gdStampDraw(){const q=S.gdS;if(!q||S.seq||S.talk||S.mode)return;const g=ctx,[k,line,who]=GDP[q.i],F=P5Rig.FITS[k],c=!F&&CHX(k),t=q.t,a=clamp(Math.min(t/22,(GDL-t)/26),0,1),e=1-Math.pow(1-a,3),w=640,h=186,x=W/2-w/2,y=66-(1-e)*30;g.save();g.globalAlpha=a;g.save();g.translate(4,7);tornBox(x,y,w,h,'rgba(0,0,0,.45)',q.i+3);g.restore();tornBox(x,y,w,h,'#e9d9b0',q.i+3);
 g.strokeStyle='rgba(90,60,30,.22)';g.lineWidth=1.4;for(const u of [x+w/3,x+w*2/3]){g.beginPath();g.moveTo(u,y+5);g.lineTo(u+1,y+h-5);g.stroke()}g.strokeStyle='rgba(120,80,40,.34)';g.lineWidth=1.2;g.beginPath();g.moveTo(x+126,y+16);g.lineTo(x+126,y+h-16);g.stroke();
 if(q.b&&q.b.j){g.save();g.beginPath();g.rect(x+5,y+5,w-10,h-10);g.clip();g.translate(x+66,y+h-24);g.scale(1.22,1.22);g.fillStyle='rgba(70,42,20,.25)';g.beginPath();g.ellipse(0,2,24,4,0,0,TAU);g.fill();q.b.draw(g,{rim:'#ffe9c4'});g.restore()}else if(c)gdChip(q.i,x+66,y+h/2);
 const X=x+146,R5=w-166;text(gdPl(q.i),X,y+37,31,'#2a1a14','left',SF,'700');text(q.i===11?'Every place. Nothing left to find':'You’ve seen it all, and found it all',X,y+63,15,'#6b4a30','left',SF,'italic 600');
 {const u=clamp((t-60)/20,0,1);g.globalAlpha=a*u;text(F?F.name:k,X,y+93,20,'#8a1624','left',SF,'700');text(F?'New outfit. Change in Outfits, or at any branch':c[1],X,y+115,15,'#4a3024','left',SF,'500')}
 {const u=clamp((t-95)/24,0,1);g.globalAlpha=a*u;const L=gdWrap('“'+line+'”',R5,`italic 600 16px ${SF}`);L.forEach((s,i)=>text(s,X,y+(L.length>1?139:144)+i*18,16,'#2a1c24','left',SF,'italic 600'));text(who,x+w-20,y+h-9,13,'#7a5a3c','right',SF,'600')}
 g.globalAlpha=a;if(t>38){const u=clamp((t-38)/8,0,1);gdInk(x+w-62,y+50,37,2.3-1.3*u*u,u*.92,-.24)}g.restore()}
// on the map: the stamp next to the name, and what was written there if you point at it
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
 if(calm&&!S.note&&!S.gdS&&!S.title&&S.t%120===60)for(let i=0;i<12;i++)if(!d.f[i]&&gdDone(i)){gdStart(i);break}}
{const s0=supTick;supTick=function(){s0();if(S&&!S.seq)gdTick()};
 const d0=goalDraw;goalDraw=function(sx,sy){d0(sx,sy);if(V5.on||RU5||!S.sv.ms)return;const q=S.gl,y=S.sv.gad.length?186:134,V=GDV;
  if(q&&q.t>0&&(q.rm||S.sv.gd&&S.sv.gd.q<GDQ)&&!gdOff()&&gdFree()&&!S.lair&&!S.ar&&!S.pan&&!(S.bs&&S.bs.on)){const g=goal();if(g&&g[0]){ctx.save();ctx.globalAlpha=.8*clamp(Math.min(q.t/26,(520-q.t)/50),0,1);hint(['@quest','shows you this'],74,y+(g[1]?49:28),'left','#d8cbb8',14);ctx.restore()}}
  if(V.h>.02&&!q&&gdFree()){ctx.save();ctx.globalAlpha=V.h*.72;ctx.shadowColor='#000';ctx.shadowBlur=8;hint(['@quest','where to go next'],36,y,'left','#e9dcc4',15);ctx.restore()}
  gdStampDraw()}}
const GDT={rgn:()=>rgn5(),hid:()=>SEC,no:GDNO,V:()=>GDV,last:()=>gdLast(),goal:()=>goal(),give:i=>gdStart(i),P:GDP,near:()=>gdNear(),
 shelf:()=>ITEMS.nettle.filter(i=>i.ok()).map(i=>i.n),stamp:()=>S.gdS};
