(()=>{const {costume,cuts,line,dot,polyK}=window.__K,INK='#150f1e',np=P5Rig.np,LO=P5Rig.LOOP,CP=P5Rig.CLIP,sm=t=>t*t*(3-2*t);
const J1='#7c2b3d',J2='#571a2a',J3='#a5475a',CR='#e6d5ba',CR2='#b9a487',TOP='#1b1721',TR='#2d2a39',TR2='#454058',BO='#33222a',BO2='#1d1319',GO='#d0a558',SKN='#ffd1dc';
const proto=P5Rig.Body.prototype,tl0=proto.tl,at2=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],fem=b=>{b.tl=function(g,P,w,c){const leg=w[0]>8*this.s;
 // the knife is part of her fist: drawn just before the near arm, so the arm and hand cover it and nothing else does
 if(!leg&&this.kn&&Math.hypot(P[0][0]-this.j.aF[0][0],P[0][1]-this.j.aF[0][1])<2.5*this.s&&P.length===3&&c==='#ffd1dc'&&Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1])>7*this.s){const s=this.s,a=Math.atan2(P[2][1]-P[1][1],P[2][0]-P[1][0]);g.save();g.translate(P[2][0],P[2][1]);g.rotate(a+(this.kn===2?.06:1.75)*this.f);g.scale(s,s*this.f);polyK(g,'#dfe7f2',2,-1.7,12,-1.7,17,.9,12,2,2,2);polyK(g,'#8f9db3',2,.5,14.6,.5,12,2,2,2);line(g,GO,1.5,3,-2.7,3,2.9);polyK(g,'#4a2c26',-6,-1.6,2.6,-1.6,2.6,1.8,-6,1.8);dot(g,GO,-6,.1,1.2);g.restore()}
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
// she glances behind her, then up, then settles
const LK=t=>{const u=t%150,K=[[0,4],[16,4],[26,-19],[48,-17],[58,15],[78,12],[90,4],[150,4]];for(let i=1;i<K.length;i++)if(u<=K[i][0]){const q=(u-K[i-1][0])/(K[i][0]-K[i-1][0]);return K[i-1][1]+(K[i][1]-K[i-1][1])*sm(q)}return 4};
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
const W=1280,H=720,c=document.createElement('canvas');c.width=W;c.height=H;const k=c.getContext('2d'),Z=5,GY=590;k.lineCap=k.lineJoin='round';
let sd=3;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+R()*(b-a);
const far=Array.from({length:40},(_,i)=>[i*34+rr(-9,9),rr(50,120),rr(12,26)]),near=Array.from({length:40},(_,i)=>[i*52+rr(-14,14),rr(18,60),rr(12,30)]);
let x=0,ph=0,v=0,T={x:-24,y:-70,vx:0,vy:0},px=0,py0=0,trail=[],out=[],lab='';
const seq=[['k_idle',84,0,'Idle'],['k_walk',116,2.5,'Walk'],['k_run',112,9.4,'Run'],['k_ready',46,0,'Ready'],['k_cut1',15,1.2,'Knife combo'],['k_cut2',16,.7,'Knife combo'],['k_cut3',38,2.2,'Knife combo'],['k_ready',50,0,'Ready']];
for(const [n,len,sp,l] of seq){b.play(n,true);for(let i=0;i<len;i++){const cut=/cut/.test(n);b.kn=l==='Idle'||l==='Walk'?0:cut?2:1;v+=((cut&&i>13?0:sp)-v)*(sp>v?.13:.17);x+=v;const G=n==='k_run'?RN:WK;ph+=v/(DS(G)*1.12);
 b.update(x,0,1,{floor:0,wind:-v*.1,ph});b.blend=Math.min(b.blend,cut?3:9);
 // jacket: two hems on springs, dragged by speed, thrown by turns and bounces
 const J=b.jk,n0=b.j.aF[0],ax=(n0[0]-px)-v,ay=n0[1]-py0,ac=ax-(J.ox||0),bc=ay-(J.oy||0);J.ox=ax;J.oy=ay;px=n0[0];py0=n0[1];const tg=-Math.min(9,v*.95)-b.cur.lean*.09;
 for(const [q,w,st,dm,d] of [['a','va',.1,.86,1],['b','vb',.075,.88,1.25]]){J[w]+=((tg*d-J[q])*st)-ac*.75*d-(b.cur.tw-(J.tw||0))*.022*d;J[w]*=dm;J[q]=clamp(J[q]+J[w],-13,10)}
 for(const [q,w,d] of [['l','vl',1],['m','vm',1.3]]){J[w]+=(Math.min(4.5,v*.42)*d-J[q])*.12+bc*.55*d;J[w]*=.84;J[q]=clamp(J[q]+J[w],-2.5,8)}J.tw=b.cur.tw;b.hv+=((b.cur.hd*.7+b.cur.lean*.62)*Math.PI/180-b.hr)*.16-(ac*.018-bc*.012)*(n==='k_ready'?.25:1);b.hv*=.8;b.hr=clamp(b.hr+b.hv,-.6,.7);
 // the triangle trails after her
 const tx=x-25-v*.35,ty=-74+Math.sin(b.clock*.07)*3;T.vx+=(tx-T.x)*.03;T.vy+=(ty-T.y)*.03;T.vx*=.84;T.vy*=.84;T.x+=T.vx+v*.9;T.y+=T.vy;if(b.clock===1)T.x=tx;if(T.x>x-18)T.x=x-18;
 const h=b.j.aF[2],e=b.j.aF[1],an=Math.atan2(h[1]-e[1],h[0]-e[0]),tip=[h[0]+Math.cos(an-(cut?0:2.5))*15,h[1]+Math.sin(an-(cut?0:2.5))*15];if(cut&&i>2&&i<11)trail.push([tip[0],tip[1],h[0]+Math.cos(an)*5,h[1]+Math.sin(an)*5,9]);for(const q of trail)q[4]--;trail=trail.filter(q=>q[4]>0);
 if(b.clock%2)continue;
 const cam=x+(cut||n==='k_ready'?8:14),X=q=>(q-cam)*Z+W/2-40;let g0=k.createLinearGradient(0,0,0,H);g0.addColorStop(0,'#211833');g0.addColorStop(1,'#5a3f63');k.setTransform(1,0,0,1,0,0);k.fillStyle=g0;k.fillRect(0,0,W,H);
 for(const [L5,m,col,wrap] of [[far,.25,'#35274a',1360],[near,.6,'#291c3a',2080]]){k.fillStyle=col;for(const [a,h5,w] of L5){let q=((a*Z*.9-cam*Z*m)%(wrap*1.2)+wrap*1.2)%(wrap*1.2)-200;k.beginPath();k.moveTo(q,GY+4);k.lineTo(q+w*1.2,GY-h5*3);k.lineTo(q+w*3,GY-h5*2.5);k.lineTo(q+w*4,GY+4);k.fill()}}
 k.fillStyle='#1b1228';k.fillRect(0,GY,W,H-GY);k.fillStyle='#a77a9c';k.fillRect(0,GY,W,5);k.fillStyle='#3a2a4a';for(let q=Math.floor((cam-160)/26)*26;q<cam+160;q+=26){k.fillRect(X(q),GY+20,60,5);k.fillRect(X(q+13),GY+56,40,5)}
 const sX=X(T.x),sY=GY+T.y*Z*.98,nk=[X(n0[0]-3),GY+(n0[1]+2)*Z];k.save();k.shadowColor='#ff2743';k.shadowBlur=14;k.strokeStyle='rgba(255,70,95,.8)';k.lineWidth=2.4;k.beginPath();k.moveTo(sX+3,sY+13);k.bezierCurveTo(sX+8,sY+64,nk[0]-60,nk[1]+34,nk[0],nk[1]);k.stroke();k.translate(sX,sY);k.rotate(Math.sin(b.clock*.04)*.22+v*.05);k.shadowBlur=30;for(const [w,q] of [[12,'#ff2743'],[4.8,'#ff8794']]){k.strokeStyle=q;k.lineWidth=w;k.beginPath();for(let z=0;z<3;z++){const t=-Math.PI/2+z*TAU/3;k.lineTo(Math.cos(t)*23,Math.sin(t)*23)}k.closePath();k.stroke();k.shadowBlur=0}k.restore();
 k.save();k.setTransform(Z,0,0,Z,W/2-40-cam*Z,GY);k.fillStyle='rgba(10,4,16,.4)';k.beginPath();k.ellipse(x+2,1,24,2.6,0,0,TAU);k.fill();
 const kn=()=>{k.save();k.translate(h[0],h[1]);k.rotate(cut?an:an+Math.PI-.62);for(const [e5,q] of [[1.1,INK],[0,'#dfe7f2']]){k.fillStyle=q;k.beginPath();k.moveTo(2,-1.5-e5);k.lineTo(11+e5,-1.5-e5);k.lineTo(16+e5*1.6,.8);k.lineTo(11,1.8+e5);k.lineTo(2,1.8+e5);k.fill()}k.fillStyle='#8f9db3';k.fillRect(3,.3,9.5,1.3);k.fillStyle=INK;k.fillRect(-4.6,-2.3,7.6,4.8);k.fillStyle='#5b3a2e';k.fillRect(-3.8,-1.4,6,3);k.restore()};
 b.draw(k,{rim:'#ffd9e6',rd:1.1,color:'#ffd1dc',back:'#dc9fab'});
 const s0=n==='k_cut3'?8:4;if(cut&&i>=s0&&i<s0+8){const u=(i-s0)/7,sx5=b.j.aF[0][0],sy5=b.j.aF[0][1]+3,o=1-u*u;if(n==='k_cut3'){if(i>=7||1){const L5=30+u*62;for(const [w,q] of [[9,'rgba(255,70,95,.55)'],[5,'rgba(255,240,244,.95)']]){k.globalAlpha=o;k.fillStyle=q;k.beginPath();k.moveTo(h[0]-26,h[1]);k.quadraticCurveTo(h[0]+12,h[1]-w,h[0]+L5,h[1]+1);k.quadraticCurveTo(h[0]+12,h[1]+w,h[0]-26,h[1]);k.fill()}}}
  else{const up=n==='k_cut2',A0=up?1.15:-1.75,A1=up?-1.55:.95,e1=A0+(A1-A0)*Math.min(1,u*1.9),e0=A0+(A1-A0)*Math.max(0,u*1.5-.5);for(const [r5,w,q] of [[45,15,'rgba(255,70,95,.55)'],[44,9,'rgba(255,240,244,.95)']]){k.globalAlpha=o;k.fillStyle=q;k.beginPath();const N=18;for(let z=0;z<=N;z++){const t=e0+(e1-e0)*z/N;k.lineTo(sx5+Math.cos(t)*r5*1.12,sy5+Math.sin(t)*r5)}for(let z=N;z>=0;z--){const m=z/N,t=e0+(e1-e0)*m,R5=r5-w*Math.sin(Math.PI*Math.min(1,m*.86+.02));k.lineTo(sx5+Math.cos(t)*R5*1.12,sy5+Math.sin(t)*R5)}k.fill()}}k.globalAlpha=1}
 k.restore();k.fillStyle='#fff3dc';k.font='600 38px Georgia';k.fillText(l,50,72);out.push(c.toDataURL('image/jpeg',.9))}}
return out})()