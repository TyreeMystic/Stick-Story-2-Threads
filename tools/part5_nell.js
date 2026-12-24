
// ================= what she looks like when she has got to =================
// horns that don't stop, and a winter that doesn't either
const nwLow=()=>gfx()==='low',nwE=k=>(k=clamp(k,0,1),k*k*(3-2*k)),nwR=(k,a,b)=>nwE((k-a)/(b-a)),nwInk={bram:'#e8293f',vey:'#ff9ad4',kerr:'#ffb066',issa:'#9fd0ff',none:'#b9b0ff',dad:'#c9b0ff'};
// which way it's blowing, and how hard. everything that hangs uses the same wind
const nwGust=(t=S.t)=>{const Q=S.lair||{},s=Q.after!=null?.12:Q.sn||0,e=S.en&&S.en[0],q=e&&e.ph>=5?.12:1;return -(.14+s*.85)*q*(.72+.28*Math.sin(t*.021)+.22*Math.sin(t*.053+1))};
// a soft tube with weight at the end of it
function nwTube(g,P,w0,w1,c){const n=P.length,A=[],B=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=lerpn(w0,w1,i/(n-1))/2,x=-(b[1]-a[1])/d*w,y=(b[0]-a[0])/d*w;A.push([P[i][0]+x,P[i][1]+y]);B.push([P[i][0]-x,P[i][1]-y])}g.fillStyle=c;g.beginPath();g.moveTo(...A[0]);for(let i=1;i<n;i++)g.lineTo(...A[i]);for(let i=n-1;i>=0;i--)g.lineTo(...B[i]);g.closePath();g.fill();return [A,B]}
const nwCurve=(P,n)=>{const o=[],m=P.length-1;for(let i=0;i<=n;i++){const f=i/n*m,k=Math.min(m-1,f|0),t=f-k,a=P[Math.max(0,k-1)],b=P[k],c=P[k+1],d=P[Math.min(m,k+2)],q=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([q(0),q(1)])}return o};
// ---- how she holds herself. x is always the way she's facing. F is the near sleeve, B the other one, a and b are the boots
const NW0={bx:0,by:0,ln:0,hx:0,hy:0,hr:0,Fx:19,Fy:-24,Bx:-19,By:-23,ax:7,ay:0,ar:0,b0:-7,b1:0,br:0,ey:1,fl:0,hs:0,sp:0,lk:.45,sk:0},NWK=Object.keys(NW0);
const NWP={
 stand:(k,t,e)=>({by:Math.sin(t*.045)*.5,ln:Math.sin(t*.017)*.012,hr:Math.sin(t*.021)*.03}),
 walk:(k,t,e)=>{const a=k*.2,s=Math.sin(a),c=Math.cos(a);return {by:-Math.abs(c)*1.8+1,ln:.07,ax:s*10,ay:-Math.max(0,c)*5,ar:c>0?-.25*s:0,b0:-s*10,b1:-Math.max(0,-c)*5,br:c<0?.25*s:0,Fx:17-s*7,Fy:-23,Bx:-17+s*7,By:-23,hr:.03+s*.03}},
 float:(k,t,e)=>({ln:.05+Math.sin(t*.03)*.05,Fx:27+Math.sin(t*.04)*2,Fy:-31+Math.sin(t*.05)*2,Bx:-27-Math.sin(t*.04)*2,By:-30+Math.sin(t*.05+1)*2,ax:5,ay:3+Math.sin(t*.05)*1.5,ar:.55,b0:-6,b1:5+Math.sin(t*.05+1)*1.5,br:.75,fl:.12,hr:.06+Math.sin(t*.03)*.04}),
 raise:(k,t)=>{const q=nwR(k,5,17),a=k<6?nwE(k/6):1-nwR(k,6,14),s=q*Math.sin(t*.5)*.4;return {by:a*7-q*2,ln:-.05*q+.06*a,Fx:lerpn(18,33,q)+s,Fy:lerpn(-20,-80,q),Bx:lerpn(-18,-33,q)-s,By:lerpn(-20,-80,q),hr:-.13*q+.14*a,hy:-q,hs:-.07*q,fl:.14*q}},
 point:(k,t)=>{const a=k<7?nwE(k/7):0,q=nwR(k,7,13);return {ln:-.1*a+.13*q,Fx:lerpn(10-a*8,44,q),Fy:lerpn(-30,-46,q)+Math.sin(t*.06)*q,Bx:-17,By:-24,hr:-.04*a+.06*q,hx:q*2,ax:7+q*4,b0:-8-q*4,lk:.6,hs:.05*q-.05*a}},
 sweep:(k,t)=>{const a=k<9?nwE(k/9):1,q=nwR(k,9,20),r=nwR(k,26,46)*.6;return {ln:lerpn(-.2*a,.24,q)*(1-r),bx:lerpn(-3*a,5,q),by:3*a,Fx:lerpn(lerpn(19,-18,a),44,q),Fy:lerpn(lerpn(-24,-52,a),-34,q)+Math.sin(q*Math.PI)*10,Bx:lerpn(-21,-31,q),By:lerpn(-26,-38,q),hr:lerpn(-.3*a,.26,q)*(1-r),hs:lerpn(-.3*a,.34,q)*(1-r),lk:lerpn(-.35*a+.45*(1-a),.8,q),ax:10,b0:-11,br:.2*q,fl:.16*q}},
 slam:(k,t)=>{const a=k<8?nwE(k/8):1,q=nwR(k,8,13);return {by:lerpn(-3*a,15,q),ln:lerpn(-.12*a,.24,q),Fx:lerpn(lerpn(18,20,a),25,q),Fy:lerpn(lerpn(-24,-78,a),-9,q),Bx:lerpn(lerpn(-18,-18,a),-1,q),By:lerpn(lerpn(-24,-78,a),-8,q),hr:lerpn(-.18*a,.3,q),hy:q*2,hs:lerpn(-.16*a,.26,q),ax:11,b0:-11,fl:.22*q}},
 spin:(k,t)=>{const q=nwE(k/8);return {sp:k<6?-.25*nwE(k/6):-.25+(k-6)*.36,by:k<6?4:-1,Fx:lerpn(15,34,q),Fy:lerpn(-26,-44,q),Bx:lerpn(-15,-34,q),By:lerpn(-26,-42,q),fl:.42*q,hr:.05*Math.sin(k*.36),ax:4,b0:-4}},
 curl:(k,t)=>({by:11+Math.sin(t*.05)*.7,ln:.05,Fx:-9,Fy:-33,Bx:10,By:-29,hr:.16,hy:6,hx:1,ey:0,hs:.05,ax:6,b0:-6,sk:.35}),
 hum:(k,t)=>({ln:Math.sin(t*.026)*.05,hr:Math.sin(t*.026-.5)*.09,Fx:7,Fy:-25,Bx:-7,By:-25,ey:0,lk:.12,hs:Math.sin(t*.026-.9)*.03}),
 grab:(k,t)=>{const q=nwR(k,3,11),c=nwR(k,13,21);return {ln:lerpn(lerpn(-.06,.2,q),.02,c),Fx:lerpn(lerpn(12,45,q),13,c),Fy:lerpn(lerpn(-34,-42,q),-37,c),Bx:lerpn(lerpn(-19,-24,q),2,c),By:lerpn(lerpn(-26,-34,q),-34,c),hr:lerpn(.1*q,.18,c),ax:7+q*5,b0:-8-q*3,lk:.7}},
 throw:(k,t)=>{const a=k<10?nwE(k/10):1,q=nwR(k,10,16),r=nwR(k,24,44)*.7;return {ln:lerpn(-.24*a,.28,q)*(1-r),bx:lerpn(-4*a,5,q)*(1-r),by:2*a,Fx:lerpn(lerpn(19,-24,a),44,q)-r*20,Fy:lerpn(lerpn(-24,-66,a),-38,q)+r*10,Bx:lerpn(lerpn(-19,18,a),-28,q),By:lerpn(lerpn(-23,-40,a),-28,q),hr:lerpn(-.14*a,.16,q)*(1-r),hs:lerpn(-.1*a,.12,q),ax:10,b0:-12,b1:-q*3*(1-r),br:.5*q*(1-r),lk:lerpn(.1,.8,q)}},
 dash:(k,t)=>{const q=nwE(k/5);return {ln:.62*q,by:7*q,bx:-4*q,Fx:lerpn(19,-6,q),Fy:lerpn(-24,-37,q),Bx:lerpn(-19,-23,q),By:lerpn(-23,-45,q),ax:12*q+7*(1-q),ay:-1,ar:-.2*q,b0:-22*q-7*(1-q),b1:-7*q,br:.9*q,hr:-.34*q+.1,hx:3,lk:.85,hs:-.3*q}},
 land:(k,t)=>{const q=(1-nwE((k-4)/18))*nwE(k/3);return {by:16*q,ln:.08*q,Fx:lerpn(19,30,q),Fy:lerpn(-24,-34,q),Bx:lerpn(-19,-30,q),By:lerpn(-23,-34,q),hr:.2*q,hy:3*q,hs:.12*q,ax:7+4*q,b0:-7-4*q,fl:.3*q}},
 kneel:(k,t)=>({by:19+Math.sin(t*.05)*.8,ln:.14,Fx:23,Fy:-5,Bx:-9,By:-17,hr:.26+Math.sin(t*.05)*.02,hy:4,ax:13,b0:-17,b1:0,br:.35,ey:.6,hs:.14,sk:.25,fl:.14}),
 heavy:(k,t)=>{const s=nwE(k/20);return {by:(9+Math.sin(t*.045)*1.5)*s,ln:.2*s,bx:-2*s,hx:7*s,hy:8*s,hr:(.4+Math.sin(t*.031)*.035)*s,hs:(.1+Math.sin(t*.031-.6)*.03)*s,Fx:17,Fy:lerpn(-24,-13,s),Bx:-1,By:lerpn(-23,-14,s),ax:12,b0:-13,ey:1-.35*s,lk:.4,sk:s}},
 gone:()=>({})};
// what's still swinging. once a frame, however often she's drawn
function nwState(e){let s=e.nwS;if(!s){s={t:-1,x:e.x,y:e.y,lf:e.lf||0,vx:0,vy:0,po:'',pf:0,b:1,V:null,V0:null,hem:[0,1,2].map(()=>[0,0,0,0]),hr:[0,0,0,0],ha:0,hv:0,ic:0,iv:0,sc:null,cu:null,el:0,hit:0,sn:1,pts:[],lk:0,r5:0};Object.defineProperty(e,'nwS',{value:s,enumerable:false,configurable:true,writable:true})}
 const t=S.t;if(s.t===t&&s.V)return s;const n=s.t<0?1:clamp(t-s.t,1,3);s.t=t;for(let i=0;i<n;i++)nwStep(e,s,t-n+1+i);return s}
function nwStep(e,s,t){const f=e.f||1,fc=S.lair&&S.lair.A?S.lair.A.f:e.y,lf=e.lf||0,po=NWP[e.pose]?e.pose:'stand',k=e.pk||0,hg=clamp(e.hg||0,0,1),w=nwGust(t)*.8;
 let vx=e.x-s.x,vy=(e.y-lf)-(s.y-s.lf);const far=Math.abs(vx)>90||Math.abs(vy)>120;if(far){vx=vy=0;s.sc=s.cu=null}s.x=e.x;s.y=e.y;s.lf=lf;const ax=vx-s.vx,ay=vy-s.vy;s.vx=vx;s.vy=vy;
 // the pose, in the direction she's really facing, eased out of whatever she was doing before
 const q=Object.assign({},NW0,NWP[po](k,t,e)),V={};if(lf>14&&/stand|raise|point|hum|curl/.test(po)){const d=nwE((lf-14)/30);q.ay+=4*d;q.ar+=.55*d;q.b1+=6*d;q.br+=.75*d}
 for(const c of ['by','hy','ey','fl','sk'])V[c]=q[c];for(const c of ['bx','ln','hx','hr','hs'])V[c]=q[c]*f;V.yw=q.lk*f+q.sp*f;V.sp=q.sp;
 const A=[q.Fx*f,q.Fy],B=[q.Bx*f,q.By],a=[q.ax*f,q.ay,q.ar*f],b=[q.b0*f,q.b1,q.br*f],r=f>0;[V.Rx,V.Ry]=r?A:B;[V.Lx,V.Ly]=r?B:A;[V.rx,V.ry,V.rr]=r?a:b;[V.lx,V.ly,V.lr]=r?b:a;
 if(po!==s.po||f!==s.pf||k<(s.pk||0)){if(s.V){s.V0=Object.assign({},s.V);s.b=0;if(Math.abs(s.V0.yw)>Math.PI)s.V0.yw=((s.V0.yw+Math.PI)%TAU+TAU)%TAU-Math.PI}s.po=po;s.pf=f}s.pk=k;s.b=Math.min(1,s.b+1/8);
 if(s.V0&&s.b<1){const u=nwE(s.b);for(const c in V)V[c]=lerpn(s.V0[c],V[c],u)}
 const oh=s.V?s.V.hr:V.hr,ob=s.V?s.V.by:V.by,ol=s.V?s.V.ln:V.ln;s.V=V;const kx=ax+(V.ln-ol)*30,ky=ay+(V.by-ob);
 // hem, one spring each side and one in the middle
 const drop=lf>6?1:0;for(let i=0;i<3;i++){const h=s.hem[i],tx=-vx*1.15+w*(9+Math.sin(t*.13+i*1.3)*3.4)*(drop?1.5:1)+Math.sin(t*.03+i)*.8,ty=clamp(-vy*1.3,-15,3)*(i===1?.6:1)+Math.sin(t*.17+i*2)*w*1.6;h[2]=(h[2]+(clamp(tx,-22,22)-h[0])*(.10+.02*i)-kx*.5)*.8;h[3]=(h[3]+(ty-h[1])*.13-ky*.5)*.78;h[0]=clamp(h[0]+h[2],-15,15);h[1]=clamp(h[1]+h[3],-13,3)}
 {const h=s.hr;h[2]=(h[2]+(clamp(-vx*1.4+w*9+Math.sin(t*.09)*w*3,-20,20)-h[0])*.09-kx*.55)*.84;h[3]=(h[3]+(clamp(-vy*1.5,-20,3)-h[1])*.11-ky*.7)*.8;h[0]=clamp(h[0]+h[2],-26,26);h[1]=clamp(h[1]+h[3],-22,5)}
 // horns: the bigger they are the later they get there
 const st5=lerpn(.34,.05,Math.pow(hg,.5)),da=lerpn(.5,.86,Math.pow(hg,.5));s.hv=(s.hv+(V.hr+V.hs-s.ha)*st5-clamp(kx,-14,14)*.0016*hg)*da;s.ha+=s.hv;if(e.hit>s.hit)s.hv+=(Math.random()-.5)*.03;
 s.iv=(s.iv+(w*.5-s.ic)*.035-s.hv*1.5-clamp(kx,-14,14)*.012)*.95;s.ic=clamp(s.ic+s.iv,-1.1,1.1);
 const lit=e.ph>=5?0:clamp(hg*1.9,0,1);s.el+=(lit-s.el)*.04;s.r5+=((e.ph>=5?1:0)-s.r5)*.03;s.ew=(s.ew==null?V.ey:s.ew)+(V.ey-(s.ew==null?V.ey:s.ew))*.3;
 // the scarf ends and the ends of her sleeves are bits of string with cloth round them. in the world, not on her
 s.fy=fc-(e.y+1-lf);const by=e.y+1-lf,T=nwT(s),nk=T(-f*11,-49);if(!s.sc)s.sc=[0,1].map(i=>{const P=[];for(let j=0;j<9;j++)P.push([e.x+nk[0]-f*j*1.5,by+nk[1]+j*5,0,0]);return P});
 const rope=(P,ax5,ay5,l,m,g5,fl)=>{P[0][0]=ax5;P[0][1]=ay5;for(let j=1;j<P.length;j++){const p=P[j];p[2]=(p[2]+w*m*(.62+.3*Math.sin(t*.16+j*.9+ax5*.01)))*.9;p[3]=(p[3]+g5+Math.sin(t*.21+j*1.1)*w*m*.28)*.9;const ox=p[0],oy=p[1];p[0]+=p[2];p[1]+=p[3];const o=P[j-1],dx=p[0]-o[0],dy=p[1]-o[1],d=Math.hypot(dx,dy)||1;p[0]=o[0]+dx/d*l;p[1]=o[1]+dy/d*l;if(p[1]>fl)p[1]=fl;p[2]=clamp(p[0]-ox,-24,24);p[3]=clamp(p[1]-oy,-24,24)}};
 s.sc.forEach((P,i)=>rope(P,e.x+nk[0]-f*i*4,by+nk[1]+i*2,i?4.7:5.9,1.25,.5,fc-3));
 if(!s.cu)s.cu=[0,1].map(i=>[0,1,2].map(j=>[e.x+(i?V.Rx:V.Lx),by+(i?V.Ry:V.Ly)+j*5,0,0]));for(const i of [0,1]){const h=nwHand(s,i,T);rope(s.cu[i],e.x+h[0],by+h[1],5,.3,.75,fc-7)}
 // snow settles on her. it doesn't like being hit
 const hit=e.hit>(s.hit||0);s.hit=e.hit||0;if(hit){puff(e.x,e.y-lf-54,16,['#fff','#e6f2fb','#cfe4f2'],5.2,{vy:-1.4,g:.13,s:1.5});puff(e.x,e.y-lf-84,7,['#fff','#dcecf8'],3.4,{vy:-2,g:.12,s:1.2});s.sn=0;s.fh=7}else if(s.fh>0)s.fh--;s.sn=Math.min(1,s.sn+.0035);
 const sh=Math.abs(s.hv)+(hit?.05:0)+(po==='slam'&&k===12?.08:0);if(sh>.022&&hg>.08&&s.pts.length&&(!nwLow()||t%2)){const m=Math.min(5,1+sh*50|0);for(let i=0;i<m;i++){const p=s.pts[Math.random()*s.pts.length|0];S.fx.push({k:'d',x:p[0]+R(-4,4),y:p[1],vx:w*2+R(-.6,.6),vy:R(-.4,.8),l:R(30,54)|0,m:54,c:Math.random()<.6?'#fff':'#d8e9f6',s:R(1.6,4.6),g:.12})}}}
// from the coat pattern to where it is now. 0 is the hem, 1 is the shoulders
const nwT=s=>{const V=s.V,H=s.hem;return (x,y,free)=>{const u=clamp((-y-8)/42,0,1.1),a=V.ln*(.3+.7*u),dx=x*(1+(1-u)*(V.fl+V.by*.006)),dy=y*(1-V.by/50)+6,h=(1-u)*(1-u),q=clamp(x/24,-1,1),i=q<0?0:1,m=q<0?q+1:q;let X=dx*Math.cos(a)-dy*Math.sin(a)+V.bx,Y=dx*Math.sin(a)+dy*Math.cos(a)-6;if(!free){X+=h*lerpn(H[i][0],H[i+1][0],m);Y+=h*lerpn(H[i][1],H[i+1][1],m)}return [X,Y]}};
// where the end of a sleeve gets to. she can't reach further than her arm
const nwHand=(s,i,T)=>{const V=s.V,d=i?1:-1,c=V.sp?Math.cos(V.sp):1,a=T(11*d*c,-45,1);let x=(i?V.Rx:V.Lx)*c+V.bx,y=i?V.Ry:V.Ly;const l=Math.hypot(x-a[0],y-a[1]),M=y<-60?40:41;if(l>M){x=a[0]+(x-a[0])/l*M;y=a[1]+(y-a[1])/l*M}return [x,Math.min(y,s.fy-8),a,l]};
// ---- the horns. k is how far gone she is: 0 is what she was born with, 1 is a whole tree in winter
const nwTw=(()=>{const L=[],r=W5.rng?W5.rng(77):P5World.rng(77);
 // where on the big one, which side, how long, which way, when it starts to show
 for(const [u,d,l,a,k0] of [[.2,1,265,.95,.1],[.3,-1,130,-.62,.2],[.42,1,290,.78,.16],[.54,-1,160,-.7,.3],[.64,1,205,.72,.34],[.75,-1,130,-.66,.46],[.85,1,130,.6,.52],[.94,-1,84,-.55,.62]]){const b={u,l,a,k0,w:.64,c:[]};const n=l>180?5:l>120?4:3;for(let i=0;i<n;i++){const s=i%2?-1:1,q={u:.26+.66*(i+r()*.5)/n,l:l*(.52-.07*i)*(.8+r()*.4),a:s*(.5+r()*.4),k0:k0+.12+.09*i,w:.6,c:[]};for(let j=0;j<(q.l>62?3:2);j++)q.c.push({u:.34+.26*j+r()*.12,l:q.l*(.36+r()*.2),a:(j%2?-1:1)*s*(.5+r()*.35),k0:q.k0+.14+.07*j,w:.62,c:[]});b.c.push(q)}L.push(b)}return L})();
function nwHornPath(k){const st=350*Math.pow(k,1.25),cs=1+k*.42,tn=lerpn(7.4,1.15,nwE(Math.pow(k,.62))),P=[],h0=-.478;let x=13,y=-20.4,a=h0;const n=st>6?14:0;for(let i=0;i<n;i++){const u=i/n,b=h0+(-1.12)*nwE(u*1.5)*nwE(k*3)+.42*nwE((u-.45)/.55)*nwE(k*3);x+=Math.cos(b)*st/n;y+=Math.sin(b)*st/n;P.push([x-Math.cos(b)*st/n,y-Math.sin(b)*st/n,b]);a=b}
 // and the old curl still on the end of it, coming undone
 const L=77*cs*1.0,r0=L/tn/.6;for(let i=0;i<=26;i++){const u=i/26,r=r0*(1-u*.8);P.push([x,y,a]);const d=tn/26;x+=Math.cos(a+d/2)*r*d;y+=Math.sin(a+d/2)*r*d;a+=d}return [P,n]}
function nwHorns(g,k,o={}){const K='#101624',t=o.t||0,sw=o.sw||0,ice=o.ice||0,yc=o.yc==null?1:o.yc,hx=o.hx||0,hy=o.hy||0,lq=nwLow(),fz=nwE(k*1.6),c1=mix6('#6e5a5c','#4d4a5c',fz),c2=mix6('#a48c88','#8fa0b8',fz),c3=mix6('#4a3a40','#2f2e40',fz),pts=[],[M,nS]=nwHornPath(k),sn=nwR(k,.06,.3),yk=k<.02?1:yc,tips=[];
 for(const s of [-1,1]){const X=(x)=>hx+s*x*(k<.02?1:yc),Y=y=>hy+y,wd=u=>lerpn(12.4+12*k,1.8+k*1.4,Math.pow(u,.8)),N=M.length,U=i=>i/(N-1),body=new Path2D(),hi=new Path2D(),sno=new Path2D(),icy=new Path2D(),icl=new Path2D(),rd=new Path2D();
  // a branch: a bent taper, then whatever grows off it
  const seg=(x,y,a,b,q,dp,id)=>{const gk=nwE((k-b.k0)/Math.max(.2,(1-b.k0)*.85));if(gk<=.02)return;const l=b.l*gk*(.8+.4*H0(id,2,8)),n=dp>1?3:5,w=Math.max(1.3,q*b.w*(.55+.45*gk)),P=[[x,y,a]];let A5=a+b.a*(.8+.2*gk)+sw*.18*dp+Math.sin(t*.018+id)*.012*dp;const bd=-b.a*.62;for(let i=1;i<=n;i++){x+=Math.cos(A5)*l/n;y+=Math.sin(A5)*l/n;P.push([x,y,A5]);A5+=bd/n+(H0(id,i,5)-.5)*.34}
   const wa=i=>w/2*(1-i/n*.78),L=[],Q=[];P.forEach(([x,y,a],i)=>{const c=wa(i);L.push([x+Math.sin(a)*c,y-Math.cos(a)*c]);Q.push([x-Math.sin(a)*c,y+Math.cos(a)*c])});body.moveTo(X(L[0][0]),Y(L[0][1]));for(let i=1;i<=n;i++)body.lineTo(X(L[i][0]),Y(L[i][1]));for(let i=n;i>=0;i--)body.lineTo(X(Q[i][0]),Y(Q[i][1]));body.closePath();
   if(dp<3&&w>3){hi.moveTo(X(lerpn(P[0][0],L[0][0],.5)),Y(lerpn(P[0][1],L[0][1],.5)));for(let i=1;i<n;i++)hi.lineTo(X(lerpn(P[i][0],L[i][0],.5)),Y(lerpn(P[i][1],L[i][1],.5)))}
   if(dp<2)for(let i=0;i<n;i++)for(const v of [.3,.75]){const x5=lerpn(P[i][0],P[i+1][0],v),y5=lerpn(P[i][1],P[i+1][1],v),a5=P[i+1][2],c=wa(i+v)*.8;rd.moveTo(X(x5+Math.sin(a5)*c),Y(y5-Math.cos(a5)*c));rd.lineTo(X(x5-Math.sin(a5)*c*.2),Y(y5+Math.cos(a5)*c*.2))}
   // snow lies where it can lie
   if(sn>0&&w>2)for(let i=1;i<n;i++){const [x1,y1,a1]=P[i],[x2,y2]=P[i+1],fl=Math.abs(Math.cos(a1));if(fl<.55)continue;const up=Math.cos(a1)>0?L:Q,h=(2.2+w*.42)*sn*gk*(fl-.3)*1.3;const [p1,p2]=[up[i],up[i+1]];sno.moveTo(X(p1[0]),Y(p1[1]+1.4));sno.quadraticCurveTo(X(p1[0]),Y(p1[1]-h),X((p1[0]*2+p2[0])/3),Y((p1[1]*2+p2[1])/3-h));sno.quadraticCurveTo(X(p2[0]),Y(p2[1]-h*.9),X(p2[0]),Y(p2[1]+1.2));sno.closePath();if(i===2)pts.push([X(p1[0]),Y(p1[1])])}
   if(ice&&dp<3&&(!lq||dp<2))for(let i=2;i<=n;i+=dp>1?3:1){if(H0(id,i,9)<.3)continue;const il=(13+H0(id,i,3)*40)*gk*ice,an=(o.ic||0)*(.8+H0(id,i,4)*.5)*s*(yc<0?-1:1)-(o.rot||0)*s*(yc<0?-1:1),x0=P[i][0],y0=P[i][1]+wa(i)*.6,x2=x0+Math.sin(an)*il,y2=y0+Math.cos(an)*il,iw=2.3+il*.06;icy.moveTo(X(x0-iw),Y(y0));icy.lineTo(X(x2),Y(y2));icy.lineTo(X(x0+iw),Y(y0));icy.closePath();icl.moveTo(X(x0-iw*.2),Y(y0+1));icl.lineTo(X(lerpn(x0,x2,.7)),Y(lerpn(y0,y2,.7)))}
   if(dp<3)for(let i=2;i<=n;i++)tips.push([X(P[i][0]),Y(P[i][1]),w]);if(dp<3)for(let j=0;j<b.c.length;j++){if(lq&&dp===2&&j)continue;const c=b.c[j],f=c.u*n,i=Math.min(n-1,f|0),v=f-i;seg(lerpn(P[i][0],P[i+1][0],v),lerpn(P[i][1],P[i+1][1],v),P[i+1][2],c,wa(f)*2,dp+1,id*7+j+1)}};
  if(k>.08)nwTw.forEach((b,j)=>{const i=clamp(Math.round(b.u*(nS+6)),1,N-2);seg(M[i][0],M[i][1],M[i][2],b,wd(U(i))*1.1,1,j+1+(s>0?20:0))});
  g.lineJoin='round';g.lineCap='round';g.strokeStyle='#36597a';g.lineWidth=2.6;g.stroke(icy);g.strokeStyle=K;g.lineWidth=4.2;g.stroke(body);g.fillStyle='#cdebf8';g.fill(icy);g.strokeStyle='#fff';g.lineWidth=1.1;g.stroke(icl);g.fillStyle=c1;g.fill(body);g.strokeStyle=c3;g.lineWidth=1.3;g.stroke(rd);g.strokeStyle=c2;g.lineWidth=2;g.stroke(hi);
  if(sn>0){g.strokeStyle='#7f9ab4';g.lineWidth=2.2;g.stroke(sno);g.fillStyle='#fbfdff';g.fill(sno)}
  // the horn itself
  const P=M.map(q=>[X(q[0]),Y(q[1])]),tp=(ex,c,dx=0,dy=0)=>{g.strokeStyle=c;for(let i=1;i<N;i++){g.lineWidth=ex(wd(U(i)));g.beginPath();g.moveTo(P[i-1][0]+dx,P[i-1][1]+dy);g.lineTo(P[i][0]+dx,P[i][1]+dy);g.stroke()}};tp(w=>w+3.6,K);tp(w=>w,c1);tp(w=>w*.5,c2,-1.2,-1.4);
  g.strokeStyle=c3;g.lineWidth=1.3;g.beginPath();for(let i=2;i<N-2;i+=2){const [x,y]=P[i],a=Math.atan2(P[i+1][1]-y,P[i+1][0]-x)+1.57,r=wd(U(i))*.45;g.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r);g.quadraticCurveTo(x+Math.cos(a-1.57)*r*.5,y+Math.sin(a-1.57)*r*.5,x+Math.cos(a)*r,y+Math.sin(a)*r)}g.stroke();
  if(sn>0){let A6=null;const lay=()=>{if(A6&&A6.length>1){const n=A6.length;for(const [c,ex] of [['#7f9ab4',1.3],['#fbfdff',0]]){g.fillStyle=c;g.beginPath();g.moveTo(A6[0][0],A6[0][1]+1.6);A6.forEach(([x,y,h],i)=>g.lineTo(x,y-(h+ex)*Math.min(1,.25+Math.min(i,n-1-i)*.45)));for(let i=n-1;i>=0;i--)g.lineTo(A6[i][0],A6[i][1]+1.8);g.closePath();g.fill()}pts.push([A6[n>>1][0],A6[n>>1][1]])}A6=null};for(let i=1;i<N-5;i++){const a=M[i][2],fl=Math.cos(a);if(fl<.42){lay();continue}const w=wd(U(i))/2,h=(1.6+w*.42)*sn*Math.min(1,(fl-.3)*2)*(.75+.5*H0(i,3,s+4));(A6=A6||[]).push([P[i][0]+s*Math.sin(a)*w*yk,P[i][1]-Math.cos(a)*w,h])}lay()}
  if(o.ink&&o.ink.length&&N>4)o.ink.forEach((c,j)=>{g.strokeStyle=c;g.lineWidth=2;g.globalAlpha=.9;g.setLineDash([16,30]);g.lineDashOffset=-t*.7-j*23;g.beginPath();P.forEach((p,i)=>{const w=wd(U(i))*.3,b=Math.sin(i*1.3+j*2.1+t*.03)*w;g.lineTo(p[0]+b,p[1]+b*.4)});g.stroke();g.setLineDash([]);g.globalAlpha=1})}
 pts.tips=tips;return pts}
// ---- her
function nwDraw(e,L,sx,sy,z){if(e.gon||e.pose==='gone')return;const g=ctx,s=nwState(e),t=S.t,V=s.V,f=e.f||1,lf=e.lf||0,hg=clamp(e.hg||0,0,1),fc=(S.lair&&S.lair.A?S.lair.A.f:e.y)-(e.y+1-lf),K='#101624',own=nt().coat,C0=own?'#4a86a8':'#c9dbe8',C1=own?'#2f5f80':'#93b3c8',C2=own?'#8fc4de':'#e6f0f7',S0=own?'#f0b8a0':'#4a9fb4',S1=own?'#c07a68':'#2b6d84',S2=own?'#ffe0cc':'#8fd4e0',ink=(e.ink||[]).map(k=>nwInk[k]).filter(Boolean),T=nwT(s),P=(c,q,F=T)=>P5(g,c,q.map(p=>p.length>2?[...F(p[0],p[1]),...F(p[2],p[3])]:F(p[0],p[1]))),Ln=(c,w,q,F=T)=>L5(g,c,w,q.map(p=>p.length>2?[...F(p[0],p[1]),...F(p[2],p[3])]:F(p[0],p[1])));
 const tr=V.sk*(Math.sin(t*1.9)*.5+Math.sin(t*2.7)*.35);g.save();g.translate(e.x,e.y+1);
 // what holds her up, or what she's stood in
 {const q=1-clamp(lf/260,0,.8);g.fillStyle=`rgba(52,84,120,${.28*q})`;g.beginPath();g.ellipse(V.bx,1,30*q+8,4.4*q,0,0,TAU);g.fill()}
 if(lf>4){const a=nwE(lf/40);g.lineCap='round';for(let i=0;i<9;i++){const u=(t*.014+i/9)%1,y=-u*(lf-2),r=(30-14*u)*(1+.2*Math.sin(i*3)),q=t*.11+i*2.1;g.strokeStyle=`rgba(255,255,255,${a*.75*Math.sin(u*Math.PI)})`;g.lineWidth=2.6-u;g.beginPath();g.ellipse(0,y,r,r*.2,0,q,q+1.7);g.stroke()}}
 g.translate(tr,-lf);g.lineJoin='round';
 const nk=T(0,-50,1),cp=Math.sign(1),cy=Math.cos(V.yw),sn=Math.sin(V.yw),front=cy>-.05,hx=V.hx+nk[0]+Math.sin(V.hr+V.ln*.5)*16,hy=V.hy+nk[1]-16*Math.cos(V.hr*.6),fr=(x,y)=>[x-hx,y-hy];
 // scarf ends behind her
 const ox=e.x+tr,oy=e.y+1-lf;s.sc.forEach((R5,i)=>{const Q=nwCurve(R5.map(p=>[p[0]-ox,p[1]-oy]),16),n=Q.length-1;cr5(g,Q,16-i*2,12,K);const a=Math.atan2(Q[n][1]-Q[n-1][1],Q[n][0]-Q[n-1][0]);for(const [c,w] of [[K,3.4],[S2,1.3]])for(let k=-2;k<3;k++){const X=Q[n][0]-Math.sin(a)*k*2,Y=Q[n][1]+Math.cos(a)*k*2,l=k%2?7.4:8.6;L5(g,c,w,[[X,Y],[X+Math.cos(a+k*.05)*l,Math.min(Y+Math.sin(a+k*.05)*l,fc-1)]])}cr5(g,Q,11.4-i*2,8,i?S1:S0);for(const m of [n-3,n-5]){const q=Q[m],r=Q[m+1],a=Math.atan2(r[1]-q[1],r[0]-q[0])+1.57,w=4-i*.6;L5(g,i?S0:S2,1.5,[[q[0]-Math.cos(a)*w,q[1]-Math.sin(a)*w],[q[0]+Math.cos(a)*w,q[1]+Math.sin(a)*w]])}});
 // hair down her back. it hangs straight down whatever her head's doing
 const H=s.hr,hang=(x,y)=>{const u=clamp((y+2)/36,0,1),a=V.hr*(1-u*.85),X=x*(.86+.14*Math.abs(cy)),yy=y;return [hx+X*Math.cos(a)-Math.min(yy,6)*Math.sin(a)+H[0]*u*u,hy+X*Math.sin(a)+yy*Math.cos(a)+H[1]*u*u+Math.sin(t*.06+x*.2)*u*.8]};
 const back=(o,c)=>P(c,o?[[-20,-8],[-27,18,-23,38],[-13,31],[0,36,12,32],[22,36],[24,14,19,-8],[0,-34,-20,-8]]:[[-17.6,-8],[-24,16,-20.6,34],[-12,28],[0,33,11,29],[19.6,32],[21,13,16.8,-8],[0,-30,-17.6,-8]],hang);back(1,K);back(0,'#c3d6e6');
 // legs, when you can see them, and boots
 for(const [X,Y,r,d] of [[V.lx,V.ly,V.lr,-1],[V.rx,V.ry,V.rr,1]]){const h=T(d*6,-15,1),c=Math.cos(r),q=Math.sin(r),B=(x,y)=>[X+x*c-y*q,Math.min(Y+x*q+y*c,fc+2)],an=B(-.5,-11),dr=V.yw>=0?1:-1;L5(g,K,10.4,[h,an]);L5(g,'#33424f',7,[h,an]);P(K,[[-6*dr,-13],[5*dr,-13],[6*dr,-5],[12*dr,-3,11*dr,2],[-7*dr,2]],B);P('#2a4454',[[-4*dr,-13],[3*dr,-13],[4*dr,-4.6],[9.4*dr,-2.6,9*dr,0],[-5*dr,0]],B);Ln('#5f8a9a',1.2,[[-3*dr,-8],[3*dr,-8]],B);Ln('#e8f3fb',2,[[-4*dr,1],[8*dr,1]],B)}
 // sleeve: shoulder, elbow, where her hand must be, and the empty end hanging off it
 const T0=T,sleeve=i=>{const [hx5,hy5,a]=nwHand(s,i,T),d=i?1:-1,l=Math.hypot(hx5-a[0],hy5-a[1])||1,q=Math.min(7,Math.sqrt(Math.max(0,20*20-l*l/4))),nx=-(hy5-a[1])/l,ny=(hx5-a[0])/l,sg5=(nx*d*1+ny*.35)>=0?1:-1,el=[(a[0]+hx5)/2+nx*q*sg5*.8,(a[1]+hy5)/2+ny*q*sg5*.8+1],fd=[(hx5-el[0]),(hy5-el[1])],fl=Math.hypot(...fd)||1,cu=s.cu[i].map((p,j)=>[lerpn(hx5+fd[0]/fl*j*5,p[0]-ox,.42*j*.7),lerpn(hy5+fd[1]/fl*j*5,p[1]-oy,.42*j*.7)]),Q=nwCurve([a,el,[hx5,hy5],cu[1],cu[2]],15),n=Q.length-1,b=i?C0:C0;
  nwTube(g,Q,14.5,17.5,K);const x5=Q[n],x4=Q[n-1],ea=Math.atan2(x5[1]-x4[1],x5[0]-x4[0]),A1=[-Math.sin(ea)*8.2,Math.cos(ea)*8.2];L5(g,K,3.2,[[x5[0]+A1[0],x5[1]+A1[1]],[x5[0]-A1[0],x5[1]-A1[1]]]);g.fillStyle=K;g.beginPath();g.arc(Q[0][0],Q[0][1],7,0,TAU);g.fill();g.fillStyle=b;g.beginPath();g.arc(Q[0][0],Q[0][1],5,0,TAU);g.fill();const [A6,B6]=nwTube(g,Q,10,13.4,b);
  // one side in the light, one not
  const lo=A6[7][0]+A6[7][1]*-.4>B6[7][0]+B6[7][1]*-.4?A6:B6,sh=lo===A6?B6:A6;P5(g,i?C2:C1,[...(i?lo:sh).slice(2,15),...Q.slice(2,15).reverse().map((p,j)=>{const w=(i?lo:sh)[14-j];return [lerpn(w[0],p[0],.62),lerpn(w[1],p[1],.62)]})]);L5(g,S0,2.6,[A6[n-1],B6[n-1]]);L5(g,C1,1.2,[[lerpn(A6[6][0],B6[6][0],.2),lerpn(A6[6][1],B6[6][1],.2)],Q[7]]);
  if(s.fh>0){g.globalAlpha=s.fh/8;nwTube(g,Q,10,13.4,'#fff');g.globalAlpha=1}};
 const armR=V.yw>=0?1:0,up=[0,1].map(i=>nwHand(s,i,T)[1]<-58),cross=[0,1].map(i=>{const h=nwHand(s,i,T);return Math.abs(h[0]-V.bx-V.ln*20)<17&&h[1]>-60&&h[1]<-10});
 for(const i of [1-armR,armR])if(!cross[i]&&!up[i])sleeve(i);
 // coat: too long, buttoned right up
 P(K,[[-15,-50],[-22,-28,-27,-9],[-14,-4.6,0,-5],[14,-4,26,-9],[21,-28,15,-50],[0,-57,-15,-50]]);P(C0,[[-12.6,-49],[-19,-28,-23.6,-10.6],[-12,-7,0,-7.6],[13,-6.6,22.6,-10.8],[18,-28,12.6,-49],[0,-54,-12.6,-49]]);P(C1,[[-12.6,-49],[-19,-28,-23.6,-10.6],[-13,-7.4],[-13,-28,-8,-48]]);P(C2,[[7,-47],[12,-28,16,-9],[19,-10],[15,-28,11,-48]]);
 for(const x of [-6,8])Ln(C1,1.2,[[x*.6,-24],[x*.9,-16,x*1.1,-9]]);
 if(front){const bx=sn*7;Ln(C1,1.4,[[bx-2,-46],[bx-1.6,-26,bx-2,-8]]);for(let i=0;i<4;i++){const [x,y]=T(bx+2.2,-42+i*8.4);E5(g,K,x,y,3.1);E5(g,S0,x,y,2.3);E5(g,'#fff',x-.7,y-.7,.7)}}else Ln(C1,1.4,[[-sn*6,-46],[-sn*6,-26,-sn*7,-8]]);
 Ln(C1,1.6,[[-22.6,-14.4],[0,-10,21.8,-14.6]]);
 // whoever's still in there
 ink.forEach((c,j)=>{const q=[];for(let i=0;i<=7;i++){const y=-9-i*5.4,x=(-15+j*6)*(1-i*.07)+Math.sin(i*1.5+j*2+t*.035)*3.2;q.push(T(x,y))}g.lineCap='round';g.setLineDash([]);g.globalAlpha=.32;L5(g,c,5,q);g.globalAlpha=.95;L5(g,c,1.7,q);const m=q[3];L5(g,c,1.2,[m,[m[0]+5+Math.sin(t*.05+j)*2,m[1]-5]]);g.globalAlpha=1;
  // and trying to leave
  for(let k=0;k<2;k++){const u=(t*.009+j*.37+k*.5)%1,a=j*1.1+k*3+2,x=Math.cos(a)*18+Math.sin(u*7+j)*7,y=-22-u*62,l=14*(1-u);g.globalAlpha=.8*Math.sin(u*Math.PI);L5(g,c,2.6*(1-u*.6),[[x,y],[x+Math.sin(u*8+j)*5,y+l*.5,x-Math.sin(u*6+j)*4,y+l]]);g.globalAlpha=1}});
 // snow on her shoulders, till somebody knocks it off
 const ss=s.sn*(.35+.65*((S.lair&&S.lair.sn)||0));
 if(s.fh>0){g.globalAlpha=s.fh/8;P('#fff',[[-12.6,-49],[-19,-28,-23.6,-10.6],[-12,-7,0,-7.6],[13,-6.6,22.6,-10.8],[18,-28,12.6,-49],[0,-54,-12.6,-49]]);g.globalAlpha=1}
 // horns. they don't get there when her head does
 const late=s.ha-V.hr,ha=s.ha,yb=Math.cos(V.yw)>=0?Math.max(.12,(cy+.35)/1.25):-Math.max(.12,(-cy+.35)/1.25);{g.save();const hr0=lf<3&&Math.abs(ha)>.3&&hg>.3;if(hg>.2){g.beginPath();g.rect(-2000,-3000,4000,3000+fc+1);g.clip()}g.translate(hx,hy);g.rotate(ha);const pt=nwHorns(g,hg,{t,sw:clamp(-s.hv*5+(V.hr+V.hs-ha)*-.6,-.5,.5),ic:s.ic,rot:ha,ice:nwR(hg,.1,.3),yc:Math.min(1,yb),ink});g.restore();const c=Math.cos(ha),q=Math.sin(ha);s.pts=pt.map(([x,y])=>[e.x+hx+x*c-y*q,e.y+1-lf+hy+x*q+y*c]);
  // where they've come down, they've gone in
  let lx=-1e9;for(const [x,y] of pt.tips.map(([x,y])=>[hx+x*c-y*q,hy+x*q+y*c]).filter(p=>p[1]>fc-5).sort((a,b)=>a[0]-b[0])){if(x-lx<34)continue;lx=x;const w=26+H0(x/30|0,1,5)*16;for(const [c5,o5] of [['#b7cfe4',0],['#fbfdff',2.6]]){g.fillStyle=c5;g.beginPath();g.moveTo(x-w,fc+1);g.bezierCurveTo(x-w*.5,fc+1,x-w*.4,fc-9+o5,x-2,fc-10+o5);g.bezierCurveTo(x+w*.45,fc-9+o5,x+w*.5,fc+1,x+w,fc+1);g.fill()}}}
 for(const i of [1-armR,armR])if(cross[i]||up[i])sleeve(i);
 // face. everything below the eyes is scarf. F is on her head: things nearer you move further when she turns
 const hc=Math.cos(V.hr),hq=Math.sin(V.hr),HF=(x,y)=>[hx+x*hc-y*hq,hy+x*hq+y*hc],px=sn*7.4,FX=(x,y)=>HF(px+x*(.72+.28*cy),y),El=(c,x,y,a,b=a)=>{const q=HF(x,y);E5(g,c,q[0],q[1],a,b,V.hr)};
 El(K,0,0,18.6,18);El(front?'#fbeee6':'#e3edf5',0,0,16.4,15.8);
 if(front){P('#e8cfd0',[[-15.6,3],[-10,14,0,15.6],[-14,12,-15.6,3]],HF);const bl=(t%230<7?.12:1)*s.ew,lit=s.el;
  for(const d of [-1,1]){const x=d*7,y=3.6,nr=d*V.yw>0?.86:1,q=FX(x,y);E5(g,'#f4a9b0',...FX(x+d*2.6,y+6.4),2.8,1.4,V.hr);
   if(bl<.3){L5(g,K,2,[FX(x-d*4,y+.4),[...FX(x,y+3.4),...FX(x+d*4.4,y)]]);if(s.r5>.3)L5(g,'#c9a3ae',1,[FX(x-3,y+5),FX(x+3,y+5)]);continue}
   E5(g,K,q[0],q[1],4.3*nr,5.4*bl+.5,V.hr);const I=mix6('#2b7a94','#d9f6ff',lit),J=mix6('#8fe4f0','#ffffff',lit);g.save();g.beginPath();g.ellipse(q[0],q[1],3.5*nr,Math.max(.4,4.8*bl),V.hr,0,TAU);g.clip();E5(g,I,q[0]+sn*.6,q[1]+.9,3.3,4.1);E5(g,J,q[0]+sn*.6,q[1]+2.8,2.1,1.7);if(lit<.6)E5(g,'#fff',q[0]-1.3,q[1]-2,1.6);g.restore();
   // lids. she's six, and it's late
   const ld=clamp(1-s.ew,0,.6)+s.r5*.12;L5(g,K,1.7+ld*1.4,[FX(x-d*3.4-.4,y-4.6*bl),[...FX(x,y-6.4*bl+ld*2),...FX(x+d*4.6,y-3.6*bl+ld*3)]]);if(s.r5>.2){g.globalAlpha=s.r5*.8;L5(g,'#c08f9f',1.2,[FX(x-3,y+6.2),[...FX(x,y+7.6),...FX(x+3,y+6)]]);g.globalAlpha=1}
   if(lit>.05){X.add(q[0],q[1],13+Math.sin(t*.09)*1.4,'#c8f2ff',.5*lit);}}}
 // fringe, in bits, and two long pieces she never tucks away
 if(front){const Fr=(x,y)=>HF(x+(y>-14?px*.55*clamp((y+16)/14,0,1):0)+H[0]*.05*clamp((y+16)/16,0,1),y);P(K,[[-19.4,4],[-23,-20,0,-23.6],[23,-20,19.4,4],[15.4,-5],[11.6,-1],[7,-7.4],[2.6,-1.4],[-1.6,-7.6],[-6,-.6],[-10,-6.8],[-15,1]],Fr);P('#fbfdff',[[-17.4,-.4],[-20,-18,0,-21.4],[20,-18,17.4,-.4],[15,-8],[11.2,-4],[7,-10.4],[2.8,-4.4],[-1.6,-10.6],[-5.8,-3.6],[-10,-9.6],[-14.8,-2]],Fr);P('#cfe0ee',[[-17.4,-.4],[-20,-17,-4,-21],[-13,-15,-12.6,-3],[-14.4,0]],Fr);for(const [x,y] of [[-4,-17],[4,-18],[10,-15]])Ln('#cfe0ee',1.2,[[x,y],[x*1.2,y+5,x*1.3,y+8]],Fr)}
 else{P(K,[[-19.4,6],[-24,-21,0,-23.6],[24,-21,19.4,6],[22,30],[8,26],[-4,31],[-21,27]],hang);P('#eaf2f9',[[-17.2,5],[-20.6,-18,0,-21.4],[20.6,-18,17.2,5],[19,27],[8,23],[-4,28],[-18,24]],hang);for(const x of [-9,-2,6,12])Ln('#c3d6e6',1.4,[[x*.5,-16],[x,2,x*1.1,20]],hang)}
 if(ss>.05){g.fillStyle='#fff';const q=[[-13,-17],[-14,-17-6*ss,-5,-22-5*ss],[4,-23-6*ss,12,-18-3*ss],[14,-16],[4,-19.4],[-6,-20,-13,-17]];P(K,q.map(p=>p.map((v,i)=>i%2?v-1.6:v*1.06)),HF);P('#fff',q,HF)}
 if(front)for(const d of [-1,1]){const q=d*13.6,Lk=(x,y)=>hang(x*(.94)+px*.18,y);P(K,[[d*13.6,-7],[d*21,4,d*17,25],[d*12.4,13,d*11.8,-2]],Lk);P(d<0?'#dbe8f3':'#fbfdff',[[d*14.4,-5.6],[d*18.8,4,d*16.4,20.6],[d*14,12,d*13.4,-1]],Lk)}
 // the scarf
 const Sc=(x,y)=>{const a=V.hr*.5+V.ln*.7,X=x,Y=y;return [nk[0]+(V.hx+hx-nk[0])*.32+X*Math.cos(a)-Y*Math.sin(a),nk[1]+V.hy*.35+X*Math.sin(a)+Y*Math.cos(a)]};P(K,[[-19,-1],[-20,-11,-6,-8.6],[6,-7,19,-10],[23,0,18,7],[0,14,-17,8],[-21,4,-19,-1]],Sc);P(S0,[[-17,-1],[-17.6,-8.4,-6,-6.6],[6,-5,17,-7.8],[20,0,16,5.4],[0,11.6,-15,6],[-18.4,3,-17,-1]],Sc);P(S1,[[-15,6],[0,11.6,16,5.4],[18,2],[2,7,-17,2]],Sc);Ln(S2,1.6,[[-14,-4],[-2,-1,13,-4.6]],Sc);Ln(S1,1.4,[[-12,0],[0,4,14,-.6]],Sc);for(let i=0;i<5;i++)Ln(S1,1,[[-10+i*5,-5.4+Math.abs(i-2)*-.6],[-9+i*5,-2]],Sc);
 if(ss>.05)for(const d of [-1,1])P('#fff',[[d*9,-6.5],[d*12,-9-5*ss,d*19,-8-2*ss],[d*22,-4,d*20,-2],[d*15,-6,d*9,-6.5]],Sc);
 g.restore();
 // a bit of snow over her toes, so she's in it and not on it
 if(lf<2&&S.lair&&S.lair.sn>.05){const h=2+3*S.lair.sn;g.fillStyle='#f6fbff';g.beginPath();g.moveTo(e.x-24,e.y+3);g.quadraticCurveTo(e.x-12,e.y-h,e.x,e.y-h*.5);g.quadraticCurveTo(e.x+13,e.y-h*1.1,e.x+25,e.y+3);g.fill()}
 L.push([sx(e.x),sy(e.y-lf-60),(170+hg*150)*z*.7,'#9fd4ea',.4+.15*s.el]);if(hg>.15)L.push([sx(e.x+s.ha*200),sy(e.y-lf-90-hg*230),(120+hg*330)*z,'#9fc4e0',.32*hg])}
function hallN(){const Q=S.lair;if(!Q||Q.id!=='nettle')return;const A5=Q.A,g=ctx;g.fillStyle='#9fb4c8';g.fillRect(A5.x0-30,A5.y0-960,A5.x1-A5.x0+60,A5.f-A5.y0+964);g.fillStyle='#eef6fc';g.fillRect(A5.x0-30,A5.f,A5.x1-A5.x0+60,240)}
const nwAmb=()=>'#dfeaf4';
function nwFront(sx,sy){}
