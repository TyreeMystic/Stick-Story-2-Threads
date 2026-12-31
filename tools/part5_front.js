// ================= the main menu: a few big lines, everything else a page inside, and a picture that goes with whatever's picked =================
{
const RED='#e8293f',ez=k=>1-Math.pow(1-clamp(k,0,1),3),h9=(i,s)=>H0(i,s),IN={slot5:1,sure:1,chap:1,sofar:1,story5:1,ng5:1},MO={md5:1,thr5:1,rnd5:1,run5:1,seed5:1,type5:1,rush:1};
// ---- what's on it
const inner=/^(Save slots|New story|Chapters|The story so far)$/;
{const m0=mitems;mitems=()=>{const L=m0();if(SC5.on||!M5)return L;const mv=L.filter(q=>inner.test(q[0])),pr=L.find(q=>q[0]==='Practice fight'),R=L.filter(q=>!mv.includes(q)&&q!==pr);M5.st5=mv;M5.pr5=pr;
 const go=R.findIndex(q=>q[0]==='Begin');if(go>0)R.unshift(...R.splice(go,1));const P=R.findIndex(q=>q[0]==='Play online'),M=R.findIndex(q=>q[0]==='Modes');if(P>M&&M>=0)R.splice(M,0,...R.splice(P,1));
 const i=R.findIndex(q=>q[0]==='Settings');R.splice(i<0?R.length:i,0,['Your story',()=>{M5.page='story5';M5.sel=0}]);return R}}
const ORD=['Chapters','The story so far','Save slots','New story'];
PG5.story5=m=>[...ORD.map(n=>(m.st5||[]).find(q=>q[0]===n)).filter(Boolean),['Back',()=>{m.page='';m.sel=0}]];
{const p0=PG5.md5;PG5.md5=m=>{const L=p0(m);if(m.pr5)L.splice(L.length-1,0,m.pr5);return L}}
{const p0=pgHead5;pgHead5=function(m){return m.page==='story5'||m.page==='slot5'?1:p0(m)}}
// back goes to the page it was opened from, not all the way out
const at=n=>Math.max(0,mitems().findIndex(q=>q[0]===n));
{const s0=menuStep;menuStep=function(){const m=M5;if(!m||SC5.on)return s0.apply(this,arguments);const p=m.page,s=m.sel,r=s0.apply(this,arguments);if(M5!==m||SC5.on)return r;
 if(m.page!==p){if(m.page&&(p==='story5'||p==='md5'&&m.page==='on'))m.fr5=[p,s];else if(!m.page){if(p===(m.fr5&&m.fr5[0])||!m.fr5||p==='story5'){m.fr5=null;m.sel=at(p==='story5'?'Your story':MO[p]?'Modes':p==='on'?'Play online':p==='opt'?'Settings':'');}else{m.page=m.fr5[0];m.sel=m.fr5[1];m.fr5=null}}}
 tick(m);return r}}
// ---- who's in the picture
const SUB={'Begin':'Start the story','Scars':'Kira’s own story','Play online':'With friends, or against them','Modes':'Other ways to play','Your story':'Chapters, saves, and the book','Settings':'Sound, picture and controls','Quit':'See you soon',
 'Chapters':'Play one again','The story so far':'Everything that’s happened, in a book','Save slots':'Three of them','New story':'Start this slot again','Thread mode':'One life','Random mode':'Everything’s been moved','Boss Rush':'Every boss, one after another','Practice fight':'Just you, and somebody who hits back','New game plus':'Again, with what you own'};
const bare=n=>n.replace(/\s+\(locked\)$/,''),shut=n=>/\(locked\)$/.test(n);
const topic=m=>m.page==='on'||m.page==='opt'?'':IN[m.page]?'story':MO[m.page]?'modes':m.page?'':({Scars:'scars','Play online':'on',Modes:'modes','Your story':'story'})[bare((mitems()[m.sel]||[''])[0])]||'';
const FRN=[['ida',806,2.35,-1],['finch',1062,2.4,-1],['morrow',1160,2.35,-1],['tully',1240,2.2,-1]];let kd=0,KC=null;
function tick(m){if(m.t<330)return;const k=topic(m),w=m.w5||(m.w5={scars:0,on:0,modes:0,story:0});for(const n in w)w[n]+=((n===k?1:0)-w[n])*.085;
 if(m.page!=='opt'&&m.page!=='on'){const y=lay(m).at;m.ny5=m.ny5==null?y:m.ny5+(y-m.ny5)*.22;if(m.s5!==m.sel||m.p5!==m.page){m.s5=m.sel;m.p5=m.page;m.st=m.t}}
 if(w.scars>.02){if(!kd){kd=1;SC5.dress9(1)}SC5.kit.kTick('k_idle',-.6-.3*Math.sin(m.t*.02))}else if(kd){kd=0;SC5.dress9(0)}
 if(w.on>.02){const F=m.f5||(m.f5=FRN.map(q=>new Body(1)));F.forEach((b,i)=>{crew5Apply(b,crew5For(FRN[i][0]));b.play(m.t%420<90&&i===(m.t/420|0)%4?'e_wave':'idle');b.update(0,0,FRN[i][3],{floor:0,wind:-.45-.2*Math.sin(m.t*.021+i)})})}
 m.mvx=-w.scars*96-w.on*4}
const slab=(g,c,a)=>{g.save();g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.restore()},tri=(x,y,r,a)=>[0,1,2].map(i=>[x+Math.cos(a-Math.PI/2+i*TAU/3)*r,y+Math.sin(a-Math.PI/2+i*TAU/3)*r]),path=(g,P)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
// behind him
menuBack5=(g,m)=>{const w=m.w5;if(!w||m.page==='on'||m.page==='opt')return;
 if(w.scars>.01){g.save();g.globalCompositeOperation='multiply';slab(g,'#8a1630',w.scars*.86);g.restore();const lk=!SC5.open9(),P=tri(985,300+(1-w.scars)*60,205,Math.sin(m.t*.006)*.05);g.save();g.lineJoin='round';g.globalAlpha=w.scars*(lk?.5:1);P5FX.add(985,300,420,'#ff2743',.35*w.scars);for(const [a,c] of [[34,'rgba(10,2,8,.75)'],[20,'#c4182e'],[5,'#ff8a98']]){g.strokeStyle=c;g.lineWidth=a;path(g,P);g.stroke()}g.restore()}
 if(w.story>.01)for(let i=0;i<6;i++)page(g,i,m.t,w.story);
 if(w.on>.01)slab(g,'#ffcf7a',w.on*.1);
 if(w.modes>.01){g.save();g.lineCap='round';for(let i=0;i<9;i++){const y=60+i*62,q=Math.sin(m.t*.013+i*1.7)*26;g.globalAlpha=w.modes*(.28+.3*h9(i,41));g.strokeStyle=i%3?'#e8293f':'#ffb056';g.lineWidth=2+h9(i,42)*3;g.beginPath();g.moveTo(540,y);g.bezierCurveTo(760,y+q*2,980,y-q*2,1300,y+q);g.stroke()}g.restore()}};
const page=(g,i,t,w)=>{const a=t*.004+i*TAU/6,x=1000+Math.cos(a)*225,y=250+Math.sin(a)*96+(1-w)*70,s=.8+.24*Math.sin(a);g.save();g.translate(x,y);g.rotate(Math.sin(t*.011+i*2)*.2);g.scale(s,s);g.globalAlpha=w*(.72+.28*Math.sin(a));g.fillStyle='rgba(4,2,8,.4)';g.fillRect(-42,-52,92,116);g.fillStyle='#f3e6cc';g.fillRect(-46,-58,92,116);g.fillStyle=['#2f5f78','#7a3148','#3f6a4c','#8a5a2c','#4a3f7c','#2f3f73'][i];g.fillRect(-38,-50,76,66);
 g.strokeStyle=i&1?'#ffc21a':'#ffd1dc';g.lineWidth=4;g.beginPath();g.arc(-4+(i%3)*5,-22,8,0,TAU);g.stroke();g.beginPath();g.moveTo(-4+(i%3)*5,-14);g.lineTo(-6+(i%3)*5,10);g.stroke();g.strokeStyle=RED;g.lineWidth=4;g.beginPath();g.moveTo(-6+(i%3)*5,-12);g.quadraticCurveTo(-22,-14,-32,-4);g.stroke();g.strokeStyle='rgba(60,40,40,.5)';g.lineWidth=2;for(let j=0;j<3;j++){g.beginPath();g.moveTo(-36,27+j*10);g.lineTo(j===2?8:36,27+j*10);g.stroke()}g.restore()};
// next to him
menuFront5=(g,m)=>{const w=m.w5;if(!w||m.page==='on'||m.page==='opt')return;const ly=560;
 if(w.on>.01&&m.f5)m.f5.forEach((b,i)=>{const q=FRN[i],e=ez(w.on*1.5-i*.13);if(e>0)c5put(g,b,q[1],ly-(1-e)*640,q[2],'#ffe0b0')});
 if(w.scars>.02){const e=ez(w.scars),x=1092+(1-e)*240,lk=!SC5.open9();let q=g;if(lk){KC=KC||document.createElement('canvas');const s=g.canvas.width/W;if(KC.width!==Math.round(420*s)){KC.width=KC.height=Math.round(420*s)}q=KC.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,KC.width,KC.height);q.setTransform(s,0,0,s,(210-x)*s,(390-ly)*s)}
  try{SC5.kit.kDraw(q,x,ly,2.55,'#ffc4d0')}catch(e){window.er9='menu '+e.stack;SC5.unplay()}if(lk){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(16,3,12,.93)';q.fillRect(0,0,KC.width,KC.height);g.save();g.shadowColor='#ff2743';g.shadowBlur=16;g.drawImage(KC,x-210,ly-390,420,420);g.drawImage(KC,x-210,ly-390,420,420);g.restore()}
  const X=x-92+Math.sin(m.t*.023)*5,Y=ly-205+Math.sin(m.t*.045)*8,P=tri(X,Y,17,Math.sin(m.t*.03)*.2);g.save();g.lineJoin='round';g.globalAlpha=e;for(const [a,c] of [[11,'#12080e'],[6,'#ff2743'],[2,'#ffb3bf']]){g.strokeStyle=c;g.lineWidth=a;path(g,P);g.stroke()}g.restore()}};
// ---- the words
const itemsOf=m=>m.page==='sure'?[['Yes, start again'],['No, keep my story']]:PG5[m.page]?PG5[m.page](m):m.page==='chap'?chapItems(m):mitems();
const lay=m=>{const L=itemsOf(m),n=L.length,hd=m.page&&m.page!=='story5'&&m.page!=='slot5',y0=hd?366:m.page?332:326,st=Math.min(52,(hd?m.page==='md5'?218:262:m.page?288:258)/Math.max(1,n-1)),fs=Math.min(31,st*.72);return{L,y0,st,fs,at:y0+clamp(m.sel,0,n-1)*st}};
mlay5=(n,pg)=>[pg&&pg!=='story5'&&pg!=='slot5'?366:pg?332:326,Math.min(52,(pg&&pg!=='story5'&&pg!=='slot5'?262:pg?288:258)/Math.max(1,n-1)),29];
const ribbon=(g,x,y,w,h,k,t)=>{if(k<=0)return;const e=w*k,n=14,U=[],D=[];for(let i=0;i<=n;i++){const u=i/n,v=Math.sin(t*.05+u*5)*2.4*u;U.push([x+e*u,y-h*(1-.1*u)+v]);D.push([x+e*u,y+h*(1-.1*u)+v])}const T9=U[n],B9=D[n],P=[...U,[T9[0]+h*1.1,T9[1]+2],[T9[0]+h*.3,(T9[1]+B9[1])/2],[B9[0]+h*1.1,B9[1]-2],...D.slice().reverse()];
 g.save();g.translate(3,5);g.fillStyle='rgba(4,2,8,.5)';path(g,P);g.fill();g.restore();const q=g.createLinearGradient(0,y-h,0,y+h);q.addColorStop(0,'#e8293f');q.addColorStop(1,'#a3123b');g.fillStyle=q;path(g,P);g.fill();
 g.strokeStyle='rgba(255,214,206,.8)';g.lineWidth=1.8;g.setLineDash([8,6]);for(const [E,d] of [[U,4.5],[D,-4.5]]){g.beginPath();E.forEach((p,i)=>i?g.lineTo(p[0],p[1]+d):g.moveTo(p[0],p[1]+d));g.stroke()}g.setLineDash([])};
const lock=(g,x,y,s,c)=>{g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(0,-4,5.5,Math.PI,0);g.lineTo(5.5,2);g.moveTo(-5.5,-4);g.lineTo(-5.5,2);g.stroke();g.fillStyle=c;g.beginPath();g.roundRect(-9,0,18,13,3);g.fill();g.fillStyle='rgba(10,5,14,.85)';g.beginPath();g.arc(0,6,2.4,0,TAU);g.fill();g.restore()};
// the thread the title was sewn with comes down the side, and the needle's always at the one that's picked
const needle=(g,y,t)=>{const x0=118,y0=114,x=82,s=Math.sin(t*.02)*5;g.lineCap='round';for(const [c,w,d] of [['rgba(0,0,0,.5)',7,3],['#c4182e',4.6,0],['#ff7480',1.4,-1]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0+d);g.bezierCurveTo(x-26,y0+4+d,x-14+s,y0+60,x-8-s,(y0+y)/2);g.bezierCurveTo(x-2+s,y-70,x-34,y+d,x-6,y+d);g.stroke()}g.fillStyle='#f4f1ea';path(g,[[x-10,y-3.4],[x+26,y],[x-10,y+3.4]]);g.fill();g.fillStyle='#2a1a24';g.beginPath();g.ellipse(x-4,y,3.4,1.1,0,0,TAU);g.fill()};
menuList5=(g,m,a)=>{const {L,y0,st,fs}=lay(m),t=m.t,since=t-(m.st||0),big=!m.page;text('Stick Story 2',122,76,28,'#f0dfcb','left',SF,'italic 600');needle(g,m.ny5==null?y0:m.ny5,t);
 L.forEach((q,i)=>{const on=m.sel===i,n=bare(q[0]),lk=shut(q[0]),y=y0+i*st,f=on?Math.min(fs*1.1,st*.78):fs,x=126+(on?12*ez(since/9):0);g.font=`700 ${f}px ${SF}`;const w=g.measureText(n).width;if(on)ribbon(g,110,y+1,w+52+(lk?34:0),Math.min(22,st*.44),ez((since+2)/11),t);
  text(n,x,y,f,on?'#fff':lk?'#8b8094':n==='Scars'?'#ff8896':'#d3c8d8','left',SF,on?'700':'600');if(lk)lock(g,x+w+20,y-3,.95,on?'#ffe3dc':'#8b8094')});
 const q=L[m.sel],sv=G.save.p5W2;if(q){const n=bare(q[0]);let s=shut(q[0])?'Finish the story first':n==='Continue'&&sv?'Slot '+slot5()+'  ·  '+REG[(sv.rest&&restOf(sv.rest)||{r:0}).r].n:SUB[n];if(big||m.page==='story5'||m.page==='md5')if(s){const no=shut(q[0])&&m.lk5!=null&&t-m.lk5<26?Math.sin((t-m.lk5)*1.1)*7*(1-(t-m.lk5)/26):0;text(s,122+no,H-86,20,shut(q[0])?'#ffb98a':'#f0dfcb','left',SF,'italic 500')}}
 hint(['@up','@down','choose','@confirm','select',...(m.page?['@back','back']:[])],122,H-46,'left');return true};
ribbon5=ribbon;
// ---- playing online: the same thing. what goes together is behind one line
const GR={'Play the story':['Story together','Scars together'],'Fight':['Fight each other','The fight ring','Endless']},GD={'Play the story':'Go through it with somebody.','Fight':'Each other, or whatever comes.'},grOf=n=>Object.keys(GR).find(k=>GR[k].includes(n)),nmOf=o=>o.end5?'Endless':({coop:'Story together',scars:'Scars together',vs:'Fight each other',ring:'The fight ring',table:'The tables'})[o.mode],to=(o,n)=>{o.sel=Math.max(0,c5items(o).findIndex(q=>bare(q.n)===n))};
{const i0=c5items;c5items=function(o){const L=i0(o);if(o.pg!=='home')return L;const g=o.grp5;if(g)return L.filter(q=>q.n==='Back'||GR[g].includes(bare(q.n)));return[...Object.keys(GR).map(k=>({n:k,go:()=>{o.grp5=k;o.sel=0},d:GD[k]})),...L.filter(q=>!grOf(bare(q.n)))]}}
{const b0=c5back;c5back=function(o){const p=o.pg,g=o.grp5;if(p==='home'&&g){sfx('blip');o.grp5='';to(o,g);return}const r=b0(o);if(c5u===o&&o.pg==='home'&&p!=='home'){const n=p==='mode'?nmOf(o):p==='char'?'Your character':/^fr/.test(p)?'Friends':'';o.grp5=p==='mode'&&grOf(n)||'';if(n)to(o,n)}return r}}
}
