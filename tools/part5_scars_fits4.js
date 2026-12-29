// ================= more off the owner's pictures. same rules: three ways each, the cloth moves, the last one is the lightest =================
{
const {make,cape,cl,lo,hi,belt,strip9,toW,L,P,O,arc,curve,GD,CRM,skin9,top9,hips9,legs9,shorts,rib,nk,bust,sway,arm9,hoodDown,choker,fr9,toL,SK,hoodUp,hoodIn}=SC5.F.kit,add=SC5.F.add,NK='#17131d';
const hat=fn=>(g,H9)=>{g.save();g.scale(H9/11.4,H9/11.4);fn(g);g.restore()},sl=c=>[lo(c,.5),c,lo(c,.24),hi(c,.16)];
const hang=(g,x,y,k,fn)=>{const [nx]=nk();g.save();g.translate(x,y);g.rotate(clamp(-nx*.07*k,-.7,.7)+Math.sin(S.p.b.clock*.05+x)*.03);fn(g);g.restore()};
// how far the cloak is streaming out behind her, 0 to 1. the rig turns the red inside of it out by this much
const flow=()=>{const B=S.p.b,C=B.coat;if(!C||!C.p||C.fresh)return;const i=((C.r-1)*C.c+(C.c>>1))*3;B.flow5=clamp(((C.p[0]-C.p[i])*B.f/B.s-30)/18,0,1)};
// the front of a tunic: one piece of cloth from her body down. it bends as she runs, and her legs knock it forward
const front=(g,id,len,c,edge,top,back,w=1,wv=.7)=>{const B=S.p.b,T9=fr9(),Q=strip9(id,toW(T9,1.6,14),len,{n:9,g:.5,dr:.92,bk:.035,wv:.7});
 for(const e of [B.j.lF,B.j.lB])for(let i=2;i<Q.length;i++){const [h,k]=e,q=Q[i],u=(q[1]-h[1])/((k[1]-h[1])||1);if(u<0||u>1.15)continue;const x=h[0]+(k[0]-h[0])*u+B.f*5.4*B.s,deep=(x-q[0])*B.f;if(deep>0){q[0]=x;q[2]=x-B.f*Math.min(2.6,deep*.45)}}
 const Z=Q.map(q=>toL(T9,q[0],q[1])),n=Z.length-1;if(wv>1){const r9=Math.min(1,.35+Math.abs(sway()[0])*.3);Z.forEach((z,i)=>{const k=i/n;z[0]+=Math.sin(B.clock*.3-i*.55)*wv*1.9*k*r9;z[1]-=Math.abs(Math.sin(B.clock*.3-i*.3))*wv*.8*k*r9})}const side=o=>Z.slice(1).map((z,i)=>[z[0]+o*w*(3.6+1.2*i/n),z[1]]),Lf=side(1),Lb=side(-1).reverse(),Ol=[...top,...Lf,...Lb,...back];
 g.fillStyle=c;g.beginPath();Ol.forEach(p=>g.lineTo(...p));g.fill();arc(g,lo(c,.18),.8,2,15,...Z[n>>1],...Z[n-1]);g.lineJoin='round';L(g,edge,.7,...Lf.flat(),...Lb.flat());return Z};
// hips and belts go on top of her legs but still behind her near arm: the arm is cut out of whatever fn draws
const underArm=(g,fn)=>{const T9=fr9(),A=S.p.b.j.aF.map(q=>toL(T9,...q));g.save();const cut=shape=>{g.beginPath();g.rect(-300,-300,600,600);shape();g.clip('evenodd')};
 for(let k=0;k<2;k++){const [a,b]=[A[k],A[k+1]],t=Math.atan2(b[1]-a[1],b[0]-a[0]);cut(()=>{g.moveTo(a[0]+Math.cos(t+1.5708)*3.9,a[1]+Math.sin(t+1.5708)*3.9);g.arc(a[0],a[1],3.9,t+1.5708,t+4.7124);g.arc(b[0],b[1],3.9,t-1.5708,t+1.5708);g.closePath()})}
 cut(()=>{g.moveTo(A[2][0]+4.6,A[2][1]);g.arc(A[2][0],A[2][1],4.6,0,6.2832)});fn(g);g.restore()};
// ---- the hedge witch
add({id:'hedge',n:'Hedgewitch',c:'#2b3a30',p:160,st:['Hat and cloak','No hat, no cloak','Sleeves off'],d:'The hat knows more spells than she does.',mk:(v,c)=>{const OL='#6d7a55',RD='#7a2230',ED='#9aa39c',BR='#5a3d30',ST='#1d1b24',GO='#b99a58';
 // a slim boot up to her knee, like the picture: turned-over top with a strap, a seam down the shin, a wrap at the ankle
 const boot=(u)=>[1,(g,l,q,D)=>{const k=lo(BR,D);L(g,k,6.2,l*u,0,l,0);L(g,lo(hi(BR,.12),D),6.8,l*u,0,l*(u+.14),0);L(g,lo('#2e1e1a',D),.9,l*(u+.08),-3.8,l*(u+.08),3.8);if(!q){P(g,'#b99a58',l*(u+.05),1,l*(u+.11),1,l*(u+.11),2.8,l*(u+.05),2.8);L(g,lo(BR,.3),.6,l*(u+.16),1,l*.8,1.2)}for(const x of [.82,.9])L(g,lo('#b59a82',D),1,l*x,-3.1,l*(x+.04),3.1)}];
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),11,l*.04,0,l*.5,0);L(g,lo(SK,D),9.4,l*.5,0,l,0)};
 const stock=(g,l,q,D)=>{thigh(g,l,q,D);L(g,lo(ST,D),10,l*.68,0,l,0);if(!q){L(g,lo(RD,D),.8,l*.68,-4.8,l*.68,5);arc(g,RD,.8,l*.68,-4.6,l*.8,-7,l*.9,-5.4)}};
 return {wide:v===0?9.5:0,...make('hedge',{body:v===0?cape(46,23):null,sl:v===2?null:sl(OL),f:{...cl(c,null),glove:null,wristc:null,shade:lo(c,.25),inner:RD,lin:v===0?3:0,leg:null,shoe:BR,boot:false,sleeve:v===2?null:OL,arm:v===2?.1:.66,cuff:0,
  shortLeg:v===2?legs9([0,(g,l,q,D)=>{thigh(g,l,q,D);shorts(ST,.2)(g,l,q,D);L(g,lo(ST,D),11.4,0,0,l*.32,0);if(q)stock(g,l,q,D)}],boot(.34)):legs9([0,stock],[1,(g,l,q,D)=>L(g,lo(ST,D),7,0,0,l*.4,0)],boot(.04)),
  armd:v===2?null:(g,l,q)=>{const k=q?lo(OL,.3):OL;L(g,lo(k,.18),7.2,l*.8,0,l-1,0);for(const y of [-2,0,2])L(g,lo(k,.4),.6,l*.8,y,l-1,y)},
  top:v?null:hat(g=>{const B=S.p.b,N=B.j.neck,q=B.hw9||(B.hw9={k:B.clock,x:N[0],y:N[1],a:0,w:0}),d=Math.min(5,B.clock-q.k);
   if(d>0){const vx=clamp((N[0]-q.x)/d*B.f/B.s,-9,9),vy=clamp((N[1]-q.y)/d/B.s,-9,9),to=-vx*.11-Math.abs(vy)*.05+Math.sin(B.clock*.06)*.07;for(let i=0;i<d;i++){q.w=(q.w+(to-q.a)*.11)*.86;q.a+=q.w}q.k=B.clock;q.x=N[0];q.y=N[1]}
   const tip=clamp(q.a,-.8,.6);
   // red under the brim, then the brim, then the bent point
   curve(g,[[-19,-6.4],[-4,-10],[17,-7.6],[21,-3.6],[4,-5.4],[-12,-3.6],[-20,-3]],RD,.8);curve(g,[[-20,-7.4],[-8,-12.6],[8,-12],[21.4,-5.4],[6,-8],[-8,-7.4],[-20.6,-4.4]],c,.9);
   // the cone bends further the higher up it goes
   const T=(x,y)=>{const u=clamp((-y-15)/17,0,1),an=tip*u*u,dx=x,dy=y+18;return [dx*Math.cos(an)-dy*Math.sin(an),-18+dx*Math.sin(an)+dy*Math.cos(an)]};
   curve(g,[[-9.6,-10.4],[-7,-19],[-2,-25],[-8,-28],[-17,-25.4],[-9,-32],[1.6,-30],[5,-21],[9.4,-10.6],[0,-9.4]].map(p=>T(...p)),c,.9);
   for(const [x0,y0,x1,y1] of [[-8.8,-13,8.4,-14.4],[-7.6,-17.4,6.6,-12],[-6,-12,5,-19]])L(g,RD,1.3,x0,y0,x1,y1);L(g,GO,.7,4.6,-13.6,8.6,-11.4)}),
  deco:g=>{flow();const C=S.p.b.coat;if(v===0&&C&&C.p&&!C.fresh){const T9=fr9(),f=S.p.b.f,I=(r,k)=>(r*C.c+k)*3,at=i=>toL(T9,C.p[i],C.p[i+1]),n=C.r-1;
     g.lineJoin=g.lineCap='round';L(g,ED,.9,...[...Array(n).keys()].flatMap(r=>at(I(r+1,0))),...[...Array(C.c>>1).keys()].flatMap(k=>at(I(n,k+1))))}
   skin9(g);hips9(g,ST);
   // little pleated skirt under the jumper
   if(v<2){curve(g,[[-6.4,16],[6.2,15.6],[9,24.4],[0,25.4],[-9,24.4]],CRM,.7);for(const x of [-5,-1.6,1.8,5])L(g,lo(CRM,.2),.6,x*.8,17,x*1.25,24.4)}
   top9(g,OL,v===2?.6:-2,v===2?12.6:17,g=>{for(let x=-6;x<9;x+=2.2)L(g,lo(OL,.22),.6,x,v===2?10.4:15,x,18);arc(g,lo(OL,.3),.7,-4,7,0,9,3,8)});
   if(v===2){belt(g,17,BR,2.4)}},
  over:g=>{
   // the long front panel off her collar, swinging with her
   front(g,'hw',v===2?15:22,c,ED,[[3,1],[7,4],[6.8,12.6]],[[-1.4,15]]);
   if(v<2){curve(g,[[-6.6,-2.6],[-1,-1.6],[1.6,1.6],[.6,5],[-3.8,4.2],[-7.4,2]],c,1);arc(g,GO,.7,-6.8,2.2,-3,4.8,.8,4.4);O(g,GO,-2.6,1.4,.8)}
   // the high collar, over her chin
   curve(g,[[-5.8,-6.6],[0,-4.4],[6.6,-6.4],[7.2,-1.6],[5.6,2.6],[0,3],[-5.2,1.4],[-6.4,-2]],c,1);arc(g,ED,.6,-5.6,-6.2,0,-3.8,6.4,-6);for(const y of [-2.6,-.4])O(g,GO,3.6,y,.6)}}})}}},[0,0,1]);
// ---- the half plate
add({id:'halfplate',n:'Half Plate',c:'#35566e',p:180,st:['Full armour','Jacket off, shins free','Just the armour'],d:'Half a suit. The other half ran away.',mk:(v,c)=>{const GR='#5f8f4a',ST='#9aa0a8',LE='#6b4430',TR='#4a3a34',GO='#c9a24e';
 // plate: a dark edge, the steel, a light down the front, two rivets
 const pl=(g,D,...Q)=>{P(g,lo(ST,.45+D),...Q);const n=Q.length/2;let x=0,y=0;for(let i=0;i<Q.length;i+=2){x+=Q[i]/n;y+=Q[i+1]/n}P(g,lo(ST,D),...Q.map((q,i)=>i&1?y+(q-y)*.82:x+(q-x)*.82))};
 const leg=(g,l,q,D)=>{L(g,lo(TR,D),11,l*.04,0,l*.5,0);L(g,lo(TR,D),9.2,l*.5,0,l,0)},shin=(g,l,q,D)=>L(g,lo(TR,D),7,0,0,l,0);
 const greave=(g,l,q,D)=>{L(g,lo(ST,D),7.4,l*.08,0,l*.86,0);L(g,lo(ST,.3+D),.8,l*.1,-1,l*.84,-1);if(!q)L(g,hi(ST,.35),1,l*.14,2,l*.78,2);for(const x of [.3,.66])L(g,lo(LE,D),1.6,l*x,-3.7,l*x,3.7);
  pl(g,D,-3.6,-4.4,2.4,-5,5.4,0,2.4,5.2,-3.6,4.4);O(g,lo(ST,.4+D),.4,3,.8)};
 const boot=(u)=>[1,(g,l,q,D)=>{L(g,lo(LE,D),6.6,l*u,0,l,0);L(g,lo(LE,.3+D),.9,l*(u+.08),-3.4,l*(u+.08),3.4);L(g,lo(ST,D),6.8,l*.86,0,l,0)}];
 return make('halfplate',{body:null,sl:v===2?null:v===1?[lo(GR,.5),GR,lo(GR,.24),hi(GR,.16)]:sl(c),f:{...cl(c,null),leg:null,shoe:'#777d86',boot:false,sleeve:v===2?null:v===1?GR:c,arm:v===2?.1:.62,cuff:0,glove:v===0?'#777d86':null,wristc:null,
  shortLeg:v!==1?legs9([0,leg],[1,(g,l,q,D)=>{shin(g,l,q,D);greave(g,l,q,D)}],boot(.9)):legs9([0,leg],[1,shin],boot(.45)),
  armd:v===2?null:(g,l,q)=>{const D=q?.3:0;L(g,lo(LE,D),6.6,l*.42,0,l-1,0);if(v===0){L(g,lo(ST,D),6.4,l*.56,0,l*.86,0);L(g,lo(ST,.4+D),.7,l*.58,-1,l*.84,-1)}for(const x of [.5,.9])L(g,lo('#3a2418',D),1.3,l*x,-3.3,l*x,3.3)},
  top:null,
  deco:g=>{skin9(g);hips9(g,TR);
   if(v<2){top9(g,GR,-2,18,g=>0);
    // the breastplate, over her chest
    bust(g,1.6,13,g=>{P(g,ST,-9,1.6,11,1.6,11,13,-9,13);P(g,lo(ST,.28),-9,10.4,11,10.4,11,13,-9,13);arc(g,hi(ST,.4),1.3,5.4,3,8.4,6,6,10);arc(g,lo(ST,.35),.8,-5,3.4,1,5,7,3.2);for(const x of [-3,0])O(g,lo(ST,.45),x,11.8,.6)})}
   else{top9(g,TR,-2,18,g=>0);
    // nothing but the steel: chest plate, then two bands lapping down to her belt
    bust(g,0,18,g=>{P(g,lo(ST,.45),-9,0,11,0,11,18,-9,18);P(g,ST,-9,.7,11,.7,11,10.2,-9,10.2);for(const y of [10.9,13.7]){P(g,lo(ST,.1),-9,y,11,y,11,y+2.3,-9,y+2.3);L(g,hi(ST,.25),.7,-7,y+.5,9,y+.5)}arc(g,hi(ST,.4),1.3,5.4,2,8.4,5,6,9.4);for(const x of [-3,0])O(g,lo(ST,.45),x,8.4,.6)})}
   // belt, a second one slung across it, and the pouch
   belt(g,16.4,LE,3.2);L(g,lo(LE,.2),2.2,-5.6,18,5.6,21.4);if(v<2){belt(g,13.6,'#3a2418',1.8)}},
  over:g=>{const [a]=sway();
   hang(g,-3.6,18,1,g=>{curve(g,[[-3.4,0],[3.4,0],[3.8,5.6],[0,7],[-3.8,5.6]],LE,1);curve(g,[[-3.4,0],[3.4,0],[2.6,2.8],[0,3.4],[-2.6,2.8]],hi(LE,.14),.7);O(g,GO,0,2.8,.8)});
   rib(g,'hpb',2.6,18,9,2.2,'#3a2418',{n:5,g:.4,flat:1,o:.8});
   if(v===0){
    // the short jacket: two tails that lift as she moves, gold along their edges
    rib(g,'hpj2',-4.6,6,11,5.6,lo(c,.24),{n:5,t0:1,g:.34,dr:.89,bk:.07,wv:.8,ph:2,flat:1,o:1});rib(g,'hpj1',-3.8,5,11.6,6,c,{n:5,t0:1.05,g:.36,dr:.89,bk:.06,wv:.7,flat:1,o:1});
    curve(g,[[-6.6,-3.4],[-1,-2.4],[1.6,1],[1.2,6],[-.6,11.6],[-5.6,11],[-7.6,3]],c,1);L(g,GO,.8,1.2,-1.4,1.8,1.6,1.4,6,-.6,11.4,-5.6,10.8);arc(g,lo(c,.3),.8,-5,0,-3,5,-4.4,9);
    // puffed sleeve, gathered above the elbow
    arm9(g,0,l=>{curve(g,[[-1.6,-4],[l*.45,-6],[l*.86,-4.4],[l*.9,4],[l*.45,5.6],[-1.6,4]],c,1);L(g,GO,1.2,l*.9,-4,l*.9,4);arc(g,lo(c,.3),.8,l*.2,-3.6,l*.5,-1,l*.8,-3)})}
   if(v===2){pl(g,0,-7,-3.6,-1,-5,2.6,-1.4,2,3.6,-4,5,-7.6,2);L(g,GO,.7,-6.8,-2.6,-1.2,-3.8,1.8,-1);pl(g,0,-6.6,4.4,-2,4,1,5.6,-1,8,-5.8,7.6);pl(g,0,-4.4,-5,0,-3.8,4.6,-4.8,4.8,-1,0,.2,-4.6,-1)}
   else{
   // high green collar with a gold button, stitched in gold where the jacket stands up
   curve(g,[[-4.4,-5],[0,-3.6],[4.8,-4.8],[5,-.8],[0,.6],[-4.6,-.8]],GR,.9);O(g,GO,3.4,-2.2,.7);if(v===0){curve(g,[[-7,-5.6],[-2.6,-4],[-1.6,0],[-6,.4]],c,.9);L(g,GO,.7,-7,-5.4,-2.8,-3.8,-1.8,-.2)}}}}})}},[0,0,1]);
// ---- the white road
add({id:'whiteroad',n:'White Road',c:'#e8e3da',p:200,st:['Cape and mantle','No cape','Sleeveless tunic'],d:'White. She gives it a week.',mk:(v,c)=>{const RD='#7d2e2c',GO='#c4a35a',MT='#8d8676',DK='#4f4838',TI='#2a1d1c',SH='#f1ede6';
 const tights=(g,l,q,D)=>{L(g,lo(TI,D),11,l*.04,0,l*.5,0);L(g,lo(TI,D),9.4,l*.5,0,l,0);if(!q)arc(g,hi(TI,.18),1,l*.2,2.8,l*.55,3.6,l*.86,2.4)},shin=(g,l,q,D)=>L(g,lo(TI,D),7,0,0,l,0),flat=(g,l,q,D)=>{L(g,lo(SH,D),7,l*.86,0,l,0);L(g,lo(GO,D),.7,l*.86,-3.4,l*.86,3.4)};
 return {wide:v===0?9.5:0,...make('whiteroad',{body:v===0?cape(46,23):null,sl:v===2?null:sl(c),f:{...cl(c,null),inner:RD,lin:v===0?3:0,leg:null,shoe:SH,boot:false,sleeve:v===2?null:c,arm:v===2?.1:.14,cuff:0,glove:v===2?null:'#1d1a20',wristc:null,
  shortLeg:legs9([0,(g,l,q,D)=>{tights(g,l,q,D);P(g,lo(c,D),-4,-6.6,l*.42,-6,l*.54,6,-4,6.6);L(g,lo(GO,D),.7,l*.42,-6,l*.54,6) /* the tunic goes round her hips */}],[1,shin],[1,flat]),
  armd:v===2?null:(g,l,q)=>{const D=q?.3:0;L(g,lo(SH,D),6.4,l*.18,0,l*.9,0);for(const x of [.2,.88])L(g,lo(MT,D),.9,l*x,-3.3,l*x,3.3)},
  top:null,
  deco:g=>{flow();const C=S.p.b.coat;if(v===0&&C&&C.p&&!C.fresh){const T9=fr9(),f=S.p.b.f,I=(r,k)=>(r*C.c+k)*3,at=i=>toL(T9,C.p[i],C.p[i+1]),n=C.r-1;
     g.lineJoin=g.lineCap='round';L(g,GO,.9,...[...Array(n).keys()].flatMap(r=>at(I(r+1,0))),...[...Array(C.c>>1).keys()].flatMap(k=>at(I(n,k+1))))}
   skin9(g);hips9(g,c);
   top9(g,c,v===2?.6:-2,19,g=>{arc(g,lo(c,.16),.8,-4,6,-1,12,-4,18);arc(g,lo(c,.16),.8,6,8,4,13,7,18);if(v===2){L(g,GO,.9,-8,1,11,1)}})},
  over:g=>{
   // the long front of the tunic, gold down both sides. it swings, and her thighs push it out
   front(g,'wr',v===2?17:25,c,GO,[[1,6],[6.6,6],[7.4,10],[6,13.6]],[[-5.4,21],[-4.2,17],[-3.4,12]]);
   if(v<2){ // the mantle: a plate over her chest and one on the shoulder, scored with pale lines
    curve(g,[[-6.4,-3.4],[0,-2],[6.4,-3.6],[8.6,3],[4,10.4],[-2,7.4],[-6.6,3]],MT,1);L(g,hi(MT,.3),.8,3.4,8.2,7,3.6);for(const x of [-1.6,3.6])P(g,NK,x,3.4,x+1.2,3.2,x+2,7,x+1,7.2);
    curve(g,[[-9.6,-2.4],[-4,-5.4],[1.4,-2.8],[1,3],[-3.6,5.4],[-10.4,3.6]],DK,1);L(g,SH,.8,-8.4,1.4,-6,1.4,-5,-1,-2,-1,-1,1.6);L(g,GO,.8,-10,3.4,-3.6,5,1,2.8)}
   curve(g,[[-4.8,-5.2],[0,-3.8],[5,-5],[5.4,-1.4],[0,.2],[-5,-1.4]],v<2?DK:c,.9);L(g,v<2?SH:GO,.7,-3.6,-3,0,-1.8,4,-2.8)}}})}}},[0,0,1]);
// ---- the snow day
add({id:'snowday',n:'Snow Day',c:'#dccab2',p:190,st:['Wrapped up','Jacket open','Jacket round her waist'],d:'Three layers. She can’t put her arms down.',mk:(v,c)=>{const PK='#d9808e',PT='#655256',BR='#4a362f',FL='#f6f1ea',LENS='#b9505a',ZP='#2e2a28',TH='#46383f';
 const thigh=(g,l,q,D)=>{L(g,lo(PT,D),12,l*.04,0,l*.5,0);L(g,lo(PT,D),11,l*.5,0,l,0);if(!q)arc(g,hi(PT,.16),1,l*.2,3,l*.55,4,l*.86,2.6)},shin=(g,l,q,D)=>{L(g,lo(PT,D),9.6,0,0,l*.62,0);L(g,lo(PT,D+.12),.9,l*.56,-4.4,l*.6,4.4)},boot=(g,l,q,D)=>{L(g,lo(FL,D),8.6,l*.68,0,l,0);L(g,lo(PK,D),2,l*.66,-4.4,l*.66,4.4);for(const x of [.76,.86])L(g,lo(PK,D),.8,l*x,-2.6,l*(x+.05),2.6)};
 const puff=(g,x0,x1,y0,y1)=>{for(let y=y0;y<y1;y+=4.6){arc(g,lo(c,.2),.8,x0,y,(x0+x1)/2,y+2,x1,y-.4);arc(g,hi(c,.4),.8,x0+1,y+1.6,(x0+x1)/2,y+3.4,x1-1,y+1.2)}};
 // one fluffy muff: tufts round a soft middle
 const muff=(g,x,y,r)=>{for(let i=0;i<9;i++){const a=i*.7;O(g,lo(FL,.12),x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78,r*.42)}O(g,FL,x,y,r);for(let i=0;i<5;i++)O(g,'#fffdf9',x-1+Math.cos(i*1.3)*r*.5,y-1+Math.sin(i*1.3)*r*.5,r*.24)};
 return make('snowday',{body:null,sl:v===2?null:sl(c),f:{...cl(c,null),leg:null,shoe:FL,boot:true,sleeve:v===2?null:c,arm:v===2?.1:.66,cuff:0,glove:v===2?null:FL,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin],[1,boot]),
  armd:v===2?null:(g,l,q)=>{const D=q?.28:0;L(g,lo(c,D),8.4,-1,0,l*.7,0);L(g,lo(PK,D),7.2,l*.72,0,l*.88,0)},
  top:v===1?null:hat(g=>{
   if(v===0){ // goggles pushed up, strap right round
    arc(g,BR,3.6,-12.4,-4,-2,-14,8,-10.4);curve(g,[[-2,-15.6],[8,-16],[14.4,-10.6],[13,-5.6],[7.6,-7.2],[0,-9]],FL,1);curve(g,[[0,-13.8],[7.6,-14.2],[12.4,-10.2],[11.6,-7.8],[7.2,-9.2],[1.6,-10.4]],LENS,.7);L(g,hi(LENS,.45),1,3,-12.8,7.6,-12.8,10.4,-10.6)}
   arc(g,FL,2,-4,-12.4,-9.6,-9,-9.8,0);muff(g,-9.8,1,5)}),
  deco:g=>{skin9(g);hips9(g,v===2?PT:c);
   if(v===2){top9(g,TH,.4,19,g=>{arc(g,lo(TH,.35),.8,-4,8,2,10.6,8,8.6);for(let y=3;y<18;y+=3)L(g,hi(TH,.08),.5,-7,y,9,y)})}
   else{top9(g,c,-2,21,g=>{puff(g,-8,10,4,21);if(v===1){P(g,TH,2.6,-2,11,-2,11,22,4,22);L(g,ZP,.8,2.6,0,4,21)}else L(g,lo(c,.3),.8,4.6,1,5,20);L(g,ZP,1.4,-.6,12,.6,18.4)})}},
  over:g=>{const B=S.p.b,[a]=sway();
   if(v!==2){ // the hood lies on her back, and the heart on her zip swings
    hoodDown(c)(g);
    if(v===0)hang(g,5.4,6,1.4,g=>{L(g,ZP,.6,0,0,0,2.4);g.strokeStyle='#cfd3da';g.lineWidth=1;g.beginPath();g.moveTo(0,6.6);g.bezierCurveTo(-3.6,4.4,-2,1.4,0,3.4);g.bezierCurveTo(2,1.4,3.6,4.4,0,6.6);g.stroke()});
    // the neck warmer, pulled up over her chin
    const w=v===0?-6.4:-3.6;curve(g,[[-5.8,w],[0,w+2.2],[6.4,w+.2],[7.4,-1],[5.4,2.6],[0,3.4],[-5.4,2],[-6.6,-2]],PK,1);for(const y of [-2.6,-.2])arc(g,lo(PK,.2),.8,-5.4,y-.6,0,y+1.6,6.4,y-1);if(v===0)curve(g,[[-5.6,w],[0,w+2],[6.2,w+.2],[6,w+2],[0,w+3.8],[-5.4,w+1.8]],BR,.6)}
   else{ // jacket tied round her: the back of it hangs, the sleeves cross in front
    rib(g,'sdb',-3.4,17,19,10,lo(c,.1),{n:6,t0:.95,g:.45,dr:.9,bk:.05,wv:.6,flat:1,o:1});curve(g,[[-6.8,15],[0,16.6],[6.8,15],[7.2,19.4],[0,21],[-7,19.4]],c,1);
    rib(g,'sds1',4.6,18.6,13,4.2,c,{n:5,g:.45,dr:.9,bk:.03,flat:1,o:1});rib(g,'sds2',3,19,11,3.8,lo(c,.14),{n:5,g:.45,dr:.9,bk:.03,ph:2,flat:1,o:1});O(g,c,4.6,18.4,2.6);
    choker(g,PK,{})}}}})}},[0,0,1]);
// ---- the star cap
add({id:'redmoon',n:'Red Moon',c:'#575e66',p:180,st:['Cap on','No cap, shorts','Sleeveless'],d:'The painting on her back is of somewhere she means to go.',mk:(v,c)=>{const GY='#b9bbc0',ST='#4a5057',ANT='#dcef9a',WH='#f7f5ee',VI='#23262c';
 const thigh=(g,l,q,D)=>{if(v===1)shorts(GY,.3,11.4)(g,l,q,D);L(g,lo(ST,D),9.4,l*.44,0,l,0);L(g,lo(ST,D+.2),1.2,l*.45,-4.6,l*.45,4.6);if(!q){for(let i=0;i<5;i++){const a=i*1.256;O(g,WH,l*.45+Math.cos(a)*1.7,3.4+Math.sin(a)*1.7,1.25)}O(g,'#c9b45a',l*.45,3.4,.8)}},shin=(g,l,q,D)=>{L(g,lo(ST,D),8,0,0,l,0);arc(g,lo(ST,D+.22),.8,l*.04,-3.4,l*.14,0,l*.06,3.4)};
 // the painting: black sky, red moon, green sea, and what grows on the shore
 const paint=g=>{g.save();g.translate(5.6,-.6);g.scale(1.08,1.08);P(g,'#1d1b22',-6.8,4,2,4,2.4,16,-6.6,16);P(g,'#3fb2a6',-6.7,10.4,2.2,10.4,2.4,16,-6.6,16);O(g,'#d8333f',-.6,6.8,1.7);L(g,'#c8505a',.7,-2,11.6,.8,11.6);L(g,'#c8505a',.6,-1.4,13,.2,13);P(g,'#eadcbc',-6.6,13.2,-3,14.4,-1,16,-6.6,16);
  L(g,'#6a68c0',1.1,-5.8,15,-5.4,11,-6.2,8.6);L(g,'#6a68c0',.8,-5.4,11.4,-4,9.6);for(const [x,y] of [[-4.6,14.8],[-2.8,15.2],[-5.8,13.4]])O(g,'#d34a72',x,y,1);g.restore()};
 return make('redmoon',{body:null,sl:v===2?null:sl(c),f:{...cl(c,null),leg:null,shoe:ST,boot:true,sleeve:v===2?null:c,arm:v===2?.1:.66,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===2?null:(g,l,q)=>{const D=q?.26:0;L(g,lo(c,D),8,-1,0,l*.8,0);L(g,lo(c,D+.24),6.4,l*.82,0,l*.94,0)},
  top:v===1?null:hat(g=>{
   if(v===0){const [nx]=nk(),t=S.p.b.clock,wob=clamp(-nx*.09,-.6,.6)+Math.sin(t*.07)*.06;
    curve(g,[[-12.6,-7],[-13.6,-14],[-8,-18.6],[2,-19.4],[11,-17.6],[14,-12.6],[11,-8.6],[0,-8],[-8,-6.4]],c,.7);curve(g,[[-9,-8.8],[2,-10.4],[11.4,-9.4],[15.8,-6.6],[9,-6.4],[0,-6.6],[-9.4,-5.6]],lo(c,.14),.8);L(g,lo(c,.34),.9,-10,-9,1,-10.4,11,-9.6);
    {const Q=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?1.6:3.8;Q.push(2.4+Math.cos(a)*r,-13.6+Math.sin(a)*r)}P(g,WH,...Q)}
    for(const [x,y,a,len] of [[-6,-14,-1.15,10],[8,-15.6,-.3,9]]){g.save();g.translate(x,y);g.rotate(a+wob);P(g,ANT,0,-.7,len,-1.7,len+1,.3,0,.9);g.restore()}
    L(g,WH,2,-10.6,-12.4,-9.4,-9.4)}
      }),
  deco:g=>{skin9(g);hips9(g,ST);
   if(v===2){top9(g,c,-2,19,g=>{paint(g);for(let x=-4;x<7;x+=2.4)L(g,lo(c,.25),.6,x,-2,x,2)})}
   else{ // the loose bottom of the jumper hangs off two weighted corners: it trails, lifts and bounces
    const T9=fr9(),B=S.p.b,o={n:4,g:.24,dr:.92,bk:.16,wv:1.6},bob=Math.sin(B.clock*.32)*Math.min(1.8,Math.abs(sway()[0])*.5),
     tip=(id,x,x0,x1,ph)=>{const Q=strip9(id,toW(T9,x,11),9.5,{...o,ph}),q=toL(T9,...Q[Q.length-1]);return [clamp(q[0],x0,x1),clamp(q[1]+bob*(ph?1:-1),15,22)]},
     K=tip('rmjb',-7.6,-13.5,-6,0),F=tip('rmjf',7.6,4.5,10.5,2),M=[(K[0]+F[0])/2,(K[1]+F[1])/2+1.6];
    curve(g,[[-5.4,-2],[2,-2.4],[6.6,0],[8.8,6],[7.6,11],F,M,K,[-8,11],[-8.2,4]],c,.8);paint(g);arc(g,lo(c,.25),.8,3,5,5.8,11,3,16);arc(g,lo(c,.32),1.6,K[0]+.4,K[1]-1.4,M[0],M[1]-1,F[0]-.4,F[1]-1.4)}},
  over:g=>{ // the tall ribbed collar
   curve(g,[[-6,-5],[0,-3.6],[6.6,-5.2],[7.2,0],[5,2.4],[0,3.2],[-5,2],[-6.8,-1]],c,1);for(let x=-4;x<=5;x+=2.2)L(g,lo(c,.28),.7,x,-3.6,x+.2,-.8);}}})}},[0,0,1]);
// ---- tail end
add({id:'monkey',n:'Hungry',c:'#8a2f63',p:190,st:['Half hood cape','Poncho','Sleeves off'],d:'Hungry. Always.',mk:(v,c)=>{const NV='#453862',SA='#2b2440',CR='#d9c9a2',YE='#e6cf86';
 // short shorts, then bare leg through the cut, then the baggy part held up by crossed straps
 const thigh=(g,l,q,D)=>{shorts(c,.16,11.8)(g,l,q,D);const w=Math.sin(S.p.b.clock*.4)*Math.min(1.4,Math.abs(sway()[0])*.3);
   // the cut: a big open diamond of bare leg, edged in yellow, with the straps crossing over the top of it
   P(g,lo(SK,D),l*.15,-5.2,l*.4,-6.6,l*.86,0,l*.4,6.6,l*.15,5.2);
   P(g,lo(NV,D),l*.34,-6.8,l*.84,0,l*.34,6.8,l*.6,9+w,l*1.06,7.6,l*1.06,-7.6,l*.6,-9+w);
   L(g,lo(YE,D),1.4,l*.34,-6.6,l*.84,0,l*.34,6.6);L(g,lo(YE,D),1.2,l*.14,-4.8,l*.36,6.4);L(g,lo(YE,D),1.2,l*.14,4.8,l*.36,-6.4)},
  shin=(g,l,q,D)=>{const w=Math.sin(S.p.b.clock*.4+2)*Math.min(1.8,Math.abs(sway()[0])*.4);
   P(g,lo(NV,D),-2.4,-7.6,l*.34,-8.6+w,l*.66,-7.2+w,l*.84,-4,l*.84,4,l*.66,7.2+w,l*.34,8.6+w,-2.4,7.6);arc(g,lo(NV,D+.25),.8,l*.1,-5,l*.4,1,l*.24,6);arc(g,lo(NV,D+.25),.8,l*.46,-6,l*.66,0,l*.58,5);L(g,lo(c,D),2.6,l*.85,-3.8,l*.85,3.8)};
 // a corner of cloth with weight on it: where its swinging tip is now
 const tip=(id,x,y,len,x0,x1,y0,y1,ph)=>{const T9=fr9(),Q=strip9(id,toW(T9,x,y),len,{n:4,g:.22,dr:.93,bk:.2,wv:2.2,ph}),q=toL(T9,...Q[Q.length-1]);return [clamp(q[0],x0,x1),clamp(q[1],y0,y1)]},
  neck=g=>{curve(g,[[-5.8,-5.8],[0,-4],[6.6,-5.8],[6.8,-2],[0,0],[-6,-2.4]],hi(c,.1),.9);arc(g,lo(c,.3),.8,-4.6,-2.8,0,-1.4,5.4,-3)};
 const halfCape=g=>{const K=tip('mkb',-11,2,15,-28,-9,3,23,0),F=tip('mkf',9.6,2,13,6,18,7,19,2),m=tip('mkm',-1,4,12,-10,5,8,19,1),M=[m[0],m[1]-1];
   curve(g,[[-5,-4.6],[0,-3],[6,-4.6],[10,-.6],[11,4],F,[F[0]-3.4,F[1]-3],[M[0]+3,M[1]+1.6],[M[0],M[1]-2],[M[0]-4,M[1]+2.4],[K[0]+4,K[1]-2],K,[-12.4,2],[-10,-.6]],c,.45);
   for(const [a,m2,e] of [[[-3,-2],[-7,4],[K[0]+3,K[1]-1]],[[1,-1],[0,5],[M[0],M[1]-2]],[[4,-2],[6,3],[F[0]-1,F[1]-2.4]]])arc(g,lo(c,.28),.9,...a,...m2,...e);
   hoodDown(hi(c,.12))(g);neck(g)},
  poncho=g=>{const K=tip('mpb',-15,7,19,-27,-14,17,31,0),F=tip('mpf',13,7,17,11,23,15,28,2),M=tip('mpm',0,13,14,-9,6,23,31,1),
   pts=[[-5,-4.6],[0,-3],[6,-4.6],[10.6,-.4],[12,7],F,[(F[0]+M[0])/2,(F[1]+M[1])/2-1.6],M,[(K[0]+M[0])/2,(K[1]+M[1])/2-1.6],K,[-13,7],[-10.4,-.4]];
   curve(g,pts,c,.45);
   const band=(k,w,u)=>L(g,k,w,F[0]-.6,F[1]-u,(F[0]+M[0])/2,(F[1]+M[1])/2-1.6-u,M[0],M[1]-u,(K[0]+M[0])/2,(K[1]+M[1])/2-1.6-u,K[0]+.6,K[1]-u);
   band(NV,2.6,3.4);band(YE,1,1.6);
   arc(g,lo(c,.28),.9,-4,-1,-9,9,K[0]+3,K[1]-4);arc(g,lo(c,.28),.9,1,0,-1,11,M[0],M[1]-5);arc(g,lo(c,.28),.9,5,-1,9,8,F[0]-2,F[1]-5);neck(g)};
 return make('monkey',{body:null,sl:v===2?null:sl(c),f:{...cl(c,null),leg:null,shoe:SK,boot:false,sleeve:null,arm:.1,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===2?null:(g,l,q)=>{const D=q?.26:0;L(g,lo(CR,D),6.4,l*.08,0,l*.92,0);for(let u=.14;u<.9;u+=.13)L(g,lo(CR,D+.3),.7,l*u,-3.1,l*(u+.09),3.1)},
  deco:g=>{skin9(g);curve(g,[[-6.6,18],[1,19],[8,18],[8.2,23],[3,26.4],[-3,26],[-7.4,23]],c,.7);
   if(v===2){top9(g,NV,-1,10.8,g=>{L(g,hi(NV,.14),.8,-7,4,10,4.6);L(g,YE,1.1,-8,9.8,10,10.2)})}else top9(g,SA,3.4,10.6,g=>L(g,hi(SA,.14),.8,-7,5,10,5.6));
   curve(g,[[-6.8,17.2],[1,18.6],[8.2,17],[8.6,21],[1,22.8],[-7,21]],SA,.6);
   rib(g,'mks',-5.6,20,14,3.8,SA,{n:5,g:.4,dr:.9,bk:.1,wv:1.4,flat:1,o:1})},
  over:v===0?halfCape:v===1?poncho:null}})}},[0,0,1]);
// ---- the cross-eyed cat
add({id:'crosscat',n:'Cross Cat',c:'#eeece6',p:190,st:['Mask on','No mask, shorts','Top off'],d:'Nobody can tell if she is looking at them.',mk:(v,c)=>{const BK='#1c1b21',YE='#e8c14e',WH='#fbfaf5';
 const thigh=(g,l,q,D)=>{if(v===1){L(g,lo(SK,D),9.4,l*.2,0,l,0);shorts(BK,.34,11)(g,l,q,D);return}L(g,lo(BK,D),10.6,l*.04,0,l*.5,0);L(g,lo(BK,D),9.4,l*.5,0,l,0);if(!q){L(g,hi(BK,.14),.9,l*.14,3.8,l*.9,3.4);if(v!==2)arc(g,hi(BK,.16),.8,l*.3,-4.8,l*.34,0,l*.3,4.8)}},shin=(g,l,q,D)=>{if(v===1){L(g,lo(SK,D),7.4,0,0,l,0);L(g,lo(BK,D),8.2,l*.62,0,l,0);return}L(g,lo(BK,D),7.8,0,0,l,0);L(g,hi(BK,.14-D*.3),.8,l*.7,-3.4,l*.7,3.4)};
 const ink=(g,w,...p)=>L(g,BK,w,...p),
 mask=g=>{ink(g,1.4,2,-4,-13.2,-3.6);ink(g,2.2,-13.6,-3.6,-12.6,-6.6); // the string, tied off round the back edge of the ring
   const face=[[1,-8],[0,-17.6],[5.6,-12.6],[9.4,-12.4],[16.6,-18],[15.4,-8.4],[15.2,-3],[18,1.6],[13.6,7.6],[7,9],[1.8,4.6],[0,-2]];
   curve(g,face.map(p=>[p[0]*1.12-1,p[1]*1.1]),BK,.3);curve(g,face,WH,.3);
   P(g,'#d9d6d0',1.4,-15.4,4.6,-12.4,2,-10.4);P(g,'#d9d6d0',15.2,-15.6,11.4,-11.8,14.6,-10);
   curve(g,[[1,-6],[3,2],[8,6.6],[13,6],[9,8.6],[3.4,6],[.4,0]],'#e4e1db',.8);
   for(const [x,r] of [[6,2.4],[12.6,2.4]]){ink(g,1.5,x-r,-4-r,x+r,-4+r);ink(g,1.5,x+r,-4-r,x-r,-4+r)}
   P(g,BK,12.6,1.2,16,1,14.4,3.4);ink(g,.8,14.4,3.4,14,5,12,5.6);ink(g,.8,14,5,15.8,5.4)},
 // the yellow bow: the loops bob and the two tails stream out behind her
 bow=g=>{rib(g,'ccr1',-7.6,21,13,2.6,YE,{n:6,g:.22,dr:.93,bk:.2,wv:2.6,flat:1,o:.8});rib(g,'ccr2',-6.4,21,15,2.6,lo(YE,.14),{n:6,g:.22,dr:.93,bk:.17,wv:2.6,ph:2,flat:1,o:.8});
  const bob=Math.sin(S.p.b.clock*.3)*Math.min(1.8,Math.abs(sway()[0])*.45)+Math.sin(S.p.b.clock*.05)*.3;
  for(const a of [-1,1])curve(g,[[-7,20.6],[-7+a*3.8,17.4+bob*a],[-7+a*5.4,20+bob*a*1.4],[-7+a*2.6,21.8]],YE,.8);O(g,YE,-7,20.6,1.5)},
 // drawstrings: two loose cords with a ring on the end of each
 cord=(g,id,x,y,len,ph)=>{const T9=fr9(),Q=strip9(id,toW(T9,x,y),len,{n:6,g:.26,dr:.94,bk:.2,wv:2.8,ph}),Z=Q.map(q=>toL(T9,q[0],q[1])),hit=Math.sin(S.p.b.clock*.33+ph)*Math.min(3.2,Math.abs(sway()[0])*.8);for(let k=1;k<Z.length;k++){const u=k/(Z.length-1);Z[k][0]=Math.max(Z[k][0],x-6*u)+hit*u*u;Z[k][1]=Math.max(Z[k][1]-Math.abs(hit)*.5*u*u,y+len*.6*u)}
  const e=Z[Z.length-1];ink(g,1.5,...Z.flat());g.strokeStyle=BK;g.lineWidth=1.1;g.beginPath();g.arc(e[0],e[1]+1.8,2.1,0,TAU);g.stroke()};
 return make('crosscat',{body:null,sl:v===2?null:sl(BK),f:{...cl(BK,null),leg:null,shoe:BK,boot:true,sleeve:v===2?null:BK,arm:v===2?.1:.66,cuff:0,glove:BK,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===2?null:(g,l,q)=>{L(g,lo(BK,q?.2:0),6.2,-1,0,l*.94,0);for(let u=.66;u<.92;u+=.09)L(g,hi(BK,.16),.7,l*u,-3,l*u,3)},
  top:v===0?hat(mask):null,
  deco:g=>{skin9(g);hips9(g,BK);top9(g,BK,-3,v===2?22:19,g=>{for(let y=0;y<(v===2?21:8);y+=2.6)arc(g,hi(BK,.13),.7,-7,y,1,y+1.4,9,y-.4)})},
  over:g=>{ if(v!==2){ // the white top, slipped off one shoulder, its hem swinging
     const T9=fr9(),o={n:4,g:.3,dr:.92,bk:.13,wv:1.3},tip=(id,x,x0,x1,ph)=>{const Q=strip9(id,toW(T9,x,12),9,{...o,ph}),q=toL(T9,...Q[Q.length-1]);return [clamp(q[0],x0,x1),clamp(q[1],17,23)]},K=tip('cck',-8.4,-15,-6.4,0),F=tip('ccf',8.4,5,11.4,2),M=[(K[0]+F[0])/2,(K[1]+F[1])/2+1.2];
     curve(g,[[-6.6,-.6],[-2,.4],[2.4,4],[8,6.4],[9.4,11],F,M,K,[-9,11],[-9,4]],c,.55);arc(g,lo(c,.14),.9,-6,3,-2,11,K[0]+3,K[1]-2);arc(g,lo(c,.14),.9,6,9,4,15,F[0]-2.6,F[1]-2);L(g,lo(c,.2),1,-6.6,-.2,-2,.8,2.4,4.4,8,6.8);
     arm9(g,0,l=>{curve(g,[[l*.06,-4.4],[l*.5,-5.6],[l*.94,-5],[l*.94,5],[l*.5,5.6],[l*.06,4.4]],c,.55);L(g,lo(c,.18),.9,l*.8,-4.6,l*.8,4.6)});
     cord(g,'ccd1',3,3.6,14,0);cord(g,'ccd2',6.4,5.4,12,2.4)}
   // the turtleneck, up to her chin
   curve(g,[[-5.6,-5.6],[0,-4.2],[6.2,-5.8],[6.6,-1],[4,1],[0,1.4],[-4.4,.6],[-6,-1.6]],BK,.9);for(let y=-3.6;y<0;y+=1.6)arc(g,hi(BK,.16),.6,-5,y,0,y+1.2,5.8,y-.2);
   bow(g)}}})}},[0,0,1]);
// ---- the white apron dress
add({id:'whitecat',n:'White Apron',c:'#ebe9e4',p:190,st:['Long dress','Short grey dress','Halter and shorts'],d:'Stays white. Nobody knows how.',mk:(v,c)=>{const GR='#8d9094',SH='#c9c8c6',DKC='#55585e';
 const blot=(g,edge,dots,cracks)=>{curve(g,edge,'#ab465d',.7);dots.forEach(([x,y,r],i)=>O(g,i%2?'#e57d91':'#7d2f4a',x,y,r));for(const p of cracks)L(g,'#f6b9c4',.7,...p)};
 const stocking=(g,l,q,D)=>{L(g,lo(c,D),9.4,l*.46,0,l*.9,0);L(g,lo(c,D),8.6,l*.8,0,l,0);L(g,lo(SH,D),1.3,l*.47,-4.6,l*.47,4.6)},
  thigh=(g,l,q,D)=>{L(g,lo(SK,D),9,l*.04,0,l*.55,0);if(!q)blot(g,[[l*.02,-4.4],[l*.16,-1],[l*.12,1.4],[l*.3,.6],[l*.44,3.8],[l*.45,-1],[l*.34,-2.6],[l*.36,-4.6],[l*.2,-4.8]],[[l*.1,-2.8,1.2],[l*.26,-2,1],[l*.38,1,1.1],[l*.24,3,.8],[l*.06,2,.9]],[[l*.08,-4,l*.18,-1.8,l*.3,-2.4],[l*.3,-1,l*.4,2]]);if(v===2)shorts(c,.16,11.2)(g,l,q,D);stocking(g,l,q,D)},
  shin=(g,l,q,D)=>{L(g,lo(c,D),7.2,0,0,l,0);L(g,lo(SH,D),.9,l*.1,-3,l*.8,-3)},
 cuffW=(g,l)=>{P(g,c,l*.72,-4,l*.96,-4.6,l*.96,4.6,l*.72,4);L(g,SH,.9,l*.74,-3.8,l*.74,3.8);O(g,DKC,l*.84,2.4,.8)},
 collar=g=>{curve(g,[[-4.6,-5.4],[0,-4.2],[5.4,-5.4],[5.8,-1.6],[0,-.4],[-4.8,-1.8]],c,.9);L(g,SH,.8,-4.4,-2.4,0,-1.2,5.4,-2.4);g.strokeStyle=DKC;g.lineWidth=1;g.beginPath();g.arc(5,.6,1.5,0,TAU);g.stroke()};
 const backFlap=(g,len,col,edge)=>{const T9=fr9(),B=S.p.b,Q=strip9('wcbk',toW(T9,-4.6,19),len,{n:7,g:.5,dr:.92,bk:.07,wv:1.2});
  for(const e of [B.j.lF,B.j.lB])for(let k=2;k<Q.length;k++){const [h,n]=e,q=Q[k],u=(q[1]-h[1])/((n[1]-h[1])||1);if(u<0||u>1.15)continue;const x=h[0]+(n[0]-h[0])*u-B.f*5.2*B.s;if((q[0]-x)*B.f>0){q[0]=x;q[2]=x+B.f*1.2}}
  const Z=Q.map(q=>toL(T9,q[0],q[1])),Lf=Z.map((z,k)=>[z[0]-1.6-.8*k/6,z[1]]),Rt=Z.map((z,k)=>[z[0]+1.6+k*.1,z[1]]).reverse();
  curve(g,[...Lf,...Rt],col,.4);L(g,edge,.9,...Lf.flat());L(g,edge,.9,...Z.slice(1).flat())};
 const bodice=(g,c)=>curve(g,[[2,-3.4],[5.4,-3.4],[7,1.6],[10.4,6.6],[9.4,10.6],[6,13],[5,18.6],[1.4,19],[4.2,13],[6.4,9.4],[5.8,5],[3.4,0]],c,.7);
 return make('whitecat',{body:null,sl:null,f:{...cl(c,null),leg:null,shoe:c,boot:true,sleeve:null,arm:.1,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:(g,l)=>cuffW(g,l),
  deco:g=>{skin9(g);
   // down her back, round her ribs and over her hip
   bust(g,-3,26,g=>{blot(g,[[-5.6,-2],[-1.6,.4],[-2.2,3.4],[1,6],[-1.2,8.6],[.6,12.4],[-2.4,13.4],[-1,17],[-4,19.6],[-8,16],[-6,11],[-8.4,6],[-6.6,2]],[[-4,2,1.4],[-3,7,1.7],[-5,10.4,1.2],[-1.6,11,.9],[-4.4,15,1.5],[-.2,3,.8],[1.8,9.4,.7],[-6,6,1]],[[-5.4,1,-3,4.6,-3.8,8,-1.6,10.6],[-5.6,9,-3.2,12.6,-4.4,17]]);
     blot(g,[[-.6,-2],[3.4,-.4],[3,2.8],[5.6,5.4],[5,9],[3.2,11],[3.6,13.6],[1,16],[-1.6,13],[.2,9.4],[-1.8,5.6],[.4,2.4]],[[1.4,.8,1.1],[2.6,5.6,1.3],[1,11.4,1.2],[3.6,8.4,.8],[.4,14,.9]],[[1,-1,2.6,3,1.4,7,3,10.6]]);
     blot(g,[[-7,19],[-3,20],[-1,23],[-3.6,26],[-7.6,23.4]],[[-4.8,22,1.2],[-2.6,23.6,.8]],[[-6,20.6,-4,23]])});
   curve(g,[[-6.6,21.4],[1,23.4],[8,20.6],[7,24],[2.4,27],[-1,26.4]],c,.8); // briefs, cut high
   backFlap(g,v===1?11:v===2?14:22,v===1?GR:c,v===1?DKC:SH);curve(g,[[-7,17.6],[-2,18.6],[-2.2,21],[-6.8,20.4]],v===1?GR:c,.6);
   if(v===2){bodice(g,c);L(g,SH,.9,1,-3,7,8);L(g,c,1.4,1.4,9,-6.4,10.4);L(g,c,1.6,-6.6,18,7,18.4)}
   else{front(g,'wcd',v===1?15:27,v===1?GR:c,v===1?DKC:SH,[[2,-3.4],[5.4,-3.4],[6.6,2],[7,12],[5.6,15]],[[-.6,21.6],[1.8,17],[4.4,13.4],[5.4,8],[3.4,0]],.58);bodice(g,v===1?GR:c);L(g,v===1?GR:c,1.3,1.8,13,-6.2,14.6)}},
  over:g=>{collar(g)}}})}},[1,1,1]);
// ---- the black and white tabard
add({id:'zigzag',n:'Zigzag',c:'#24222a',p:200,st:['Full set','Sleeves off','Halter and shorts'],d:'Every triangle stitched by hand. She did not do the stitching.',mk:(v,c)=>{const WH='#efede8',BL='#3356b8';
 // a white band of black teeth round a leg or an arm, at u along it
 const band=(g,l,u,w)=>{L(g,WH,3.6,l*u,-w,l*u,w);for(let y=-w+.6;y<w-1;y+=2.4)P(g,c,l*u-1.2,y,l*u+1.2,y+1.1,l*u-1.2,y+2.2)},
  ring=(g,l,u,w)=>{L(g,'#b9b7b2',1.7,l*u,-w,l*u,w);L(g,WH,.9,l*u-.3,-w,l*u-.3,w)},
  thigh=(g,l,q,D)=>{L(g,lo(SK,D),9.2,l*.04,0,v===2?l:l*.6,0);if(v===2){shorts(c,.32,11)(g,l,q,D);if(!q)band(g,l,.27,5.4);return}
   // cut away at the hip, blue inside the edge
   const w=Math.sin(S.p.b.clock*.4)*Math.min(1.2,Math.abs(sway()[0])*.3),top=[l*.46,-6,l*.34,-2.4,l*.4,0,l*.24,3,l*.3,6.4];
   P(g,lo(c,D),...top,l*.72,7.6+w,l*1.06,7,l*1.06,-7,l*.72,-7.6+w);L(g,lo(BL,D),1.3,...top);L(g,lo(c,D),13.6,l*.98,0,l*1.02,0);if(!q)band(g,l,.66,6.6)},
  shin=(g,l,q,D)=>{if(v!==2){const w=Math.sin(S.p.b.clock*.4+2)*Math.min(1.6,Math.abs(sway()[0])*.4);L(g,lo(c,D),13.4,0,0,l*.12,0);P(g,lo(c,D),0,-6.8,l*.4,-7.4+w,l*.86,-8.6+w,l*.86,-5,l*.94,-5,l*.94,5,l*.86,5,l*.86,8.6+w,l*.4,7.4+w,0,6.8);L(g,lo(BL,D),1,l*.86,-8.4+w,l*.86,-5,l*.94,-5);arc(g,hi(c,.14),.8,l*.1,-4,l*.4,1,l*.3,5)}else L(g,lo(SK,D),7.4,0,0,l,0);ring(g,l,.95,4.6)},
 bodice=g=>{curve(g,[[2,-3.4],[5.4,-3.4],[7,1.6],[10.4,6.6],[9.4,10.6],[6,13],[5.6,19],[1.4,19.4],[4.2,13],[6.4,9.4],[5.8,5],[3.4,0]],WH,.7);
  L(g,c,1.8,4,-2,4.8,2.4,6.8,3.4,7.4,5.6,8.8,7,7.8,9.4,5.4,11.4,4,14,3.4,18.6)},
 tabard=(g,len)=>{const top=[[0,15],[7,15]],back=[[-2,21],[-.4,17]];front(g,'zzf',len,WH,c,top,back,.56);front(g,'zzf',len,c,WH,[[3,16],[4.6,16]],[[1.6,20],[2.4,18]],.24)};
 return make('zigzag',{body:null,sl:v===0?sl(c):null,f:{...cl(c,null),leg:null,shoe:SK,boot:false,sleeve:null,arm:.1,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===0?(g,l,q)=>{const D=q?.26:0;L(g,lo(c,D),5.4,0,0,l*.92,0);ring(g,l,.9,3)}:(g,l)=>ring(g,l,.9,2.8),
  deco:g=>{skin9(g);bust(g,-3,26,g=>L(g,lo(SK,.16),.8,-3,0,-1,8,-2.6,15));curve(g,[[-6.6,19.4],[1,21],[8,18.6],[7,22.4],[2.4,26],[-1,25.4]],c,.8);
   bodice(g);tabard(g,v===2?11:v===1?19:25);curve(g,[[-6.8,18],[1,19.6],[8.2,17],[8.4,19],[1,21.8],[-6.8,20.2]],c,.7)},
  over:g=>{curve(g,[[-4.6,-5.6],[0,-4.2],[5.6,-5.6],[6,-1.8],[0,-.4],[-4.8,-2]],c,.9);L(g,WH,1,-4.4,-4.6,0,-3.2,5.4,-4.6);
   if(v===0)arm9(g,0,l=>{L(g,c,5.6,l*.5,0,l,0);L(g,WH,2.6,l*.62,-2.7,l*.62,2.7);for(const y of [-1.8,.2])P(g,c,l*.62-1,y,l*.62+1,y+.8,l*.62-1,y+1.6)})}}})}},[0,1,1]);
// ---- the open shirt and the tall boots
add({id:'sellsword',n:'Sellsword',c:'#66735a',p:200,st:['Full kit','Shirt loose','Shirt knotted'],d:'The head on her hip is only a helmet. She checked.',mk:(v,c)=>{const SH='#41352f',BT='#6e5f53',LE='#543c32',BZ='#86735a',ME='#b4ad9c',DK='#25232b';
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);
  if(v===2)shorts(SH,.3,11.4)(g,l,q,D);else{L(g,lo(SH,D),11.4,l*.04,0,l*.46,0);const u=.44;L(g,lo(BT,D),8.8,l*u,0,l,0);L(g,lo(hi(BT,.14),D),10.4,l*u,0,l*(u+.15),0);L(g,lo(BT,D+.3),.7,l*(u+.15),-5,l*(u+.15),5);arc(g,lo(BT,D+.22),.7,l*.62,2.4,l*.8,3.2,l,1.6)}
  if(!q){const y=v===2?.2:.26;L(g,lo(LE,D),2,l*y,-5.9,l*(y+.03),5.9);L(g,ME,.8,l*y-1.4,1.4,l*y+2,1.4,l*y+2,4.4,l*y-1.4,4.4,l*y-1.4,1.4)}},
  shin=(g,l,q,D)=>{if(v===2){L(g,lo(SK,D),8.4,0,0,l*.3,0);L(g,lo(BT,D),8.2,l*.2,0,l,0);L(g,lo(hi(BT,.14),D),10,l*.16,0,l*.34,0);L(g,lo(BT,D+.3),.7,l*.34,-4.8,l*.34,4.8)}else L(g,lo(BT,D),7.6,0,0,l,0);if(!q)arc(g,lo(BT,D+.22),.7,l*(v===2?.36:0),1.6,l*.55,2.6,l*.95,1)},
 // one loose corner of the shirt: it trails behind her and lifts as she runs
 corner=(id,x,y,len,x0,x1,ph)=>{const T9=fr9(),Q=strip9(id,toW(T9,x,y),len,{n:4,g:.24,dr:.92,bk:.14,wv:1.6,ph}),q=toL(T9,...Q[Q.length-1]);return [clamp(q[0],x0,x1),clamp(q[1],y+len*.5,y+len+2)]},
 lapel=g=>{curve(g,[[-.6,-3.8],[2.4,-3.6],[2.2,-.4],[3.8,2.2],[1.4,2],[0,.2]],hi(c,.1),.6)},
 sword=g=>hang(g,-1,19,1.4,g=>{g.rotate(.48);L(g,DK,3.4,0,0,0,25);L(g,ME,3.6,0,23,0,25);P(g,ME,-1.8,25,1.8,25,0,28.6);L(g,ME,2,-4.4,-.8,4.4,-.8);L(g,LE,2.2,0,-1.6,0,-7.6);O(g,ME,0,-8.6,1.6)}),
 helm=g=>hang(g,7.4,19.4,2.2,g=>{g.scale(1.14,1.14);g.translate(0,Math.sin(S.p.b.clock*.32)*Math.min(1.4,Math.abs(sway()[0])*.4));L(g,LE,1.1,-1,-1,0,3);
  curve(g,[[-3.6,9],[4.6,8.6],[6,12.4],[.6,13.6],[-4.6,12.2]],lo(BZ,.16),.7);O(g,BZ,.4,6,5.4);arc(g,hi(BZ,.2),.8,-3,3.6,-.4,1.2,3,2.2);L(g,DK,.8,1.8,5.6,3.6,6);O(g,DK,3.4,8.8,1.3);O(g,ME,-2.4,11.2,.7);O(g,ME,2.8,11.4,.7)});
 return make('sellsword',{body:null,sl:null,f:{...cl(c,null),leg:null,shoe:BT,boot:true,sleeve:v===2?null:c,arm:v===2?.1:.66,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  // full sleeves, gathered into a band at the wrist
  armd:v===2?null:(g,l,q)=>{const D=q?.26:0;curve(g,[[-1,-2.8],[l*.4,-3],[l*.7,-4.4],[l*.86,-2.2],[l*.86,2.2],[l*.66,4.6],[l*.3,3],[-1,2.8]],lo(c,D),.7);L(g,lo(LE,D),5.6,l*.83,0,l*.93,0);arc(g,lo(c,D+.22),.7,l*.3,-2,l*.66,0,l*.8,2)},
  deco:g=>{skin9(g);bust(g,-3,26,g=>arc(g,lo(SK,.16),.8,9.6,9,7,12.6,3.6,11.6));hips9(g,SH);
   if(v===2){ // knotted under her chest
    curve(g,[[-5.6,-3.4],[.4,-3.4],[1,3],[3.4,8.4],[9,10],[9.8,11.4],[6.4,14.4],[0,14],[-6.8,13]],c,.8);lapel(g);
    const A=corner('slk1',4.6,13.4,9,-1,6,0),B2=corner('slk2',6.4,13.4,8,2,9,2);for(const T of [A,B2])P(g,c,4.4,12.6,7,13.4,T[0]+1.6,T[1],T[0]-1.4,T[1]-.6);O(g,hi(c,.08),5.8,13.4,1.8)}
   else{const hy=v===0?18.6:20,K=v===0?[-7.2,19]:corner('slk1',-6.6,11,17,-14,-5,0),F=v===0?[7.4,18.4]:corner('slk2',6,12,15,3,10.6,2);
    curve(g,[[-5.6,-3.4],[.4,-3.4],[.4,3],[1.2,9],[3.6,13.8],[8,16.4],F,[(K[0]+F[0])/2,(K[1]+F[1])/2+(v===0?1.4:-1)],K,[-7,11],[-6.8,3]],c,.8);L(g,hi(c,.2),.8,.6,-2,.5,3,1.3,9,3.6,13.6);lapel(g);arc(g,lo(c,.22),.8,-2,4,0,11,-1,hy-2)}
   if(v===2){L(g,LE,1.8,-6.4,19,1,20.6,7.8,18.2)}else if(v===0){L(g,LE,2.6,-6.8,18.4,1,20.2,8.2,17.6);L(g,LE,1.6,-6.6,20,1,19,8,20.4);L(g,ME,.9,4,18.4,6.6,17.8,6.8,20.4,4.2,21,4,18.4)}else L(g,SH,.8,-6.4,21,8,20)},
  over:g=>{if(v===0){sword(g);helm(g)}}}})}},[0,0,1]);
// ---- the black one-piece, long gloves and big shoes
add({id:'nightshift',n:'Night Shift',c:'#24232b',p:180,st:['One-piece and gloves','Knit dress','Crop and shorts'],d:'She says it is for sneaking. The shoes disagree.',mk:(v,c)=>{const HI=hi(c,.13),GY='#8d8f98',WH='#e9e7e2';
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);if(v!==1){shorts(c,v===0?.36:.26,11.2)(g,l,q,D);if(!q)L(g,lo(HI,D),.8,l*.04,2.6,l*(v===0?.34:.24),3.4)}},
  // bare leg, a dark sock, a chunky laced shoe with loose ends that jump
  shin=(g,l,q,D)=>{L(g,lo(SK,D),8,0,0,l,0);L(g,lo(c,D),8.4,l*.66,0,l,0);L(g,lo(GY,D+.2),.7,l*.66,-4.1,l*.66,4.1);if(v!==2){L(g,lo('#17161c',D),10.4,l*.84,0,l,0);L(g,lo(HI,D),1.2,l*.84,-4.8,l*.84,5);
    for(const u of [.89,.95])L(g,lo(WH,D),.9,l*u,.6,l*(u+.01),5);const w=Math.sin(S.p.b.clock*.33+(q?2:0))*Math.min(2.6,Math.abs(sway()[0])*.7);arc(g,lo(WH,D),.8,l*.9,4.6,l*.86,7.4+w,l*.8,6.6+w*1.4);arc(g,lo(WH,D),.8,l*.9,4.6,l*.95,7.6-w*.6,l*.9,8-w)}
   else{L(g,lo('#17161c',D),9.6,l*.88,0,l,0);L(g,lo(WH,D),.9,l*.91,1,l*.92,4.8)}},
 // long fingerless glove from above the elbow, wide turned cuff at the wrist
 glove=(g,l,q)=>{const D=q?.26:0;L(g,lo(c,D),5.2,0,0,l*.9,0);L(g,lo(HI,D),.8,l*.04,-2.6,l*.04,2.6);curve(g,[[l*.7,-2.8],[l*.82,-4.6],[l*.93,-3.4],[l*.93,3.4],[l*.82,4.6],[l*.7,2.8]],lo(c,D),.6)},
 // the gadget clipped at the small of her back
 pouch=g=>hang(g,-6.6,17.6,2.4,g=>{g.translate(0,Math.sin(S.p.b.clock*.32)*Math.min(1.4,Math.abs(sway()[0])*.4));L(g,HI,1,0,-1,-1,3);curve(g,[[-4.6,2],[.6,2.4],[1,7],[-1.6,10.4],[-4.2,7.6]],GY,.6);L(g,lo(GY,.25),.8,-4,4.6,.6,5);L(g,WH,.8,-3.4,3.2,-1.4,3.4)}),
 // a shoulder left bare by the high neck
 shoulder=g=>curve(g,[[-3.4,-3],[2.2,-2.6],[.6,1.6],[-1.4,4.6],[-4.6,5.6],[-5.6,1]],SK,.8);
 return make('nightshift',{body:null,sl:null,f:{...cl(c,null),leg:null,shoe:v===2?'#17161c':'#1c1b22',boot:true,sleeve:null,arm:.1,cuff:0,glove:v===0?c:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===0?glove:null,
  deco:g=>{skin9(g);const cut=v===2?11.6:19.4;top9(g,c,-3,cut,g=>{arc(g,HI,.9,-2,8,-1,13,1,cut)});bust(g,-3,cut,g=>{P(g,c,-9,-6,14,-6,14,24,-9,24);arc(g,HI,.9,9.4,7,8.6,11,4.4,12.2)});shoulder(g);
   if(v===0){hips9(g,c);L(g,HI,.8,-6,17.6,8,16.6)}
   else if(v===2){hips9(g,c);L(g,GY,1.6,-6.6,17.8,1,19,8,16.8);L(g,lo(SK,.16),.8,2.4,13.6,2.8,16.4);arc(g,HI,.8,-5.8,11.8,1,12.8,7.4,11)}
   else{const T9=fr9(),B=S.p.b,tip=(id,x,x0,x1,ph)=>{const Q=strip9(id,toW(T9,x,15),13,{n:4,g:.26,dr:.92,bk:.12,wv:1.3,ph}),q=toL(T9,...Q[Q.length-1]);return [clamp(q[0],x0,x1),clamp(q[1],23,29)]},K=tip('nsb',-6.4,-13,-4.4,0),F=tip('nsf',7.2,3.6,10.6,2),M=[(K[0]+F[0])/2,(K[1]+F[1])/2+1.2];
    curve(g,[[-5.6,11],[6,10],[8,15],[8.6,18],F,M,K,[-7.4,17]],c,.8);for(const x of [-2,2,5.4])L(g,HI,.6,x*.7,17,(M[0]+x*1.2),M[1]-2.4);arc(g,HI,1.3,K[0]+.4,K[1]-1.2,M[0],M[1]-.8,F[0]-.4,F[1]-1.2)}},
  over:g=>{ // the tall folded neck: the loose fold at the front nods as she moves
   const [nx]=nk(),w=clamp(-nx*.1,-1.2,1.2)+Math.sin(S.p.b.clock*.08)*.3;
   curve(g,[[-6,-5.6],[0,-4.4],[6.2,-5.8],[7,-1],[0,.4],[-6.4,-1.4]],c,.8);curve(g,[[-6.6,-3],[0,-1.6],[7.2,-3],[8.4+w,1.6],[3.6+w,3.8],[-1,1.4],[-6.6,.6]],lo(c,.1),.8);arc(g,HI,.8,-5.6,-1.4,1,.2,6.8,-1.4);
   if(v===0)pouch(g);if(v===0)arm9(g,0,l=>{{L(g,'#ab465d',6,l*.1,0,l*.6,0);for(const [u,o,rr] of [[.16,1.6,1.5],[.3,-1.4,1.2],[.44,1,1.7],[.56,-1.8,1]])O(g,'#e57d91',l*u,o,rr);L(g,'#f6b9c4',.6,l*.12,-1.8,l*.34,1.2,l*.56,-.8);L(g,c,5.6,l*.62,0,l,0);L(g,HI,.8,l*.62,-2.8,l*.62,2.8)}})}}})}},[0,1,1]);
// ---- briar: off the first of the owner's stickman sheets
add({id:'briar',n:'Briar',c:'#41333f',p:170,st:['Scarf and tunic','Sleeveless','Wraps and shorts'],d:'The flower was a gift. The thorns she added herself.',mk:(v,c)=>{const TU='#343b3d',GO='#c99a5b',LE='#5b3f34',BT='#57403a',WR='#cdbfa6',SC='#ab465d',S2='#e57d91';
 // the burn carries on down her legs
 const marks=(g,l,list)=>{for(const [u,o,r] of list){O(g,SC,l*u,o,r);O(g,S2,l*u+r*.5,o-r*.3,r*.55)}},
  thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);if(!q)marks(g,l,[[.62,1.8,2],[.74,2.6,1.4],[.86,-1,1.7]]);shorts(lo(c,.3),v===2?.3:.4,11.2)(g,l,q,D);if(v===2){L(g,lo(LE,D),1.4,l*.52,-5.1,l*.55,5.1)}},
  shin=(g,l,q,D)=>{L(g,lo(SK,D),8,0,0,l,0);if(!q)marks(g,l,[[.14,1.4,1.7],[.3,2,1.2],[.46,-.6,1.5]]);if(v===2)for(const u of [.38,.48,.58])L(g,lo(WR,D),1.6,l*u,-4,l*(u+.07),4);
   L(g,lo(BT,D),9,l*.68,0,l,0);L(g,lo(hi(BT,.14),D),10.4,l*.66,0,l*.76,0);L(g,lo(LE,D+.3),1,l*.86,-4.4,l*.86,4.4);if(!q)L(g,GO,1,l*.86,1.6,l*.86,3.2)},
 // bandages round her forearm, one end coming loose
 wraps=(g,l,q)=>{const D=q?.26:0;L(g,lo('#3b3038',D),5.4,0,0,l*.9,0);for(const u of [.14,.34,.54,.74])L(g,lo(WR,D),1.5,l*u,-2.9,l*(u+.12),2.9);if(!q){const w=Math.sin(S.p.b.clock*.31)*1.2-clamp(nk()[0]*.3,-3,3);arc(g,WR,.8,l*.2,2.4,l*.1,5+w*.4,-l*.06,4.6+w)}},
 capelet=g=>{const w=Math.sin(S.p.b.clock*.16)*1.1+clamp(-nk()[0]*.24,-2.8,2.8);const w2=Math.sin(S.p.b.clock*.27)*.9+Math.abs(w)*.4;curve(g,[[-5.6,-5.6],[0,-4],[6,-5.6],[8.4+w2*.6,-.6-w2*.3],[6.6+w2,3.8+w2*1.3],[2,2.6],[-2,4.6],[-8.6+w,5.6],[-7.6,.4]],c,.8);
  arc(g,hi(c,.14),.9,-6,-2.6,0,-.4,7,-2.6);arc(g,lo(c,.3),.9,-7+w,2,-1,2.2,5,1);for(let i=0;i<5;i++){const a=i*1.256-1.57;O(g,GO,4+Math.cos(a)*1.9,1.2+Math.sin(a)*1.9,1.35)}O(g,'#7a3b32',4,1.2,.9)},
 // the split skirt: a gold edge and a sprig stitched near the point
 skirt=(g,len)=>{front(g,'brb',len-3,lo(c,.2),lo(GO,.3),[[-6.4,17],[-1,17]],[[-2,19],[-6,19]],.7,2);const Z=front(g,'brf',len,TU,GO,[[1,17],[8,17]],[[3,20],[0,18]],.85,2.2),a=Z[4],b=Z[Z.length-3],dx=b[0]-a[0],dy=b[1]-a[1];
  L(g,GO,.8,a[0],a[1],b[0],b[1]);for(const u of [.3,.6,.9]){const x=a[0]+dx*u,y=a[1]+dy*u;L(g,GO,.7,x-2,y-1.8,x,y,x+2,y-2)}};
 return make('briar',{body:null,sl:null,f:{...cl(TU,null),leg:null,shoe:BT,boot:true,sleeve:null,arm:.1,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===0?wraps:null,behind:v!==1?g=>rib(g,'brsc',-4,-1.6,50,6.4,hi(c,.05),{n:12,t0:.18,g:.11,dr:.92,bk:.14,st:1.12,wv:1.2,ph:.4,o:1.2,fold:1,sh:1}):null,
  deco:g=>{skin9(g);
   if(v===2){top9(g,TU,-3,11);bust(g,-3,11,g=>{P(g,TU,-9,-6,14,-6,14,20,-9,20);L(g,GO,.9,-9,10,14,10.4)});hips9(g,lo(c,.3));L(g,LE,1.8,-6.6,18,1,20,8,17.2)}
   else{top9(g,TU,-3,19);bust(g,-3,19,g=>{P(g,TU,-9,-6,14,-6,14,24,-9,24);arc(g,hi(TU,.12),.8,9.4,7,8.6,11,4.4,12.4)});hips9(g,lo(c,.3));
    L(g,LE,1.6,-5.4,1,1,9,6.6,15);skirt(g,v===0?19:15);L(g,LE,2.8,-6.8,16.6,1,18,8.2,15.8);O(g,GO,4.6,17,2);O(g,LE,4.6,17,1)}},
  over:g=>{if(v!==1)capelet(g);else{curve(g,[[-4.8,-5],[0,-3.6],[6,-5],[6.2,-1.6],[0,0],[-5,-1.6]],TU,.8);L(g,GO,.8,-4.6,-1.6,0,0,6,-1.6)}
   if(v===0)arm9(g,0,l=>{L(g,TU,5.6,0,0,l*.66,0);L(g,GO,.8,l*.66,-2.8,l*.66,2.8)})}}})}},[0,1,1]);
// ---- loose ends: everything on it is torn, and all of it moves
add({id:'looseends',n:'Loose Ends',c:'#d8c5ad',p:160,st:['Coat and scarf','Coat off','Just the wraps'],d:'She keeps meaning to hem it.',mk:(v,c)=>{const DK=lo(c,.22),WR=hi(c,.14),SC='#ab465d',S2='#e57d91';
 const marks=(g,l,list)=>{for(const [u,o,r] of list){O(g,SC,l*u,o,r);O(g,S2,l*u+r*.5,o-r*.3,r*.55)}},
  thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);if(!q)marks(g,l,[[.6,1.6,2],[.76,2.4,1.5],[.9,-1,1.7]]);shorts(lo(DK,.2),v===2?.3:.24,11)(g,l,q,D)},
  // bare shins, then cloth wound round the ankle and over the foot
  shin=(g,l,q,D)=>{L(g,lo(SK,D),8,0,0,l,0);if(!q)marks(g,l,[[.12,1.2,1.7],[.3,1.8,1.3],[.44,-.8,1.4]]);const top=v===2?.3:.62;L(g,lo(c,D),8.6,l*top,0,l,0);for(let u=top+.04;u<.94;u+=.12)L(g,lo(DK,D),.9,l*u,-4.1,l*(u+.08),4.1);
   if(!q){const w=Math.sin(S.p.b.clock*.34)*1.3-clamp(nk()[0]*.35,-4,4);arc(g,WR,1,l*top,-3.6,l*(top-.04),-6.4+w*.4,l*(top+.1),-8.6+w)}},
  // one torn strip of cloth: heavy end, it swings with her stride and her legs knock it forward
  rag=(g,id,x,y,len,w,col,ph,fl=0)=>{const B=S.p.b,T9=fr9(),Q=strip9(id,toW(T9,x,y),len,{n:6,g:.42,dr:.93,bk:.06,wv:1.2,ph}),r9=Math.min(1,.3+Math.abs(sway()[0])*.3);
   for(const e of fl>0?[]:[B.j.lF,B.j.lB])for(let i=2;i<Q.length;i++){const [h,k]=e,q=Q[i],u=(q[1]-h[1])/((k[1]-h[1])||1);if(u<0||u>1.15)continue;const X=h[0]+(k[0]-h[0])*u+B.f*5*B.s,deep=(X-q[0])*B.f;if(deep>0){q[0]=X;q[2]=X-B.f*Math.min(2.6,deep*.45)}}
   const Z=Q.map((q,i)=>{const z=toL(T9,q[0],q[1]),k=i/(Q.length-1);return [z[0]-fl*k*k+Math.sin(B.clock*.3-i*.7+ph)*3*k*r9,Math.max(y+i*len*.1,z[1])-Math.abs(Math.sin(B.clock*.3-i*.4+ph))*1.8*k*r9]}),n=Z.length-1;
   const A=[],C=[];Z.forEach((z,i)=>{const a=w*(1-i/n*.8)+(i%2?.9:-.3);A.push([z[0]-a,z[1]]);C.unshift([z[0]+a*(i%3?1:.6),z[1]+(i%2?1:0)])});
   g.fillStyle=col;g.beginPath();A.concat(C).forEach(p=>g.lineTo(...p));g.fill();L(g,lo(col,.34),.9,...A.flat());L(g,lo(col,.25),.7,Z[0][0],Z[0][1],...Z[n-2])},
  skirt=(g,k)=>{rag(g,'le1',-5,15,22*k,5.6,DK,0,13);rag(g,'le2',5.6,15,19*k,4.6,DK,2.4,-1);rag(g,'le3',-3.4,15,26*k,6,c,1.1,11);rag(g,'le4',.4,16,21*k,5.4,lo(c,.08),3.3,6);rag(g,'le5',4.4,15,24*k,5,c,4.4,-1.6)},
  // the near arm, bare from the shoulder, with the burn all the way down it
  bare=g=>{for(const j of [0,1])arm9(g,j,l=>{for(const [u,o,r] of j?[[.14,1,1.5],[.4,-1,1.2],[.66,.6,1.3]]:[[.2,.8,1.7],[.48,-1,1.4],[.76,1,1.8]]){O(g,SC,l*u,o,r);O(g,S2,l*u+1,o-.4,r*.55)}L(g,'#f6b9c4',.6,l*.1,-1.6,l*.45,1.2,l*.85,-.8)})},
 wound=(g,x0,y0,x1,y1)=>{L(g,WR,3,x0,y0,x1,y1);L(g,DK,.7,x0,y0+1.4,x1,y1+1.4)};
 return make('looseends',{body:null,sl:null,f:{...cl(c,null),leg:null,shoe:c,boot:false,sleeve:null,arm:.1,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  // the coat only has one sleeve left, on her far arm
  armd:v===0?(g,l,q)=>{if(q)curve(g,[[-1,-3],[l*.5,-3.4],[l*.9,-4.8],[l*.8,0],[l*.9,4.6],[l*.4,3.4],[-1,3]],lo(c,.26),.7)}:null,
  behind:v!==2?g=>rib(g,'lesc',-4,-2,34,4.2,c,{n:11,t0:.14,g:.12,dr:.92,bk:.13,st:1.12,wv:1.5,ph:1.3,o:1,fold:1,sh:1}):g=>rib(g,'lewr',-5,8,30,2.6,WR,{n:10,t0:.3,g:.14,dr:.92,bk:.12,st:1.12,wv:1.6,ph:.7,o:.8}),
  deco:g=>{skin9(g);
   if(v===0){top9(g,c,-3,18);bust(g,-3,18,g=>{P(g,c,-9,-6,14,-6,14,24,-9,24);arc(g,DK,.9,9.6,8,8.4,11.6,3,12.6)});L(g,DK,.9,-1,-2,3.6,6,1.6,14.6);arc(g,DK,.8,-5,4,-3,9,-4.4,14)}
   else{if(v===1){top9(g,c,0,13);bust(g,0,13,g=>{P(g,c,-9,0,14,0,14,13,-9,13)});L(g,DK,.9,-5.8,1,2,4.6,8.6,2.8)}
    else{top9(g,c,2,12);bust(g,2,12,g=>{P(g,c,-9,2,14,2,14,12,-9,12)});for(const y of [4.6,7.6,10])L(g,DK,.7,-6.4,y,9.8,y-.8)}
    L(g,lo(SK,.16),.8,2.4,14,2.8,16.6)}
   hips9(g,lo(DK,.2));
   const w=Math.sin(S.p.b.clock*.29)*1.6-clamp(nk()[0]*.3,-3,3);arc(g,WR,1.1,6.4,15,9.4+w*.5,19,8+w,25)},
  over:g=>{skirt(g,v===2?.8:1.2);wound(g,-6.4,15.6,8,14.6);if(v!==2)wound(g,-6.2,18,8,17.4);
   if(v!==2){const w=Math.sin(S.p.b.clock*.18)*.7;curve(g,[[-6.4,-5.4],[0,-3.8],[6.4,-5.6],[8+w*.4,-1.4],[5.6,1.6+w],[0,1],[-5.6,1.8],[-8,-1]],c,.8);arc(g,DK,.9,-6.4,-2.4,0,-.6,7,-2.8);arc(g,hi(c,.1),.9,-5.6,-4,0,-2.4,6,-4.2)}
   else curve(g,[[-4.6,-4.6],[0,-3.4],[5.6,-4.8],[5.8,-2.4],[0,-.8],[-4.8,-2.2]],WR,.6);
   if(v===0)bare(g)}}})}},[0,1,1]);
// ---- the wandering sword: red tunic, long pleated skirt, a cloak with no hem left
add({id:'ronin',n:'Red Road',c:'#9d2b2b',p:200,st:['Cloak and sword','No cloak','Short tunic'],d:'The sword is older than she is. So is most of the cloak.',mk:(v,c)=>{const TAN='#9c8a72',GR='#3f3e44',PK='#df8a6a',SA='#4d466b',WR='#e9e4d8',CD='#d9b77a',SC='#ab465d',S2='#e57d91';
 // wide pleats that swell behind the knee as she runs, torn along the bottom
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);if(v===2){shorts(GR,.34,11.2)(g,l,q,D);return}L(g,lo(GR,D),13,l*.04,0,l,0);for(const y of [-3,.6,4])L(g,lo(GR,D+.24),.7,l*.1,y*.6,l,y)},
  shin=(g,l,q,D)=>{L(g,lo(SK,D),8,0,0,l,0);if(v===2){for(let u=.3;u<.86;u+=.13)L(g,lo(WR,D),2,l*u,-3.9,l*(u+.07),3.9);return}
   const w=Math.sin(S.p.b.clock*.36+(q?2.4:0))*Math.min(2.6,Math.abs(sway()[0])*.6);P(g,lo(GR,D),-2,-6.4,l*.45,-7.4+w,l*.92,-8.8+w,l*.8,-4,l*.95,-1,l*.82,2,l*.94,5,l*.84,8.6+w*.4,l*.4,7,-2,6.4);for(const y of [-3,.6,4])L(g,lo(GR,D+.24),.7,0,y,l*.8,y*1.35+w*.3)},
  wraps=(g,l,q)=>{const D=q?.26:0;L(g,lo(WR,D),5.6,l*.1,0,l*.92,0);for(const u of [.2,.38,.56,.74])L(g,lo(WR,D+.22),.7,l*u,-2.8,l*(u+.12),2.8)},
  sword=g=>hang(g,2,17.6,1.2,g=>{g.rotate(.82);L(g,'#2a2730',3.6,0,0,0,26);L(g,SA,4,0,3,0,8);L(g,'#8a8690',3.8,0,25,0,26.6);L(g,'#3a3640',2.6,-3.4,-.8,3.4,-.8);L(g,CD,3,0,-2,0,-11.6);for(let y=-3;y>-11;y-=2.4)L(g,'#55503f',.8,-1.5,y,1.5,y-1.6);O(g,CD,0,-12.4,1.5);
   const w=Math.sin(S.p.b.clock*.22)*1.4-clamp(nk()[0]*.2,-2,2);arc(g,CD,.8,0,6,-4+w,10,-3+w*1.6,15)}),
  // the two loose ends of her sash
  ties=g=>{const w=Math.sin(S.p.b.clock*.27)*1.8-clamp(nk()[0]*.3,-3.5,3.5);L(g,SA,3,-6.8,16,1,17,8.2,15.2);for(const [x,len,k] of [[5.6,12,1],[7,9,1.5]]){arc(g,SA,1.8,x,16,x+2.4+w*k*.4,16+len*.6,x+1+w*k,16+len)}O(g,hi(SA,.16),6,16,1.7)},
  bare=g=>arm9(g,0,l=>{for(const [u,o,r] of [[.24,.8,1.7],[.52,-1,1.4],[.8,1,1.8]]){O(g,SC,l*u,o,r);O(g,S2,l*u+1,o-.4,r*.55)}L(g,'#f6b9c4',.6,l*.14,-1.6,l*.5,1.2,l*.9,-.8)});
 return make('ronin',{body:v===0?cape(46,23):null,sl:null,f:{...cl(v===0?TAN:c,null),leg:null,shoe:SK,boot:false,sleeve:null,arm:.1,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===2?null:wraps,
  deco:g=>{skin9(g);top9(g,c,-3,19);bust(g,-3,19,g=>{P(g,c,-9,-6,14,-6,14,24,-9,24);L(g,PK,2.6,.4,-3,5.4,4,9,9,6,13,5,19);L(g,WR,.7,2.2,-3,7,4,10.4,8.8)});
   hips9(g,v===2?c:GR);L(g,PK,3.6,-6.6,12,1,12.6,8.6,11.4);L(g,CD,.9,-6.6,12,1,12.6,8.8,11.4)},
  over:g=>{if(v!==2){front(g,'rnk',27,GR,lo(GR,.2),[[-6,16],[2,16]],[[1,19],[-5,19]],.9,1.4);for(const x of [-3.4,-.6,1.8])L(g,lo(GR,.24),.7,x,19,x-.6,35)}
   {const Z=front(g,'rnt',v===2?14:22,c,lo(c,.2),[[1,15],[8,15]],[[3,18],[0,17]],.82,1.6),a=Z[0],m=Z[Z.length>>1],e=Z[Z.length-1];arc(g,PK,2,a[0]-1,a[1],m[0]-1.6,m[1],e[0]-1.6,e[1]-.6)}
   ties(g);
   // the cloak's collar, bunched round her neck
   if(v===0){const w=Math.sin(S.p.b.clock*.17)*.7;curve(g,[[-7,-5.6],[0,-3.6],[6.6,-5.6],[8.2+w*.4,-1],[5,3+w],[1,1.4],[-3,4.6],[-8.6,1.8]],TAN,.8);arc(g,lo(TAN,.2),.9,-7,-2.6,0,-.2,7,-2.8);arc(g,lo(TAN,.24),.8,-7.4,.4,-3,1.8,1,.4)}
   else curve(g,[[-4.8,-4.8],[0,-3.4],[5.8,-5],[6,-2.2],[0,-.6],[-5,-2]],c,.7);
   if(v===0){sword(g);bare(g)}}}})}},[0,1,1]);
// ---- the green ring: cream dress, a short slate jacket with wide sleeves, fur, and iron hands
add({id:'halo',n:'Green Ring',c:'#566068',p:220,st:['Jacket and ring','No jacket','Short dress'],d:'The ring follows her about. She has stopped asking it why.',mk:(v,c)=>{const CR='#ece2d2',GO='#cf9f45',TE='#4ff2c4',IR='#3b3e47',FU='#f4efe6',SC='#ab465d',S2='#e57d91';
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);if(v===2){shorts(CR,.3,11.4)(g,l,q,D);L(g,lo(GO,D),.9,l*.3,-5.4,l*.34,5.4);return}L(g,lo(CR,D+.08),12.4,l*.04,0,l,0)},
  shin=(g,l,q,D)=>{L(g,lo(SK,D),8,0,0,l,0);if(v===2){L(g,lo(IR,D),8.6,l*.6,0,l,0);L(g,lo(GO,D),1,l*.6,-4.3,l*.6,4.3);return}L(g,lo(CR,D+.08),10.4,0,0,l*.45,0);L(g,lo(IR,D),8.4,l*.7,0,l,0);if(!q)L(g,lo(TE,D),.8,l*.74,2.6,l*.9,2.6)},
  // the iron hand, with light in the joints
  hand=(g,l,D)=>{L(g,lo(IR,D),6.4,l*.72,0,l*.98,0);O(g,lo(IR,D),l*1.08,0,4.4);L(g,lo(TE,D),.9,l*.76,-3,l*.76,3);for(const y of [-1.8,.4,2.4])L(g,lo(TE,D),.8,l*1.04,y,l*1.14,y+.2);L(g,lo(hi(IR,.2),D),.8,l*.8,-1,l*.96,-1)},
  // a wide sleeve with a gold hem; the mouth of it hangs and swings
  bell=(g,l,q)=>{const D=q?.26:0,w=Math.sin(S.p.b.clock*.27+(q?2:0))*1.6-clamp(nk()[0]*.25,-3,3);curve(g,[[-1,-3.2],[l*.4,-3.8],[l*.78,-5.2],[l*.8,0],[l*.84+w*.3,9+w],[l*.45,7.4+w*.6],[l*.15,3.6],[-1,3.2]],lo(c,D),.7);L(g,lo(GO,D),1.1,l*.78,-5,l*.84+w*.3,9+w,l*.45,7.4+w*.6);hand(g,l,D)},
  fur=(g,y)=>{const w=Math.sin(S.p.b.clock*.2)*.5;for(const [x,dy,r] of [[-6.4,0,2.8],[-3.4,1.2,3],[0,1.6,3.1],[3.4,1.2,3],[6.4,-.2,2.7],[-4.8,-1.6,2.4],[1.8,-.6,2.6],[5,-2,2.2]])O(g,dy<0?lo(FU,.1):FU,x+w*(dy>0?1:.3),y+dy,r)},
  brooch=g=>{const sw=Math.sin(S.p.b.clock*.26)*.8-clamp(nk()[0]*.1,-1.2,1.2);P(g,GO,3.4,0,6.4,1,7,4.4,4.8+sw,7,2.6,4);P(g,TE,4.8,2,6,4,4.8,5.6,3.6,4);L(g,GO,1,4.8+sw,7,4.4+sw*1.8,11)},
  upper=(g,bare)=>arm9(g,0,l=>{if(bare){for(const [u,o,r] of [[.24,.8,1.7],[.5,-1,1.4],[.78,1,1.8]]){O(g,SC,l*u,o,r);O(g,S2,l*u+1,o-.4,r*.55)}L(g,'#f6b9c4',.6,l*.12,-1.6,l*.5,1.2,l*.9,-.8)}else{L(g,c,6.6,0,0,l,0);L(g,GO,.9,l*.3,-2.4,l*.55,1.8,l*.8,-2.4)}}),
  ring=g=>{const t=S.p.b.clock,by=Math.sin(t*.07)*1.6;g.save();g.translate(-1,by);g.lineCap='round';for(const [w,col,a] of [[5,TE,.22],[2,TE,1],[.7,'#ffffff',.9]]){g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(0,0,21,Math.PI*.86+Math.sin(t*.05)*.12,Math.PI*2.08+Math.sin(t*.05)*.12);g.stroke()}g.restore()};
 return make('halo',{body:null,sl:null,f:{...cl(c,null),leg:null,shoe:v===2?IR:'#4a4038',boot:true,sleeve:null,arm:.1,cuff:0,glove:IR,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===0?bell:v===1?(g,l,q)=>hand(g,l,q?.26:0):null,
  top:v===0?hat(ring):null,
  deco:g=>{skin9(g);top9(g,CR,v===0?-3:1,19);bust(g,v===0?-3:1,19,g=>{P(g,CR,-9,-6,14,-6,14,24,-9,24);L(g,GO,1.1,1,4,7,9,9,13,6,19);arc(g,GO,.9,-6,7,-1,12,2,19)});
   if(v===0){top9(g,c,-3,7);bust(g,-3,7,g=>{P(g,c,-9,-6,14,-6,14,7,-9,7)});L(g,GO,1.2,-6.4,6.6,2,7.6,9.4,6.6)}else L(g,GO,1.1,-5.8,1.4,1,2.4,8,1.2);
   hips9(g,CR)},
  over:g=>{if(v!==2){front(g,'hlb',29,lo(CR,.14),lo(GO,.2),[[-6.4,16],[0,16]],[[-1,20],[-6,19]],.9,1.2);front(g,'hlf',30,CR,GO,[[1,15],[8,15.6]],[[4,20],[0,18]],.9,1.3)}
   else front(g,'hls',13,CR,GO,[[1,15],[8,15.6]],[[4,20],[0,18]],.9,1.4);
   L(g,GO,1.6,-6.6,14.4,0,18.4,8.4,14.6);
   fur(g,v===1?-2:-2.6);L(g,TE,1.1,-2,-5.2,4.6,-5.4);brooch(g);
   if(v===0){const w=Math.sin(S.p.b.clock*.2)*.5;upper(g,false);P(g,GO,-4.6,1.6,-1.4,.4,.8,3.4,-2.2,5.4);P(g,c,-3.6,2.2,-1.6,1.8,-.4,3.4,-2.2,4.2)}else if(v===1)upper(g,true)}}})}},[0,0,1]);
// ---- the laced-up white jacket
add({id:'laced',n:'Laced Up',c:'#2a2a33',p:170,st:['Laced jacket','No jacket','Top and shorts'],d:'The laces are mostly for show. Mostly.',mk:(v,c)=>{const WH='#ebeae6',GY='#a3a4aa',SV='#c3c6cd',SC='#ab465d',S2='#e57d91';
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);if(v===2){shorts(c,.32,11.4)(g,l,q,D);return}L(g,lo(c,D),11.6,l*.04,0,l,0);arc(g,lo(hi(c,.14),D),.8,l*.1,2,l*.5,4,l*.95,2.4)},
  shin=(g,l,q,D)=>{if(v===2){L(g,lo(SK,D),8,0,0,l,0);L(g,lo(c,D),8.6,l*.45,0,l,0);L(g,lo(GY,D),1,l*.45,-4.3,l*.45,4.3);return}L(g,lo(c,D),11.6,0,0,l*.2,0);const w=Math.sin(S.p.b.clock*.38+(q?2:0))*Math.min(1.8,Math.abs(sway()[0])*.5);P(g,lo(c,D),-2,-5.8,l*.5,-5.8+w*.5,l*.88,-6.8+w,l*.88,6.8+w,l*.4,6,-2,5.8);L(g,lo(hi(c,.14),D),.8,l*.86,-6.6+w,l*.86,6.6+w)},
  // ribbed grey sleeve pieces from the elbow down
  ribs=(g,l,q)=>{const D=q?.26:0;L(g,lo(GY,D),6.6,l*.02,0,l*.74,0);for(let u=.08;u<.72;u+=.11)L(g,lo(GY,D+.2),.7,l*u,-3.2,l*(u+.03),3.2);L(g,lo(WH,D),5.4,l*.78,0,l*.9,0);const w=Math.sin(S.p.b.clock*.33+(q?2:0))*1.4-clamp(nk()[0]*.3,-3,3);arc(g,lo(WH,D),.9,l*.8,2.6,l*.62,5+w*.5,l*.46,4.4+w)},
  upper=g=>arm9(g,0,l=>{for(const [u,o,r] of [[.24,.8,1.7],[.52,-1,1.4],[.8,1,1.8]]){O(g,SC,l*u,o,r);O(g,S2,l*u+1,o-.4,r*.55)}L(g,'#f6b9c4',.6,l*.14,-1.6,l*.5,1.2,l*.9,-.8)}),
  // a loose belt end with its buckle, and the lace ends
  strap=g=>hang(g,6.4,19,2.2,g=>{g.translate(0,Math.sin(S.p.b.clock*.32)*Math.min(1.2,Math.abs(sway()[0])*.4));L(g,c,2.6,0,0,1,9);for(const y of [3,5.4])O(g,SV,.7,y,.6);L(g,SV,1,-.6,8.6,2.8,8.4,3,11.4,-.2,11.6,-.6,8.6)}),
  laces=(g,y)=>{const w=Math.sin(S.p.b.clock*.3)*1.4-clamp(nk()[0]*.25,-3,3);for(let i=0;i<3;i++){const t=y+i*2.2;L(g,SV,.7,4.6+i*.4,t,9.4,t+1.8);L(g,SV,.7,9.4,t,4.6+i*.4,t+1.8)}arc(g,SV,.8,7,y+6.6,9+w,y+10,7.6+w*1.5,y+14);arc(g,SV,.8,7,y+6.6,6+w*.6,y+10,8+w,y+12.4)},
  corner=(id,x,y,len,x0,x1,ph)=>{const T9=fr9(),Q=strip9(id,toW(T9,x,y),len,{n:4,g:.24,dr:.92,bk:.14,wv:1.6,ph}),q=toL(T9,...Q[Q.length-1]);return [clamp(q[0],x0,x1),clamp(q[1],y+len*.5,y+len+1.5)]},
  chain=g=>{const w=Math.sin(S.p.b.clock*.29)*1.8-clamp(nk()[0]*.3,-3.4,3.4);arc(g,SV,1,-5,18.6,-7+w*1.4,28+Math.abs(w),1.6,19.4)},
  jacket=g=>{const K=corner('lcj',-6.4,6,8,-11,-5,0);curve(g,[[-5.6,-3.4],[1,-3.2],[3.4,0],[5,4],[4.4,9.6],[.6,11.4],K,[-7,4]],WH,.8);curve(g,[[3.8,1],[7.6,3.4],[10,8],[8.6,9.8],[5,8.6]],WH,.6);arc(g,lo(WH,.2),.8,-4,-1,-1,5,-4.4,10);for(const [x,y] of [[4.6,6],[4.6,8.4],[9.4,7.4]])O(g,SV,x,y,.65)};
 return make('laced',{body:null,sl:v===0?sl(WH):null,f:{...cl(v===0?WH:c,null),leg:null,shoe:'#1c1c22',boot:true,sleeve:v===0?WH:null,arm:v===0?.4:.1,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===0?ribs:null,
  
  deco:g=>{skin9(g);top9(g,c,0,13);bust(g,0,13,g=>{P(g,c,-9,0,14,0,14,14,-9,14)});{const K=corner('lctk',-5.6,9,5.4,-9,-3.6,0),F=corner('lctf',7,9,4.6,6,10.6,2);curve(g,[[-5.8,7],[7.6,7],[8,10],F,[(K[0]+F[0])/2,(K[1]+F[1])/2+.8],K,[-6.4,10]],c,.6);L(g,hi(c,.12),.8,K[0],K[1]-.6,(K[0]+F[0])/2,(K[1]+F[1])/2,F[0],F[1]-.6)}L(g,lo(SK,.16),.8,2.4,14.4,2.8,16.6);hips9(g,c);
   if(v===0){jacket(g);laces(g,3.6)}},
  over:g=>{underArm(g,g=>{L(g,'#55565e',3,-6.6,17.6,1,19,8.4,16.8);for(let x=-5;x<7;x+=2.4)O(g,SV,x,18.2+(x<1?x*.2:-x*.1)+.4,.6);L(g,SV,1,4,16.4,7,16,7.2,19.2,4.2,19.6,4,16.4);strap(g);chain(g)});
   // the buckled collar and the red pendant on its chain
   L(g,c,2.6,-4.6,-4,1,-2.8,6,-4.4);L(g,SV,.9,1.4,-4.2,3.6,-4.4,3.8,-1.8,1.6,-1.6,1.4,-4.2);const s9=Math.sin(S.p.b.clock*.24)*.6-clamp(nk()[0]*.1,-1,1);underArm(g,g=>{arc(g,SV,.8,-2,-2,1.6,1,5,-2.6);L(g,SV,.7,2,0,3+s9,2.6);O(g,'#c0364a',3.1+s9*1.2,3.8,1.5)});
   if(v===0)arm9(g,0,l=>{L(g,WH,6.4,0,0,l*.94,0);L(g,lo(WH,.2),.8,l*.2,-2,l*.6,1.4,l*.9,-1)});else if(v===1)upper(g)}}})}},[0,0,1]);
// ---- the plated suit
add({id:'plated',n:'Deep Blue',c:'#3d465e',p:200,st:['Full plates','Suit only','Plates and shorts'],d:'Built for somewhere with no air. She wears it to the shops.',mk:(v,c)=>{const PL='#cfd2dc',SH='#a9adbb',LN='#8d95ad';
 const swing=(ph,k)=>Math.sin(S.p.b.clock*.31+ph)*k-clamp(nk()[0]*.3,-k*2,k*2);
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);if(v===2){shorts(c,.3,11.2)(g,l,q,D);L(g,lo(PL,D),1,l*.28,-5.3,l*.32,5.3);return}L(g,lo(c,D),11.2,l*.04,0,l,0);arc(g,lo(LN,D),.7,l*.05,-1,l*.45,4.6,l*.98,1.6)},
  shin=(g,l,q,D)=>{if(v===2){L(g,lo(SK,D),8,0,0,l,0);L(g,lo(c,D),8.6,l*.3,0,l,0)}else L(g,lo(c,D),8.6,0,0,l,0);arc(g,lo(LN,D),.7,l*.34,-4,l*.5,1,l*.96,2);
   if(v!==1){curve(g,[[-2.6,-1],[0,2],[l*.16,4.8],[l*.34,2.6],[l*.18,-.6]],lo(PL,D),.6)}},
  guard=(g,l,q)=>{const D=q?.26:0;curve(g,[[l*.3,-3],[l*.6,-3.8],[l*.9,-3],[l*.9,3],[l*.62,3.8],[l*.36,2.6]],lo(PL,D),.6);L(g,lo(LN,D),.7,l*.42,-.4,l*.82,0)},
  // two plates hung off her belt: they kick out when she runs
  tasset=(g,x,y,k,ph,col)=>hang(g,x,y,k,g=>{g.rotate(swing(ph,.12));curve(g,[[-2.8,0],[2.8,0],[3.4,6],[0,9],[-3.2,5.6]],col,.7);L(g,LN,.7,-1.8,2.4,1.8,2.6)}),
  // loose strap ends
  tab=(g,x,y,len,ph,col)=>{const w=swing(ph,1.6);arc(g,col,1.6,x,y,x-1+w*.4,y+len*.6,x-2+w,y+len);O(g,SH,x-2+w,y+len,1)},
  chest=g=>{curve(g,[[-6.4,1.6],[-1,3.6],[2.4,1.8],[6,3],[9.8,6.4],[9.6,10],[6.4,12],[5,14.4],[-.4,12.6],[-6.4,11]],PL,.7);arc(g,SH,.8,-5.6,9,1,11,9,9.6);L(g,'#ffffff',.8,4.6,4.2,8.2,6.4);L(g,PL,2.2,-3.4,-3,-1.6,3);L(g,LN,.7,-3.2,-2,-2,2)};
 return make('plated',{body:null,sl:v===2?null:sl(c),f:{...cl(c,null),leg:null,shoe:c,boot:true,sleeve:v===2?null:c,arm:v===2?.1:.66,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===0?guard:null,
  deco:g=>{skin9(g);const top=v===2?1:-3,bot=v===2?13:19;top9(g,c,top,bot);bust(g,top,bot,g=>{P(g,c,-9,-6,14,-6,14,bot,-9,bot)});hips9(g,c);
   if(v===2)L(g,lo(SK,.16),.8,2.4,14.4,2.8,16.6);else{arc(g,LN,.7,-5.6,13,1,15.4,7.4,12.6);arc(g,LN,.7,-6,19,0,16.6,3,20)}
   if(v!==1){chest(g);if(v===2)L(g,SH,1,-5.8,12.4,1,13.4,6,12.6)}else{arc(g,LN,.8,-6,3,1,6.4,9.8,7);arc(g,LN,.7,-1,-3,1,4,-4,11)}},
  over:g=>{underArm(g,g=>{L(g,PL,1.8,-6.6,17.4,1,18.8,8.4,16.6);O(g,SH,5.6,17.8,1.6);
     if(v===0){tasset(g,-4.6,18,1.4,0,SH);tasset(g,3.8,18.6,1.8,2,PL)}
     tab(g,6.6,17.8,v===1?11:9,1,c===PL?SH:LN);});
   curve(g,[[-4.8,-5.4],[0,-4],[5.8,-5.4],[6,-2],[0,-.6],[-5,-2.4]],c,.8);L(g,LN,.7,-4,-3.2,0,-2,5,-3.4);
   if(v!==1)arm9(g,0,l=>{curve(g,[[-3.4,-3],[1,-5.2],[l*.4,-4.4],[l*.56,0],[l*.4,4.4],[1,5.2],[-3.4,3]],PL,.7);O(g,SH,l*.2,0,1.8);O(g,PL,l*.2,0,1)})}}})}},[0,0,1]);
// ---- the red coat in the snow
add({id:'redcoat',n:'Red Snow',c:'#c22f45',p:210,st:['Hood up','Hood down','No coat'],d:'The hem gave up somewhere in the snow. She kept walking.',mk:(v,c)=>{const NV='#2e3350',WH='#e8e6ee',BK='#1e1c26',SV='#b9bcc8';
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);L(g,lo(NV,D),10.8,l*.04,0,l,0);if(!q){for(const [u,w] of [[.36,3],[.52,2.2]]){L(g,WH,.8,l*u,.4,l*u,3.6,l*(u+.09),3.6,l*(u+.09),.4,l*u,.4);L(g,WH,.6,l*(u+.045),1,l*(u+.045),w)}}},
  shin=(g,l,q,D)=>{L(g,lo(NV,D),8.6,0,0,l,0);arc(g,lo(hi(NV,.16),D),.8,l*.05,2,l*.45,3,l*.9,1.4);L(g,lo(BK,D),9.6,l*.76,0,l,0);L(g,lo(c,D),1,l*.76,-4.7,l*.76,4.7)},
  // strips torn off the hem, streaming out behind her
  torn=(g,id,x,y,len,w,ph)=>{const B=S.p.b,T9=fr9(),Q=strip9(id,toW(T9,x,y),len,{n:8,g:.2,dr:.93,bk:.11,wv:1.8,ph}),Z=Q.map((q,i)=>{const z=toL(T9,q[0],q[1]),k=i/(Q.length-1);return [Math.min(z[0],x)-k*9+Math.sin(B.clock*.2-i*.6+ph),z[1]+Math.sin(B.clock*.24-i*.8+ph)*2.4*k]}),n=Z.length-1,A=[],C=[];
   Z.forEach((z,i)=>{const a=w*(1-i/n)+(i%2?.7:0);A.push([z[0],z[1]-a]);C.unshift([z[0],z[1]+a*(i%3?1:.4)])});g.fillStyle=c;g.beginPath();A.concat(C).forEach(p=>g.lineTo(...p));g.fill();L(g,lo(c,.22),.7,...Z.slice(0,n).flat())},
  sword=g=>hang(g,-2,18.4,1,g=>{g.rotate(1.12);L(g,BK,3.4,0,-9,0,25);for(const y of [-6,18,22])L(g,c,3.6,0,y,0,y+1.4);L(g,SV,2.4,-3,-9,3,-9);L(g,NV,3,0,-10,0,-18);for(let y=-11;y>-17;y-=2.2)L(g,SV,.6,-1.4,y,1.4,y-1.4);
   const w=Math.sin(S.p.b.clock*.27)*1.6-clamp(nk()[0]*.25,-2.6,2.6);arc(g,c,.9,0,24,-4+w,28,-2+w*1.6,33)}),
  // the padded sleeve with its pocket
  puff=g=>{arm9(g,0,l=>{curve(g,[[-2,-4.4],[l*.4,-5.4],[l,-4],[l,4],[l*.4,5.4],[-2,4.4]],c,.8);L(g,lo(c,.2),.9,l*.22,-3.4,l*.22,3,l*.56,3,l*.56,-3.4);L(g,hi(c,.14),.8,l*.24,-2,l*.54,-2)})};
 return make('redcoat',{body:v<2?cape(40,21):null,sl:v<2?sl(c):null,f:{...cl(v<2?c:BK,null),leg:null,shoe:BK,boot:true,sleeve:v<2?c:null,arm:v<2?.66:.1,cuff:0,glove:v<2?BK:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v<2?(g,l,q)=>{const D=q?.26:0,w=Math.sin(S.p.b.clock*.3+(q?2:0))*.8;curve(g,[[-1,-4],[l*.5,-5.4-w],[l*.86,-4],[l*.86,4],[l*.5,6+w],[-1,4]],lo(c,D),.7);L(g,lo(BK,D),5.4,l*.84,0,l*.98,0)}:null,
  topB:v===0?hoodIn(c):null,top:v===0?hoodUp(c,hi(c,.2)):null,behind:v<2?g=>{if(v===1)hoodDown(c)(g);torn(g,'rs1',-5,19,30,3.4,0);torn(g,'rs2',-4,26,34,2.6,2.3)}:null,
  deco:g=>{skin9(g);const bot=v<2?20:13;top9(g,v<2?c:BK,v<2?-3:0,bot);bust(g,v<2?-3:0,bot,g=>{P(g,v<2?c:BK,-9,-6,14,-6,14,bot,-9,bot)});hips9(g,NV);
   if(v<2){L(g,lo(c,.3),.9,3.6,-2,8,7,6.4,19);for(const y of [3,8,13])O(g,SV,6.4+(y<9?.6:0),y,.6)}else L(g,lo(SK,.16),.8,2.4,14.4,2.8,16.6)},
  over:g=>{underArm(g,g=>{if(v<2){front(g,'rsf',17,c,lo(c,.25),[[0,15],[8,15.4]],[[4,20],[-1,19]],1,1.4)}else{front(g,'rss',15,c,lo(c,.25),[[-6,16],[0,16.6]],[[-2,19],[-6,18.6]],.7,1.8);L(g,c,2.6,-6.6,16.6,1,18,8.4,15.8)}
     if(v<2)sword(g)});
   // the mask, pulled up
   const w=Math.sin(S.p.b.clock*.2)*.5;curve(g,[[-6,-6.4],[0,-4.4],[6.4,-6.6],[7,-1.6],[0,.8+w*.4],[-6.4,-1.8]],BK,.8);arc(g,hi(BK,.18),.7,-5,-3.6,0,-2,5.6,-3.8);
   if(v<2)puff(g)}}})}},[0,0,1]);
// ---- the swordswoman in the tall grass
add({id:'tallgrass',n:'Tall Grass',c:'#66707c',p:220,st:['Coat and swords','Jacket off','Short hakama'],d:'The grass was up to her waist. So was the longer sword.',mk:(v,c)=>{const HK='#45423a',BK='#1f1d24',OR='#e2953a',WH='#e6e8ee',RD='#c4303c',TP='#353944';
 // wide dark trousers that swell and swing as she runs
 const thigh=(g,l,q,D)=>{L(g,lo(SK,D),10,l*.04,0,l,0);if(v===2){shorts(HK,.82,12.4)(g,l,q,D);return}L(g,lo(HK,D),13,l*.04,0,l,0);for(const y of [-3,.6,4])L(g,lo(HK,D+.24),.7,l*.1,y*.6,l,y)},
  shin=(g,l,q,D)=>{const w=Math.sin(S.p.b.clock*.34+(q?2.4:0))*Math.min(2.4,Math.abs(sway()[0])*.6);if(v===2){L(g,lo(SK,D),8,0,0,l,0);L(g,lo(BK,D),8.6,l*.42,0,l,0);L(g,lo(OR,D),.9,l*.42,-4.2,l*.42,4.2);return}
   P(g,lo(HK,D),-2,-6.4,l*.45,-7+w,l*.94,-8.2+w,l*.94,8+w*.4,l*.45,6.8+w*.5,-2,6.4);for(const y of [-3,.6,4])L(g,lo(HK,D+.24),.7,0,y,l*.92,y*1.3+w*.3);L(g,lo(OR,D),.8,l*.9,-7.8+w,l*.9,7.6+w*.4)},
  cuff=(g,l,q)=>{const D=q?.26:0,w=Math.sin(S.p.b.clock*.3+(q?2:0))*.9;curve(g,[[-1,-3.8],[l*.6,-4.6],[l,-6-w],[l*1.08,0],[l,6+w],[l*.6,4.4],[-1,3.8]],lo(c,D),.7);L(g,lo(OR,D),1,l*.86,-5-w*.6,l*.86,5+w*.6)},
  // two scabbards at her hip, the long one with an orange line down it
  blade=(g,x,y,a,len,k,hl)=>hang(g,x,y,k,g=>{g.rotate(a);L(g,BK,3.6,0,0,0,len);L(g,OR,.8,1,len*.34,1,len*.55,-1,len*.64,-1,len*.86);L(g,'#8a8690',3.8,0,len-1.4,0,len);L(g,'#3a3640',2.6,-3.4,-.8,3.4,-.8);L(g,BK,3,0,-2,0,-hl);for(let y=-3.4;y>-hl+1;y-=2.4)L(g,OR,.8,-1.5,y,1.5,y-1.4);O(g,OR,0,-hl-.4,1.4)}),
  cowl=g=>{const w=Math.sin(S.p.b.clock*.17)*.7;curve(g,[[-7,-5.8],[0,-3.8],[6.8,-5.8],[7.8+w*.4,-1],[4.8,2.6+w],[-.4,3.4],[-6.6,2.6-w*.4],[-8,-1]],WH,.8);arc(g,lo(WH,.2),.9,-6.8,-2.6,0,-.2,6.8,-3);arc(g,OR,1.5,-7.6,0,-1,5.6+w,6,1.4+w*.5)};
 return make('tallgrass',{body:null,sl:v===1?null:sl(c),f:{...cl(v===1?TP:c,null),leg:null,shoe:BK,boot:true,sleeve:v===1?null:c,arm:v===1?.1:.66,cuff:0,glove:null,wristc:null,
  shortLeg:legs9([0,thigh],[1,shin]),
  armd:v===1?null:cuff,
  // the red ribbon: the one tail off her back
  behind:g=>{rib(g,'tgr',-4.4,-2,34,3,RD,{n:11,g:.1,dr:.93,bk:.13,wv:1.7,t0:1,pt:1});if(v===1)return;
   front(g,'tgb',v===2?11:17,lo(c,.2),lo(OR,.2),[[-6,14],[0,15]],[[-1,19],[-6,18]],.8,1.3)},
  deco:g=>{skin9(g);const col=v===1?TP:c;top9(g,col,v===1?.6:-3,19);bust(g,v===1?.6:-3,19,g=>{P(g,col,-9,-6,14,-6,14,24,-9,24);if(v!==1){L(g,lo(c,.3),.9,3.4,-3,7,6,5.6,19);
     // the orange mark on her side
     arc(g,OR,1,-3.6,11,-4.6,5.6,-1.4,6,1.8,5.6,.8,11);L(g,OR,1,-5,11.2,-3.4,11);L(g,OR,1,.8,11,2.4,11.2)}else{arc(g,OR,.8,-4,1,1,3.4,7,1)}});hips9(g,HK)},
  over:g=>{if(v!==2){front(g,'tgf',27,HK,lo(OR,.3),[[-5,16],[3,16]],[[2,19],[-4,19]],.9,1.4);for(const x of [-2.4,.4,2.8])L(g,lo(HK,.24),.7,x,19,x-.6,36)}
   else front(g,'tgs',11,HK,lo(OR,.3),[[-5,16],[4,16]],[[3,19],[-4,19]],1,1.6);
   underArm(g,g=>{L(g,BK,3.8,-6.6,15.8,1,16.8,8.4,15.2);L(g,hi(BK,.16),.7,-6.4,14.6,1,15.6,8.2,14);
    for(const [x,ph,len] of [[6,0,9],[7.4,1.5,12]]){const w=Math.sin(S.p.b.clock*.27+ph)*1.6-clamp(nk()[0]*.3,-3,3);arc(g,BK,1.6,x,16.4,x+1.6+w*.5,16+len*.6,x+w,16+len)}
    if(v!==2)blade(g,3,18.4,.78,24,1,9);blade(g,1,17,1.02,33,1.2,11)});
   if(v===1)curve(g,[[-4.8,-5],[0,-3.6],[5.8,-5.2],[6,-2],[0,-.4],[-5,-2]],WH,.7);else cowl(g);}}})}},[0,1,0]);
}
