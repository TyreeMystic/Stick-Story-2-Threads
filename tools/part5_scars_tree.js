// ================= what she does with it: one big triangle made of twenty-five small ones. only at the red fires =================
{
const {K5,F5,h9,INKW}=SC5.H,k9=()=>S.sv.k9;
// row,col -> [id, name, what it does, cost]. a corner costs two
const SK={'2,2':['tri','The Triangle','Something was shut in that crystal. It isn’t any more.',0],
 '2,1':['drop','Taken Back','Everyone you beat fills your ring a little more.',1],'2,0':['heart','Stitched Twice','Healing gives you back two hearts, not one.',1],'3,1':['walk','Keep Moving','You can heal while you move, and in the air.',1],'3,2':['ice','Frostbite','When you’re hurt, ice bursts off you and cuts whoever’s close.',1],'3,0':['half','Half the Price','Healing takes half as much.',2],
 '1,0':['cut','Finish It','The last hit of every combo hits twice as hard.',1],'1,1':['fury','Keep Going','Everyone you beat makes you hit harder, until something hits you.',1],'1,2':['reach','Longer Reach','Your strikes reach further.',1],'0,0':['burn','Burn Bright','With two hearts or less, everything you do hits twice as hard.',2],
 '2,3':['dash','Quick Feet','You can dash again sooner.',1],'2,4':['slow','Close One','Dash through a hit at the last moment and your next one lands much harder.',1],'3,3':['back','Answer Back','After a perfect guard, your next hit lands more than twice as hard.',1],'3,4':['soft','Soft Steps','Guards and lanterns can’t see you from as far away.',1],'3,5':['two','Second Step','Dash twice in a row, even in the air.',1],'3,6':['thru','Straight Through','Dash through somebody and they’re the one who gets cut.',2],
 // the bottom row. further from the middle, so it's further to get to
 '4,0':['ward','Scar Tissue','The first hit after you rest doesn’t hurt.',1],'4,1':['wake','Not Yet','Once between rests, something that should have finished you doesn’t.',1],'4,2':['bite','Bite Back','Whoever hurts you gets hurt.',1],
 '4,3':['purse','Light Fingers','People drop more teeth.',1],'4,4':['land','Come Down Hard','Drop from high enough and everyone near you feels it.',1],
 '4,5':['drag','Come Here','Anyone you pull in with the chain takes longer to get their balance back.',1],'4,6':['air','Light Feet','Hit somebody in the air and you can jump and dash again.',1],
 '4,7':['kite','Longer String','The kite holds you up for longer.',1],'4,8':['fast','Out of the Dark','Your first hit after a dash lands twice as hard.',1]};
// some of what he can do, she can do too
const AS={drop:'w4',walk:'w2',ice:'w5',fury:'g7',reach:'r1',dash:'g5',slow:'g2',back:'g3',two:'g1',thru:'g8'};
const ID=Object.keys(SK),of=i=>ID.find(k=>SK[k][0]===i),rc=k=>k.split(',').map(Number),touch=(a,b)=>{const [r,c]=rc(a),[q,d]=rc(b);return r===q?Math.abs(c-d)===1:c%2===0?q===r+1&&d===c+1:q===r-1&&d===c-1};
const on=i=>i==='tri'||!!(S.sv.k9&&(S.sv.k9.sk||[]).includes(i)),can=k=>!on(SK[k][0])&&ID.some(j=>on(SK[j][0])&&touch(k,j));
// the triangle doesn't come with one any more. p1 is on saves that found it after that changed, so nobody loses the one they had
// counted from what she's done, so nothing done before she had it is lost and nothing pays twice
const earned=()=>{const k=k9(),j=k.j||{};return k.tri?(k.p1?0:1)+(k.door?2:0)+(j.eye>=3)+(j.drop>=3)+(j.clock>=2)+(j.loaf>=3)+(j.btn?1:0)+(k.mw||[]).length:0},left=()=>earned()-(k9().sk||[]).reduce((n,i)=>n+(of(i)?SK[of(i)][3]:0),0);
let U=null,BD=null,A9=null;
const apply=()=>{const k=k9();S.sv.tr={};for(const i in AS)if(on(i))S.sv.tr[AS[i]]=1;k.hf=on('half')?1:0;k.mh=6+(SC5.PZ?SC5.PZ.hearts():0);S.sv.max=k.mh};
SC5.K={fit:()=>apply(),on,can,earned,left,touch,ids:()=>SK,soft:()=>on('soft')?.62:1,open:()=>!!U,at:k=>{if(U&&k)U.k=U9=k;return U&&U.k},
 // somebody's down, and it wasn't one of his monsters
 kill(){const p=S.p;p.fury=(p.fury||0)+1;if(on('drop')){p.mend=Math.min(MX(),p.mend+4);ring(p.x,p.y-46,'#ff8a94',60)}},
 tick(){if(A9!==S.sv){A9=S.sv;apply();if(!S.p.hp||S.p.hp>S.sv.max)S.p.hp=S.sv.max}const e=earned();if(S.k9e==null)S.k9e=e;if(e>S.k9e&&!S.seq&&!S.talk&&!S.note&&!SC5.R.on()){const n=e-S.k9e;S.k9e=e;note(n>1?n+' triangles':'A triangle','Burn '+(n>1?'them':'it')+' in at a red fire');S.note.kr=1;snd('chimes',{v:.6,r:.8})}if(on('burn')&&S.p.hp<=2&&S.p.hp>0&&S.t%7===0)S.fx.push({k:'d',x:S.p.x+(Math.random()-.5)*26,y:S.p.y-20-Math.random()*50,vx:0,vy:-1.2,l:30,m:30,c:'#ff5a62',s:1.6,g:0})},
 show(done){U={t:0,k:U9||'2,2',h:0,g:null,no:0,done};snd('magic',{v:.5,r:.7});snd('fire',{v:.4,r:1.1})},
 step(){const q=U;q.t++;if(q.no>0)q.no--;if(q.g&&++q.g.t>46)q.g=null;if(q.t<14)return;
  const ax=(pressed('right')?1:0)-(pressed('left')?1:0),ay=(pressed('down')?1:0)-(pressed('up')?1:0);
  if(ax||ay){const [x,y]=cen(cell(...rc(q.k)));let b=null,bd=1e9;for(const k of ID)if(k!==q.k){const m=cen(cell(...rc(k))),dx=m[0]-x,dy=m[1]-y,al=dx*ax+dy*ay,ac=Math.abs(dx*ay)+Math.abs(dy*ax);if(al<20)continue;const d=al+ac*1.15;if(d<bd){bd=d;b=k}}if(b){q.k=U9=b;q.h=0;sfx('blip')}}
  if(pressed('back')||pressed('pause')){U=null;sfx('select');q.done&&q.done();return}
  const s=SK[q.k],dn=held('confirm')||held('jump'),hit=pressed('confirm')||pressed('jump');if(hit&&!on(s[0])&&(!can(q.k)||left()<s[3])){q.no=24;sfx('clang');return}
  if(hit&&!on(s[0]))q.ok=1;if(!dn)q.ok=0;
  if(q.ok&&dn&&!on(s[0])){q.h++;if(q.h%8===1)snd('fire',{v:.2+q.h*.01,r:1+q.h*.02});if(q.h>=38){const k=k9();q.h=0;q.ok=0;(k.sk||(k.sk=[])).push(s[0]);apply();q.g={t:0,k:q.k};sfx('heal');snd('glass',{v:.6,r:.8});snd('boom',{v:.5});buzz(200,.4,.6);SC5.keep()}}else q.h=Math.max(0,q.h-3)}};
let U9=null;
// ---- the shape of it
const S0=560,HH=S0*Math.sqrt(3)/2,X0=430,Y0=112,s0=S0/5,hh=HH/5,cell=(r,c)=>{const x=X0-r*s0/2+c*s0/2,y=Y0+r*hh;return c%2===0?[[x,y],[x+s0/2,y+hh],[x-s0/2,y+hh]]:[[x-s0/2,y],[x+s0/2,y],[x,y+hh]]},cen=P=>[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3],ins=(P,k)=>{const m=cen(P);return P.map(p=>[m[0]+(p[0]-m[0])*k,m[1]+(p[1]-m[1])*k])},pa=(g,P)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.closePath()};
const L=(g,c,w,...P)=>K5(g,c,w,P),arc=(g,c,w,x,y,r,a=0,b=TAU)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()},dot=(g,c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},drp=(g,c,x)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,-15);g.bezierCurveTo(x+5,-6,x+9,-1,x+9,5);g.arc(x,5,9,0,Math.PI);g.bezierCurveTo(x-9,-1,x-5,-6,x,-15);g.fill()};
const IC={tri(g,c){pa(g,[[0,-15],[14,9],[-14,9]]);g.strokeStyle=c;g.lineWidth=3.4;g.stroke()},drop:(g,c)=>drp(g,c,0),
 heart(g,c){for(let i=0;i<6;i++)arc(g,c,5,0,0,11,i*TAU/6+.14,(i+1)*TAU/6-.14);L(g,c,3,[17,-16],[17,-8]);L(g,c,3,[13,-12],[21,-12])},
 walk(g,c){drp(g,c,-4);L(g,c,2.6,[9,-3],[18,-3]);L(g,c,2.6,[9,5],[15,5])},half(g,c){arc(g,c,3,0,0,14);g.fillStyle=c;g.beginPath();g.arc(0,0,10,0,Math.PI);g.fill()},
 ice(g,c){for(let i=0;i<6;i++){g.save();g.rotate(i*TAU/6);F5(g,c,[[-2.6,-5],[0,-17],[2.6,-5]]);g.restore()}dot(g,c,0,0,3)},
 cut(g,c){F5(g,c,[[-15,13],[10,-15],[17,-17],[14,-9],[-11,16]]);L(g,c,2.6,[-14,4],[-4,14])},fury(g,c){for(const x of [-10,0,10])L(g,c,3.4,[x-6,12],[x+6,-12])},reach(g,c){L(g,c,3.2,[-15,0],[14,0]);L(g,c,3.2,[7,-7],[15,0],[7,7]);L(g,c,3.2,[-15,-6],[-15,6])},
 burn(g,c){g.fillStyle=c;g.beginPath();g.moveTo(1,-20);g.bezierCurveTo(4,-8,15,-4,12,8);g.bezierCurveTo(9,17,-9,17,-12,8);g.bezierCurveTo(-14,0,-8,-2,-7,-10);g.bezierCurveTo(-3,-6,0,-10,1,-20);g.fill()},
 dash(g,c){L(g,c,3.6,[-2,-9],[8,0],[-2,9]);L(g,c,3.6,[7,-9],[17,0],[7,9]);L(g,c,2.4,[-18,-4],[-8,-4]);L(g,c,2.4,[-15,4],[-8,4])},slow(g,c){arc(g,c,3,0,0,13);L(g,c,3,[0,-8],[0,0],[6,4])},
 back(g,c){pa(g,[[-11,-13],[11,-13],[10,3],[0,14],[-10,3]]);g.strokeStyle=c;g.lineWidth=3.2;g.stroke();L(g,c,2.6,[-4,-3],[0,3],[5,-7])},soft(g,c){g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(-16,0);g.quadraticCurveTo(0,-15,16,0);g.quadraticCurveTo(0,15,-16,0);g.stroke();L(g,c,3,[-12,12],[12,-12])},
 ward(g,c){arc(g,c,3,0,0,14);L(g,c,3,[-8,-6],[7,7]);for(const i of [-5,0,5])L(g,c,2.4,[i-4,i+4],[i+3,i-4])},wake(g,c){L(g,c,3,[-16,8],[16,8]);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(0,8,9,Math.PI,TAU);g.stroke();for(const a of [-2.5,-1.57,-.64])L(g,c,2.6,[Math.cos(a)*13,8+Math.sin(a)*13],[Math.cos(a)*19,8+Math.sin(a)*19])},
 bite(g,c){for(const s of [-1,1]){L(g,c,3,[-15,s*4],[15,s*4]);for(let i=0;i<4;i++)F5(g,c,[[-14+i*8,s*4],[-7+i*8,s*4],[-10.5+i*8,s*4-s*-9]])}},purse(g,c){for(const [x,y] of [[-7,5],[8,6],[1,-8]])F5(g,c,[[x-6,y-6],[x-2,y-3],[x+2,y-3],[x+6,y-6],[x+5,y+7],[x+1,y+3],[x-1,y+3],[x-5,y+7]])},
 land(g,c){L(g,c,3.4,[0,-17],[0,2]);L(g,c,3.4,[-7,-5],[0,3],[7,-5]);L(g,c,3,[-17,13],[-8,8]);L(g,c,3,[17,13],[8,8]);L(g,c,3,[-6,13],[6,13])},drag(g,c){for(let i=0;i<3;i++){g.strokeStyle=c;g.lineWidth=2.8;g.beginPath();g.ellipse(10-i*9,0,6,3.6,0,0,TAU);g.stroke()}F5(g,c,[[-20,0],[-10,-7],[-10,7]])},
 air(g,c){for(const s of [-1,1]){g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(s*2,8);g.quadraticCurveTo(s*18,6,s*17,-12);g.quadraticCurveTo(s*10,-2,s*2,-2);g.stroke()}},kite(g,c){pa(g,[[0,-17],[10,-5],[0,7],[-10,-5]]);g.strokeStyle=c;g.lineWidth=3;g.stroke();L(g,c,2.4,[0,7],[4,12],[-2,15],[2,19])},fast(g,c){g.fillStyle=c;g.beginPath();g.arc(-4,0,12,-1.2,1.2,true);g.quadraticCurveTo(-8,0,0,-11);g.fill();L(g,c,3.4,[2,0],[18,0]);L(g,c,3,[11,-6],[18,0],[11,6])},
 two(g,c){L(g,c,3.4,[-9,2],[0,-9],[9,2]);L(g,c,3.4,[-9,13],[0,2],[9,13])},thru(g,c){arc(g,c,3.2,7,0,10);g.save();g.globalAlpha*=.55;arc(g,c,3.2,-7,0,10);g.restore();L(g,c,2.4,[-19,0],[19,0])}};
// painted once for every way it can be lit
function board(){const st=ID.map(k=>on(SK[k][0])?2:can(k)?1:0),ky=st.join('');if(BD&&BD.k===ky)return BD.c;const c=document.createElement('canvas');c.width=1920;c.height=1080;const g=c.getContext('2d');g.scale(1920/W,1080/H);g.lineCap=g.lineJoin='round';
 const b=g.createRadialGradient(X0,400,40,X0,400,860);b.addColorStop(0,'#3a1426');b.addColorStop(.45,'#1c0c1c');b.addColorStop(1,'#08050d');g.fillStyle=b;g.fillRect(0,0,W,H);for(let i=0;i<420;i++)A.dab(g,h9(i,1)*W,h9(i,2)*H,60+h9(i,3)*150,8+h9(i,4)*20,(h9(i,5)-.5)*1.2,['#4a1a30','#120a18','#2a1020','#5a2038'][i&3],.13,i);
 {const u=g.createRadialGradient(X0,Y0+HH*.66,60,X0,Y0+HH*.66,470);u.addColorStop(0,'rgba(255,60,75,.34)');u.addColorStop(1,'rgba(255,50,70,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=u;g.fillRect(0,0,W,H);g.restore()}
 {const P=ins([[X0,Y0],[X0+S0/2,Y0+HH],[X0-S0/2,Y0+HH]],1.055);pa(g,P);g.fillStyle=INKW;g.fill();g.strokeStyle='#5a2038';g.lineWidth=3;g.stroke()}
 ID.forEach((id,n)=>{const [r,q0]=rc(id),s=st[n],P=ins(cell(r,q0),.9),m=cen(P),big=SK[id][3]===2,q=g.createLinearGradient(0,Y0+r*hh,0,Y0+(r+1)*hh);
  if(s===2){g.save();g.globalCompositeOperation='lighter';const u=g.createRadialGradient(m[0],m[1],4,m[0],m[1],80);u.addColorStop(0,'rgba(255,70,85,.5)');u.addColorStop(1,'rgba(255,60,80,0)');g.fillStyle=u;g.fillRect(m[0]-96,m[1]-96,192,192);g.restore()}
  const C=[['#2a1a28','#1a101c'],['#5a1f33','#36101f'],['#ff8a7a','#c41f39']][s];q.addColorStop(0,C[0]);q.addColorStop(1,C[1]);pa(g,P);g.fillStyle=q;g.fill();g.save();pa(g,P);g.clip();for(let i=0;i<14;i++)A.dab(g,m[0]+(h9(i,r,q0)-.5)*130,m[1]+(h9(i,r+5,q0)-.5)*120,30+h9(i,q0,r)*40,6+h9(i,9,q0)*10,.5,[['#3a2636','#120a14'],['#7a2c44','#2a0c18'],['#ffb09a','#e8384c']][s][i&1],.28,i);
  if(!s)for(const [a,e] of [[0,1],[2,3]]){const x=m[0]+(h9(a,r,q0)-.5)*70,y=m[1]+(h9(e,r,q0)-.5)*60;L(g,'#0c0710',2,[x,y],[x+16,y+9],[x+13,y+22])}g.restore();
  pa(g,P);g.strokeStyle=['#46303f','#ff5a66','#ffd9cc'][s];g.lineWidth=[2,2.6,3][s];g.stroke();if(big){pa(g,ins(cell(r,q0),.78));g.lineWidth=1.4;g.stroke()}
  g.save();g.translate(m[0],m[1]);const z=big?1.02:.88;g.scale(z,z);g.globalAlpha=s?1:.5;IC[SK[id][0]](g,['#8a6a78','#ff9a92','#fff3ea'][s]);g.restore()});
 BD={k:ky,c};return c}
const wrap=(t,n)=>{const o=[''];for(const w of t.split(' ')){if((o[o.length-1]+' '+w).length>n)o.push('');o[o.length-1]=(o[o.length-1]+' '+w).trim()}return o};
const tk=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);pa(g,[[0,-11],[10,7],[-10,7]]);g.fillStyle='#ffe3d3';g.fill();g.strokeStyle='#ff5a66';g.lineWidth=2.6;g.stroke();g.restore()};
function draw9(){const g=ctx,q=U,t=S.t,a=clamp(q.t/14,0,1),s=SK[q.k],got=on(s[0]),ok=can(q.k),n=left(),RX=836;g.save();g.globalAlpha=a;g.drawImage(board(),0,0,W,H);g.lineCap=g.lineJoin='round';
 // what's lit is still burning
 g.save();g.globalCompositeOperation='lighter';ID.forEach((k,i)=>{if(!on(SK[k][0]))return;const m=cen(cell(...rc(k))),u=.09+.05*Math.sin(t*.06+i*1.7);pa(g,ins(cell(...rc(k)),.88));g.fillStyle=`rgba(255,150,120,${u})`;g.fill();for(let j=0;j<3;j++){const v=(t*.006+h9(i,j))%1;g.globalAlpha=a*Math.sin(v*Math.PI)*.8;dot(g,j&1?'#ff6a70':'#ffc0a8',m[0]+(h9(j,i,2)-.5)*70+Math.sin(t*.03+j)*5,m[1]+30-v*96,1+h9(i,j,3))}g.globalAlpha=a});g.restore();
 {const P=ins(cell(...rc(q.k)),1+.015*Math.sin(t*.1)),sh=q.no>0?Math.sin(q.no*1.6)*5:0;g.save();g.translate(sh,0);pa(g,P);g.strokeStyle=q.no>0?'#ff5a5a':'#fff0e6';g.lineWidth=4;g.stroke();
  // held down, it fills from the bottom
  if(q.h>0){const f=q.h/38,y0=Math.min(P[0][1],P[2][1]),y1=Math.max(P[0][1],P[2][1]);g.save();pa(g,ins(cell(...rc(q.k)),.88));g.clip();const m=g.createLinearGradient(0,y1,0,y1-(y1-y0)*f-14);m.addColorStop(0,'rgba(255,90,90,.95)');m.addColorStop(.8,'rgba(255,170,130,.85)');m.addColorStop(1,'rgba(255,230,200,0)');g.fillStyle=m;g.fillRect(P[0][0]-90,y1-(y1-y0)*f-14,240,(y1-y0)*f+16);g.restore()}g.restore()}
 if(q.g){const u=q.g.t/46,P=cell(...rc(q.g.k));g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-u);pa(g,ins(P,1+u*1.5));g.strokeStyle='#ff7a78';g.lineWidth=9*(1-u)+1;g.stroke();pa(g,ins(P,.9));g.fillStyle='#fff';g.globalAlpha=Math.max(0,.9-u*2.4);g.fill();g.restore()}
 text('BLADE',X0,Y0-34,23,'#ffd1dc','center',SF,'700');text('BLOOD',X0-S0/2-10,Y0+HH+46,23,'#ffd1dc','center',SF,'700');text('SHADOW',X0+S0/2+10,Y0+HH+46,23,'#ffd1dc','center',SF,'700');
 text('to spend',RX+266,96,18,'#d8b4bd','right',SF,'500');tk(g,RX+290,90,1.1);text(String(n),RX+314,98,28,'#fff0e2','left',SF,'700');
 g.fillStyle='rgba(12,7,16,.74)';g.beginPath();g.roundRect(RX-34,150,396,376,10);g.fill();g.strokeStyle='#5a2038';g.lineWidth=2;g.stroke();
 text(s[1],RX,212,Math.min(36,(s[1].length>12?400:430)/s[1].length),'#fff0e2','left',SF,'italic 700');L(g,'#c21f3a',3,[RX,231],[RX+322,228]);g.save();g.translate(RX+306,198);g.scale(1.25,1.25);IC[s[0]](g,'#ff9a92');g.restore();
 wrap(s[2],27).forEach((l,i)=>text(l,RX,276+i*30,21,'#e8cfd6','left',SF,'500'));
 if(got)text(s[0]==='tri'?'Everything else starts from here.':'Burned in. It’s yours.',RX,404,18,'#ff9a92','left',SF,'italic 500');else{text('Costs',RX,404,20,'#d8b4bd','left',SF,'500');for(let i=0;i<s[3];i++)tk(g,RX+74+i*28,398,1);if(ok&&n>=s[3])hint(['@confirm','hold to burn it in'],RX,482,'left','#fff0e2',20);else text(ok?'You need more triangles.':'It has to touch a lit one.',RX,480,18,'#c98a98','left',SF,'italic 500')}
 text('Bosses and jobs give you more.',RX,564,16,'#a8808e','left',SF,'italic 500');hint(['@left','@right','@up','@down','look','@back','get up'],X0,H-18,'center','#d8b4bd',16);g.restore()}
const h1=hud;hud=function(sx,sy){const r=h1(sx,sy);if(SC5.world()&&S&&!S.mode){if(U)draw9();else if(SC5.R.wait())hint(['@confirm','the triangle',...(SC5.GO&&SC5.GO.n()>1?['@map','go to another fire']:[]),'@back','get up'],W/2,H-40,'center','#ffd1dc',18)}return r};
// what isn't one of his
const e0=edge;edge=function(e,d,kind){d=e0(e,d,kind);if(S.kr&&SC5.world()){if(kind==='lash4'&&on('cut')){d*=2;ring(e.x,e.y-(e.h||80)*.5,'#ff8a94',74)}if(on('burn')&&S.p.hp<=2)d*=2;const p=S.p;if(on('fast')&&p.fd9>0){d*=2;p.fd9=0;ring(e.x,e.y-(e.h||80)*.5,'#ffd0c0',90)}if(on('air')&&!p.g){p.dj=true;p.ad=0;p.dcd=Math.min(p.dcd||0,4)}}return d};
// the ones that are about getting hurt. a rest puts the first two back
let WD9=1,WK9=1;{const r0=SC5.R.rest;SC5.R.rest=function(...a){WD9=WK9=1;return r0.apply(this,a)}}
{const h0=hurt;hurt=function(n,kx,force,part){if(!SC5.world()||!S.sv.k9)return h0(n,kx,force,part);const p=S.p;if(p.inv&&!force||p.guard||p.dash>0||S.dead)return h0(n,kx,force,part);
 if(on('ward')&&WD9&&!force){WD9=0;p.inv=50;p.vx=(kx||0)*.5;snd('glass',{v:.6,r:.8});ring(p.x,p.y-46,'#ff8a94',110);puff(p.x,p.y-46,14,['#ff8a94','#ffe0d4'],5);return false}
 const hp=p.hp;let saved=0;if(on('wake')&&WK9&&hp-n<=0){WK9=0;saved=1;p.hp=n+1}const r=h0(n,kx,force,part);if(saved){if(p.hp===n+1)p.hp=hp;else{p.hp=1;p.inv=Math.max(p.inv||0,90);S.white=4;snd('heavy',{v:.8});ring(p.x,p.y-46,'#ff5a66',160)}if(p.hp===hp&&!r)WK9=1}
 if(r&&r!=='parry'&&r!=='block'&&on('bite')){let b=null,d=170;for(const e of S.en)if(e.on&&e.hp>0){const q=Math.hypot(e.x-p.x,e.y-p.y);if(q<d){d=q;b=e}}if(b)hitFoe(b,2,Math.sign(b.x-p.x||1)*4,2,'bind')}return r}}
let VY9=0,DS9=0;{const c0=control;control=function(){const p=S.p,g0=p.g,H9=p.hp,M9=p.mend;VY9=p.g?0:Math.max(VY9,p.vy);const r=c0();if(SC5.world()&&S.sv.k9){if(p.hp===H9+1&&p.mend<M9&&on('heart')&&p.hp<S.sv.max)p.hp++;if(!g0&&p.g){if(VY9>12.5&&on('land')){let hit=0;for(const e of S.en)if(e.on&&e.hp>0&&Math.abs(e.x-p.x)<130&&Math.abs(e.y-p.y)<70){hitFoe(e,1.4,Math.sign(e.x-p.x||p.f)*4,6,'lash4');hit=1}ring(p.x,p.y-4,'#ff8a94',hit?150:90);puff(p.x,p.y-3,16,['#d9c8ee','#ff8a94'],5);punch(0,hit?8:4);snd('thunk',{v:.8,r:.7})}VY9=0}if(DS9>0&&!(p.dash>0))p.fd9=45;DS9=p.dash||0;if(p.fd9>0&&!(p.dash>0))p.fd9--;if(on('kite')&&p.glide>3&&!S.krw&&p.vy>.95)p.vy=.95}return r}}
}
