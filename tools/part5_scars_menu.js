// ================= the front of it. wherever she got to, with a cut right through the picture =================
{
const {T5r,RED,HOTP,K5,b,kDraw,place5,menuWord}=SC5.kit,Lz=SC5.L,ez=v=>{v=clamp(v,0,1);return v*v*(3-2*v)},h1=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
const PLC={crown:'out',mine:'heap',works:'city',high:'fog',snow:'pass',wood:'wood',under:'street',void:'sp'},WTH={crown:'ash',mine:'ember',works:'rain',high:'cloud',snow:'snow',wood:'leaf',under:'ash',void:'star'},TN={snow:'#dfe9ff',works:'#a9bcd8',mine:'#ffb08a',high:'#e6e0f0',wood:'#d0dcc0',under:'#ffcaa0',crown:'#ffc8bc',void:'#c8d2ff'};
let C=null;
// whichever save it is the menu's talking about: the long one, or the one life
const sv=m=>m&&m.sm?G.save.scars9s:G.save.scars9;
const where=o=>!o||!o.k9?null:o.k9.sq?'void':o.rg&&Lz.REG[o.rg[0]]?o.rg[0]:null;
const nameOf=o=>o.rg&&Lz.REG[o.rg[0]]?Lz.REG[o.rg[0]].n:(o.k9.mi||{}).on?'The mine':o.k9.hm?'Button Street':'Under Button Street';
// she wears what she had on
SC5.dress9=on=>{C=null;if(!on){SC5.unplay();return}const o=sv(M5),k=o&&o.k9,f=k&&k.fit||['own',0];try{SC5.F.put(f[0],f[1]||0,k&&k.dy&&k.dy[f[0]]||undefined);b.play('k_idle',true)}catch(e){SC5.unplay()}};
SC5.song9=()=>{const id=where(sv(M5));if(!id)return 'skirmish';const P=Lz.REG[id].places,v=P&&Object.values(P).find(q=>q.song);const s=id==='void'?'k_first':v&&v.song;return s&&typeof P5MUS_DATA!=='undefined'&&P5MUS_DATA[s]?s:'skirmish'};
// ---- the picture. painted once per place, then only moved
const pic=(g,id,t)=>{if(id){const R=Lz.REG[id],k=PLC[id];try{const B=Lz.bgOf(k,R);g.save();R.bg[k].draw(g,B,SC5.H.X(150)+t*.5,SC5.H.Y(R.my||40)+Math.sin(t*.004)*10,1.06,t);g.restore();return}catch(e){g.restore();PLC[id]=null;C=null}}place5(g,t,1.06,W/2+Math.sin(t*.004)*9,H/2+4,1,0,0)};
// both halves of the cut show the same picture, so it only gets drawn the once
let PC=null;const shot=(g,id,t)=>{const s=g.getTransform().a||1,w=Math.round(W*s),h=Math.round(H*s);if(!PC||PC.width!==w||PC.height!==h)PC=P5FX.mk(w,h);const c=PC.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);c.setTransform(s,0,0,s,0,0);pic(c,id,t);return PC};
const lit=t=>.78+.22*Math.sin(t*.031)+.05*Math.sin(t*.17);
// the cut: from up on the right, down past her, off the bottom
const LN=[[1330,-40],[560,760]],at=v=>{const c=Math.sin(Math.PI*v)*34;return [lerpn(LN[0][0],LN[1][0],v)+c*.707,lerpn(LN[0][1],LN[1][1],v)+c*.68]},nx=.707,ny=.68;
const side=(g,d,o)=>{g.beginPath();g.moveTo(LN[0][0]+200,LN[0][1]-200);g.lineTo(LN[1][0]-200,LN[1][1]+200);if(d<0){g.lineTo(-400,900);g.lineTo(-400,-400)}else{g.lineTo(1700,1100);g.lineTo(1700,-400)}g.closePath();g.clip()};
const cut=(g,t,k)=>{const n=46,L=[],M=[],w=v=>k*(3+21*Math.pow(Math.sin(Math.PI*clamp(v*.96+.02,0,1)),1.1));for(let i=0;i<=n;i++){const v=i/n,p=at(v),r=w(v),a=(h1(i,3)-.5)*7,c=(h1(i,7)-.5)*7;L.push([p[0]-nx*(r+a),p[1]-ny*(r+a)]);M.unshift([p[0]+nx*(r+c),p[1]+ny*(r+c)])}
 const P=[...L,...M],path=()=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()};g.save();g.shadowColor=RED;g.shadowBlur=60*lit(t);path();g.fillStyle='#4a0614';g.fill();g.restore();
 g.save();path();g.clip();g.fillStyle='#14020a';g.fillRect(0,0,W,H);for(let i=0;i<26;i++){const v=((h1(i,11)+t*.0006*(1+h1(i,12)))%1),p=at(v),q=(h1(i,13)-.5)*36;g.globalAlpha=.25+.5*h1(i,14);g.strokeStyle=i%3?RED:HOTP;g.lineWidth=.8+2.4*h1(i,15);g.beginPath();g.moveTo(p[0]+q*nx,p[1]+q*ny);const e=at(v+.1+.1*h1(i,16));g.lineTo(e[0]+q*nx,e[1]+q*ny);g.stroke()}g.restore();
 g.lineJoin='round';K5(g,'#12040a',7,L);K5(g,'#12040a',7,M);K5(g,RED,3.4,L);K5(g,RED,3.4,M);K5(g,HOTP,1.1,L);K5(g,HOTP,1.1,M);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.2*lit(t)*k;for(const v of [.28,.5,.72]){const p=at(v),m=g.createRadialGradient(p[0],p[1],0,p[0],p[1],330);m.addColorStop(0,'rgba(255,50,80,.8)');m.addColorStop(1,'rgba(255,30,60,0)');g.fillStyle=m;g.fillRect(p[0]-340,p[1]-340,680,680)}g.restore()};
// ---- what's in the air there
const air=(g,k,t,f)=>{const n={snow:120,rain:110,ash:46,ember:44,cloud:0,leaf:26,star:60}[k||'ash']*(f?.35:1);g.save();for(let i=0;i<n;i++){const s=(f?2.1:1)*(.5+h1(i,21)),a=h1(i,22),q=h1(i,23);let x,y;if(k==='rain'){x=((a*1500-t*5*s)%1500+1500)%1500-60;y=(q*900+t*24*s)%900-60;g.strokeStyle=`rgba(190,210,240,${.16+.2*h1(i,24)})`;g.lineWidth=1.1*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+6*s,y-30*s);g.stroke();continue}
  if(k==='ember'){x=(a*1400+Math.sin(t*.02+i)*40)%1400;y=H+40-(q*900+t*1.3*s)%900;g.fillStyle=`rgba(255,${130+60*q|0},90,${.3+.5*h1(i,24)})`}else if(k==='star'){x=((a*1400-t*.2*s)%1400+1400)%1400;y=q*H;g.fillStyle=`rgba(220,228,255,${.2+.6*Math.abs(Math.sin(t*.02+i))})`}else{const v=k==='snow'?3.4:k==='leaf'?2:.8;x=((a*1500-t*v*s)%1500+1500)%1500-60;y=(q*900+t*(k==='snow'?2.6:.9)*s+Math.sin(t*.03+i)*16)%900-60;g.fillStyle=k==='snow'?`rgba(245,249,255,${.4+.5*h1(i,24)})`:k==='leaf'?`rgba(190,160,110,${.4+.4*h1(i,24)})`:`rgba(230,205,210,${.16+.3*h1(i,24)})`}
  g.beginPath();g.ellipse(x,y,(k==='leaf'?4.4:2.1)*s,(k==='leaf'?1.7:1.9)*s,t*.05+i,0,TAU);g.fill()}g.restore()};
// ---- the rock she's on
const RK=[[700,760],[742,690],[768,652],[806,628],[858,618],[930,612],[1010,615],[1088,610],[1168,618],[1230,611],[1310,616],[1310,780]];
const rock=(g,c)=>{const p=()=>{g.beginPath();RK.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath()};p();const m=g.createLinearGradient(0,600,0,740);m.addColorStop(0,'#3a2c3c');m.addColorStop(.2,'#221823');m.addColorStop(1,'#0b070d');g.fillStyle=m;g.fill();g.save();p();g.clip();for(let i=0;i<40;i++){const x=700+h1(i,31)*600,y=614+h1(i,32)*120;g.strokeStyle=h1(i,33)<.5?'rgba(0,0,0,.35)':'rgba(150,120,150,.1)';g.lineWidth=2+7*h1(i,34);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+30,y+6-12*h1(i,35),x+60+50*h1(i,36),y+4);g.stroke()}g.restore();g.lineJoin='round';K5(g,'#08050a',6,RK);const T=RK.slice(1,-1).map(q=>[q[0],q[1]+3]);g.globalAlpha=.75;K5(g,c,2.2,T);g.globalAlpha=1};
const triAt=(g,x,y,r,a=0,c=RED)=>{const V=T5r(x,y,r,a);K5(g,'#12080e',r*.7,V,1);K5(g,c,r*.36,V,1);K5(g,HOTP,r*.13,V,1)};
// ---- the save, on a torn strip of the dark: where, how far, what's left to beat
const SUB={'Continue':'Pick it up where you left it','New story':'From the beginning','Lose all of it? Press again':'There is only one save for this','Story':'From the beginning','Scar mode':'The whole story on one life','Play online':'With friends','Modes':'Other ways to play','Fight':'One on one, with her weapons and teeth on it','Story together':'Her story, with somebody next to her','The tables':'Dice, cards and the Run, for teeth','Threads as Kira':'His story, her face','Settings':'Sound, screen and buttons','Back to Threads':'','Quit':'',
 'Begin':'One life. If she dies, it’s over','Carry on':'One life. If she dies, it’s over','Start again':'One life. If she dies, it’s over','Lose this run? Press again':'It can’t be put back','Back':''};
const card=(g,m,a)=>{const o=sv(m),x=1232;if(a<=0)return;g.save();g.globalAlpha=a;const q=g.createLinearGradient(760,0,1280,0);q.addColorStop(0,'rgba(6,3,10,0)');q.addColorStop(.45,'rgba(6,3,10,.72)');q.addColorStop(1,'rgba(6,3,10,.9)');g.fillStyle=q;g.fillRect(720,634,560,86);
 if(!o||!o.k9){if(m.sm){const r=SC5.SM.rec();text(r.w?'You’ve done it':r.l?'Last time, '+r.l.w:'Nobody has tried yet',x,664,22,'#fff3ee','right',SF,'700');text(r.n?(r.w?'Best time '+hmS((r.t||0)/60):'Got to '+(r.b||0)+' bosses')+'   ·   '+r.n+(r.n===1?' try':' tries'):'A new colour if she makes it',x,692,17,'#c9a9b4','right',SF,'500')}g.restore();return}
 const k=o.k9,n=(k.mw||[]).length,h=k.mh||6,L=[...SC5.BW.MAIN.map(i=>(k.bw||[]).includes(i)),...(k.sq||(k.bw||[]).includes('rime')?[!!k.sq]:[])];text(nameOf(o),x,658,25,'#fff3ee','right',SF,'700');
 text([h+' hearts',(k.te||0)+' teeth',n?n+(n===1?' small boss':' small bosses'):'',k.tm&&!k.tmx?hmS(k.tm/60):''].filter(Boolean).join('   ·   '),x,684,17,'#c9a9b4','right',SF,'500');
 L.forEach((d,i)=>{const X=x-8-(L.length-1-i)*25;if(i===5){g.strokeStyle=d?'#6aa8ff':'rgba(160,190,240,.35)';g.lineWidth=2.4;g.strokeRect(X-6,705-6,12,12)}else if(d)triAt(g,X,706,7.5);else K5(g,'rgba(220,170,185,.35)',1.8,T5r(X,706,7.5),1)});g.restore()};
const BL=(g,x,y,w,k)=>{if(k<=0)return;const X=x-34,e=X+(w+110)*k;g.save();g.shadowColor=RED;g.shadowBlur=18;g.fillStyle='#8f0f28';g.beginPath();g.moveTo(X,y+5);g.lineTo(X+(e-X)*.3,y-17);g.lineTo(e,y-8);g.lineTo(X+(e-X)*.86,y+13);g.lineTo(X+(e-X)*.2,y+19);g.closePath();g.fill();g.restore();K5(g,'#ff5a70',1.8,[[X,y+5],[X+(e-X)*.3,y-17],[e,y-8]])};
SC5.menu9=(g,m,t,I,sh)=>{const id=where(sv(m)),cl=id&&TN[id]||'#dbe6ff',q=ez(I?sh:1);
 if(!C||C.id!==id)C={id};
 const o=7+q*5;{const P=shot(g,id,t);g.save();side(g,-1);g.translate(nx*-o*.4+ny*o,ny*-o*.4-nx*o);g.drawImage(P,0,0,W,H);g.restore();g.save();side(g,1);g.translate(nx*o*.4-ny*o,ny*o*.4+nx*o);g.drawImage(P,0,0,W,H);g.restore()}
 g.fillStyle='rgba(8,3,14,.34)';g.fillRect(0,0,W,H);air(g,WTH[id],t,0);cut(g,t,.35+.65*q);
 // her, and what follows her
 const kx=1000,ky=617,z=3.35,D=(sv(m)||{}).k9;rock(g,cl);g.fillStyle='rgba(4,2,8,.55)';g.beginPath();g.ellipse(kx,ky+3,84,9,0,0,TAU);g.fill();
 if(!D||D.tri){const N=b.j&&b.j.aF[0];if(N){const X=kx-34*z+Math.sin(t*.023)*6,Y=ky-84*z+Math.sin(t*.045)*9,hx=kx+(N[0]-3)*z,hy=ky+(N[1]+2)*z;for(const [w,c] of [[5,'rgba(255,40,70,.2)'],[1.9,RED],[.7,HOTP]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(X,Y+14);g.bezierCurveTo(X-14,Y+80,hx-60,hy+50,hx,hy);g.stroke()}P5FX.add(X,Y,110,RED,.45);triAt(g,X,Y,21,Math.sin(t*.03)*.2);
  if(D&&D.sq){const x=kx+40*z,y=ky-78*z+Math.sin(t*.04+2)*8;for(const [w,c] of [[1.6,'#4a86ff'],[.6,'#d6e6ff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y+14);g.bezierCurveTo(x+10,y+80,hx+80,hy+40,hx,hy);g.stroke()}P5FX.add(x,y,100,'#4a86ff',.4);for(const [w,c] of [[11,'#0a0c18'],[6,'#3f7dff'],[2,'#d6e6ff']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.strokeRect(x-14,y-14,28,28)}}}}
 // whatever goes wrong with what she's wearing, the words still have to be there
 try{kDraw(g,kx,ky,z,'#ffc4d0')}catch(e){window.er9='menu '+e.stack;SC5.unplay()}air(g,WTH[id],t,1);P5FX.vignette('5,2,10',.8);
 const k=g.createLinearGradient(0,0,760,0);k.addColorStop(0,'rgba(7,3,12,.94)');k.addColorStop(.5,'rgba(7,3,12,.74)');k.addColorStop(1,'rgba(7,3,12,0)');g.fillStyle=k;g.fillRect(0,0,760,H);
 if(m.page==='opt'){optDraw(m);return}
 if(I&&sh<1){g.fillStyle=`rgba(6,4,12,${1-sh})`;g.fillRect(0,0,W,H)}menuWord(I||null,g);if(I)return;
 const a0=ez(t/24);g.globalAlpha=a0;text('Stick Story 2',122,62,27,'#e8c9cf','left',SF,'italic 600');if(m.sm)text('Scar mode   ·   one life',340,62,21,'#ff8a9a','left',SF,'italic 600');g.globalAlpha=1;
 const L=mitems(),st=Math.min(46,300/Math.max(1,L.length-1)),y0=302,fs=Math.min(29,st*.68);if(m.s9!==m.sel||t<2){m.s7=t;m.s9=m.sel}
 L.forEach((q,i)=>{const on=m.sel===i,e=ez((t-6-i*3)/16),y=y0+i*st,x=128-(1-e)*46;g.globalAlpha=e;g.font=`700 ${fs}px ${SF}`;if(on){BL(g,x,y,g.measureText(q[0]).width,ez((t-(m.s7||0)+3)/9));triAt(g,x-17,y+1,6,Math.PI/2)}text(q[0],x+(on?10:0),y,fs,on?'#fff':'#c6b6c8','left',SF,on?'700':'500')});g.globalAlpha=1;
 const s=L[m.sel]&&SUB[L[m.sel][0]];if(s&&!m.tl)text(s,122,H-84,18,'#d9b9c2','left',SF,'italic 500');if(!m.tl)card(g,m,a0);hint(['@up','@down','choose','@confirm','select'],122,H-40,'left')};
}
