// ================= more of what she wears, off the owner's own pictures. same rules: three ways each, the cloth moves, and the last one is the lightest =================
{
const {make,skirt,cape,cl,lo,hi,shape,belt,L,P,O,arc,curve,pants,cuffs,IN,GD,GL,CRM,seg9,arm9,shld,metal,dome,skin9,top9,hips9,panel,brush9,legs9,sock,shorts,rib,scarf9,folds9,kilt9,bust,pon9,roll,choker,loose,fur,root9,fr9,toL,toW,nk,sway,mix,hoodDown,cowl9,wraps,pouch,SK,BN}=SC5.F.kit,add=SC5.F.add;
const hat=fn=>(g,H9)=>{g.save();g.scale(H9/11.4,H9/11.4);fn(g);g.restore()},ln=(g,c,w,...Q)=>L(g,c,w,...Q);
// ---- the flyer
add({id:'flyer',n:'Flyer',c:'#6b3a22',p:140,st:['Jacket on','Tied round her waist','Top and shorts'],d:'It smells of engine. There isn’t an engine for miles.',mk:(v,c)=>{const FR='#dccdbd',BK='#25222a',GN='#8a9468';return make('flyer',{body:v===0?[92,268,41,19,12,.24]:null,sl:v===0?[lo(c,.5),c,lo(c,.24),hi(c,.16)]:null,f:{...cl(c,lo(c,.3)),shade:lo(c,.26),inner:FR,leg:null,shoe:'#4a2f24',boot:true,sleeve:v===0?c:null,arm:v===0?.62:.1,cuff:11,
  shortLeg:v===2?legs9([0,shorts(BK,.26)],[1,(g,l,q,D)=>{L(g,lo('#4a2f24',D),7.6,l*.42,0,l,0);L(g,lo('#8a5a3c',D),2.6,l*.4,-3.4,l*.4,3.6);for(const u of [.56,.7,.84])L(g,lo('#c99a68',D),.9,l*u,-3,l*u+1,3)}]):(g,e,s,q)=>{pants(BK,[5.2,6,6,5.6,4.6],.6,{tied:'#4a2f24',boot:'#4a2f24'})(g,e,s,q);if(!q)seg9(g,e[0],e[1],s,l=>{L(g,'#0f0d12',2,l*.5,-6,l*.56,5.6);O(g,GD,l*.54,3.6,1.1)})},
  armd:v===0?(g,l,q)=>{const k=q?lo(c,.3):c;L(g,k,10.4,-1,0,l*.5,0);arc(g,lo(k,.35),1,l*.06,-4,l*.2,0,l*.1,4);arc(g,lo(k,.35),1,l*.3,-4.4,l*.42,0,l*.32,4.2);arc(g,hi(k,.26),1.4,0,3.6,l*.24,4.4,l*.46,3.4);L(g,q?lo(FR,.3):FR,3.4,l*.58,-4.2,l*.58,4.2)}:null,
  top:hat(g=>{// goggles, pushed up out of the way
   arc(g,'#1a1519',4.6,-12.6,-4,-4,-15.6,10.6,-8.6);arc(g,'#5b4136',2.6,-12.4,-4.2,-4,-15.2,10.4,-8.8);for(const [x,y,a] of [[-1.6,-13,-.16],[8,-9.6,.62]]){g.save();g.translate(x,y);g.rotate(a);curve(g,[[-5.4,-3.6],[4.6,-3.8],[5.6,.6],[3.6,3.8],[-4.6,3.8],[-6,.4]],'#5a3a2c',1.4);curve(g,[[-4,-2.4],[3.4,-2.6],[4.2,.4],[2.6,2.6],[-3.4,2.6],[-4.5,.2]],'#c9d4da');P(g,'#ffffff',-3.4,-1.6,-.6,-1.9,-2.6,2,-3.8,1.6);P(g,'#8a5a48',.6,2.4,2.8,-2.2,3.6,-1,2.4,2.4);g.restore()}}),
  deco:g=>{const [nx,ny]=nk();skin9(g);
   // green over black, cut low and cut short
   top9(g,GN,2.6,10.6,g=>{P(g,BK,-9,6.6,10,7.4,10,12,-9,12);arc(g,lo(GN,.3),.8,-1,5.6,3,6.4,7,5.2);L(g,'#6f8a84',1.4,-6,2.9,2,4,9.6,2.6)});arc(g,SK,3,1.6,1.4,4.4,3.4,7.4,1.8);for(const x of [-2.6,3.8])L(g,lo(GN,.24),1.3,x,-1,x+.4,3.4);
   hips9(g,BK);belt(g,17.4,'#17141a',3);
   // the star
   g.save();g.translate(4.2,18);g.rotate(clamp(-nx*.04,-.3,.3));for(const [r,k] of [[5.4,'#5a3a14'],[4.6,'#e2b85e'],[2.6,'#a8322c']]){g.fillStyle=k;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,m=i&1?r*.44:r;g.lineTo(Math.cos(a)*m,Math.sin(a)*m)}g.fill()}g.restore();
   if(v===0){panel(g,c);}if(v===1){// sleeves in a knot, the rest of it down the back
    rib(g,'jb',-4.6,17.6,27,13,c,{n:7,t0:.8,g:.36,dr:.88,st:1.5,ph:1,sh:1,flat:1,o:1.6});rib(g,'j1',3.4,19,16,4.8,c,{n:6,g:.4,ph:2,flat:1});rib(g,'j2',1.2,19.4,12,4.4,lo(c,.16),{n:5,g:.4,ph:4,flat:1});curve(g,[[-7.2,15.6],[-1,17],[5.4,16],[6.6,18.6],[1,20.6],[-7.2,19.4]],c,1);curve(g,[[0,16.8],[4,16.4],[5.4,19],[3.4,21.4],[.2,20.6]],hi(c,.1),1);for(const x of [-5.6,-2.4])O(g,FR,x,20,1.7)}},
  over:g=>{const [a,z]=sway();if(v===0){// the leather, over her elbow, and the badge on it
    arm9(g,0,l=>{arc(g,hi(c,.24),1.5,l*.3,2.6,l*.6,3.8,l,2.6);arc(g,lo(c,.36),1,l*.5,-4,l*.66,0,l*.56,4);P(g,lo(c,.5),l*.42,-2.6,l*.62,-3,l*.66,1.2,l*.46,1.6)});
    // the lining, folded back off her shoulders
    curve(g,[[5.6,-2.8],[8,-1.4],[9.8-a*.2,4.4],[9.2-a*.3,11-z*.4],[7.6-a*.3,13.6-z*.5],[7.6,6],[6.6,1]],lo(FR,.1),.9);
    curve(g,[[-5,-5.6],[-1,-4.4],[1.2,-1],[-.4,4],[-1.4-a*.2,10-z*.3],[-3.6-a*.3,14-z*.5],[-6.6-a*.3,9],[-9.4-a*.2,4],[-9.2,-1.6]],FR,1);arc(g,lo(FR,.22),1,-6.8,-3.4,-5.4,3,-4.2-a*.3,11.4-z*.4);arc(g,hi(FR,.5),1.1,-1.6,-2.4,-1.6,3,-2.6-a*.2,9.4-z*.3);for(const [x,y] of [[-8.6,1.4],[-7.6,5.4],[-6,9]])arc(g,lo(FR,.16),1.5,x,y,x+1.2,y+1.6,x+2.6,y+.8);
    O(g,GD,-3.8,1.4,1.4);L(g,'#a8322c',1.7,-3.8,3.6,-3.9,6.4);O(g,GD,-3.9,7.6,1.2)}
   // the breather, hung round her neck
   const x9=-a*.2,y9=-z*.3;curve(g,[[-4.8,-4.4],[0,-3],[5,-3.4],[4.6,-1.2],[0,-.6],[-4.6,-2]],'#2b2830',.8);g.save();g.translate(3.4+x9,1.6+y9);g.rotate(clamp(a*.03,-.2,.2));curve(g,[[-4.8,-3.4],[0,-4.4],[5,-3.2],[5.4,.6],[2.6,3.6],[-2.4,3.4],[-5.2,.4]],'#33323c',1.2);P(g,'#6f7480',-.9,-3.6,1.1,-3.7,1.7,2.6,-.2,3.4,-1.5,2.4);L(g,'#d8dde2',.8,.1,-3,.3,1.6);for(const s of [-1,1]){for(let i=0;i<3;i++)L(g,'#17161c',.8,s*2.2,-1.8+i*1.4,s*4.4,-2+i*1.2);O(g,'#d8542e',s*3.6,2,1)}g.restore()}}})}},[0,1,1]);
// ---- the ranger
add({id:'ranger',n:'Ranger',c:'#a8283f',p:170,st:['The lot','No cape','Laced and light'],d:'Every buckle does something. She hasn’t found out what.',mk:(v,c)=>{const PU='#3d2946',DK='#241a2a',BR='#7a5048',PP='#5a3c68';const pl=(g,...Q)=>{P(g,'#e0a83c',...Q);let x=0,y=0;const n=Q.length/2;for(let i=0;i<Q.length;i+=2){x+=Q[i]/n;y+=Q[i+1]/n}P(g,PU,...Q.map((q,i)=>i&1?y+(q-y)*.8:x+(q-x)*.8));P(g,PP,...Q.map((q,i)=>i&1?y-.4+(q-y)*.42:x+.3+(q-x)*.5))};
 return make('ranger',{body:v===0?[106,258,30,15,9,.2]:null,f:{...cl(c,lo(c,.2)),shade:lo(c,.24),inner:lo(c,.5),leg:null,shoe:v===2?c:'#8a2236',boot:false,shortLeg:(g,e,s,q)=>{legs9([0,shorts(DK,.3)],[1,(g,l,q,D)=>{L(g,lo(c,D),6.4,0,0,l-1,0);for(let i=0;i<6;i++){const x=l*(.24+i*.13);L(g,lo('#5c1830',D),1,x,-3.2,x+(i&1?2.6:-1.4),3.2)}L(g,hi(c,q?0:.24),.8,l*.2,2.2,l*.94,2)}])(g,e,s,q);if(v<2)pants(BR,[4.8,7.4,8.8,5.6,3.8],.12,{tied:lo(BR,.3)})(g,e,s,q);if(v<2)seg9(g,e[1],e[2],s,l=>{g.save();if(q)g.globalAlpha=.8;pl(g,-3.6,-1,-.6,5,5.6,5.6,9,1,4.6,-3.4);g.restore()});else if(!q)seg9(g,e[0],e[1],s,l=>{P(g,SK,l*.2,1,l*.27,3.2,l*.34,1,l*.27,-1.2)})},
  armd:v===2?null:(g,l,q)=>{const k=q?lo(DK,.2):DK;L(g,k,5.4,-1.6,0,l-1.6,0);P(g,k,l-3,-2.4,l+2,0,l-3,2.4);L(g,hi(k,.18),.9,0,1.7,l-3,1.5)},
  deco:g=>{const [nx,ny]=nk();skin9(g);shape(g,DK,17,25.6);
   top9(g,PU,.4,v===2?10.8:16.6,g=>{P(g,DK,-9,9.4,9.6,9.2,9.6,18,-9,18);P(g,'#e0a83c',-9,8.4,2,10,10,8.2,10,9.3,2,11.2,-9,9.6);L(g,'#e0a83c',.9,1.6,0,4.6,8.8);for(const y of [2,4.4,6.8])L(g,PP,1.4,-3,y-1.6,5,y+1.4);if(v<2)for(const y of [11.6,13.6,15.6]){O(g,'#7a5418',3.4,y,1.2);O(g,'#f0c860',3.2,y-.2,.8)}L(g,hi(PU,.18),.8,6.8,1.6,8,5.4)});
   // plates at the hip, on a sash with one long end
   if(v<2){const w9=clamp(-nx*.05,-.4,.4);for(const [x,a] of [[-3.6,.3],[4.6,-.3]]){g.save();g.translate(x,17.4);g.rotate(a*.4+w9);pl(g,-4.6,-.6,4.4,-.8,5.6,4.6,.6,9.4,-5.4,5);O(g,'#f0c860',0,2.6,.9);g.restore()}}else{P(g,SK,3.4,18.6,5,21,3.4,23.4,1.8,21)}
   rib(g,'rs1',2.4,18.6,19,5.4,c,{n:6,t0:.6,g:.38,ph:1,flat:1,torn:4,cut:'rag'});rib(g,'rs2',.6,18.8,13,4,lo(c,.18),{n:5,t0:.6,g:.38,ph:3,flat:1,torn:3,cut:'rag'});curve(g,[[-6.8,15.4],[0,16.6],[6.6,15.2],[6.8,18],[0,19.4],[-6.8,18.2]],c,1);curve(g,[[0,15.8],[3.8,15.4],[4.8,18],[2.8,20],[-.2,19]],hi(c,.14),.9);arc(g,'#e0a83c',.9,-6.6,15.2,0,16.2,6.6,15)},
  over:g=>{const [a,z]=sway(),T9=fr9();if(v<2)arm9(g,0,l=>{L(g,DK,5.7,l*.62,0,l,0);L(g,c,3,l*.6,-2.6,l*.6,2.6)});
   if(v===0){shld(g,g=>{// three plates, one over the next
     for(const [y,w,h] of [[7.2,4.8,2.8],[4.4,5.6,3.2],[1,6.2,4.4]]){g.fillStyle='#6b4414';g.beginPath();g.ellipse(-.6,y,w+.9,h+.7,.1,0,TAU);g.fill();g.fillStyle='#e0a83c';g.beginPath();g.ellipse(-.6,y,w+.4,h+.2,.1,0,TAU);g.fill();g.fillStyle=PU;g.beginPath();g.ellipse(-.7,y-.7,w-.5,h-.6,.1,0,TAU);g.fill();arc(g,PP,1,-w+1,y-1.4,-.6,y-h+.6,w-2.4,y-1.4)}O(g,'#f0c860',.6,.4,1.2)});
     // the cape comes over the other shoulder
     curve(g,[[.6,-3],[5.6,-3.2],[8.6,.4],[9-a*.3,6-z*.5],[6.4-a*.4,9-z*.6],[3.6-a*.3,5.6]],c,.9);arc(g,lo(c,.26),.9,3,-.6,6,2,6.6-a*.3,7.4-z*.5)}
   // the collar stands up, and it's all one piece with the scarf
   curve(g,[[-6.6,-5.4],[0,-3.4],[6.2,-5.2],[7,-1],[5.4,3.2],[0,4.6],[-5.6,2.8],[-7.2,-1]],c,1);curve(g,[[-6,-5.2],[0,-3.2],[5.8,-5],[5.8,-3.4],[0,-1.2],[-6,-3.4]],hi(c,.16));arc(g,lo(c,.28),.9,-6,0,0,2.6,6,-.2);for(let i=0;i<3;i++)L(g,'#4a1020',.8,3.6+i*.3,-2+i*1.5,5.6+i*.1,-1.6+i*1.5)}}})}},[0,0,1]);
}
