// ================= Button Street, after the fire. who's still there, who isn't, and the way out through where the gate was =================
{
const {X,Y,fl,mix,h9,rr,K5,F5,INKW,PPL,USE,HS,LINES}=SC5.H,Q9=SC5.Q,k9=()=>S.sv.k9,J=()=>k9().j,sv9=i=>(((k9().nt||{}).sv)||[]).includes(i);
const say9=(q,d)=>say(q,()=>{d&&d()}),kn=(a,b)=>{note(a,b||'');S.note.kr=1};
const HM={q2:157.4,qh:160.6,q3:149.4},AWAY=['q1','q2','q3','qh','q5'];
const on=()=>!!(SC5.world()&&S&&S.sv.k9&&(k9().mi||{}).done&&!SC5.N.on()),st=()=>on()&&!SC5.alt();
const AF=SC5.AF={on,gone:i=>on()&&AWAY.includes(i)&&(!k9().hm||i==='q1'),
 // where to find somebody, now. nobody's where they were
 at:i=>k9().hm&&i!=='q1'?null:i==='q1'?['town',72,fl(72)-1]:HM[i]?sv9(i)?['x',HM[i],71]:['town',{q2:109.6,q3:99.4,qh:170.4}[i],fl({q2:109,q3:99,qh:170}[i])-1]:null,
 // what a fire does to a house: soot up from every window, a bite out of the wall, boards over what's left
 char(g,h){const x=X(h.x),w=h.w*T,y=Y(h.r),b=Y(Math.max(fl(h.x),fl(h.x+h.w-1))+1),H9=b-y,s=h.x;g.save();g.beginPath();g.rect(x+10,y+14,w-20,H9-14);g.clip();const m=g.createLinearGradient(0,y,0,b);m.addColorStop(0,'rgba(14,8,14,.62)');m.addColorStop(.5,'rgba(18,9,14,.34)');m.addColorStop(1,'rgba(10,5,10,.7)');g.fillStyle=m;g.fillRect(x,y,w,H9);
  for(let i=0;i<h.w*9;i++)A.dab(g,x+h9(i,s,501)*w,y+h9(i,s,502)*H9,50+h9(i,s,503)*110,9+h9(i,s,504)*20,1.45+(h9(i,s,505)-.5)*.5,i%4?'#120a12':'#3a2430',.36,i);
  // where it went through the wall
  const n=h.w>8?2:1;for(let k=0;k<n;k++){const u=x+w*(n>1?.26+.5*k:.5+(h9(s,506)-.5)*.3),v=y+90+h9(k,s,507)*Math.max(20,H9*.32),R0=42+h9(k,s,508)*26,P=[];for(let i=0;i<17;i++){const a=i/17*TAU,r=R0*(.74+h9(i,s+k,509)*.5);P.push([u+Math.cos(a)*r*1.15,v+Math.sin(a)*r])}F5(g,INKW,P.map(([a,c])=>[u+(a-u)*1.12,v+(c-v)*1.12]));F5(g,'#5c4448',P.map(([a,c])=>[u+(a-u)*1.05,v+(c-v)*1.05]));F5(g,'#0c0810',P);g.save();g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.clip();for(let i=0;i<3;i++){const a=u-R0+i*R0*.8;K5(g,'#2a1a1e',10,[[a,v-R0],[a+R0*.5,v+R0]])}const q=g.createRadialGradient(u,v+R0,4,u,v+R0,R0*1.3);q.addColorStop(0,'rgba(255,110,60,.34)');q.addColorStop(1,'rgba(255,90,50,0)');g.fillStyle=q;g.fillRect(u-R0*2,v-R0*2,R0*4,R0*4);g.restore()}
  g.restore();
  // boards nailed over the bottom, and what came down in front
  for(let i=0;i<3;i++){const u=x+w*(.2+.3*i)+(h9(i,s,511)-.5)*30,v=b-T-46-h9(i,s,512)*40,l=60+h9(i,s,513)*34;g.save();g.translate(u,v);g.rotate((h9(i,s,514)-.5)*.5);rr(g,-l/2,-8,l,16,['#6b5044','#584038','#7a5c4c'][i],3,2);for(const e of [-1,1]){g.fillStyle='#d8c8b8';g.beginPath();g.arc(e*(l/2-8),0,1.8,0,TAU);g.fill()}g.restore()}
  for(let i=0;i<h.w*.9;i++){const c=h.x+.6+h9(i,s,515)*(h.w-1.2),u=X(c),f=Y(fl(Math.floor(c))),l=22+h9(i,s,516)*34;if(i%3===0){g.save();g.translate(u,f-6);g.rotate((h9(i,s,517)-.5)*.7);rr(g,-l,-6,l*2,12,'#2c1c1e',3.4,2);K5(g,'rgba(255,120,70,.4)',1.8,[[-l*.6,0],[l*.3,1]]);g.restore()}else{F5(g,INKW,[[u-l*.5-3,f+2],[u-l*.3,f-l*.4-3],[u+l*.3,f-l*.34-3],[u+l*.5+3,f+2]]);F5(g,['#4a3a42','#5f4c54'][i%2],[[u-l*.5,f],[u-l*.28,f-l*.4],[u+l*.28,f-l*.34],[u+l*.5,f]])}}},
 // her own house. it was the first one they lit
 ruin(g){const f=Y(24),t=Y(18),a=X(20),b=X(40),el=(x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fill()};
  // the town, where the wall was
  {const p=SC5.town(),s=.86;g.save();g.beginPath();g.rect(a-20,t-20,b-a+60,f-t+20);g.clip();for(const im of [p.bk,p.tn])g.drawImage(im,a-250,t-250,1280*s,720*s);g.fillStyle='rgba(16,8,18,.34)';g.fillRect(a-20,t-20,b-a+60,f-t+20);g.restore()}
  // what's left standing of it
  const E=[[20,18],[21.6,18.2],[22.3,19.6],[23.4,19.2],[24.2,20.9],[25.4,20.4],[26.2,22.1],[27.6,21.7],[28.9,22.7],[30.4,22.2],[31.4,20.6],[32.3,21.1],[33,19.4],[34.3,19.9],[35.2,18.7],[36.6,19.3],[37.4,18.3],[40.6,18]].map(([x,y],i)=>[X(x),Y(y)+(h9(i,3,601)-.5)*14]),W=[[a-20,t-20],...E,[b+40,t-20],[b+40,f],[a-20,f]];
  F5(g,INKW,W.map(([x,y],i)=>[x,i>0&&i<=E.length?y-7:y]));F5(g,'#7a4438',W.map(([x,y],i)=>[x,i>0&&i<=E.length?y-3:y]));g.save();g.beginPath();W.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();const m=g.createLinearGradient(0,t,0,f);m.addColorStop(0,'#1a1018');m.addColorStop(1,'#33222e');g.fillStyle=m;g.fill();g.clip();for(let i=0;i<120;i++)A.dab(g,a+h9(i,1,602)*(b-a+30),t+h9(i,2,602)*(f-t),40+h9(i,3,602)*90,7+h9(i,4,602)*16,1.5+(h9(i,5,602)-.5)*.6,['#0e080e','#46303c','#5c4048','#120a12'][i%4],.34,i);
  // the paint blistered, and you can see the slats
  for(let i=0;i<9;i++){const x=X(20.8+i*2.2),y=Y(21.2+h9(i,7,602)*1.6);for(let j=0;j<3;j++)K5(g,'rgba(140,96,84,.3)',3,[[x,y+j*12],[x+34+h9(i,j,603)*30,y+j*12+3]])}g.restore();
  // ribs. two up, one snapped, one down across the floor
  const rib=(P,s)=>{F5(g,INKW,P.map(([x,y],i)=>[x+(i<P.length/2?-4:4),y]));F5(g,'#5a4a4c',P);g.save();g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.clip();for(let i=0;i<16;i++)A.dab(g,P[0][0]+h9(i,s,604)*34-4,t+h9(i,s,605)*(f-t),60,8,1.6,i%3?'#171016':'#8a7672',.5,i);g.restore()};
  rib([[X(20.5)-15,f],[X(20.5)-15,t],[X(20.5)+4,t],[X(20.5)+15,f]],1);rib([[X(39.5)-15,f],[X(39.5)-6,t],[X(39.5)+14,t],[X(39.5)+15,f]],2);rib([[X(31.1)-15,f],[X(31.1)-11,Y(21.1)],[X(31.1)-3,Y(21.6)],[X(31.1)+4,Y(20.8)],[X(31.1)+10,Y(21.5)],[X(31.1)+15,f]],3);
  // the window. half the ring, none of the glass
  {const x=X(28.5),y=Y(20.55),R0=74;for(const [w,c] of [[20,INKW],[12,'#6a5856'],[4,'#8d7870']]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.arc(x,y,R0,.35,2.5);g.stroke();g.beginPath();g.arc(x+4,y+3,R0,2.72,3.5);g.stroke()}for(const [q,l] of [[.5,26],[.9,40],[1.5,22],[1.95,48],[2.3,20]]){const c=Math.cos(q),s=Math.sin(q);F5(g,'rgba(190,215,230,.5)',[[x+c*(R0-6)-s*8,y+s*(R0-6)+c*8],[x+c*(R0-6)+s*8,y+s*(R0-6)-c*8],[x+c*(R0-l),y+s*(R0-l)]])}
   K5(g,INKW,9,[[x-104,y-80],[x-30,y-62],[x-22,y-54]]);K5(g,'#3a2824',5,[[x-104,y-80],[x-30,y-62],[x-22,y-54]]);const P=[[x-100,y-78],[x-58,y-69],[x-62,y-30],[x-70,y-38],[x-74,y+4],[x-82,y-12],[x-88,y+22],[x-98,y-6]];F5(g,INKW,P.map(([u,v])=>[u+(u<x-80?-3:3),v+3]));F5(g,'#4e1a2a',P);for(let i=0;i<4;i++)K5(g,'rgba(20,6,12,.6)',3,[[x-94+i*10,y-74],[x-96+i*9,y-20+i*6]])}
  // her bed
  {const x=X(21);el(x+92,f-2,96,15,'#171016');rr(g,x-8,f-92,15,92,'#2a1c1c',3.4,2);F5(g,INKW,[[x-11,f-88],[x+2,f-112],[x+4,f-92],[x+11,f-104],[x+11,f-86]]);F5(g,'#2a1c1c',[[x-8,f-86],[x+1,f-105],[x+4,f-88],[x+8,f-98],[x+8,f-84]]);g.save();g.translate(x+6,f-44);g.rotate(.19);rr(g,0,0,158,15,'#33221f',3.4,2);g.restore();rr(g,x+158,f-38,13,38,'#2a1c1c',3.4,2);const Q=[[x+28,f-26],[x+56,f-44],[x+96,f-36],[x+128,f-24],[x+148,f-6],[x+20,f-5]];F5(g,INKW,Q.map(([u,v])=>[u+(u-x-84)*.05,v-4]));F5(g,'#4a3038',Q);const C=['#5e2636','#6a4650','#3f3558','#75594e'];for(let i=0;i<9;i++){const u=x+42+(i%5)*18,v=f-32+(i/5|0)*13;g.fillStyle=C[(i*3)%4];g.globalAlpha=.8;g.fillRect(u,v,14,11)}g.globalAlpha=1;for(let i=0;i<20;i++)A.dab(g,x+20+h9(i,1,606)*130,f-10-h9(i,2,606)*26,30,8,.3,'#0f090d',.55,i)}
  // the shelf, on one nail. and mum, on the floor under it. that one didn't burn
  {const x=X(24.4),y=Y(21.5);g.save();g.translate(x-30,y-20);g.rotate(1.08);rr(g,0,0,104,10,'#38261f',3.2,2);g.restore();g.save();g.translate(X(25.1),f-3);g.rotate(-.16);rr(g,-24,-56,48,56,'#5c3d26',3.2,2);rr(g,-17,-49,34,42,'#e8dccb',2);for(const [u,v,r] of [[-6,-30,7],[7,-22,5]]){g.strokeStyle='#a85a70';g.lineWidth=2.6;g.beginPath();g.arc(u,v,r,0,TAU);g.stroke();K5(g,'#a85a70',2.4,[[u,v+r],[u,-9]])}K5(g,'rgba(20,10,14,.7)',1.3,[[-16,-47],[-3,-30],[2,-34],[16,-12]]);K5(g,'rgba(20,10,14,.7)',1.3,[[-3,-30],[-8,-9]]);g.restore();for(let i=0;i<7;i++)SC5.H.button(g,X(26)+i*12+h9(i,1,607)*8,f-4,3.4,['#7a4e34','#8a4a58','#4f5a80'][i%3],2)}
  // the stove's iron. it's stood there cold ever since
  {const x=X(32.2);K5(g,INKW,25,[[x+40,f-92],[x+40,f-146]]);K5(g,'#322c42',18,[[x+40,f-92],[x+40,f-144]]);g.save();g.translate(x+122,f-9);g.rotate(-.12);rr(g,-46,-10,92,20,'#322c42',3.6,4);g.restore();rr(g,x,f-94,82,88,'#2c2738',4,9);rr(g,x-6,f-100,94,12,'#403a52',3.4,3);rr(g,x+14,f-66,54,40,'#0a060c',3.2,6);for(const s of [10,66])rr(g,x+s,f-8,10,8,'#1e1a28',2.4);for(let i=0;i<14;i++)A.dab(g,x+h9(i,1,608)*80,f-90+h9(i,2,608)*80,26,7,1.5,'#7a4636',.24,i)}
  // the table
  {const x=X(36);g.save();g.translate(x,f-6);g.rotate(-.42);rr(g,0,-12,118,12,'#3a2822',3.4,2);g.restore();rr(g,x+96,f-54,12,54,'#33221e',3,2);F5(g,INKW,[[x+18,f],[x+24,f-20],[x+42,f-24],[x+56,f]]);F5(g,'#8a7a5c',[[x+22,f-1],[x+27,f-17],[x+40,f-20],[x+51,f-1]])}
  // one flag
  {const x=X(37.6),y=Y(19.2);K5(g,'#6a2636',2.4,[[X(39.1),Y(18.4)],[x+20,y+6,x,y+40]]);F5(g,INKW,[[x-9,y+34],[x+13,y+28],[x+6,y+58]]);F5(g,'#5c3a48',[[x-5,y+36],[x+9,y+32],[x+5,y+51]])}
  // beams down, ash, and a bit of it that won't go out
  for(const [x,y,l,r] of [[29.6,23.2,150,-.36],[23.6,22.9,120,.5]]){g.save();g.translate(X(x),Y(y));g.rotate(r);rr(g,-l/2,-9,l,18,'#241719',4,2);for(let i=0;i<6;i++)K5(g,i%2?'#4a3230':'#120a0e',2,[[-l/2+8+i*l/7,-6],[-l/2+22+i*l/7,6]]);K5(g,'rgba(255,110,60,.55)',1.8,[[-l*.2,6],[l*.1,7]]);g.restore()}
  for(let i=0;i<15;i++){const x=X(20.6+i*1.35),w=26+h9(i,1,609)*40,h=6+h9(i,2,609)*13;el(x,f+2,w+4,h+4,INKW);el(x,f+3,w,h,['#3c3038','#2c2229','#4e4148'][i%3])}
  for(const [x,y] of [[23.1,23.8],[29.2,23.6],[37,23.8]]){const q=g.createRadialGradient(X(x),Y(y),2,X(x),Y(y),54);q.addColorStop(0,'rgba(255,110,60,.4)');q.addColorStop(1,'rgba(255,90,50,0)');g.fillStyle=q;g.fillRect(X(x)-60,Y(y)-60,120,66)}
  g.fillStyle='#160e18';g.fillRect(X(41),t-20,60,f-t+20);{const x=X(40),W0=2*T;g.fillStyle='rgba(8,4,12,.6)';g.fillRect(x,Y(20),W0,T*4);for(const [u,h] of [[x-7,T*4],[x+W0-9,T*2.6]]){rr(g,u,f-h,16,h,'#5e5052',3.4,2);SC5.H.tex(g,u+2,f-h,12,h-2,['#241a20','#83706c'],8,u|0,1.57,.5,60,8)}g.save();g.translate(x-10,Y(20)-6);g.rotate(.1);rr(g,0,-8,W0*.7,17,'#5e5052',3.4,3);g.restore()}},
 home(x,y){const M=SC5.L.st();if(!M||M.fd)return;M.fd={t:0,fn:()=>{SC5.L.off();SC5.H.redo();S.en=[];S.pr=[];S.fx=[];S.lair=null;SC5.E.put(X(x),Y(y),1);S.p.b.play('idle',true);S.fade=1;S.title=null;SC5.keep()}}},
 out(x,r){SC5.L.enter('crown',x,r);AF.first()},
 first(){const k=k9();if(!k.out){k.out=1;S.tk=null;say9([['kr','I used to think this wall was the edge of everything.'],['kr','It goes on for miles.']],()=>SC5.keep())}},
 ok:()=>on()&&!SC5.tst,
 // the ones who made it to the Shrine
 talk(i){const k=k9(),j=J(),s=k.t[i+'9']||0,n=(k.b||[]).length;k.t[i+'9']=s+1;S.tk={x:X(HM[i]),y:Y(72)};
  if(i==='q2'){if(!j.loaf){j.loaf=1;return say9([['q2','I got one loaf out. Just the one.'],['q2','Ode won’t leave that clock. Would you take it to him?'],['kr','I’ll make sure he eats it.']],()=>SC5.keep())}if(j.loaf===2){j.loaf=3;return say9([['q2','Did he eat?'],['kr','Half of it. I waited.'],['q2','Thank you, Kira. Here.']],()=>Q9.earn(20,'From Sal'))}return say9(s%2?[['q2','I keep waking up at four to light the oven.']]:[['q2','If you find me some bricks, I could build an oven down here.'],['kr','I’ll keep an eye out.']])}
  if(i==='q3'){if(n>=12&&!j.btn){j.btn=1;return say9([['q3','You found all of them?'],['kr','All twelve.'],['q3','I’m going to sew them on really tight this time.']],()=>Q9.earn(40,'Wren’s been saving up'))}if(!j.btn)return say9(s?[['q3',n+' out of twelve. I counted.']]:[['q3','My buttons are still up on the roofs.'],['kr','I’ll get them.'],['q3','You don’t have to. It’s just buttons.'],['kr','I know. I’ll get them.']]);return say9([['q3','Hob let me hit the anvil. It’s really loud.']])}
  const f=LINES.qh(1);s?f.done():say9([['qh','I saved the dyes. I left the money and saved the dyes.'],['kr','That’s very you, Hem.'],['qh','Well. Pick a colour, then.']],f.done)}};
// ---- her house
{const f9=l=>USE.find(u=>u.l===l),L0=(l,n)=>{const u=f9(l);if(u)Object.defineProperty(u,'l',{configurable:true,get:()=>on()?n:l});return u},line=(l,n,q)=>{const u=L0(l,n);if(!u)return;const g0=u.go;u.go=()=>on()?say9(q()):g0()};
 L0('Lie down','What’s left of her bed');
 line('Look at the picture','The picture',()=>{const j=J();if(j.mum9)return [['kr','Morning, Mum.']];j.mum9=1;return [['kr','It didn’t burn.'],['kr','Everything else did.'],['kr','…Morning, Mum.']]});
 line('Look out','Where the wall was',()=>[['kr','They came to this one first.'],['kr','They knew which door it was.']]);
 line('Warm your hands','The stove',()=>[['kr','It’s cold.']])}
// ---- the street
const at=(x,l,go,cond)=>USE.push({x,l,go,if:()=>st()&&!(k9().hm&&x!==72)&&cond()});
{const g=USE.find(u=>u.l==='The Side Gate');g.if=()=>!on();const t=USE.find(u=>u.l==='Throat Stair');t.if=()=>!on()}
at(72,'Leave his clock',()=>{J().clock=2;snd('bell',{v:.6,r:.7});say9([['kr','It’s back where it should be, Tobb.']],()=>{kn('Tobb’s clock','It’s still ticking');SC5.keep()})},()=>J().clock===1);
at(72,'Leave the bottle',()=>{J().drop=2;snd('glass',{v:.4,r:.9});say9([['kr','For your knees.']],()=>SC5.keep())},()=>J().drop===1&&J().clock!==1);
at(72,'Tobb’s bench',()=>say9([['kr','He sat here every morning.'],['kr','I should have been quicker.']]),()=>J().drop!==1&&J().clock!==1);
at(109.6,'The last loaf',()=>{J().loaf=1;say9([['kr','There’s one that didn’t burn.'],['kr','Ode won’t have eaten.']],()=>SC5.keep())},()=>!sv9('q2')&&!J().loaf);
at(109.6,'Sal’s counter',()=>{if(J().loaf===2){J().loaf=3;say9([['kr','He ate it, Sal. You can shout at him yourself when I get you back.']],()=>{kn('A loaf for Ode','Done');SC5.keep()})}else say9([['kr','They took her from right here.']])},()=>!sv9('q2')&&J().loaf>=1);
at(99.4,'Where Wren was',()=>{if((k9().b||[]).length>=12&&!J().btn){J().btn=1;say9([['kr','All twelve. They’ll be here when you get back.']],()=>{kn('Wren’s buttons','Safe under the fountain');SC5.keep()})}else say9([['kr','She’s only little.'],['kr','I’m going to get her back.']])},()=>!sv9('q3'));
at(170.4,'Hem’s shop',()=>say9([['kr','There’s thread all over the floor.'],['kr','She’d hate that.']]),()=>true);
{const o4=LINES.q4,o7=LINES.q7;LINES.q4=(s,n)=>{if(!on()||J().loaf===1)return o4(s,n);return s%2?[['q4','It stopped at ten past three. I can’t get it going again.'],['kr','You will.']]:[['q4','I was up here the whole time. I watched it.'],['kr','There’s nothing you could have done.'],['q4','I know. That’s what I keep thinking about.']]};
 LINES.q7=s=>{const j=J();if(!on()||j.drop>=3||j.drop===1)return o7(s);if(j.drop===2){j.drop=3;const q=[['q7','You went up there.'],['kr','I left it on his bench.'],['q7','…Good. Here. Don’t argue.']];q.done=()=>Q9.earn(25,'From Dregs');return q}j.drop=1;const q=[['q7','This was for Tobb. It’s paid for.'],['q7','I can’t sell it, and I can’t keep looking at it.'],['kr','I’ll take it to him.']];q.done=()=>SC5.keep();return q}}
// and when she's brought them all back
{const BK={q2:[[['q2','The oven’s still standing. I’ve no idea how.'],['kr','I’ll have a loaf, then.'],['q2','You’ll have two.']],[['q2','I’m up at four again. I’ve never been so happy about it.']]],
 q3:[[['q3','I sang the whole time we were under.'],['kr','Did it help?'],['q3','A man cried. I think it was the good sort.']],[['q3','Can I hold the square?'],['kr','No.'],['q3','Can I hold the triangle?'],['kr','…No.']]],
 qh:[[['qh','There’s thread everywhere. I’ll be sweeping until spring.'],['kr','I’ll do the floor.'],['qh','You’ll do it badly.'],['kr','Yes.']]],
 q5:[[['q5','It’s very bright up here.'],['kr','You get used to it.'],['q5','I’d forgotten the wind moves things.']],[['q5','Nobody’s banged on anything all day.'],['kr','Do you miss it?'],['q5','Ask me again tomorrow.']]]};
 for(const i in BK){const o=LINES[i];LINES[i]=(s,n)=>{if(!on()||!k9().hm)return o?o(s,n):[];const k=k9(),c=(k.bk||(k.bk={}))[i]=((k.bk[i]||0)+1),L=BK[i];if(i==='qh'&&c>1&&o)return o(s,n);return L[(c-1)%L.length].slice()}}}
// ash, still coming down
{const l0=live;live=function(p,mk){const r=l0(p,mk);if(S&&st()&&S.p.y<Y(40)&&S.p.x>X(44)&&S.p.x<X(233)){if(S.t%4===0)S.fx.push({k:'d',x:S.cam.x+R(-560,560),y:S.cam.y-R(200,380),vx:R(-.5,.3),vy:R(.7,1.5),l:240,m:240,c:S.t%3?'#8a8088':'#5c5058',s:R(1,2.4),g:0});if(S.t%16===0){const h=HS[S.t/16%HS.length|0];if(Math.abs(X(h.x+h.w/2)-S.p.x)<900)S.fx.push({k:'d',x:X(h.x+R(1,h.w-1)),y:Y(h.r)-4,vx:R(-.2,.5),vy:-R(.6,1.4),l:90,m:90,c:'#3a3038',s:R(4,8),g:-.004})}}return r}}
}
