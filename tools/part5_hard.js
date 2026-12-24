// ================= five rooms nobody was meant to open =================
// ---- what he gets for all of it: a coat that is one line. slim, black, and shut with a single seam
{const F=P5Rig.FITS,{pend}=P5Rig,INK='#07060d',P=(g,c,p)=>P5(g,c,p),S=(g,c,w,p)=>L5(g,c,w,p),
 // a tail like a blade, off the hip
 tail=(g,key,x,y,l,w,o,c,hi)=>{const p=pend(key,x,y,l,5,o),A=[],B=[];for(let i=0;i<5;i++){const q=p[Math.min(4,i+1)],r=p[Math.max(0,i-1)],dx=q[0]-r[0],dy=q[1]-r[1],m=Math.hypot(dx,dy)||1,k=w*[1,1.08,.86,.5,0][i];A.push([p[i][0]-dy/m*k,p[i][1]+dx/m*k]);B.unshift([p[i][0]+dy/m*k,p[i][1]-dx/m*k])}const a=A.map(q=>q),out=(e)=>[...A.map((q,i)=>[q[0]-e*(i<4?1:0),q[1]+(i===4?e*1.6:0)]),...B.map((q,i)=>[q[0]+e*(i>0?1:0),q[1]+(i===0?e*1.6:0)])];P(g,INK,out(1.1));P(g,c,[...A,...B]);S(g,hi,.9,B.slice(1).reverse().map((q,i)=>[q[0]-.7,q[1]]))},
 mk=(id,name,how,L0,L1,red,up)=>{F[id]={name,how,shirt:'#12131d',cols:F.raincoat.cols,body:[0,360,25,8.6,5,.9],
  flat:{coat:'#1b1d2b',shade:'#0e0f18',inner:red,trim:'#1b1d2b',sleeve:'#1b1d2b',arm:.98,cuff:7.6,leg:'#12131d',len:.98,flare:6.2,shoe:'#0e0f18',boot:1,sole:L0,shirt:'#12131d',glove:'#0e0f18',wristc:L0,scarf:up?[L0,L1,'#fff']:['#c4182e','#7a0c1c','#ff8a94'],
   legd:(g,L)=>{S(g,L0,.9,[[L*.12,3],[L*.94,2.4]])},
   under:0,
   over:(g,t)=>{const u=up?.75+.25*Math.sin(t*.07):1;
    tail(g,'hrA',-5,20,31,2.7,{heavy:.7,drag:.9},'#1b1d2b','#3a3e58');tail(g,'hrB',-1.6,22,24,2.2,{heavy:.8,drag:.88},'#161724','#3a3e58');
    // the collar, up, and sharp
    P(g,INK,[[-6.8,3.6],[-8.6,-7.6],[-2,-2.6],[1.4,1.4],[4.6,-2.8],[9.8,-7],[8.6,3.6],[1.6,7]]);P(g,'#23263a',[[-5.8,2.8],[-7.2,-5.4],[-1.6,-1],[1.2,3.4],[.8,5.4]]);P(g,'#2e324a',[[1.8,5.4],[1.6,3],[5,-1.2],[8.6,-5],[7.6,2.8]]);
    if(up){g.save();g.globalAlpha*=.34*u;S(g,L0,6,[[1.4,5],[3.4,14],[1.8,25]]);g.restore()}
    S(g,L0,up?1.9:1.5,[[1.4,5],[3.2,13],[1.8,26]])},
   // for as long as it lasts he is only the line
   dash5:(g,b,D,t)=>{const f=b.f,s=b.s,x=b.x,y=b.y-40*s;if(t<1.2||t>11.4){D();return}const k=Math.sin(Math.min(1,(t-1)/10)*Math.PI),l=(64+44*k)*s,h=(up?6.4:4.6)*k*s,a=[x+f*34*s,y-13*s],z=[x+f*34*s-f*l*1.5,y+17*s];g.save();
    const m=[(a[0]+z[0])/2,(a[1]+z[1])/2],sh=(e)=>[[a[0]+f*e*4,a[1]-e*1.2],[m[0]+f*e*.4,m[1]-h-e],[z[0]-f*e*5,z[1]+e*1.4],[m[0]-f*e*.4,m[1]+h*.6+e]];
    g.globalAlpha=.9;P(g,red,sh(4.6*s));g.globalAlpha=1;P(g,INK,sh(3*s));P(g,L0,sh(0));if(up)P(g,'#fff',[[a[0],a[1]],[m[0],m[1]-h*.4],[z[0],z[1]],[m[0],m[1]+h*.2]]);
    for(let i=0;i<4;i++){const q=(t*.12+i*.27)%1,X=lerpn(a[0],z[0],q),Y=lerpn(a[1],z[1],q);g.globalAlpha=(1-q)*.9;S(g,i%2?L0:red,1.7*s,[[X,Y+(i%2?9:-9)*s],[X-f*15*s,Y+(i%2?12:-5)*s]])}g.globalAlpha=1;
    // the ring gets there first
    const H=[a[0]+f*2*s,a[1]-1*s];for(const [c,w] of [[INK,9],['#ffc21a',5.2]]){g.strokeStyle=c;g.lineWidth=w*s;g.beginPath();g.ellipse(H[0],H[1],7.4*s,11*s,f*-.18,0,TAU);g.stroke()}g.restore()}}}};
 mk('h_cut','One Clean Line','Four rooms nobody was meant to open','#f3ead8','#b9ad97','#b3122a',0);
 mk('h_cut2','The Line, Open','All five rooms','#ffe08a','#d99a2c','#ff5a3c',1)}
// ---- two things to tie on the end of the scarf
const HRW={
 metro:q=>{const P=(c,p)=>P5(q,c,p),L=(c,w,p)=>L5(q,c,w,p);L('#4a4f5c',9,[[30,0],[118,0]]);L('#eef2f8',4.6,[[32,-1],[118,-1]]);P('#c9d2dc',[[110,-7],[136,0],[110,7]]);P('#fff',[[112,-5],[130,-.6],[112,-.6]]);
  P('#5b2f22',[[-6,-22],[46,-8],[46,8],[-6,22]]);P('#9a5638',[[-2,-17],[42,-5.4],[42,5.4],[-2,17]]);P('#c27a50',[[-2,-17],[42,-5.4],[42,-1.6],[-2,-6]]);P('#f3ead8',[[4,-8],[36,-3],[36,3],[4,8]]);for(let i=0;i<6;i++)L('#5b2f22',1.4,[[8+i*5,-4.6+i*.4],[8+i*5,-1+i*.1]]);L('#c4182e',2,[[4,0],[37,0]]);P('#5b2f22',[[-12,-25],[-4,-25],[-4,25],[-12,25]]);P('#d9a24a',[[-10,-22],[-6,-22],[-6,22],[-10,22]]);
  P('#7a4c12',[[72,-13],[92,-10],[92,10],[72,13]]);P('#e2b04a',[[74.4,-10.4],[89.6,-8],[89.6,8],[74.4,10.4]]);P('#ffe7a6',[[74.4,-10.4],[89.6,-8],[89.6,-3.6],[74.4,-5]])},
 cradle:q=>{const L=(c,w,p)=>L5(q,c,w,p),cx=62,pt=i=>{const a=i/7*TAU-.2;return [cx+Math.cos(a)*41,Math.sin(a)*41]};L('#6b4a30',9,[[-4,0],[22,0]]);L('#c98f5a',4,[[-3,-1.2],[20,-1.2]]);for(const [c,w] of [['#6b4a30',12],['#c98f5a',7],['#f0c890',2.2]]){q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.arc(cx,0,43,0,TAU);q.stroke()}
  for(const [c,w] of [['#5c0a18',4.4],['#ff3a4e',2.4]])for(let i=0;i<7;i++){L(c,w,[pt(i),pt(i+3)])}for(let i=0;i<7;i++){const a=i/7*TAU-.2,p=pt(i);L('#5a6476',4,[[cx+Math.cos(a)*36,Math.sin(a)*36],[cx+Math.cos(a)*62,Math.sin(a)*62]]);L('#eef3fa',2,[[cx+Math.cos(a)*36,Math.sin(a)*36],[cx+Math.cos(a)*60,Math.sin(a)*60]]);E5(q,'#5c0a18',p[0],p[1],5.4);E5(q,'#ffd84a',p[0],p[1],3.6)}}};
const hrArt=k=>{if(WPA[k])return WPA[k];const c=document.createElement('canvas');c.width=c.height=800;const g=c.getContext('2d');g.setTransform(2.5,0,0,2.5,400,400);K.inked(g,q=>HRW[k](q),0,0,1,{R:140,rim:'#fff'});return WPA[k]=c};
P5Rig.hrArt=hrArt;
