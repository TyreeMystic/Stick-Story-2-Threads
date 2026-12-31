// ================= rooms with no way in are not windows =================
// the lairs, the trials and the long chases sit in the rock beside places you can walk, and only a door that moves you
// gets you into one. while nobody is in there they are painted as rock. only the painting: at() is the same outside draw5.
{let P=null,B=null,CL=new Map(),key='',OP=[];const GW=W5.GW,GH=W5.GH,N=GW*GH;
 const find=()=>{P=[];const S9=new Uint8Array(N);for(let i=0;i<N;i++){if(S9[i]||BASE[i]===1)continue;const q=[i];S9[i]=1;let a=1e9,b=-1,c=1e9,d=-1;for(let k=0;k<q.length;k++){const j=q[k],x=j%GW,y=(j/GW)|0;if(x<a)a=x;if(x>b)b=x;if(y<c)c=y;if(y>d)d=y;for(const n of [x?j-1:-1,x<GW-1?j+1:-1,j-GW,j+GW])if(n>=0&&n<N&&!S9[n]&&BASE[n]!==1){S9[n]=1;q.push(n)}}if(q.length<4000)P.push({I:q,x0:(a+W5.X0)*T,x1:(b+1+W5.X0)*T,y0:(c+W5.Y0)*T,y1:(d+1+W5.Y0)*T})}
  B=P.map(p=>new Uint8Array(p.I.length))};
 // which region the rock belongs to and how deep it is, with those rooms closed
 const deep=k=>{if(CL.has(k))return CL.get(k);const shut=new Uint8Array(N);P.forEach((p,i)=>{if(!OP[i])for(const j of p.I)shut[j]=1});const reg=new Uint8Array(N).fill(255),dep=new Uint8Array(N).fill(12);let q=[];for(let i=0;i<N;i++)if(W5.g[i]!==1&&!shut[i]){reg[i]=W5.reg[i];dep[i]=W5.dep[i];q.push(i)}
  for(let d=1;q.length;d++){const n=[];for(const i of q){const x=i%GW;for(const k of [1,-1,GW,-GW]){const j=i+k;if(j<0||j>=N||k===1&&x===GW-1||k===-1&&x===0||reg[j]!==255)continue;reg[j]=reg[i];dep[j]=Math.min(d,12);n.push(j)}}q=n}
  if(CL.size>2)CL.delete(CL.keys().next().value);const r={reg,dep};CL.set(k,r);return r};
 const inn=(p,x,y,m)=>x>p.x0-m&&x<p.x1+m&&y>p.y0-m&&y<p.y1+m;
 const w0=draw5;draw5=function(){if(!S||!S.p||V5.on||typeof SC5!=='undefined'&&SC5.world&&SC5.world()||S.in||S.pan||S.sv.ed5||typeof Q7on==='function'&&Q7on())return w0();if(!P)find();
  const p=S.p,c=S.seq?camAt(S.seq):[S.cam.x,S.cam.y],far=Math.hypot(c[0]-p.x,c[1]-p.y)>700;OP=P.map(q=>inn(q,p.x,p.y-24,8)||far&&inn(q,c[0],c[1],0));
  const k=OP.map(v=>v?1:0).join('');if(k!==key){key=k;S.chunks.clear();S.mapC=null}if(S.fog)rgn5();
  const D=deep(k),g=W5.g,r0=W5.reg,d0=W5.dep,shut=o=>P.some((q,i)=>!OP[i]&&inn(q,o.x,o.y-8,0)),cut=L=>L&&L.filter(o=>!shut(o)),n0=S.near,p0=W5.PROP,h0=W5.HNG,s0=W5.SUP;
  if(p0.k9!==k){const a=p0.filter(o=>!shut(o)),b=h0.filter(o=>!P.some((q,i)=>!OP[i]&&inn(q,o.x,o.y+40,0)));p0.c9=s0.filter(o=>!shut({x:(o.x0+o.x1+1)*T/2,y:o.y*T}));p0.k9=k;p0.a9=a;p0.b9=b;S.prp=null}
  P.forEach((q,i)=>{if(OP[i])return;const b=B[i],I=q.I;for(let j=0;j<I.length;j++){b[j]=g[I[j]];g[I[j]]=1}});W5.reg=D.reg;W5.dep=D.dep;S.near=cut(n0);W5.PROP=p0.a9;W5.HNG=p0.b9;W5.SUP=p0.c9;
  try{return w0()}finally{P.forEach((q,i)=>{if(OP[i])return;const b=B[i],I=q.I;for(let j=0;j<I.length;j++)g[I[j]]=b[j]});W5.reg=r0;W5.dep=d0;W5.PROP=p0;W5.HNG=h0;W5.SUP=s0;if(S)S.near=n0}}}
