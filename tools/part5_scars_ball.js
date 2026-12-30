// ================= the masked ball. everybody's hiding, and one of them sells names =================
{
const {X,Y,OX,OY,mix,h9,rr,K5,F5,INKW,PPL}=SC5.H,Lz=SC5.L,{LIB,FT}=Lz,{suit}=SC5.MK,k9=()=>S.sv.k9,TA=Math.PI*2,kn=(a,b)=>{note(a,b||'');S.note.kr=1},say9=(L,d)=>say(L,d);
const MSK={fox:'a fox',moon:'a moon',crow:'a crow',hare:'a hare'},MC={gold:['#dcae4c','gold'],red:['#b02c40','red'],white:['#efe8e0','white']},CO={blue:['#2c3c6c','#c8d4f0','blue'],green:['#24503e','#d8c88a','green'],black:['#1c1822','#b8a0c0','black'],wine:['#5a1830','#e8c0a0','wine']};
// ---- the masks. they go over the ring, never instead of it
const mask=(k,c)=>g=>{const d=mix(c,'#1a0c1e',.32),el=(x,y,a,b,q,r)=>{g.fillStyle=q;g.beginPath();g.ellipse(x,y,a,b,r||0,0,TA);g.fill()},P=(L,ins)=>{F5(g,INKW,L.map(([x,y])=>[x*1.16,y*1.16-.4]));F5(g,c,L);ins&&F5(g,d,ins)};
 if(k==='fox'){P([[-13,-6],[-13,-24],[-4,-14],[6,-14],[14,-24],[15,-5],[23,3],[12,7],[0,8],[-10,4]],[[-13,-6],[-13,-24],[-9,-16],[-6,4],[-10,4]]);el(22,2,2.4,2,INKW)}
 else if(k==='moon'){g.fillStyle=INKW;g.beginPath();g.arc(1,-2,19,-2.5,1.5);g.quadraticCurveTo(12,-2,-14,-13);g.fill();g.fillStyle=c;g.beginPath();g.arc(1,-2,16.4,-2.4,1.4);g.quadraticCurveTo(14,-2,-11,-13);g.fill()}
 else if(k==='crow'){P([[-13,-4],[-9,-15],[4,-17],[13,-10],[32,3],[13,5],[2,7],[-10,4]],[[13,-10],[32,3],[13,1]]);for(let i=0;i<4;i++)K5(g,c,2.4,[[-8+i*4,-14],[-13+i*4,-25+i]])}
 else{P([[-13,-4],[-10,-13],[4,-15],[14,-9],[16,1],[8,7],[-8,5]]);for(const x of [-5,5]){F5(g,INKW,[[x-4.6,-12],[x-6,-36],[x,-41],[x+5,-34],[x+4.6,-12]]);F5(g,c,[[x-2.6,-12],[x-3.6,-34],[x,-37],[x+2.8,-33],[x+2.6,-12]]);K5(g,d,1.6,[[x,-15],[x,-32]])}}
 for(const x of k==='moon'?[9]:[0,9]){el(x,-3,3.4,2.4,INKW,.2);el(x+.8,-3.2,1,1,'#fff4d8')}K5(g,'rgba(255,255,255,.5)',1.4,[[-7,-9],[-1,-12,7,-11]])};
// ---- the room
const h={wp:['#4a1226','#6a1c34','#d8a850'],pal:['#170810','#34101e','#6e3040','#e8b878']};
const BG={ball:{make:()=>({w:SC5.PAN(9871,h.pal,h.wp,[260,760,1260,1760],{cur:'#7a1a30',rim:'#f0c878',fog:h.pal[1],fine:1})}),draw(g,B,cx,cy,z,t){g.fillStyle=h.pal[0];g.fillRect(0,0,W,H);Lz.lay(g,B.w,.12,cx,cy,z,{my:44,mx:64});
  // the ones further back never stop. three at a time, like the music
  for(let i=0;i<9;i++){const u=((i*190+Math.sin(t*.008+i)*70-cx*.18+t*.12)%1710+1710)%1710-200,b=Math.abs(Math.sin(t*.052+i))*5,s=Math.sin(t*.026+i*1.3);g.save();g.globalAlpha=.42;g.translate(u,H*.66-(cy-Y(42))*.12-b);g.scale(.86,.86);g.fillStyle='#12060e';for(const d of [-1,1]){const x=d*13*Math.max(.25,Math.abs(s));g.beginPath();g.moveTo(x-7,-70);g.quadraticCurveTo(x+d*2,-40,x+d*30+s*8,4);g.lineTo(x-d*6,4);g.quadraticCurveTo(x-d*8,-40,x+7,-70);g.fill();g.strokeStyle='#12060e';g.lineWidth=5;g.beginPath();g.arc(x+d*2,-84,9.5,0,TA);g.stroke()}g.restore()}
  Lz.bk.rays(g,t,cx,[[330,200,-20,.2],[760,240,10,.22],[1130,190,40,.18]],'255,206,130');Lz.bk.haze(g,'60,20,24',0,.24)}}};
const G0={a:h.pal[2],b:'#0a0408',d:['#7e3a48',h.pal[1],'#5a2434','#e0b070'],m:[h.pal[1],h.pal[0],'#2a0c18'],k:'#0c0408',r:1.1,under:SC5.UN.fine,e:'rgba(255,220,170,.36)',cap:'runner',c:['#b8925a','#a07c48','#caa56c']};
const D=SC5.DIG('ball9',733,{n:'The Masked Ball',my:46,start:[18,57],seeds:[[18,57]],bg:BG,places:{ball:{n:'The Masked Ball',s:'Nobody’s anybody till midnight',bg:'ball',g:G0,amb:'#f4c890',song:'marrow'}},lk:'lath'}),R=D.R,RM=D.room('ball',10,118,58,22,'hall',{amp:0});
for(const x of [26,46,64,82,102]){R.props.push(['chande',x,Lz.st9(RM.ca,x)+2,{}]);R.lights.push([x,41,760,'#ffc880',.55])}
for(const x of [34,56,74,94])R.props.push(['bust9',x,57,{}]);for(const x of [22,50,88,110])R.props.push(['candles',x,57,{}]);R.props.push(['door9d',14,57,{}],['punch9',64,57,{}]);
LIB.punch9={w:3,h:2,d:(g,u,f)=>{F5(g,INKW,[[u-74,f-46],[u+74,f-46],[u+80,f],[u-80,f]]);F5(g,'#efe4dc',[[u-70,f-43],[u+70,f-43],[u+76,f-2],[u-76,f-2]]);for(let i=0;i<9;i++)K5(g,'rgba(120,70,90,.35)',3,[[u-64+i*16,f-42],[u-68+i*17,f-3]]);rr(g,u-76,f-52,152,10,'#a07a34',3.4,3);g.fillStyle=INKW;g.beginPath();g.ellipse(u,f-56,32,21,0,Math.PI,TA,true);g.fill();g.fillStyle='#b8d0dc';g.beginPath();g.ellipse(u,f-57,28.6,17,0,Math.PI,TA,true);g.fill();g.fillStyle='#b02440';g.beginPath();g.ellipse(u,f-58,28,6,0,0,TA);g.fill();for(const x of [-56,-44,44,57]){rr(g,u+x-4,f-66,8,14,'#c8dce4',2.2,2);g.fillStyle='#b02440';g.fillRect(u+x-2.4,f-60,4.8,6)}}};
// ---- whoever it is. he fences, and he's better than he looks
SC5.EL.elite('el_ball','The Guest of Honour',{hp:44,sc:1.34,h:106,k:'#e8b04c',c:'#e4dcd4',mask:mask('crow','#dcae4c'),wp:'sabre',wc:['#e8ecf4','#dcae4c'],mv:['cuts','zip','drop','throw','wait'],sp:5.2,rg:146,wu:18,fit:SC5.EL.suit('el_ball','#1c1822','#dcae4c',{len:50,st:1,leg:'#141018',belt:'#dcae4c'})});FT.el_ball.te=22;
let J=null;const KM=Object.keys(MSK),KC=Object.keys(MC),KO=Object.keys(CO),same=(a,b)=>a.m===b.m&&a.c===b.c&&a.o===b.o;
const pick=L=>L[Math.random()*L.length|0],roll=()=>({m:pick(KM),c:pick(KC),o:pick(KO),w:Math.random()<.4?1:0});
const CL={m:t=>[['bg','He sells them by the street, I heard. '+({fox:'He’s come as a fox.',moon:'Half a moon on his face.',crow:'There’s a beak on him.',hare:'Long ears. Honestly.'})[t.m]],['bg','Names, darling. Not fish.'],['bg',({fox:'A fox. As if we wouldn’t guess.',moon:'The moon. Very original.',crow:'Something with a beak. It put me off my drink.',hare:'He’s a hare tonight.'})[t.m]]],
 c:t=>[['bg','The mask’s '+MC[t.c][1]+'. That’s all I noticed. I was bored.'],['bg','He had it done in '+MC[t.c][1]+'. Not cheap.']],o:t=>[['bg','He spilt something on that '+CO[t.o][2]+' coat. Nobody told him.'],['bg','I’d know the coat anywhere. '+CO[t.o][2][0].toUpperCase()+CO[t.o][2].slice(1)+'. Last year’s.']],
 w:t=>[['bg',t.w?'He doesn’t dance. He stands there and counts us.':'Oh, he dances. He never bloody stops.'],['bg',t.w?'By the wall. He’s always by a wall.':'On his feet all night. You’d think he’d sold something.']]};
const IDLE=['You smell of smoke. Is it a costume?','Did you come up the stairs? On your own?','We’ve spoken. It wasn’t very good the first time.','Don’t stand so close. Somebody’ll think I know you.','Is that scar part of it? It’s marvellous.','I’ve told you what I know. Go and bother somebody else.'];
const go=()=>{const k=k9(),w=(k.mb9||0);Lz.enter('ball9',18,57);const t=roll(),n=Math.min(11,7+w),G=[{...t,t:1}];while(G.length<n){const q=roll();if(G.some(o=>same(o,q)))continue;
  // the early ones all share something with him, or it's no fun
  if(G.length<4){const f=pick(['m','c','o']);q[f]=t[f];if(G.some(o=>same(o,q)))continue}G.push(q)}
 const P=[...G.keys()].sort(()=>Math.random()-.5);G.forEach((q,i)=>{q.x0=26+P[i]*(82/(n-1));q.x=X(q.x0);q.f=Math.random()<.5?-1:1;q.i=i;q.n=0;q.b=new Body(.98+h9(i,3,971)*.12);q.b.scarf=null;const C=CO[q.o];suit('ball_'+q.o,C[0],C[1],{len:q.i%2?46:38,leg:mix(C[0],'#0c0810',.5)})(q.b);q.mk=mask(q.m,MC[q.c][0]);q.b.update(q.x,Y(58),q.f,{floor:Y(58)});q.b.warp(0,0)});
 J={sv:S.sv,G,T:t,s:'look',t:0,left:60*(w>3?100:130),cl:['m','c','o','w'].sort(()=>Math.random()-.5),h:[]};S.en=[];kn('The Masked Ball','One of them sells names to the white masks. She’s got till midnight')};
const out=ok=>{const j=J;J=null;Lz.off();SC5.H.redo();S.en=[];S.pr=[];S.fx=[];S.title=null;SC5.E.put(X(113),Y(62),1);S.fade=1;SC5.keep();if(ok)kn(...ok)};
const guard=n=>{for(let i=0;i<n;i++){const x=clamp(S.p.x/T-OX+(i%2?-1:1)*(9+i*2),13,115),e=Lz.spawn(i%2?'foot9':'door9',x,57);if(e){e.al=1;e.te=0;puff(e.x,e.y-40,8,['#2a1420','#8a5a4a'],4)}}};
const him=q=>{J.s='turn';J.q=q;say9([['bg','I’m sorry, do I know you?'],['kr','Button Street.'],['bg','Oh. …Is there any of it left?']],()=>{if(!J)return;J.s='fight';J.t=0;snd('glass',{v:.9,r:.7});snd('scrape',{v:.6,r:1.8});const e=Lz.spawn('el_ball',q.x/T-OX,57);if(e){e.al=1;e.te=0;e.f=sg(S.p.x-e.x)||1;J.e=e}J.G=J.G.filter(o=>o!==q)})};
const wrong=q=>{J.s='bad';say9([['bg','I beg your pardon?'],['bg','Get this off me. GUARDS.']],()=>{if(!J)return;J.t=0;snd('bell',{v:1,r:.6});kn('Not him','And now he knows somebody’s looking');guard(3+Math.min(2,k9().mb9||0))})};
const talk=q=>{const n=q.n++;let L;if(q.t)L=n?[['bg','Do enjoy yourself. It’s nearly midnight.']]:pick([[['bg','I don’t believe we’ve met. I’m sure I’d have you written down.']],[['bg','What a face. Where did they find you?'],['kr','Downstairs.'],['bg','How awful.']]]);else if(!n&&J.cl.length&&(J.h.length<4)){const c=J.cl.shift();J.h.push(c);L=[pick(CL[c](J.T))]}else L=[['bg',pick(IDLE)]];
 say9(L,()=>{if(!J||J.s!=='look')return;S.ask={f:{n:'Is it him?',c:'#f0c878'},L:[{k:0,t:'No'},{k:1,t:'It’s you'}],i:0,t:0,pick:v=>{if(v&&J&&J.s==='look')q.t?him(q):wrong(q)}};S.mode='ask'})};
NAMES.bg=['Guest','#e8c8a0'];
// talking to whoever's nearest
for(let i=0;i<11;i++)R.use.push({get x(){return J&&J.G[i]?J.G[i].x/T-OX:-99},r:57,w:44,l:'Talk',if:()=>J&&J.s==='look'&&!!J.G[i],go:()=>talk(J.G[i])});
R.use.push({x:14,r:57,w:60,l:'Leave',if:()=>!J||J.s!=='turn'&&!(J.s==='fight'&&J.e&&J.e.hp>0),go:()=>out(!J||J.s==='done'?null:['Left early','They kept the mask money'])});Lz.add(R);
const list=()=>{const k=k9(),w=k.mb9=(k.mb9||0)+1,v=w===1?70:35;k.te+=v;J.s='done';J.t=0;snd('bell',{v:.8,r:1.2});SC5.keep();say9(w===1?[['n','There’s a book in his coat. Streets down one side, prices down the other.'],['kr','…He got forty teeth for us.']]:[['n','Another book. Different streets.'],['kr','How many of you ARE there?']],()=>{kn(v+' teeth','And one less of them')})};
{const l0=live;live=function(...a){const r=l0(...a);if(!J)return r;if(!S||S.sv!==J.sv||!Lz.on()||Lz.id()!=='ball9'){J=null;return r}if(S.dead){J.dead=1;return r}if(J.dead){out(['Carried out','They kept dancing']);return r}
 const p=S.p,run=J.s==='fight'||J.s==='bad'||J.s==='done';J.t++;
 for(const q of J.G){const wall=q.w&&!run;q.vx=0;
  if(run){const d=sg(q.x-p.x)||1,x9=q.x/T-OX;q.vx=x9>13&&x9<115?d*3.4:0;q.f=q.vx?d:-d}
  else if(!wall&&!(S.talk&&Math.abs(q.x-p.x)<90)){const u=Math.sin(S.t*.013+q.i*1.9)*1.9;q.vx=X(q.x0+u*1.7)-q.x;q.vx=clamp(q.vx,-1.5,1.5);if(Math.abs(q.vx)>.25)q.f=sg(q.vx)}else q.f=sg(p.x-q.x)||q.f;
  q.x+=q.vx;const n=Math.abs(q.vx)>2.4?'run':Math.abs(q.vx)>.3?'walk':'idle';q.b.play(n);q.b.update(q.x,Y(58)-(n==='walk'?Math.abs(Math.sin(S.t*.052+q.i))*2.4:0),q.f,{floor:Y(58),wind:-q.vx*.05})}
 if(S.mode||S.talk)return r;
 if(J.s==='look'){J.left--;if(J.left%60===0&&J.left<900)snd('tick',{v:.3,r:.8});if(J.left<=0){for(let i=0;i<3;i++)snd('bell',{v:.9-i*.2,r:.5+i*.02});out(['Midnight','Masks off. He’d already gone'])}}
 else if(J.s==='fight'){if(J.e&&J.e.hp<=0)list();else if(J.t===900||J.t===2100)guard(1)}
 else if(J.s==='bad'&&J.t>40&&!S.en.some(e=>e.hp>0))out(['Thrown out','She can try again. They’ve all got new masks']);
 return r}}
{const l0=Lz.live;Lz.live=function(vis,L,sx,sy,z,...a){if(J&&Lz.id()==='ball9'){const g=ctx;for(const q of J.G)if(vis(q.x,Y(57),160)){g.save();if(J.s!=='look'&&J.s!=='turn')g.globalAlpha=.6;q.b.draw(g,{mask:q.mk,color:'#d8ccc4',back:'#94887e',rim:'#ffdca0'});if(q.w){const j=q.b.j;if(j&&j.aF){const H9=j.aF[2]||j.aF[j.aF.length-1];K5(g,INKW,4,[[H9[0],H9[1]],[H9[0],H9[1]-11]]);F5(g,'#c8dce4',[[H9[0]-4,H9[1]-18],[H9[0]+4,H9[1]-18],[H9[0]+1,H9[1]-9],[H9[0]-1,H9[1]-9]])}}g.restore()}}return l0.call(this,vis,L,sx,sy,z,...a)}}
// what she's been told, and how long she's got
{const h0=hud;hud=function(...q){const r=h0(...q);if(!J||S.mode||S.dead||J.s!=='look')return r;const m=Math.ceil(J.left/600),T9=J.T,W9={m:MSK[T9.m],c:'a '+MC[T9.c][1]+' mask',o:'a '+CO[T9.o][2]+' coat',w:T9.w?'stands still':'keeps dancing'};text(m>1?m+' minutes to midnight':'Nearly midnight',W-40,54,18,J.left<900?'#ff7a86':'#f0d8b0','right',SF,'italic 600');J.h.forEach((c,i)=>text(W9[c],W-40,84+i*25,19,'#fff0dc','right',SF,'700'));return r}}
SC5.BALL={go,st:()=>J,out};
// ---- a woman with a tray of faces
NAMES.mk9=['Ysolde','#e8b8a8'];PPL.push({id:'mk9',n:'Ysolde',x:113,y:62,s:1,fit:'robe',c:'#e8c8bc',d:'#a08078',say:n=>{const ask=()=>{S.ask={f:{n:'Ysolde',c:'#e8b8a8'},L:[{k:1,t:'Buy a mask. 15 teeth'},{k:0,t:'Not tonight'}],i:0,t:0,pick:v=>{if(!v)return;const k=k9();if(k.te<15)return say([['mk9','Fifteen. I can count.']]);k.te-=15;S.fade=1;go()}};S.mode='ask'};say(n?(k9().mb9||0)?[['mk9','They’re still talking about you. They think you were the entertainment.']]:[['mk9','Same as last time. Different masks.']]:[['mk9','You can’t go in with that on your face.'],['kr','It’s my face.'],['mk9','Buy another one, then. There’s a ball. There’s always a ball.'],['mk9','One of them tells the white masks which street to knock on. He’ll be in there. He’s in there every night.'],['kr','Which one?'],['mk9','If I knew that he’d be dead, wouldn’t he?']],ask)}});
}
