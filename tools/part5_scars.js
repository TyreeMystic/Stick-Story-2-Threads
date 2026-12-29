// ================= Scars: Kira's story. its own title screen, behind the T of THREADS =================
// SC5.on is whether this title is up. G.save.set.scars: the button has been found. nothing here touches a story save
const SC5={on:false,find(m){G.save.set.scars=1;saveGame();m.scAt=m.t;const i=mitems().findIndex(q=>q[0]==='Scars');if(m.t>330&&i>=0)m.sel=i;snd('tear',{v:1,r:.8,gap:0});snd('magic',{v:.7,r:.7})}};
{
const {costume,cuts,polyK,line,dot}=KI5,np=P5Rig.np,LO=P5Rig.LOOP,CP=P5Rig.CLIP,sm=t=>t*t*(3-2*t),RED='#ff2743';
// ---- her, as she was signed off: 28 Dec 2026
const J1='#7c2b3d',J2='#571a2a',J3='#a5475a',CR='#e6d5ba',CR2='#b9a487',TOP='#1b1721',TR='#2d2a39',TR2='#454058',BO='#33222a',BO2='#1d1319',GO='#d0a558',SKN='#ffd1dc';
const proto=P5Rig.Body.prototype,tl0=proto.tl,at2=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],fem=b=>{b.tl=function(g,P,w,c){const leg=w[0]>8*this.s;if(!leg&&P&&P.length===3&&this.wpn){const F=c==='#ffd1dc'&&Math.hypot(P[0][0]-this.j.aF[0][0],P[0][1]-this.j.aF[0][1])<2.5*this.s,B=c==='#dc9fab'&&Math.hypot(P[0][0]-this.j.aB[0][0],P[0][1]-this.j.aB[0][1])<2.5*this.s;if(F||B)this.wpn(g,P,B,F?this.j.aF:this.j.aB)}
 // the knife is part of her fist: drawn just before the near arm, so the arm and hand cover it and nothing else does
 if(!leg&&this.kn&&this.kn<3&&Math.hypot(P[0][0]-this.j.aF[0][0],P[0][1]-this.j.aF[0][1])<2.5*this.s&&P.length===3&&c==='#ffd1dc'&&Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1])>7*this.s){const s=this.s,a=Math.atan2(P[2][1]-P[1][1],P[2][0]-P[1][0]);g.save();g.translate(P[2][0],P[2][1]);g.rotate(a+(this.kn===2?.06:1.75)*this.f);g.scale(s,s*this.f);polyK(g,'#dfe7f2',2,-1.7,12,-1.7,17,.9,12,2,2,2);polyK(g,'#8f9db3',2,.5,14.6,.5,12,2,2,2);line(g,GO,1.5,3,-2.7,3,2.9);polyK(g,'#4a2c26',-6,-1.6,2.6,-1.6,2.6,1.8,-6,1.8);dot(g,GO,-6,.1,1.2);g.restore()}
 tl0.call(this,g,P,leg?[w[0]*1.27,w[1]*.93,w[2]*.67]:w.map(v=>v*.75),c);
 // short sleeve over the top of each arm
 if(!leg&&P&&P.length===3&&(Math.hypot(P[0][0]-this.j.aF[0][0],P[0][1]-this.j.aF[0][1])<2.5*this.s||Math.hypot(P[0][0]-this.j.aB[0][0],P[0][1]-this.j.aB[0][1])<2.5*this.s)&&(c==='#ffd1dc'||c==='#dc9fab')&&Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1])>7*this.s){const s=this.s,Q=[P[0],at2(P[0],P[1],.5),at2(P[0],P[1],.9)],nr=c==='#ffd1dc';tl0.call(this,g,Q,[5.9*s,5.6*s,5.8*s],'#3d1220');tl0.call(this,g,Q,[4.5*s,4.2*s,4.4*s],nr?J1:J2);const a=at2(P[0],P[1],.86),b=at2(P[0],P[1],1.02);tl0.call(this,g,[a,at2(a,b,.5),b],[5*s,5*s,5*s],nr?J3:J2)}
 // knife on her thigh, near leg only
 if(leg&&c===TR){const s=this.s,a=Math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0]),m=at2(P[0],P[1],.62);g.save();g.translate(m[0],m[1]);g.rotate(a-Math.PI/2);g.scale(s*this.f,s);line(g,BO2,2.2,-4.4,-1.6,4.6,-1.2);line(g,BO2,1.7,-4,3,4.2,3.2);polyK(g,'#5b3a2e',-.4,-4,3.6,-4,3.2,6,1.4,8.4,-.2,6);if(!this.kn)line(g,'#2b1b1c',2.1,1.6,-4.6,1.8,-8.4);line(g,GO,1.1,-.6,-4.2,3.8,-4.2);g.restore()}};return b};
const row=[TOP,J1,CR,TR,BO,J1,12,9.5,.12,10,0],o0=cuts[8][1];cuts[8][1]=row;const fit=costume(8,1,false);cuts[8][1]=o0;const f=fit.flat;
Object.assign(f,{glove:null,flare:4.4,len:.95,boot:true,cuff:4.4,shortLeg:null,sleeve:null,wristc:null,waist5:false,top:null,edge:false,scarf:null,scf:null,mark:null,
 // one arm wrapped from the elbow down, the other just a fingerless glove
 armd:(g,l,q)=>{if(!q){line(g,CR,4.4,2.4,0,l-2.4,0);for(const x of [4,6.4,8.8,11.2])if(x<l-2.4)line(g,CR2,.8,x,-1.7,x+1,1.7)}else line(g,BO2,4.2,l*.62,0,l-1.8,0)},
 sld:null,
 legd:(g,l)=>{for(const x of [l*.6,l*.74])line(g,GO,.8,x,-2.4,x+.5,2.4);line(g,CR2,1.5,l*.47,-2.6,l*.47,2.6)},
 deco:(g,_t,body)=>{let pn;const H=c=>{g.fillStyle=c;g.beginPath();g.moveTo(-5,1);g.lineTo(5.6,1);g.quadraticCurveTo(7.9,7,4.3,13);g.quadraticCurveTo(3.8,16,6.8,21);g.lineTo(6.6,25);g.lineTo(-6.6,25);g.quadraticCurveTo(-7.8,21,-5.4,18);g.quadraticCurveTo(-3.6,14,-4,12);g.quadraticCurveTo(-6,6,-5,1);g.fill()};g.save();g.scale(.94,1);H(SKN);g.restore();g.save();g.scale(.94,1);g.beginPath();g.rect(-14,-4,28,15.2);g.clip();H(TOP);g.restore();
  line(g,'#dc9fab',.9,-3.4,12.6,-3.8,16.4);dot(g,'#ab465d',2.9,13.6,1.2);dot(g,'#e57d91',3.3,13.2,.6);dot(g,'#ab465d',3.4,15.6,.9);
  polyK(g,TR,-4.9,17,5,17,7,21.4,6.6,25,-6.6,25,-7,21.4);line(g,'#5b3a2e',3,-5.2,18.2,0,18.8,5.4,18.2);
  polyK(g,GO,.2,16.9,3.4,16.9,3.4,20.4,.2,20.4);polyK(g,'#5b3a2e',1,17.8,2.6,17.8,2.6,19.5,1,19.5);line(g,GO,.9,-5.6,20.6,-3,23.6,1,22.4);
  // jacket, hanging open: the far side past the gap, then the near side. close to the body
  g.save();g.scale(1.17,1.06);{const K=b.jk||{a:0,b:0,l:0,m:0};pn=(q,c,...P)=>{for(let i=0;i<P.length;i+=2){const h=Math.max(0,(P[i+1]+1.5)/13.5);P[i]+=(q?K.b:K.a)*h*h;P[i+1]-=(q?K.m:K.l)*h*h}polyK(g,c,...P)};pn(1,'#3d1220',4.6,-1.4,6.2,-1,8.6,4,8.8,12,6,12.2,6.2,6);pn(1,J2,5,-1,6.2,-.4,8,4.4,8.2,11.4,6.6,11.5,6.6,6);pn(1,CR,3.6,-1.6,5.2,-1.4,7,3.8,6.7,8.8,5.5,5);
  pn(0,'#3d1220',-5.6,-1.4,1.8,-1.6,1.2,5.2,2.2,12.6,-6.2,12.4,-6.6,6);pn(0,J1,-5.2,-1,1.4,-1.4,.7,5.2,1.6,11.8,-5.7,11.6,-6.1,6);pn(0,CR,-.2,-1.6,1.9,-1.5,3.2,3.8,1.9,9.2,.6,5);}g.restore()},
 over:g=>{line(g,TOP,4.2,-3.4,-2.2,3.6,-2.2);dot(g,GO,1.4,-1.5,1.1);
}});
fit.body=[6,354,2,3,...fit.body.slice(4)];

// ---- how she moves: low, light, always leaning into it
const ft=(R,st,H,u)=>{u=((u%1)+1)%1;if(u<st){const k=u/st;return [R*(1-2*k),k>.5?4.6*(k-.5)/.5:0,k<.15?12*(1-k/.15):k>.5?-56*(k-.5)/.5:0]}const k=(u-st)/(1-st),e=sm(k);return [-R+2*R*e+(H>12?Math.sin(k*Math.PI)*7:0),H*Math.pow(Math.sin(Math.PI*Math.pow(k,.7)),.9)+4.6*Math.max(0,1-k*4),-56+k*70]};
const WK={R:14,st:.56,H:5},RN={R:27,st:.3,H:19},DS=G=>2*G.R/G.st;
LO.k_idle=t=>{const b=Math.sin(t*.05),c=Math.sin(t*.05-.8),tap=Math.max(0,Math.sin(t*.16))*(Math.sin(t*.013)>.1?1:0);return np({px:-2.4+b*.5,py:-1.6+b*.6,lean:-2+b*1.1,bend:7+b*2,tw:20+c*4,hd:4-c*1.3+Math.sin(t*.021)*1.6,aF:-16+c*2,xF:.72,aB:16-c*2,xB:.82,fx:9,fy:tap*.4,tx:tap*13,bx:-6})};
LO.k_walk=(t,ph)=>{const F=ft(WK.R,WK.st,WK.H,ph),B=ft(WK.R,WK.st,WK.H,ph+.5),c=Math.cos((ph-.05)*TAU),b=Math.cos((ph-.28)*2*TAU);return np({px:c*1.5,py:-2.2-b*1.5,lean:3+b*1.4,bend:6-b,tw:-28*c,hd:-1-b*5+c*4,aF:-5-c*20,xF:.8,aB:6+c*24,xB:.84,fx:F[0],fy:F[1],tx:F[2],bx:B[0],by:B[1],tb:B[2]})};
LO.k_run=(t,ph)=>{const F=ft(RN.R,RN.st,RN.H,ph),B=ft(RN.R,RN.st,RN.H,ph+.5),c=Math.cos((ph-.08)*TAU),b=Math.cos((ph-.15)*2*TAU);return np({px:5,py:-6.4-b*3,lean:31+b*2.6,bend:9-b*2,tw:-24*c,hd:3-b*4+c*2,aF:-58-c*10,xF:.88,aB:26+c*46,xB:.58,fx:F[0],fy:F[1],tx:F[2],bx:B[0],by:B[1],tb:B[2]})};
const RD=np({py:-10,px:-1,lean:17,bend:14,tw:-34,hd:-13,aF:-34,xF:.6,aB:74,xB:.66,fx:16,bx:-17,tb:-18,by:1.6});
LO.k_ready=t=>{const b=Math.sin(t*.13),c=Math.sin(t*.065);return np({px:c*1.4,py:-10+b*.8,lean:17+b*.6,hd:-13+c*1.2,aF:-34+b*2.5,aB:74-b*3},RD)};
const clip=(...K)=>{let p=RD;return K.map(([f,o,e])=>[f,p=np(o,p),e])};
CP.k_cut1=clip([0,{},'l'],[3,{px:-5,py:-12,lean:4,tw:-70,aF:-108,xF:.8,aB:60},'o'],[6,{px:15,py:-13,lean:36,bend:16,tw:66,hd:-24,aF:96,xF:1,aB:-62,xB:.7,fx:31,bx:-15,tb:-46,by:3.6},'l'],[11,{px:17,lean:39,aF:70,tw:74},'o'],[15,{px:9,lean:26,tw:40},'io']);
CP.k_cut2=clip([0,{px:9,lean:30,tw:52,aF:40,xF:.6,aB:-40,fx:24},'l'],[3,{py:-16,lean:38,tw:74,aF:-14,xF:.7},'o'],[6,{px:12,py:-1,lean:-9,bend:-12,tw:-30,hd:8,aF:152,xF:1,aB:-70,xB:.86,fx:20,bx:-20,tb:-40},'l'],[12,{lean:-14,aF:168},'o'],[16,{lean:4,py:-7},'io']);
CP.k_cut3=clip([0,{lean:6,aF:150,tw:-20,fx:16},'l'],[5,{px:-9,py:-17,lean:-6,bend:20,tw:-86,hd:4,aF:-70,xF:.5,aB:96,xB:.9,fx:10,bx:-24},'o'],[8,{px:24,py:-13,lean:52,bend:7,tw:60,hd:-44,aF:88,xF:1.04,aB:-94,xB:1,fx:44,bx:-32,tb:-54,by:4.2},'l'],[20,{px:27,lean:55},'o'],[36,{...RD},'io']);
const b=fem(new P5Rig.Body(1.12));b.wearCostume(fit);b.scarf=null;b.hr=0;b.hv=0;{const fc=f.face;f.face=g=>{g.save();g.rotate(b.hr);fc(g);g.restore()}}b.jk={a:0,b:0,l:0,m:0,va:0,vb:0,vl:0,vm:0};
let sway={x:0,y:0};
// jacket hems, head and triangle all hang off springs
function kTick(n,wind=-.5){if(b.s!==1.12){SC5.unplay&&SC5.unplay();}b.play(n);b.update(0,0,1,{floor:0,wind});const J=b.jk,N=b.j.aF[0],ax=N[0]-sway.x,ay=N[1]-sway.y,ac=clamp(ax-(J.ox||0),-9,9),bc=clamp(ay-(J.oy||0),-9,9);J.ox=ax;J.oy=ay;sway={x:N[0],y:N[1]};const tg=wind*3-b.cur.lean*.09;
 for(const [q,w,st,dm,d] of [['a','va',.1,.86,1],['b','vb',.075,.88,1.25]]){J[w]+=((tg*d-J[q])*st)-ac*.75*d-clamp(b.cur.tw-(J.tw||0),-30,30)*.022*d;J[w]*=dm;J[q]=clamp(J[q]+J[w],-13,10)}
 for(const [q,w,d] of [['l','vl',1],['m','vm',1.3]]){J[w]+=(-wind*1.1*d-J[q])*.12+bc*.55*d;J[w]*=.84;J[q]=clamp(J[q]+J[w],-2.5,8)}J.tw=b.cur.tw;b.hv+=((b.cur.hd*.7+b.cur.lean*.5)*Math.PI/180-b.hr)*.16;b.hv*=.8;b.hr=clamp(b.hr+b.hv,-.6,.7)}
function kDraw(g,x,y,z,rim='#ffd9e6'){if(!b.j)return;g.save();g.translate(x,y);g.scale(z,z);b.draw(g,{rim,rd:1.1,color:'#ffd1dc',back:'#dc9fab'});g.restore()}
function triDraw(g,x,y,z,t,al=1){if(!b.j)return;const N=b.j.aF[0],X=x+(-27+Math.sin(t*.023)*1.5)*z,Y=y+(-75+Math.sin(t*.045)*3)*z,nx=x+(N[0]-3)*z,ny=y+(N[1]+2)*z;g.save();g.globalAlpha=al;g.lineCap=g.lineJoin='round';g.strokeStyle='rgba(255,70,95,.8)';g.lineWidth=.5*z;g.beginPath();g.moveTo(X,Y+3*z);g.bezierCurveTo(X+2*z,Y+15*z,nx-13*z,ny+8*z,nx,ny);g.stroke();g.translate(X,Y);g.rotate(Math.sin(t*.03)*.22);for(const [w,c] of [[2.5,RED],[1,'#ffb3bf']]){g.strokeStyle=c;g.lineWidth=w*z;g.beginPath();for(let i=0;i<3;i++){const a=-Math.PI/2+i*TAU/3;g.lineTo(Math.cos(a)*5*z,Math.sin(a)*5*z)}g.closePath();g.stroke()}g.restore();X5(X,Y,24*z,RED,.55*al)}
const X5=(x,y,r,c,a)=>X.add(x,y,r,c,a);

// ---- where she lives: the inside of a skull, with a town built along the teeth
let PT=null;
function paint5(){if(PT)return PT;const mk=P5FX.mk,mix=A.mix,H1=(i,k)=>H0(i,k,77),bk=mk(W,H),g=bk.getContext('2d');g.lineCap=g.lineJoin='round';
 let q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#4d4f7c');q.addColorStop(.55,'#3a3866');q.addColorStop(1,'#191735');g.fillStyle=q;g.fillRect(0,0,W,H);
 for(let i=0;i<620;i++){const x=H1(i,1)*W,y=H1(i,2)*H*.86,d=Math.hypot(x-W/2,(y-250)*1.25)/700;A.dab(g,x,y,90+H1(i,3)*150,18+H1(i,4)*30,Math.atan2(y-250,x-W/2)+1.57+(H1(i,5)-.5)*.5,mix('#8b8bb4','#232145',clamp(d+(H1(i,6)-.5)*.35,0,1)),.55,i)}
 // sutures where the plates of it meet
 g.strokeStyle='rgba(24,20,52,.7)';g.lineWidth=5;for(const [x,y,k] of [[640,0,1],[210,96,1],[1086,70,-1]]){g.beginPath();let X=x,Y=y;g.moveTo(X,Y);for(let i=0;i<13;i++){X+=(i%2?17:-13)*k;Y+=11+H1(i,8+x)*9;g.lineTo(X,Y)}g.stroke()}
 const eye=(x,y,rx,ry,r)=>{g.save();g.translate(x,y);g.rotate(r);for(const [e,c] of [[34,'#2a2850'],[22,'#a6a5c6'],[8,'#5d5c88']]){g.fillStyle=c;g.beginPath();g.ellipse(0,e===34?8:0,rx+e,ry+e,0,0,TAU);g.fill()}const m=g.createRadialGradient(0,-ry*.2,6,0,0,rx*1.1);m.addColorStop(0,'#f6f9ff');m.addColorStop(.6,'#c3d6fb');m.addColorStop(1,'#8fabdf');g.fillStyle=m;g.beginPath();g.ellipse(0,0,rx,ry,0,0,TAU);g.fill();g.restore()};
 eye(454,208,132,94,.16);eye(842,208,132,94,-.16);
 poly(g,[[648,318],[700,430],[668,446],[648,412],[628,446],[596,430]],'#1c1a3a');
 for(const x of [454,842]){const m=g.createLinearGradient(0,220,0,660);m.addColorStop(0,'rgba(200,218,255,.34)');m.addColorStop(1,'rgba(200,218,255,0)');g.fillStyle=m;g.beginPath();g.moveTo(x-104,230);g.lineTo(x+104,230);g.lineTo(x+236,680);g.lineTo(x-150,680);g.fill()}
 // spine, coming up behind the town
 for(let i=0;i<9;i++){const y=690-i*50,w=92-i*5,x=1128+Math.sin(i*.5)*13;for(const [e,c] of [[5,'#17152f'],[0,i%2?'#6f6d97':'#615f8a']]){g.fillStyle=c;g.beginPath();g.moveTo(x-w-e,y-8);g.quadraticCurveTo(x-w*.5,y-36-e,x,y-32-e);g.quadraticCurveTo(x+w*.5,y-36-e,x+w+e,y-8);g.quadraticCurveTo(x+w*.5,y+14+e,x,y+11+e);g.quadraticCurveTo(x-w*.5,y+14+e,x-w-e,y-8);g.fill()}}
 // nerves, still a little red
 for(const [x,y,x2,y2] of [[560,420,520,560],[742,424,772,540],[300,396,262,520]]){for(const [w,c] of [[10,'#231a38'],[5,'#8c3c55']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+18,(y+y2)/2,x2,y2);g.stroke()}}
 const tn=mk(W,H),h=tn.getContext('2d'),wi=mk(W,H),l=wi.getContext('2d');
 const rowH=(y0,n,s,c,seed)=>{for(let i=0;i<n;i++){const x=-30+i*(W+60)/n+H1(i,seed)*18,w=(62+H1(i,seed+1)*44)*s,hh=(66+H1(i,seed+2)*108)*s,y=y0+H1(i,seed+3)*14;h.fillStyle=c;h.fillRect(x,y-hh,w,hh+300);h.beginPath();h.moveTo(x-11,y-hh+1);h.lineTo(x+w*.5,y-hh-38*s);h.lineTo(x+w+11,y-hh+1);h.fill();if(H1(i,seed+4)>.6)h.fillRect(x+w*.68,y-hh-40*s,9*s,38*s);for(let k=0;k<6;k++)if(H1(i*7+k,seed+5)<.52){l.fillStyle=['#ffd792','#ffb868','#fff0cc'][k%3];l.fillRect(x+w*(.2+.36*(k%2)),y-hh+20*s+(k>>1)*35*s,12*s,17*s)}}};
 rowH(588,15,.8,'#2b2a56',20);
 for(let i=0;i<17;i++){const x=-26+i*80,e=Math.sin(i/16*Math.PI),t=60+e*46;for(const [d,c] of [[5,'#15132c'],[0,i%2?'#8e8cab':'#807e9f']]){h.fillStyle=c;h.beginPath();h.moveTo(x-d,H);h.lineTo(x+4-d,690-t*.5);h.quadraticCurveTo(x+10,672-t-d,x+37,672-t-d);h.quadraticCurveTo(x+64,672-t-d,x+70+d,690-t*.5);h.lineTo(x+74+d,H);h.fill()}}
 rowH(694,12,.95,'#1a1838',40);
 // the ledge she stands on, joined to the edge of the picture so it never floats
 const lg=mk(W,H),o=lg.getContext('2d');const P=[[760,740],[738,676],[764,634],[748,600],[782,574]];for(let i=1;i<=12;i++)P.push([782+i*46,566+(i%2)*3]);P.push([1340,740]);o.lineJoin='round';o.strokeStyle='#0c0a1c';o.lineWidth=9;o.beginPath();P.forEach((p,i)=>i?o.lineTo(...p):o.moveTo(...p));o.closePath();o.stroke();poly(o,P,'#35324f');o.globalCompositeOperation='source-atop';for(let i=0;i<150;i++){const y=560+Math.pow(H1(i,60),1.5)*200;A.dab(o,740+H1(i,61)*620,y,60+H1(i,62)*80,13+H1(i,63)*14,(H1(i,64)-.5)*.6,mix('#b3aebf','#1c1a30',clamp((y-560)/110,0,1)),.75,i)}for(let i=0;i<36;i++)A.dab(o,776+i*17,568,42,7,(H1(i,65)-.5)*.2,'#d9d2d6',.9,i);
 return PT={bk,tn,wi,lg}}
// z: zoom, (cx,cy): what it looks at, lit: how many windows are on, hole: 0..1 the side of the skull blown in
function place5(g,t,z=1,cx=W/2,cy=H/2,lit=1,hole=0,ledge=1){const p=paint5(),lay=(im,k)=>{const q=1+(z-1)*k,X=W/2+(cx-W/2)*k,Y=H/2+(cy-H/2)*k;g.drawImage(im,W/2-X*q,H/2-Y*q,W*q,H*q)};
 lay(p.bk,.7);if(hole>0){const q=1+(z-1)*.7,X=W/2+(cx-W/2)*.7,Y=H/2+(cy-H/2)*.7,hx=W/2+(1010-X)*q,hy=H/2+(286-Y)*q,r=190*q*Math.min(1,hole*1.6);const J=(e,s)=>{const P=[];for(let i=0;i<22;i++){const a=i/22*TAU,k=r*(.8+.42*H0(i,s,9))+e;P.push([hx+Math.cos(a)*k*1.12,hy+Math.sin(a)*k])}return P};poly(g,J(16,3),'#15122b');poly(g,J(0,3),'#ff9a4a');const m=g.createRadialGradient(hx,hy,8,hx,hy,r*1.2);m.addColorStop(0,'#fff3d0');m.addColorStop(.5,'#ff8a3c');m.addColorStop(1,'#a3281c');g.save();g.beginPath();J(-2,3).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.clip();g.fillStyle=m;g.fillRect(hx-r*2,hy-r*2,r*4,r*4);
   if(hole>.4)for(let i=0;i<3;i++){const X=hx+(i-1)*66*q,Y=hy+r*.8,s=(i===1?1.25:1)*q;g.fillStyle='#120a16';g.beginPath();g.moveTo(X-19*s,Y);g.lineTo(X-15*s,Y-62*s);g.quadraticCurveTo(X,Y-82*s,X+15*s,Y-62*s);g.lineTo(X+19*s,Y);g.fill();g.strokeStyle='#120a16';g.lineWidth=8*s;g.beginPath();g.arc(X,Y-90*s,15*s,0,TAU);g.stroke();g.fillStyle='#e9dfd2';g.beginPath();g.moveTo(X-17*s,Y-101*s);g.lineTo(X+17*s,Y-101*s);g.lineTo(X+12*s,Y-78*s);g.lineTo(X,Y-70*s);g.lineTo(X-12*s,Y-78*s);g.fill();g.fillStyle='#120a16';for(const d of [-6,6]){g.beginPath();g.ellipse(X+d*s,Y-91*s,3.6*s,2.4*s,d*.05,0,TAU);g.fill()}}g.restore();X5(hx,hy,r*3,'#ff7a30',.55)}
 lay(p.tn,1);if(lit>0){g.save();g.globalAlpha=lit*(.93+.07*Math.sin(t*.07));lay(p.wi,1);g.restore()}
 if(hole>0){g.save();g.globalAlpha=.34*hole;g.globalCompositeOperation='multiply';g.fillStyle='#ff8a5a';g.fillRect(0,0,W,H);g.restore()}
 if(ledge)lay(p.lg,1)}
const on5=(z,cx,cy)=>(x,y)=>[W/2+(x-cx)*z,H/2+(y-cy)*z];
const dust5=(t,c='#cfdcff',n=34)=>{for(let i=0;i<n;i++){const x=((H0(i,3,5)*W-t*(.3+H0(i,4,5)))%(W+40)+W+40)%(W+40)-20,y=H0(i,6,5)*H+Math.sin(t*.013+i)*16;X.add(x,y,2+H0(i,7,5)*4,c,.45)}};

// ---- the word. every letter is a cut that somebody has sewn shut, not very well
const LT=[[[[50,12],[26,-2],[4,14],[8,38],[44,58],[52,82],[28,102],[0,90]]],[[[54,14],[30,-2],[6,20],[1,50],[6,80],[30,102],[56,88]]],[[[0,102],[27,-2]],[[27,-2],[56,102]],[[10,64],[46,62]]],[[[3,0],[3,102]],[[3,3],[36,0],[50,22],[36,46],[4,52]],[[20,52],[54,102]]],[[[50,12],[26,-2],[4,14],[8,38],[44,58],[52,82],[28,102],[0,90]]]];
const CUT=[];LT.forEach((L,i)=>L.forEach(P=>{const o=[],n=P.length;if(n===2){for(let k=0;k<=16;k++)o.push([P[0][0]+(P[1][0]-P[0][0])*k/16,P[0][1]+(P[1][1]-P[0][1])*k/16])}else for(let s=0;s<n-1;s++){const a=P[Math.max(0,s-1)],c=P[s],d=P[s+1],e=P[Math.min(n-1,s+2)],f=(k,u)=>.5*(2*c[k]+(d[k]-a[k])*u+(2*a[k]-5*c[k]+4*d[k]-e[k])*u*u+(3*c[k]-a[k]-3*d[k]+e[k])*u*u*u);for(let k=s?1:0;k<=6;k++)o.push([f(0,k/6),f(1,k/6)])}CUT.push(o.map(p=>[p[0]+i*80,p[1]]))}));
// k: 0..CUT.length, how much of the word is there. st: 0..1, the cut going through it
const SLH=x=>80-x*.16;
function word5(g,x,y,s,k,st,t){g.save();g.translate(x,y);g.scale(s,s);g.lineCap=g.lineJoin='round';
 const pen=(P,u,e,c,dy=0)=>{const a=[],z=[],n=P.length;for(let i=0;i<n;i++){const v=i/(n-1);if(v>u+.001)break;const p=P[Math.max(0,i-1)],q=P[Math.min(n-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,tx=(q[0]-p[0])/l,ty=(q[1]-p[1])/l,h=(1.5+7.4*Math.pow(Math.abs(tx*.42+ty*.91),1.25))*Math.pow(Math.sin(Math.PI*clamp(v*.94+.03,0,1)),.42)+e;a.push([P[i][0]-ty*h,P[i][1]+tx*h+dy]);z.unshift([P[i][0]+ty*h,P[i][1]-tx*h+dy])}if(a.length>1)poly(g,[...a,...z],c)};
 const cut=clamp(st*3,0,1),off=3.4*cut,all=()=>{CUT.forEach((P,i)=>pen(P,clamp(k-i,0,1),2.6,'rgba(8,3,12,.8)',2));const G=g.createLinearGradient(0,0,0,100);G.addColorStop(0,'#fff6ee');G.addColorStop(.55,'#f6d3d2');G.addColorStop(1,'#cf6f86');CUT.forEach((P,i)=>pen(P,clamp(k-i,0,1),0,G))};
 for(const d of [-1,1]){g.save();g.beginPath();g.moveTo(-60,SLH(-60));g.lineTo(460,SLH(460));g.lineTo(460,d<0?-60:180);g.lineTo(-60,d<0?-60:180);g.closePath();g.clip();g.translate(-d*off*.9,d*off);all();g.restore()}
 if(cut>0){const x1=-34+cut*(376+68),n=26,L=[],M=[];for(let i=0;i<=n;i++){const v=i/n,X=-34+(x1+34)*v,h=(cut<1?Math.sin(Math.PI*Math.min(1,v*.98+.02))*3:Math.pow(Math.sin(Math.PI*v),.55)*3.6)*(1+.22*Math.sin(i*2.9));L.push([X,SLH(X)-h]);M.unshift([X,SLH(X)+h])}g.save();g.shadowColor=RED;g.shadowBlur=26;poly(g,[...L,...M],'#d5132f');g.restore();poly(g,[...L.map((p,i)=>[p[0],p[1]+1.1]),...M.map(p=>[p[0],p[1]-1.1])],'#ff5a70');}
 g.restore()}

// ---- the title, cut on screen the way THREADS is sewn on. any button skips it
const CUTS=26,HITS=CUTS+CUT.length*11+8,END=HITS+92;
function inStep(m){const t=++m.sci;if(t>8&&t<HITS&&(pressed('confirm')||pressed('jump')||pressed('back')||pressed('pause')))m.sci=HITS-1;kTick('k_idle',-.7);
 if(t>=CUTS&&t<HITS-8&&(t-CUTS)%11===0){snd('whip',{v:.5,r:.75+Math.random()*.2,gap:0});snd('swish',{v:.5,r:.8,gap:0})}
 if(m.sci===HITS){snd('tear',{v:1,r:.7,gap:0});snd('boom',{v:1,r:.6,gap:0});buzz(240,.9,.6)}if(t>=END){m.sci=0;m.scT=60}}
const menuWord=(t,g)=>{const q=t==null?1:clamp((t-HITS-26)/58,0,1),e=1-Math.pow(1-q,3),S2=2.1,S1=1.26,z=lerpn(S2,S1,e),st=t==null?1:clamp((t-HITS+1)/18,0,1)/3,k=t==null?99:Math.max(0,(t-CUTS)/11);word5(g,lerpn(W/2-188*S2,124,e),lerpn(H/2-50*S2,96,e),z,k,t==null?1:st,t||0)};

// ---- the shapes the triangle turns into
const HOTP='#ffb3bf',BLK='#0b0508',INK6='#12080e';
const F5=(g,k,P)=>{g.fillStyle=k;g.beginPath();P.forEach((p,i)=>i?(p.length>2?g.quadraticCurveTo(...p):g.lineTo(...p)):g.moveTo(...p));g.closePath();g.fill()},K5=(g,k,w,P,c)=>{g.strokeStyle=k;g.lineWidth=w;g.beginPath();P.forEach((p,i)=>i?(p.length>2?g.quadraticCurveTo(...p):g.lineTo(...p)):g.moveTo(...p));if(c)g.closePath();g.stroke()};
const T5r=(x,y,r,a=0)=>[0,1,2].map(i=>{const t=a-Math.PI/2+i*TAU/3;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
// painted once, glow and all, then stamped. (0,0) is the hand and +x is away from it
const WSH={sword:[[-24,-14,84,14],g=>{const B=[[2,-7.6],[10,-6.6],[58,-7.7],[72,0],[58,5.6],[50,5.6],[48.6,7.7],[45.8,5.6],[31,5.8],[29.4,8.2],[26.4,6],[10,6.6],[2,7.6],[5,0]];g.shadowColor=RED;g.shadowBlur=22;K5(g,INK6,3.4,B,1);g.shadowBlur=0;K5(g,INK6,3.6,[[-16,0],[4,0]]);K5(g,'#2a0f1a',2.2,[[-16,0],[4,0]]);K5(g,'#ff4a62',.7,[[-15.6,-.5],[3,-.5]]);const q=g.createLinearGradient(0,-8,0,8);q.addColorStop(0,'#5a1a2b');q.addColorStop(.5,'#1a0a11');q.addColorStop(1,'#481524');F5(g,q,B);F5(g,'#060207',[[17,-2.3],[55,-2.7],[62.5,0],[55,1.9],[17,2.3]]);for(const P of [[[10,-6.6],[58,-7.7],[72,0],[58,5.6],[50.2,5.6]],[[45.6,5.6],[31.2,5.8]],[[26.2,6],[10,6.6]],[[2,-7.6],[5,0],[2,7.6]]]){K5(g,RED,2,P);K5(g,HOTP,.75,P)}for(const [t,w] of [[T5r(12,0,3.8,Math.PI/2),1],[T5r(-18,0,2.2,-Math.PI/2),.8]]){K5(g,INK6,w*2.4,t,1);K5(g,RED,w,t,1);K5(g,HOTP,w*.4,t,1)}}],
 scythe:[[-40,-14,78,62],g=>{const B=[[62,-6],[75,20,58,54],[61,24,51,4]];g.shadowColor=RED;g.shadowBlur=20;K5(g,INK6,3,B,1);g.shadowBlur=0;K5(g,INK6,3.4,[[-34,0],[60,0]]);K5(g,'#2a0f1a',2,[[-34,0],[60,0]]);K5(g,'#ff4a62',.8,[[-33,-.5],[56,-.5]]);const q=g.createLinearGradient(52,0,72,10);q.addColorStop(0,'#16080e');q.addColorStop(1,'#5a1a2b');F5(g,q,B);K5(g,RED,2.1,[[51,4],[61,24,58,54]]);K5(g,HOTP,.8,[[51,4],[61,24,58,54]]);K5(g,'#e02a47',1,[[62,-6],[75,20,58,54]]);const t=T5r(59,-.6,2.7,Math.PI);K5(g,INK6,2.2,t,1);K5(g,RED,.95,t,1);K5(g,HOTP,.38,t,1)}],
 bow:[[-18,-50,10,50],g=>{g.shadowColor=RED;g.shadowBlur=18;for(const d of [-1,1]){const B=[[1.8,0],[2.6,d*12.6,.4,d*23],[-2.5,d*35.3,-10.8,d*41.8],[-5.4,d*33.8,-3.4,d*22.3],[-1.6,d*12,-1.4,0]];K5(g,INK6,2.6,B,1);g.shadowBlur=0;F5(g,'#2a0e18',B);const E=B.slice(0,3);K5(g,RED,1.8,E);K5(g,HOTP,.7,E);g.shadowBlur=18}g.shadowBlur=0;const t=T5r(.6,0,3,Math.PI/2);K5(g,INK6,2.2,t,1);K5(g,RED,.95,t,1);K5(g,HOTP,.38,t,1)}],
 daggers:[[-12,-8,28,8],g=>{const B=[[2.5,-2.3],[13,-2.6],[21.5,.7],[13,2.2],[2.5,2]];g.shadowColor=RED;g.shadowBlur=16;K5(g,INK6,2.6,B,1);g.shadowBlur=0;K5(g,INK6,3,[[-6,0],[3,0]]);K5(g,'#2a0f1a',1.8,[[-6,0],[3,0]]);F5(g,'#1c0a12',B);const E=[[3,-2.3],[13,-2.6],[21.5,.7],[13,2.2]];K5(g,RED,1.7,E);K5(g,HOTP,.65,E);const t=T5r(4,0,2,Math.PI/2);K5(g,INK6,1.6,t,1);K5(g,RED,.75,t,1)}]};
const WSP={},wsp=k=>{if(WSP[k])return WSP[k];const [q,fn]=WSH[k],c=P5FX.mk((q[2]-q[0])*6,(q[3]-q[1])*6),g=c.getContext('2d');g.setTransform(6,0,0,6,-q[0]*6,-q[1]*6);g.lineCap=g.lineJoin='round';fn(g);return WSP[k]={c,q}},wputK=(g,k)=>{const {c,q}=wsp(k);g.drawImage(c,q[0],q[1],q[2]-q[0],q[3]-q[1])};
SC5.kit={b,fit,RD,T5r,K5,F5,wput:wputK,triDraw,RED,HOTP,BLK};
// ---- its menu
const open5=(m,intro)=>{SC5.on=true;m.page='';m.sel=0;m.out=0;m.scT=0;m.say=0;m.t=400;m.sci=intro?1:0;m.scF=!intro;document.title='Stick Story 2: Scars';try{MU.stop()}catch(e){}paint5()},shut5=m=>{SC5.on=false;m.page='';m.sel=0;m.t=400;m.out=0;document.title='Stick Story 2: Threads';try{MU.stop()}catch(e){}};
const go5=(m,f)=>{m.out=1;m.go=()=>{m.out=0;f()}};
const list5=m=>[['Story',()=>fadeTo(()=>SC5.story())],['Test weapons',()=>fadeTo(()=>SC5.play())],['Threads as Kira',()=>fadeTo(()=>{shut5(m);KI5.face();M5=null;start(null)})],['Settings',()=>{m.page='opt';m.osel=0;m.pg2=''}],['Back to Threads',()=>go5(m,()=>shut5(m))],...(window.stickApp?[['Quit',()=>{saveGame();fadeTo(()=>stickApp.quit())}]]:[])];
SC5.open=open5;SC5.town=paint5;
{const m0=mitems;mitems=()=>{if(SC5.on&&M5)return list5(M5).filter(q=>q[0]!=='Threads as Kira'||G.save.p5W2&&slot5()<=3);const L=m0();if(G.save.set.scars&&M5){const i=L.findIndex(q=>q[0]==='Settings');L.splice(i<0?L.length:i,0,['Scars',()=>{const m=M5;go5(m,()=>open5(m,1))}])}return L}}
{const o0=menuOpen;menuOpen=function(...a){SC5.on=false;document.title='Stick Story 2: Threads';return o0.apply(this,a)};
 const s0=menuStep;let tap=0,tapT=0;menuStep=function(){const m=M5;if(!SC5.on){if(m&&!m.page&&!m.out&&m.t>330&&!G.save.set.scars){if(tapT>0&&--tapT===0)tap=0;if(pressed('heal')||pressed('tool')){tap++;tapT=70;snd('swish',{v:.4,r:.8+tap*.12,gap:0});if(tap>=5){tap=0;SC5.find(m)}}}return s0.apply(this,arguments)}if(m.sci){m.t=400;inStep(m);music();return}m.scT=(m.scT||0)+1;kTick('k_idle',-.6-.3*Math.sin(m.scT*.02));if(!m.out&&!m.page&&pressed('back')){sfx('blip');go5(m,()=>shut5(m));return}return s0.apply(this,arguments)};
 const d0=menuDraw;menuDraw=function(){const m=M5;if(!SC5.on){d0.apply(this,arguments);if(m&&m.scAt!=null&&!m.page){const a=m.t-m.scAt;if(a<100){const e=m.t<330;X5(e?W/2:200,e?H/2:160,360,RED,Math.sin(a/100*Math.PI)*.4)}}return}
  const g=ctx,t=m.scT||0,I=m.sci||0,sh=I?clamp((I-HITS-14)/60,0,1):1;g.fillStyle='#06040c';g.fillRect(0,0,W,H);if(I&&sh<=0){menuWord(I,g);const a=clamp((I-4)/20,0,1)*clamp((HITS-I)/12,0,1);if(a>0){g.globalAlpha=a;text('Stick Story 2',W/2,H/2-170,24,'#d8bcc2','center',SF,'italic 500');g.globalAlpha=1}if(I>=HITS&&I<HITS+9){g.fillStyle=`rgba(255,225,230,${(HITS+9-I)/11})`;g.fillRect(0,0,W,H)}return}const z=1.05+.012*Math.sin(t*.006),cx=W/2+Math.sin(t*.004)*9,cy=H/2+4;g.fillStyle='#06040c';g.fillRect(0,0,W,H);place5(g,t,z,cx,cy);const [kx,ky]=on5(z,cx,cy)(980,569);
  g.fillStyle='rgba(4,2,12,.45)';g.beginPath();g.ellipse(kx,ky+3,74,9,0,0,TAU);g.fill();triDraw(g,kx,ky,2.9,t);kDraw(g,kx,ky,2.9,'#dbe6ff');dust5(t);X5(842,208,330,'#bcd2ff',.2);X.vignette('5,3,14',.74);
  const k=g.createLinearGradient(0,0,800,0);k.addColorStop(0,'rgba(7,3,14,.95)');k.addColorStop(.62,'rgba(7,3,14,.84)');k.addColorStop(1,'rgba(7,3,14,0)');g.fillStyle=k;g.fillRect(0,0,800,H);
  if(m.page==='opt')optDraw(m);else{if(I&&sh<1){g.fillStyle=`rgba(6,4,12,${1-sh})`;g.fillRect(0,0,W,H)}menuWord(I||null,g);if(I)return;text('Stick Story 2',122,66,27,'#e8c9cf','left',SF,'italic 600');text('The ink is gone. What it did isn’t.',122,268,21,'#f0dfcb','left',SF,'italic 500');
   const L=mitems();L.forEach((q,i)=>{const on=m.sel===i,y=338+i*46;text(q[0],122+(on?8:0),y,29,on?'#fff':'#bfb1c4','left',SF,on?'700':'500');if(on){g.font=`700 29px ${SF}`;under(122,y+20,g.measureText(q[0]).width+14)}});if(m.say&&m.t-m.say<200){g.globalAlpha=clamp((200-(m.t-m.say))/30,0,1);text('Chapter 1 is still being made',232,339,20,'#ff9fae','left',SF,'italic 600');g.globalAlpha=1}hint(['@up','@down','choose','@confirm','select'],122,H-46,'left')}
  const f=Math.max(m.scF?clamp(1-t/28,0,1):0,m.out?clamp(m.out/30,0,1):0);if(f>0){g.fillStyle=`rgba(4,3,8,${f})`;g.fillRect(0,0,W,H)}};
 const u0=music;music=function(){if(SC5.on&&G.state==='p5m'&&M5){const mv=G.save.set.music==null?1:G.save.set.music,q=M5.sci||0,c=AU.c;if(!c||c.state!=='running'||!AU.m)return;song(q&&q<HITS?null:'skirmish',.62*mv,1);return}return u0.apply(this,arguments)}}
}
