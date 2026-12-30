// ================= faces, done properly. round, big low eyes, a small chin, thin coloured lines, and hair in clumps =================
{
const {mix,h9}=SC5.H,PI2=Math.PI*2,LG=(g,a,b,c,d,...s)=>{const m=g.createLinearGradient(a,b,c,d);s.forEach((k,i)=>Array.isArray(k)?m.addColorStop(k[0],k[1]):m.addColorStop(i/(s.length-1),k));return m};
let LW=2.4;
// a path written the short way: numbers straight after M L Q C Z
const PT=(g,d)=>{const t=d.match(/[MLQCZ]|-?\d*\.?\d+/g);let i=0,c='';g.beginPath();const n=()=>+t[i++];while(i<t.length){if(/[A-Z]/.test(t[i]))c=t[i++];if(c==='Z'){g.closePath();continue}if(c==='M'){g.moveTo(n(),n());c='L'}else if(c==='L')g.lineTo(n(),n());else if(c==='Q')g.quadraticCurveTo(n(),n(),n(),n());else g.bezierCurveTo(n(),n(),n(),n(),n(),n())}};
// fill, shade inside, then the line on top. the line's never black
const sh=(g,d,f,l,inn,w=1)=>{PT(g,d);g.fillStyle=f;g.fill();if(inn){g.save();g.clip();inn(g);g.restore()}if(l){PT(g,d);g.strokeStyle=l;g.lineWidth=LW*w;g.lineJoin=g.lineCap='round';g.stroke()}};
const ln=(g,d,c,w=1)=>{PT(g,d);g.strokeStyle=c;g.lineWidth=LW*w;g.lineJoin=g.lineCap='round';g.stroke()};
// a line that starts thin, gets thick, and goes thin again. p: x0 y0 cx cy x1 y1
const br=(g,p,w,c)=>{const [a,b,q,r,x,y]=p,d=Math.atan2(y-b,x-a)+Math.PI/2,u=Math.cos(d)*w,v=Math.sin(d)*w;g.fillStyle=c;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(q+u,r+v,x,y);g.quadraticCurveTo(q-u,r-v,a,b);g.fill()};
const pz=(g,d,c)=>{PT(g,d);g.fillStyle=c;g.fill()};
// ---- an eye. m: which way's out. c: [rim, dark, middle, light]
const eye=(g,x,y,w,h,m,o)=>{const bl=o.bl;g.save();g.translate(x,y);if(bl){br(g,[-m*w*-.5,-1,0,h*.34,-m*w*.54,1],2.4,o.la);for(const k of [0,1])br(g,[-m*w*(.5-k*.14),2,-m*w*(.56-k*.12),4,-m*w*(.62-k*.12),7],.9,o.la);g.restore();return}
 const s=o.sh||0,T9=-h*(.56-s),lid=()=>{g.beginPath();g.moveTo(-m*w*.5,h*.06);g.bezierCurveTo(-m*w*.44,T9*.86,m*w*.06,T9*1.08,m*w*.44,-h*(.2-s*.3));g.bezierCurveTo(m*w*.52,h*.14,m*w*.36,h*.45,m*w*.04,h*.47);g.bezierCurveTo(-m*w*.28,h*.48,-m*w*.46,h*.3,-m*w*.5,h*.06);g.closePath()};
 lid();g.fillStyle='#fbf7fa';g.fill();g.save();lid();g.clip();const ix=(o.lx||0),iy=h*.015,rx=w*.365,ry=h*.49;g.beginPath();g.ellipse(ix,iy,rx,ry,0,0,PI2);g.fillStyle=LG(g,0,iy-ry,0,iy+ry,[0,o.c[0]],[.34,o.c[1]],[.68,o.c[2]],[1,o.c[3]]);g.fill();g.strokeStyle=o.c[0];g.lineWidth=1.3;g.stroke();
 g.fillStyle=o.c[0];g.globalAlpha=.82;g.beginPath();g.ellipse(ix,iy-ry*.04,rx*.44,ry*.42,0,0,PI2);g.fill();g.globalAlpha=1;
 // the light it's got in it
 g.fillStyle='rgba(255,255,255,.34)';g.beginPath();g.ellipse(ix,iy+ry*.6,rx*.62,ry*.24,0,0,PI2);g.fill();g.fillStyle='rgba(38,26,62,.32)';g.beginPath();g.ellipse(0,T9*.7,w*.7,h*.26,0,0,PI2);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(ix-rx*.4,iy-ry*.3,rx*.27,ry*.19,-.3,0,PI2);g.fill();g.beginPath();g.arc(ix+rx*.42,iy+ry*.34,rx*.12,0,PI2);g.fill();g.restore();
 // lashes. thick at the outside, nothing at the in
 g.fillStyle=o.la;g.beginPath();g.moveTo(-m*w*.6,h*.1);g.bezierCurveTo(-m*w*.5,T9*1.04-1.5,m*w*.04,T9*1.24-1.6,m*w*.5,-h*(.17-s*.3));g.bezierCurveTo(m*w*.1,T9*1.02,-m*w*.3,T9*.84,-m*w*.45,h*.05);g.closePath();g.fill();
 br(g,[-m*w*.5,-h*.02,-m*w*.6,-h*.04,-m*w*.7,-h*.16+s*4],1.3,o.la);br(g,[-m*w*.54,h*.06,-m*w*.64,h*.06,-m*w*.7,h*.0+s*4],1,o.la);
 br(g,[-m*w*.38,h*.4,-m*w*.1,h*.54,m*w*.14,h*.48],.8,o.lo);br(g,[-m*w*.42,T9*1.05-3,m*w*.02,T9*1.3-4.6,m*w*.4,-h*.36],.8,o.cr);g.restore()};
const FACE='M-37 -16C-40 4 -37 19 -28 29C-19 39 -9 46 2 48C13 46 23 38 30 27C36 17 38 4 36 -16L32 -52L-34 -52Z';
// the whole head, from the neck to under the hair. hair draws itself over the top, twice: once to throw a shadow, once to be hair
const head=(g,t,o)=>{const k=o.sk,bl=(t+o.bk*97)%250<6,e={c:o.eye,la:o.la,lo:o.lo||'#a86a70',cr:o.cr||'rgba(150,84,92,.6)',sh:o.sh,lx:o.lx,bl};
 sh(g,'M-10 34C-9 52 -11 62 -20 72L24 72C14 62 11 52 12 34Z',LG(g,0,34,0,70,k[2],k[1]),k[3],g=>{pz(g,'M-16 30L16 30L14 47C6 56 -6 58 -14 54Z',k[2])},.8);
 sh(g,'M-36 -4C-44 -8 -46 6 -41 14C-38 19 -34 18 -33 14Z',k[1],k[3],0,.7);
 sh(g,FACE,k[0],k[3],g=>{g.fillStyle=k[1];g.globalAlpha=.75;PT(g,'M-46 -20C-40 10 -34 26 -22 36C-14 42 -6 46 2 49L-50 52Z');g.fill();g.globalAlpha=1;for(const [x,a] of [[-22,.34],[22,.3]]){const m=g.createRadialGradient(x,23,1,x,23,13);m.addColorStop(0,`rgba(${o.bu||'222,120,130'},${a*(o.ba==null?1:o.ba)})`);m.addColorStop(1,'rgba(222,120,130,0)');g.fillStyle=m;g.fillRect(x-14,9,28,28)}o.mk&&o.mk(g);g.save();g.translate(1.5,6.5);o.hair(g,k[2]);g.restore()},.9);
 eye(g,-17.6,8.4,23.5,25,1,e);eye(g,18.6,8.2,21.4,25,-1,e);
 for(const p of o.brow)br(g,p,o.bw||1.7,o.bc);
 br(g,[3.6,23,6.4,25.4,3,27.4],.9,k[4]);g.fillStyle=k[1];g.beginPath();g.ellipse(1.6,27.8,2.6,1,0,0,PI2);g.fill();
 br(g,o.mo||[-3.6,36.4,2,37.6,7.4,36],.95,k[4]);br(g,[-.6,40.2,2,41,4.6,40.1],.5,k[2]);
 o.pre&&o.pre(g);o.hair(g)};
// ----------------- Lull. she's not tired. she's still partly somewhere else
const HC=['#fbf9ff','#e6e1f2','#c4bcdc','#9288b4','#6d638f'];
const lullH=(g,flat)=>{if(flat){PT(g,FR);g.fillStyle=flat;g.fill();return}
 sh(g,FR,LG(g,0,-82,0,34,HC[0],HC[0],HC[1],HC[2]),HC[4],g=>{// clumps, and the bit of each that's facing away
  g.fillStyle=HC[2];g.globalAlpha=.75;for(const d of ['M7 -80C12 -58 16 -40 9 2C20 -12 21 -26 21 -34C18 -52 14 -68 7 -80Z','M6 -80C0 -60 -6 -34 -12 -3C-12 -14 -14 -24 -15 -32C-10 -52 -4 -66 6 -80Z','M4 -80C-14 -62 -26 -38 -30 -2C-34 -12 -34 -22 -33 -30C-28 -52 -14 -70 4 -80Z','M9 -80C28 -66 40 -38 30 -4C40 -14 42 -26 41 -34C38 -56 26 -72 9 -80Z','M-40 40C-52 14 -56 -20 -44 -52C-48 -20 -46 8 -38 34Z','M41 40C52 14 56 -18 47 -48C49 -20 47 8 40 32Z']){PT(g,d);g.fill()}g.globalAlpha=1;
  // the shine
  g.fillStyle='#ffffff';g.globalAlpha=.95;PT(g,'M-46 -40C-38 -56 -22 -63 -6 -64L-9 -56L-14 -59L-19 -51L-25 -55L-31 -44L-36 -48L-42 -34Z');g.fill();PT(g,'M14 -64C28 -60 40 -50 45 -36L40 -40L36 -46L31 -44L27 -53L21 -52Z');g.fill();g.globalAlpha=1},1);
 for(const p of [[6,-80,2,-60,-3,-40],[8,-80,16,-60,18,-42],[4,-79,-18,-62,-26,-36],[10,-79,30,-64,36,-38],[2,-79,-30,-68,-44,-30]])br(g,p,.8,HC[3]);
 br(g,[-22,-20,-23,-8,-20,4],1.1,HC[3]);br(g,[25,-22,25,-10,23,0],1,HC[3])};
const FR='M-41 44C-56 22 -62 -22 -48 -52C-36 -76 -14 -86 8 -83C32 -84 50 -68 55 -42C60 -14 54 22 43 44C42 22 45 0 41 -22C39 -10 34 -2 27 5C30 -10 27 -22 22 -33C21 -16 16 -4 7 5C10 -8 8 -22 3 -34C0 -18 -5 -6 -14 4C-11 -10 -12 -22 -16 -32C-17 -18 -23 -4 -32 6C-29 -8 -31 -18 -34 -24C-42 -2 -42 22 -41 44Z';
const SKL=['#fdf0ec','#f3d3d2','#dcaab6','#a8697c','#a05a68'];
const CO=['#8d88ac','#6e6892','#514b74','#322d50'],IN=['#2f2a45','#221e35','#15121f'];
const lull=(g,t)=>{const s=Math.sin(t*.028)*5,b=Math.sin(t*.034)*1.6,q=(n,k=1)=>(n+s*k).toFixed(1);
 // down her back, nearly to the floor
 sh(g,`M-46 -520C-74 -470 -78 -380 -72 -300C-68 -210 -84 -140 ${q(-92)} -58C-78 -76 -70 -92 -64 -112C-64 -86 -66 -62 ${q(-72)} -36C-54 -58 -46 -80 -40 -106L40 -110C46 -84 52 -64 ${q(66)} -42C62 -70 64 -92 66 -118C74 -98 82 -84 ${q(94)} -70C82 -150 72 -220 74 -300C80 -390 74 -470 46 -520Z`,LG(g,0,-520,0,-50,HC[2],HC[3],HC[3],HC[2]),HC[4],g=>{for(let i=0;i<11;i++){const x=-60+i*12;br(g,[x*.7,-460,x*1.1,-280,x*1.25+s,-80],i%3?1.6:3.4,i%2?HC[4]:HC[2])}},.9);
 // boots, and not much leg
 for(const m of [-1,1]){const x=m*17;sh(g,`M${x-11} -86L${x-10} -20C${x-12} -10 ${x-13} -4 ${x-12} 0L${x+16+m*3} 0C${x+18+m*3} -9 ${x+12} -16 ${x+9} -22L${x+11} -86Z`,LG(g,x-12,0,x+14,0,'#191522','#36304a','#221d30'),'#0d0a14',g=>{pz(g,`M${x-16} -6L${x+24} -6L${x+24} 4L${x-16} 4Z`,'#0d0a14');br(g,[x-8,-44,x,-38,x+9,-45],1.4,'#0d0a14');br(g,[x-8,-30,x,-25,x+8,-31],1.2,'#0d0a14')},.9)}
 // the coat, the back of it
 sh(g,'M-40 -418C-60 -330 -84 -170 -92 -46C-60 -30 60 -30 92 -46C84 -170 60 -330 40 -418Z',CO[3],0);
 // what's under it
 sh(g,`M-22 -424C-34 -330 -40 -200 -46 -78C-24 -66 24 -66 46 -78C40 -200 34 -330 22 -424Z`,LG(g,-40,0,44,0,IN[1],IN[0],IN[1]),'#0d0a14',g=>{for(const p of [[-10,-330,-16,-200,-22,-70],[6,-330,8,-200,10,-70],[20,-320,26,-200,32,-72]])br(g,p,2.6,IN[2]);g.fillStyle='rgba(10,6,22,.45)';PT(g,'M-46 -430L-20 -430C-26 -330 -28 -200 -28 -60L-60 -60Z');g.fill();ln(g,'M-34 -322C-12 -312 14 -312 34 -322','#0d0a14',3);ln(g,'M-34 -323C-12 -313 14 -313 34 -323','#6a5f8c',1.3)},.9);
 // the coat, the front of it. it isn't hers
 sh(g,`M-20 -432C-46 -426 -62 -404 -66 -370C-74 -270 -98 -150 ${q(-106,.6)} -44C-84 -30 -58 -32 ${q(-38,.5)} -42C-36 -160 -30 -270 -22 -350Z`,LG(g,-100,-300,-20,-300,CO[0],CO[1]),CO[3],g=>{pz(g,'M-20 -440C-34 -320 -44 -170 -50 -20L-20 -20L-10 -440Z',CO[2]);for(const p of [[-58,-330,-72,-190,-84,-46],[-50,-280,-56,-160,-64,-44]])br(g,p,3,CO[2]);br(g,[-70,-300,-84,-170,-96,-60],1.6,'#a9a4c6');ln(g,`M-104 -54C-84 -40 -58 -42 -38 -52`,'#b9b2d8',1.3)});
 sh(g,`M20 -432C46 -426 62 -404 66 -370C72 -270 92 -150 ${q(100,.6)} -48C80 -34 56 -34 ${q(38,.5)} -44C36 -160 30 -270 22 -350Z`,LG(g,20,-300,98,-300,CO[0],CO[1],CO[2]),CO[3],g=>{pz(g,'M20 -440C30 -320 40 -170 46 -20L20 -20L10 -440Z',CO[1]);for(const p of [[52,-320,64,-190,76,-46],[42,-280,50,-160,56,-42]])br(g,p,3,CO[2]);ln(g,`M98 -58C80 -44 56 -46 38 -54`,'#b9b2d8',1.3)});
 // arms folded into her own sleeves, because it's cold wherever she's been
 sh(g,`M-46 ${-420+b}C-72 -408 -84 -372 -88 -332C-92 -300 -80 -280 -52 -274C-24 -268 2 -270 14 -278C22 -290 18 -312 8 -318C-10 -320 -28 -324 -38 -334C-40 -360 -36 -386 -30 -404Z`,LG(g,-80,-420,0,-270,CO[0],CO[1],CO[2]),CO[3],g=>{pz(g,'M-96 -300C-70 -276 -30 -284 20 -290L20 -260L-96 -260Z',CO[2]);for(const p of [[-84,-330,-64,-326,-44,-338],[-78,-306,-54,-308,-36,-326],[-38,-334,-30,-312,-22,-300],[-66,-410,-72,-384,-70,-356]])br(g,p,2,CO[3]);br(g,[-76,-376,-84,-344,-84,-318],1.6,'#b4afd0')});
 sh(g,`M46 ${-420+b}C72 -408 86 -374 88 -336C90 -304 78 -288 50 -282C22 -276 -8 -274 -26 -280C-36 -290 -34 -314 -24 -322C-4 -322 22 -326 38 -338C40 -362 36 -388 30 -404Z`,LG(g,80,-420,-20,-276,CO[1],CO[0],CO[1]),CO[3],g=>{pz(g,'M100 -330C84 -294 40 -286 -36 -288L-36 -266L100 -266Z',CO[2]);for(const p of [[84,-334,64,-328,44,-342],[74,-308,52,-312,36,-330],[38,-338,30,-318,18,-304],[10,-322,6,-306,-2,-294],[66,-410,72,-386,70,-358]])br(g,p,2,CO[3]);pz(g,'M-24 -324C-36 -314 -38 -290 -26 -278L-14 -278C-24 -290 -22 -312 -12 -323Z','#cfc9e6');ln(g,'M-12 -323C-22 -312 -24 -290 -14 -278',CO[3],.7)});
 // collar. big enough for two of her
 sh(g,`M-14 ${-446+b}C-22 -434 -24 -426 -22 -416C-8 -408 10 -408 24 -416C26 -426 24 -436 16 ${-446+b}Z`,LG(g,-20,0,24,0,IN[1],IN[0],IN[1]),'#0d0a14',g=>{br(g,[-20,-430,0,-420,22,-431],1.6,IN[2])},.9);
 sh(g,`M-17 ${-438+b}C-34 -434 -48 -424 -52 -412C-48 -392 -42 -376 -34 -362C-28 -378 -22 -392 -12 -404C-16 -416 -18 -428 -17 ${-438+b}Z`,LG(g,-50,-430,-14,-370,'#a5a0c2',CO[0]),CO[3],g=>br(g,[-46,-412,-34,-404,-18,-408],1.2,CO[2]));
 sh(g,`M19 ${-438+b}C36 -434 50 -424 54 -412C50 -392 44 -376 36 -362C30 -378 24 -392 14 -404C18 -416 20 -428 19 ${-438+b}Z`,LG(g,16,-430,52,-370,CO[0],CO[1]),CO[3],g=>br(g,[48,-412,36,-404,20,-408],1.2,CO[2]));
 // and what's down in front
 const lock=(m)=>{const X=n=>(n*m+1).toFixed(1),z=(n,k)=>(n*m+1+s*k).toFixed(1);sh(g,`M${X(-37)} ${-500+b}C${X(-56)} -470 ${X(-57)} -420 ${X(-50)} -370C${X(-45)} -330 ${X(-50)} -290 ${z(-60,.8)} -246C${X(-46)} -262 ${X(-40)} -276 ${X(-37)} -292C${X(-36)} -276 ${X(-38)} -262 ${z(-42,.8)} -248C${X(-28)} -276 ${X(-26)} -320 ${X(-31)} -366C${X(-36)} -410 ${X(-38)} -450 ${X(-34)} ${-486+b}Z`,LG(g,-56*m,0,-28*m,0,HC[1],HC[0],HC[1]),HC[4],g=>{PT(g,`M${X(-42)} -480C${X(-50)} -430 ${X(-44)} -370 ${X(-40)} -330C${X(-38)} -300 ${X(-42)} -270 ${X(-50)} -250L${X(-20)} -250L${X(-20)} -480Z`);g.fillStyle=HC[2];g.globalAlpha=.6;g.fill();g.globalAlpha=1;br(g,[-46*m,-470,-52*m,-400,-44*m,-300],1,HC[3]);br(g,[-40*m,-440,-40*m,-370,-37*m,-300],.8,HC[3])},.95)};
 g.save();g.translate(1,-494+b);g.scale(.98,.98);g.rotate(.035+Math.sin(t*.019)*.012);
 head(g,t,{bk:1,sk:SKL,eye:['#3a2f5e','#6f5fa6','#a897da','#dcd2fa'],la:'#4a3d5e',sh:.23,lx:.4,bc:'#a59bc0',bw:1.5,brow:[[-29,-11.6,-19,-15.6,-8.4,-11.4],[9.6,-11.4,19,-15.8,29,-11.8]],mo:[-3,36.6,2,37.2,6.8,36.4],ba:.75,hair:lullH,pre:g=>{sh(g,'M-15 60C-9 65 10 65 17 60C20 66 23 74 25 84C10 92 -8 92 -24 84C-22 74 -19 66 -15 60Z',LG(g,-20,0,24,0,IN[1],IN[0],IN[1]),'#0d0a14',g=>{br(g,[-22,74,0,83,22,73],1.6,IN[2]);br(g,[-14,63,0,68,15,63],1,'#5b5278')},.9);g.save();g.scale(1/.98,1/.98);g.translate(-1,494-b);lock(1);lock(-1);g.restore()},mk:g=>{for(const x of [-17,18]){br(g,[x-9,23.6,x,26.8,x+8,23.4],1.2,'rgba(170,120,160,.5)')}}});g.restore();
};
SC5.FACE.WH.t_lull[0]=lull;const d0=SC5.FACE.draw;SC5.FACE.draw=function(g,id,t,lw=5){LW=id==='t_lull'?lw*.44:2.4;return d0.call(this,g,id,t,lw)};
SC5.AN={head,eye,br,sh,ln,pz,PT,LG};
}
