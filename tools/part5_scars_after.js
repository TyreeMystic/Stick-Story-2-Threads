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
 home(x,y){const M=SC5.L.st();if(!M||M.fd)return;M.fd={t:0,fn:()=>{SC5.L.off();SC5.H.redo();S.en=[];S.pr=[];S.fx=[];S.lair=null;SC5.E.put(X(x),Y(y),1);S.p.b.play('idle',true);S.fade=1;S.title=null;SC5.keep()}}},
 out(x,r){SC5.L.enter('crown',x,r);AF.first()},
 first(){const k=k9();if(!k.out){k.out=1;S.tk=null;say9([['kr','I used to think this wall was the edge of everything.'],['kr','It goes on for miles.']],()=>SC5.keep())}},
 ok:()=>on()&&!SC5.tst,
 // the ones who made it to the Shrine
 talk(i){const k=k9(),j=J(),s=k.t[i+'9']||0,n=(k.b||[]).length;k.t[i+'9']=s+1;S.tk={x:X(HM[i]),y:Y(72)};
  if(i==='q2'){if(!j.loaf){j.loaf=1;return say9([['q2','I got one loaf out. Just the one.'],['q2','Ode won’t leave that clock. Would you take it to him?'],['kr','I’ll make sure he eats it.']],()=>SC5.keep())}if(j.loaf===2){j.loaf=3;return say9([['q2','Did he eat?'],['kr','Half of it. I waited.'],['q2','Thank you, Kira. Here.']],()=>Q9.earn(20,'From Sal'))}return say9(s%2?[['q2','I keep waking up at four to light the oven.']]:[['q2','If you find me some bricks, I could build an oven down here.'],['kr','I’ll keep an eye out.']])}
  if(i==='q3'){if(n>=12&&!j.btn){j.btn=1;return say9([['q3','You found all of them?'],['kr','All twelve.'],['q3','I’m going to sew them on really tight this time.']],()=>Q9.earn(40,'Wren’s been saving up'))}if(!j.btn)return say9(s?[['q3',n+' out of twelve. I counted.']]:[['q3','My buttons are still up on the roofs.'],['kr','I’ll get them.'],['q3','You don’t have to. It’s just buttons.'],['kr','I know. I’ll get them.']]);return say9([['q3','Hob let me hit the anvil. It’s really loud.']])}
  const f=LINES.qh(1);s?f.done():say9([['qh','I saved the dyes. I left the money and saved the dyes.'],['kr','That’s very you, Hem.'],['qh','Well. Pick a colour, then.']],f.done)}};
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
