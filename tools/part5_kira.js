
// Kira. Only the local story body owns this costume. All motion is Body's.
// what part5_scars.js borrows from in here
let KI5=null;
{
const titles=['Moss Spear','Linen','Dune','Brass','Delver','Pilgrim','Static','Ivory','Sprout'];
const skin=['#ffd1dc','#dc9fab'],ink='#211a26',cream='#f5dec3',gold='#edbf72',hide='#674538';
function polyK(g,c,...a){
 g.fillStyle=c;g.beginPath();g.moveTo(a[0],a[1]);
 for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();g.fill();
}
function line(g,c,w,...a){
 g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';g.lineWidth=w;
 g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.stroke();
}
function dot(g,c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function ring(g){
 g.save();g.beginPath();g.arc(0,0,14.3,0,TAU);g.arc(0,0,8.3,0,TAU,true);g.clip('evenodd');
 g.fillStyle=skin[0];g.fillRect(-15,-15,30,30);
 polyK(g,'#aa445c',-3,-15,15,-15,15,15,0,15,4,12,2,10,6,7,6,-8,0,-9,3,-12);
 for(let i=0;i<12;i++){
  const a=i*.246-1.36,r=11.2+Math.sin(i*4)*1.45;
  dot(g,i%3?'#eb8c99':'#80344e',Math.cos(a)*r,Math.sin(a)*r,1.45+.55*Math.cos(i*3));
 }
 line(g,'#ffc1c4',.66,9,-9,10,-6,13,-5);line(g,'#ffc1c4',.7,10,3,12,4,12,7);
 g.restore()
}
function mark(g,j,s){
 for(const [k,u,r] of [[0,.21,2.5],[0,.35,2.1],[0,.48,1.55],[1,.15,1.9],[1,.3,1.45],[1,.59,1.1]]){
  const a=j[k],b=j[k+1],x=a[0]+u*(b[0]-a[0]),y=a[1]+u*(b[1]-a[1]);
  dot(g,'#ab465d',x,y,r*s);dot(g,'#e57d91',x+.45*s,y-.4*s,r*.56*s)
 }
}
function cap(g){
 polyK(g,'#80564a',-15,-9,-14,-16,-8,-21,3,-22,12,-17,14,-10,1,-13);
 line(g,'#452f2d',2.1,-13,-9,-4,-12,8,-12,18,-9,10,-9);dot(g,gold,-7,-11,1.1)
}
function crown(wide){return g=>{
 for(const d of [-1,1]){
  g.save();g.scale(d,1);
  const c=wide?'#b69c52':'#c1d758';
  line(g,c,1.9,5,-11,10,-16,17,-19,20,-24);
  line(g,c,1.5,13,-17,12,-21,14,-23);line(g,c,1.4,17,-19,22,-19,24,-21);
  if(wide){line(g,c,1.4,10,-16,6,-21,7,-24);dot(g,gold,20,-24,1.45);dot(g,gold,24,-21,1.25)}
  else{
   polyK(g,'#607a32',0,-15,10,-14,15,-6,6,-9);
   polyK(g,'#b3ce4c',0,-16,9,-14,13,-9,4,-11,0,-10);
   polyK(g,'#89a839',-1,-14,2,-19,8,-19,4,-15)
  }
  g.restore()
 }
 g.strokeStyle=wide?'#736331':'#799332';g.lineWidth=2.1;g.beginPath();g.arc(0,0,13.4,3.68,5.75);g.stroke()
}}
// Neck and waist strips use the rig's existing Cloth particles, including wetness,
// wind, tether and lash. The resting silhouette varies with the garment.
function strips(color,len,width){
 return {L:[len,len*.77],draw(g,c,b,q,out){
  if(!width&&!out&&!b.tether)return;
  const p=c.p,n=c.r,w=(width||4)*b.s;
  g.beginPath();
  for(const side of [-1,1])for(let j=0;j<n;j++){
   const r=side<0?j:n-1-j,i=(r*c.c+2)*3,k=(r===n-1?-1:1)*c.c*3,
    dx=p[i+k]-p[i],dy=p[i+k+1]-p[i+1],u=side*w*(1-.7*r/n)*(k<0?-1:1)/(Math.hypot(dx,dy)||1);
   g.lineTo(p[i]-dy*u,p[i+1]+dx*u)
  }
  g.closePath();g.fillStyle=q?P5Rig.shade(color,-.24,ink):color;g.fill()
 }}
}
function shortLeg(boot,wrap){
 return (g,e,s,q)=>{
  const a=e[1],b=e[2];g.save();g.translate(...a);g.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])-Math.PI/2);g.scale(s,s);
  const L=Math.hypot(b[0]-a[0],b[1]-a[1])/s;
  if(boot){line(g,boot,7,0,5,0,L-1);line(g,hide,3,-3,4,3,4)}
  if(wrap)for(let i=6;i<L;i+=3.1)line(g,wrap,2.5,-2.2,i,2.2,i-1);
  g.restore()
 }
}
const moss='#52634f',sand='#d9b294',wine='#973d49',sage='#a3bc47',pine='#496339',slate='#353244';
// base fabric, outer panel, edging, trousers, shoes, scarf, panel length,
// hem radius, sleeve reach, scarf length and half-width. A, B, C per row.
const cuts=[
 [[moss,moss,hide,0,ink,ink,44,10,-.9,56,4],[moss,moss,'#bd9865',0,ink,ink,42,14,-.95,54,4],[ink,'#34463f',gold,0,hide,ink,39,17,-.45,62,4]],
 [[cream,cream,'#cbab92',0,0,cream,29,8,-.99,55,1.8],[cream,cream,'#c09976',0,0,cream,32,11,-.99,61,2],[cream,'#e5c6a8',cream,0,0,cream,41,16,.68,45,3]],
 [[cream,cream,sand,sand,cream,cream,22,7,-.95,24,2],[cream,cream,'#ce975e',sand,cream,cream,21,8,-.96,34,2.5],[ink,cream,cream,'#29283d',ink,cream,14,12,-.6,39,2.4]],
 [['#b38653','#c09863',gold,slate,'#bd915f',gold,25,8,-.84,20,0],['#bd925c','#c59b5f',gold,slate,'#bd915f',gold,29,11,-.89,20,0],[ink,'#30243a',gold,slate,'#cb985b',ink,46,19,-.72,44,4]],
 [[hide,'#886151','#432e27',wine,hide,hide,32,10,-.53,19,2],[hide,'#896452','#492f26',wine,hide,hide,35,14,-.6,17,2],[slate,'#854c3f',wine,slate,hide,hide,22,9,.75,20,0]],
 [['#c0a064',wine,'#b2594d','#606145',hide,wine,56,20,-.48,46,5],['#cdab69',wine,gold,'#646747',hide,wine,52,22,-.54,48,5],['#be9a55','#853445','#bb6048',slate,hide,wine,35,18,-.46,32,4]],
 [['#eee1d4','#eee1d4',ink,ink,ink,gold,26,10,.8,14,1.1],['#f1e6de','#efe2d6',ink,ink,ink,gold,22,8,.88,17,1.1],[cream,'#fff4ee',ink,'#201f2b',ink,gold,19,8,.82,23,1.25]],
 [['#f7e7be','#f7e7be','#c2aa82',0,hide,cream,47,10,-.99,20,0],['#f6e5c4','#f4dfb5',gold,0,hide,cream,45,15,-.99,20,0],[cream,'#efe3c7',hide,0,hide,cream,35,15,-.85,19,2]],
 [[sage,'#93ac42',pine,0,hide,pine,32,11,-.54,36,4],[sage,'#98b63c',pine,0,hide,pine,36,15,-.6,41,4],[pine,'#809435','#c0b951',0,hide,pine,40,17,-.53,47,4]]
];

function costume(i,v,hat){
 const [shirt,coat,trim,leg,shoe,thread,length,radius,arm,len,width]=cuts[i][v];
 const alt=v===2,trimmed=v===1,cape=i===5||i===3&&alt;
 const shadow=P5Rig.shade(coat,-.24),metal=i===3,loose=metal||i===2;
 const flat={skin,face:ring,mark,shirt,coat,trim,inner:shadow,shade:shadow,edge:true,
  leg:leg||skin[0],shoe:shoe||null,arm,sleeve:i===4&&!alt?ink:i===6&&!alt?shirt:arm<-.8?skin[0]:coat,
  shortLeg:leg?null:shortLeg(i===0&&!alt||i===7&&!alt?shoe:null,i===1?cream:i===8?hide:null),
  boot:i===5||i===4||metal,flare:loose?16:i===6&&alt?12:8.3,len:loose?.63:.89,
  cuff:i===6?11:7,waist5:[2,6,8].includes(i)||!width,
  scarf:[thread,P5Rig.shade(thread,-.27),trim],scf:strips(thread,len,width),
  wristc:i===7?'#aab4bc':metal?gold:i===5?'#445478':i===1||i===2?alt?ink:cream:null,
  glove:i===8||i===0?hide:i===4&&!alt?wine:null,
  top:i===8&&hat?crown(alt):i===4&&alt?cap:null,topY:0};
 if(i===6||i===1&&alt)flat.hold=true;
 if(i===1||i===2||metal||i===7)flat.armd=(g,l,q)=>{
  const c=metal?gold:i===7?'#9cabb8':i===2&&alt?slate:cream;
  for(let x=3;x<l-1;x+=3)line(g,c,2.3,x,-3.1,x+1,3.1)
 };
 if(i===6&&alt)flat.sld=(g,l,q)=>{
  if(q)return;
  for(let x=3;x<l-1;x+=5){line(g,ink,.86,x-1,-2,x+2,2);line(g,ink,.86,x+2,-2,x-1,2)}
 };
 flat.deco=g=>{
  if(cape||i===8||i===7||i===0||i===4){
   const w=trimmed?4.6:5.8;
   polyK(g,shirt,-6,2,6,2,w,19,10,33,0,trimmed?37:33,-9,32,-w,19);
   if(i===5||alt&&i===7){line(g,hide,2,-5,5,5,17);line(g,hide,2,5,5,-5,17)}
   if(i===8){
    for(let y=7;y<=15;y+=4){line(g,cream,.85,-2,y,2,y+3);line(g,cream,.85,2,y,-2,y+3)}
    for(let x=-1;x<=1;x++)polyK(g,x?coat:shirt,x*5-3,22,x*5+3,22,x*10,32+(x?0:6))
   }
   if(i===0)polyK(g,coat,-5,20,5,20,1,alt?35:43,-4,30);
   if(i===7&&!alt)polyK(g,coat,-4,18,4,18,6,length,-4,length-2)
  }
  if(i===1||i===2){
   if(!alt){
    polyK(g,skin[0],-5,15,5,13,5,19,-5,19);
    polyK(g,'#ab465d',2,15,5,14,5,19,3,18,4,17,1,17);
    dot(g,'#e57d91',3.7,15.6,.7);dot(g,'#ab465d',.5,18,.5)
   }
   for(let y=6;y<(alt?18:14);y+=4)line(g,'#9b7965',.85,-5,y,5,y+(y===10?-4:3));
   if(i===2&&!alt)polyK(g,cream,-4,20,4,20,6,38,-1,40)
  }
  if(metal){
   polyK(g,'#bd904f',-7,5,7,5,6,17,0,22,-6,17);line(g,gold,1,-6,6,0,14,6,6);
   dot(g,gold,0,10,2);line(g,gold,1,-5,16,0,19,5,16)
  }
  if(i===6){
   if(alt)line(g,ink,1.4,5,2,-6,17);
   else for(const x of [-2,2]){line(g,ink,1,x,1,x,12);dot(g,ink,x,13,1.4)}
  }
  const y=trimmed?18:20;
  line(g,i===1||i===2?cream:i===6?ink:hide,trimmed?2.6:3.5,-6,y-1,0,y,6,y-1);
  if(i!==1&&i!==2){dot(g,gold,1,y,1.9);dot(g,ink,1,y,1)}
  if(i===4||i===0&&!alt||i===5&&alt){
   polyK(g,hide,-10,y,-4,y,-3,y+7,-9,y+8);line(g,'#b78b65',1,-9,y+2,-6,y+4,-4,y+2)
  }
 };
 flat.over=g=>{
  if(metal){dot(g,'#865838',-4,3,6.4);dot(g,gold,-4,2,5.6);dot(g,'#bd9155',-4,2,4.5);line(g,gold,1,-7,3,-4,0,-2,3)}
  if(cape||i===0&&alt)dot(g,gold,3,5,2);
  if(i===8&&alt)for(let k=-2;k<=2;k++)polyK(g,k%2?pine:'#697e39',0,0,k*4,2,k*5,11-Math.abs(k)*1.8)
 };
 return {name:titles[i],body:[cape?65:6,cape?295:354,length,radius,Math.max(6,Math.ceil(length/4)),cape?.18:Math.min(.77,18/length)],flat,shirt,
  cols:P5Rig.FITS.raincoat.cols,tuck:trimmed?.17:0,hang:flat.hold?trimmed?4:6:0}
}
const wardrobe=cuts.map((row,i)=>row.map((_,v)=>costume(i,v,true)));
const plain=cuts[8].map((_,v)=>costume(8,v,false));
const outfit=q=>q.id===8&&!q.hat?plain[q.style]:wardrobe[q.id][q.style];

// Lives only in this closure. The slot and character inventory stay untouched.
let session=null,chooser=null,down=null;
const reset=()=>{session=chooser=down=null};
const title=()=>G.state==='p5m'&&M5&&!M5.page&&!M5.out&&!fr.q.length&&!SC5.on;
function onT(e){
 if(!title()||M5.t<74||e.button!==0||e.isPrimary===false)return false;
 const r=cv.getBoundingClientRect(),t=M5.t,big=Math.pow(1-clamp((t-282)/70,0,1),3),sc=1.05+big*.72;
 const pull=t>274&&t<292?Math.sin((t-274)/18*Math.PI)*.05:0;
 const x=((e.clientX-r.left)*W/r.width-lerpn(118,W/2-232*sc,big))/(sc*(1+pull));
 const y=((e.clientY-r.top)*H/r.height-lerpn(112,H/2-50*sc,big))/(sc*(1-pull));
 return x>=-5&&x<=61&&y>=-6&&y<=107&&(y<=10||Math.abs(x-28)<=10)
}
cv.addEventListener('pointerdown',e=>{
 if(onT(e)){down=[e.pointerId,M5];Input.click=null}
});
cv.addEventListener('pointercancel',()=>{down=null});
cv.addEventListener('pointerup',e=>{
 const began=down;down=null;
 if(!began||began[0]!==e.pointerId||began[1]!==M5||!onT(e)||session)return;
 M5.stitches=(M5.stitches||0)+1;
 if(M5.stitches===5){
  M5.stitches=0;SC5.find(M5)
 }
});
const openOld=menuOpen,stepOld=menuStep,drawOld=menuDraw,startOld=start;
menuOpen=function(...args){reset();return openOld(...args)};
menuStep=function(){
 const m=M5,prior=m.page;
 const result=stepOld();
 if(m.page!==prior){
  m.stitches=0;down=null;
  if(!['slot5','sure','diff'].includes(m.page)){
   if(session&&!session.active){m.b.wearCostume(null);reset()}
  }
 }
 return result
};
menuDraw=function(){
 drawOld();
 if(!title()||!session)return;
 const age=M5.t-M5.pinkAt;
 ctx.save();
 if(age<95){
  const big=Math.pow(1-clamp((M5.t-282)/70,0,1),3),sc=1.05+big*.72;
  ctx.save();ctx.translate(lerpn(118,W/2-232*sc,big),lerpn(112,H/2-50*sc,big));ctx.scale(sc,sc);
  ctx.globalAlpha=Math.sin(Math.PI*age/95)*.9;line(ctx,skin[0],8,0,2,56,0,28,0,28,100);ctx.restore()
 }
 if(M5.t>=330)text('Kira',930,600,28,skin[0],'center',SF,'700');
 ctx.restore()
};
start=function(done,opt){
 if(session&&(N5.on||N5.role||V5.on||RU5||slot5()>3||opt&&opt.sv))reset();
 if(session)session.active=true;
 chooser=null;
 const r=startOld(done,opt);
 if(session&&session.active&&S&&S.p)S.p.b.wearCostume(outfit(session));
 return r
};
const isKira=()=>session&&session.active&&S&&S.p&&!N5.on&&!V5.on&&!RU5;
function pick(){
 if(!chooser){chooser={...session,b:new Body(1),time:0};chooser.b.scarf='red';Input.click=null}
 return chooser
}
const panel=(x,y,w,h)=>({x,y,w,h});
const rowBox=i=>panel(680,94+i*47,426,42),styleBox=i=>panel(680+i*145,530,135,48);
const headBox=panel(680,588,426,42),equipBox=panel(680,642,205,48),cancelBox=panel(901,642,205,48);
function dressMenu(){
 const q=pick(),click=takeClick(),hit=r=>click&&click.x>=r.x&&click.x<r.x+r.w&&click.y>=r.y&&click.y<r.y+r.h;
 const lr=Number(pressed('right'))-Number(pressed('left')),ud=Number(pressed('down'))-Number(pressed('up'));
 const prev=q.id*3+q.style;
 q.time++;q.id=(q.id+ud+9)%9;q.style=(q.style+lr+3)%3;
 if(click){
  for(let i=0;i<9;i++)if(hit(rowBox(i)))q.id=i;
  for(let i=0;i<3;i++)if(hit(styleBox(i)))q.style=i
 }
 if(q.id===8&&(pressed('tool')||hit(headBox))){q.hat=!q.hat;sfx('blip')}
 if(prev!==q.id*3+q.style)sfx('blip');
 const b=q.b,run=q.time%300>150;b.wearCostume(outfit(q));b.play(run?'run':'idle');
 if(run)b.ph=(b.ph+6/DIST.run)%1;
 b.update(0,0,1,{floor:0,wind:run?-1.1:-.2});
 const cancel=pressed('back')||pressed('pause')||hit(cancelBox);
 if(cancel||pressed('confirm')||pressed('jump')||hit(equipBox)){
  if(!cancel){
   Object.assign(session,{id:q.id,style:q.style,hat:q.hat});
   S.p.b.wearCostume(outfit(session));sfx('select')
  }
  S.mode=S.from==='rest'?'rest':'pause';S.from='';chooser=null
 }
}
function drawMenu(){
 const q=pick(),g=ctx;
 g.save();g.fillStyle='rgba(12,9,21,.97)';g.fillRect(0,0,W,H);
 const button=(r,label,on)=>{
  g.fillStyle=on?skin[0]:'#302536';g.fillRect(r.x,r.y,r.w,r.h);
  text(label,r.x+r.w/2,r.y+r.h/2,21,on?ink:'#ffece1','center',SF,'600')
 };
 text('Kira',335,94,58,skin[0],'center',SF,'700');
 text('Outfits',680,55,35,'#fff0dc','left',SF,'700');
 if(q.b.j){g.save();g.translate(342,536);g.scale(4.25,4.25);q.b.draw(g);g.restore()}
 text(titles[q.id],338,594,35,'#fff0dc','center',SF,'700');
 text('↑ ↓   Outfit      ← →   Style',338,655,20,skin[0],'center',SF,'500');
 titles.forEach((n,i)=>button(rowBox(i),'0'+(i+1)+'    '+n,i===q.id));
 for(let i=0;i<3;i++)button(styleBox(i),'ABC'[i],q.style===i);
 if(q.id===8)button(headBox,'Headpiece   '+(q.hat?'On':'Off')+'   ·   Tool',q.hat);
 button(equipBox,'Equip',true);button(cancelBox,'Cancel',false);g.restore()
}
KI5={costume,cuts,polyK,line,dot,face:()=>{session={id:0,style:0,hat:true,active:false}}};
const oldMenu=menu,oldMenus=menus;
menu=function(mk){
 if(isKira()&&S.mode==='fit')return dressMenu();
 const r=oldMenu(mk);
 if(isKira()&&S.mode==='fit')pick();
 return r
};
menus=function(){
 if(isKira()&&S.mode==='fit')return drawMenu();
 oldMenus();
 if(isKira()&&S.mode==='pause')text('Kira',W-100,70,28,skin[0],'right',SF,'700')
};
}

