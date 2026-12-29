// ================= the kite. Tansy's red one. hold jump and it opens; wind going up takes her with it =================
{
const {F5,K5,INKW}=SC5.H,has=()=>SC5.world()&&S&&S.sv.k9&&S.sv.k9.kt;
SC5.kite={give(){const k=S.sv.k9;if(k.kt)return;k.kt=1;snd('chimes',{v:.8});snd('cloth',{v:1});S.note=null;SC5.L.kn('Tansy’s kite','Hold jump in the air to float. In a strong wind it takes you up');SC5.keep()}};
// the tail is a string of bows that follows wherever the kite's been
let K=0,TL=null;
const g0=gliderDraw;gliderDraw=function(p,over){if(!has())return g0(p,over);const b=p.b,on=p.glide>3&&!S.dead&&!S.seq,g=ctx,t=S.t;if(!over)K=clamp(K+(on?.12:-.15),0,1);if(K<=.02||!b.j||!b.j.aF){TL=null;return}
 const A=b.j.aF[2],B=b.j.aB[2],hx=(A[0]+B[0])/2,hy=Math.min(A[1],B[1]),k=on?1-Math.pow(1-K,3)*Math.cos(K*7):K,w=66*k,a=clamp(p.vx*.022,-.3,.3)+Math.sin(t*.09)*.03,cx=hx,cy=hy-24,c=Math.cos(a),s=Math.sin(a),P=(x,y)=>[cx+x*c-y*s,cy+x*s+y*c],wb=Math.sin(t*.21)*2.4*k,up=clamp(-p.vy/9,0,1)*7;
 const N=P(p.f*4,-46*k),L=P(-w,-8*k+up+wb),R9=P(w,-8*k+up-wb),D=P(-p.f*8,10*k);
 if(over)return;
 // tail first, it's behind everything
 const T0=D;if(!TL||Math.hypot(TL[0][0]-T0[0],TL[0][1]-T0[1])>160)TL=Array.from({length:9},(_,i)=>[T0[0]-p.f*i*8,T0[1]+i*8]);TL[0]=T0.slice();const nw=TL.t!==t;TL.t=t;if(nw)for(let i=1;i<9;i++){const q=TL[i],o=TL[i-1];q[0]+=-p.vx*.16+Math.sin(t*.17-i*.8)*1.1-p.f*1.5;q[1]+=1-clamp(p.vy,-9,9)*.16;const dx=q[0]-o[0],dy=q[1]-o[1],d=Math.hypot(dx,dy)||1;q[0]=o[0]+dx/d*13*k;q[1]=o[1]+dy/d*13*k}
 g.save();g.lineCap=g.lineJoin='round';K5(g,INKW,4.6,TL);K5(g,'#ffe6cf',2,TL);
 for(let i=2;i<9;i+=2){const q=TL[i],o=TL[i-1],r=Math.atan2(q[1]-o[1],q[0]-o[0]);g.save();g.translate(q[0],q[1]);g.rotate(r);for(const m of [-1,1]){F5(g,INKW,[[0,0],[-6,m*11],[7,m*11]]);F5(g,i%4?'#ffd98a':'#fff3e4',[[0,m*2],[-3.4,m*8.8],[4.4,m*8.8]])}g.restore()}
 for(const [h,q] of A[0]<B[0]?[[A,L],[B,R9]]:[[B,L],[A,R9]]){K5(g,INKW,4.4,[h,q]);K5(g,'#ffe6cf',1.9,[h,q])}
 // four bits of cloth, bellied out by the wind
 const M=P(0,-14*k),bow=(q,r,x,y)=>{g.quadraticCurveTo((q[0]+r[0])/2+x,(q[1]+r[1])/2+y,r[0],r[1])},body=()=>{g.beginPath();g.moveTo(...N);bow(N,R9,5,-6*k);bow(R9,D,0,-9*k);bow(D,L,0,-9*k);bow(L,N,-5,-6*k);g.closePath()};
 g.strokeStyle=INKW;g.lineWidth=6;body();g.stroke();g.save();body();g.clip();for(const [q,r,col] of [[L,N,'#e0405a'],[N,R9,'#c22c48'],[R9,D,'#8c1c34'],[D,L,'#a82440']]){g.fillStyle=col;const e=v=>[M[0]+(v[0]-M[0])*1.3,M[1]+(v[1]-M[1])*1.5];g.beginPath();g.moveTo(...M);g.lineTo(...e(q));g.lineTo(...e(r));g.fill();g.strokeStyle=col;g.lineWidth=1;g.stroke()}
 K5(g,'rgba(255,190,190,.55)',2.6,[P(-w*.78,-15*k+up),P(-w*.3,-37*k)]);
 // she's mended it once already, by the look of it
 g.save();g.translate(...P(w*.42,-20*k));g.rotate(a+.3);g.fillStyle='#ffd98a';g.fillRect(-8*k,-6*k,16*k,12*k);g.strokeStyle=INKW;g.lineWidth=1.2;g.setLineDash([2.6,2.2]);g.strokeRect(-6*k,-4*k,12*k,8*k);g.restore();g.restore();
 K5(g,INKW,3.4,[N,M,D]);K5(g,INKW,3.4,[L,[...P(-w*.5,-15*k),...M]]);K5(g,INKW,3.4,[M,[...P(w*.5,-15*k),...R9]]);
 for(const q of [L,R9]){g.fillStyle=INKW;g.beginPath();g.arc(...q,5.4*k,0,TAU);g.fill();g.fillStyle='#ffd98a';g.beginPath();g.arc(...q,3.4*k,0,TAU);g.fill()}g.restore();
 if(on){if(p.glide===5){snd('flap',{v:.8,r:.95});puff(hx,hy-30,7,['#ffc0c4','#fff'],2.4,{vy:.6})}if(!S.krw&&SC5.pull)p.vx+=clamp(SC5.pull()*.05,-.12,.12)}};
}
