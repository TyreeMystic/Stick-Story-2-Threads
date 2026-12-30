// ================= rock where there was only air. the big empty insides close in round the ways through them, and there's no little holes left in anything =================
{
const {h9,PPL}=SC5.H,Lz=SC5.L,W=382,H=130;
// place: how much headroom it keeps. anything not in here stays as open as it is: the outsides, the towns, and the rooms that are meant to be big
const IN={mine:{haul:9},works:{yard:10,gantry:9,smelt:10},wood:{lake:14,trunk:8},under:{well:8,forest:14,bridge:10,bandit:9,lint:9,loom:10,baths:11}};
const WR=SC5.WR={IN,keep(R){const K=new Uint8Array(W*H),box=(x0,y0,x1,y1)=>{for(let y=Math.max(0,Math.floor(y0));y<=Math.min(H-1,Math.ceil(y1));y++)for(let x=Math.max(0,Math.floor(x0));x<=Math.min(W-1,Math.ceil(x1));x++)K[y*W+x]=1};
  // shelves: room to stand and jump, and the way from each to the next
  const L=(R.led||[]).filter(l=>l[1]>0);for(const l of L)box(l[0]-4,l[1]-7,l[0]+l[2]+3,l[1]+2);
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=Math.max(0,b[0]-a[0]-a[2],a[0]-b[0]-b[2]),dy=Math.abs(a[1]-b[1]);if(dx>9||dy>7)continue;const x0=a[0]+a[2]/2,x1=b[0]+b[2]/2;for(let k=0;k<=8;k++){const x=x0+(x1-x0)*k/8,y=a[1]+(b[1]-a[1])*k/8;box(x-3,y-7,x+3,y)}}
  for(const o of R.rides||[])box(o.x-3,Math.min(o.y,o.y+(o.dy||0))-7,o.x+o.w+Math.max(0,o.dx||0)+3,Math.max(o.y,o.y+(o.dy||0))+3);
  for(const q of R.ropes||[]){const [x,y0]=q;let y=q[3]!=null?q[3]:y0;while(q[3]==null&&y>0&&Lz.at9(Math.floor(x),y-1)!==1)y--;const l=q[5]?q[2]-y:q[2];box(x-1,y,x+1,y+l);for(let h=2;h<=l+3;h++)box(x-Math.min(h,l)*.5-2,y+h,x+Math.min(h,l)*.5+2,y+h)}
  const pt=(x,y,a=5,b=7,c=2)=>box(x-a,y-b,x+a,y+c);for(const q of R.use||[])pt(q.x,q.r||0,9,10);for(const q of R.finds||[])pt(q[1],q[2]);for(const q of R.foes||[])if((Lz.FT[q[0]]||{}).fly)pt(q[1],q[2]||0,5,4,4);else{let f=Math.floor(q[2]||0);while(f<H-1&&!Lz.at9(Math.floor(q[1]),f))f++;pt(q[1],f-1,3,6,1);if(q[2]!=null)pt(q[1],q[2],3,6,2)}for(const q of R.fires||[])pt(q[0],q[1],9,9);for(const q of PPL)if(q.l9===R.id)pt(q.x,q.y||0,8,9);for(const q of R.seeds||[])pt(q[0],q[1]);
  for(const q of [...R.gates||[],...R.haz||[],...R.wind||[]])box(q.x-4,q.y-7,q.x+q.w+4,q.y+q.h+2);for(const l of [...R.crumb||[],...R.bounce||[],...R.belts||[]])box(l[0]-4,l[1]-8,l[0]+l[2]+4,l[1]+2);for(const h of R.hid||[]){box(h.rm[0]-2,h.rm[1]-2,h.rm[0]+h.rm[2]+2,h.rm[1]+h.rm[3]+2)}
  for(const e of [...(SC5.JN?SC5.JN.J:[])].flat())if(e[0]===R.id){if(e[1]==='h')box(e[2]-14,e[3]-e[5]-3,e[2]+14,e[3]+2);else box(e[2]-6,Math.min(e[3],e[4])-8,e[2]+11,Math.max(e[3],e[5])+10)}
  // whoever's fight it is gets the whole floor, all the way up
  for(const k in SC5.MN&&SC5.MN.WHO||{}){const b=SC5.MN.WHO[k];if(b.ar===R.id&&b.x0!=null&&b.r)box(b.x0-5,b.r-22,b.x1+5,b.r+2)}
  for(const p of R.props||[]){const l=Lz.LIB[p[0]];if(!l||p[2]==null)continue;const s=(p[3]||{}).s||1,w=(l.w||2)*s,h=(l.h||3)*s;if(!l.hang)box(p[1]-w,p[2]-h-1,p[1]+w,p[2]+1);else box(p[1]-w,p[2]-3,p[1]+w,p[2]+h)}return K},
 fill(R,set,led){const n=Lz.at9,G=new Uint8Array(W*H),at=(x,y)=>x<0||y<0||x>=W||y>=H?1:G[y*W+x],read=()=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)G[y*W+x]=n(x,y)};read();const K=WR.keep(R),P=IN[R.id];
  if(P){const M=new Uint8Array(W*H);for(const h of R.halls){const c=P[h.p];if(!c)continue;for(let x=Math.max(2,h.x0);x<Math.min(W-2,h.x1);x++){const f=Lz.st9(h.f,x),t=Lz.st9(h.c,x);if(t<=0)continue;for(let y=t;y<f;y++)M[y*W+x]=1}}
   // headroom over any floor, not the same all the way along
   for(let x=0;x<W;x++)for(let y=H-1;y>0;y--)if(at(x,y)===1&&at(x,y-1)!==1){const hr=(P[(R.halls.find(h=>P[h.p]&&x>=h.x0&&x<h.x1&&y-1>=Lz.st9(h.c,x)&&y-1<Lz.st9(h.f,x))||{}).p]||9)+Math.round((h9(x>>3,y>>4,71)-.5)*4);for(let k=1;k<=hr;k++)if(y-k>=0)K[(y-k)*W+x]=1}
   // a wall she walks round the end of has to have the way round it
   const F=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(M[i]&&!K[i]&&at(x,y)===0)F[i]=1}
   // round the corners off, so it's lumps and not needles
   for(let q=0;q<3;q++){const F2=F.slice();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(!F[i])continue;let c=0;for(const d of [-1,1,-W,W,-W-1,-W+1,W-1,W+1])if(F[i+d]||G[i+d]===1)c++;if(c<5)F2[i]=0}F.set(F2)}
   // only what's holding on to something, and only if there's enough of it
   const seen=new Uint8Array(W*H);for(let i=0;i<W*H;i++){if(!F[i]||seen[i])continue;const Q=[i];seen[i]=1;let hold=0;for(let q=0;q<Q.length;q++)for(const d of [-1,1,-W,W]){const j=Q[q]+d;if(G[j]===1)hold++;else if(F[j]&&!seen[j]){seen[j]=1;Q.push(j)}}if(Q.length>=24&&hold>=4)for(const j of Q){set(j%W,j/W|0,1);G[j]=1}}
   // and no bubbles left shut inside it
   const s2=new Uint8Array(W*H);for(let i=W;i<W*(H-1);i++){if(G[i]===1||s2[i]||!M[i])continue;const Q=[i];s2[i]=1;for(let q=0;q<Q.length&&q<400;q++)for(const d of [-1,1,-W,W]){const j=Q[q]+d;if(j>0&&j<W*H&&G[j]!==1&&!s2[j]){s2[j]=1;Q.push(j)}}const own=[...(R.props||[]),...(R.finds||[]),...(R.foes||[])].map(q=>[q[1],q[2]]).concat((R.use||[]).map(q=>[q.x,q.r]),PPL.filter(q=>q.l9===R.id).map(q=>[q.x,q.y]));if(Q.length<60&&!Q.some(j=>{const x=j%W,y=j/W|0;return G[j]===2||(R.hid||[]).some(h=>x>=h.rm[0]-2&&x<h.rm[0]+h.rm[2]+2&&y>=h.rm[1]-2&&y<h.rm[1]+h.rm[3]+2)||(R.gates||[]).some(q=>x>=q.x-2&&x<=q.x+q.w+1&&y>=q.y-2&&y<=q.y+q.h+1)||own.some(q=>Math.abs(q[0]-x)<4&&q[1]!=null&&Math.abs(q[1]-y)<5)}))for(const j of Q){set(j%W,j/W|0,1);G[j]=1}}}
  // little holes: one or two wide in a roof, or a notch in the side of a wall. nothing up there, nothing in there, so it isn't there
  const busy=(x,y)=>(R.hid||[]).some(h=>x>=h.rm[0]-2&&x<h.rm[0]+h.rm[2]+2&&y>=h.rm[1]-1&&y<=h.rm[1]+h.rm[3])||(R.gates||[]).some(q=>x>=q.x-1&&x<=q.x+q.w&&y>=q.y-1&&y<=q.y+q.h)||(R.finds||[]).some(q=>Math.abs(q[1]-x)<2&&Math.abs(q[2]-y)<3)||(SC5.JN?SC5.JN.J:[]).flat().some(e=>e[0]===R.id&&(e[1]==='v'?x>=e[2]-1&&x<=e[2]+5:Math.abs(x-e[2])<4&&Math.abs(y-e[3])<8)),plug=(x,y)=>{G[y*W+x]=1;set(x,y,1)};
  if(R.nog||R.id==='rob9')return;for(let q=0;q<3;q++){for(let y=2;y<H-1;y++)for(let x=2;x<W-3;x++){if(at(x,y)!==0||busy(x,y))continue;
    for(const w of [1,2]){let ok=at(x-1,y)===1&&at(x+w,y)===1;for(let i=0;i<w;i++)ok=ok&&at(x+i,y)===0&&at(x+i,y-1)===1;if(ok){let d=0;while(d<4&&at(x-1,y+d)===1&&at(x+w,y+d)===1)d++;if(d<4){for(let i=0;i<w;i++)plug(x+i,y);break}}}
    if(at(x,y)!==0)continue;for(const s of [-1,1])for(const h of [1,2]){let ok=at(x+s,y)===1&&at(x,y-1)===1&&at(x,y+h)===1;for(let i=0;i<h;i++)ok=ok&&at(x,y+i)===0&&at(x+s,y+i)===1;if(ok)for(let i=0;i<h;i++)plug(x,y+i)}}}
  WR.rings(R,at)},
 // somewhere to throw the chain. always on a short bit of chain off a real roof, never close to a rope, and usually a few in a row
 rings(R,at){const L=R.rg9=[];if(/^(void|ball9|rob9|pit9)$/.test(R.id))return;const no=(x,y)=>(R.ropes||[]).some(q=>Math.abs((Array.isArray(q)?q[0]:q.x)-x)<8)||(R.led||[]).some(l=>x>l[0]-3&&x<l[0]+l[2]+3&&Math.abs(l[1]-y)<5)||(R.rides||[]).some(o=>x>o.x-3&&x<o.x+o.w+Math.max(0,o.dx||0)+3)||(R.hid||[]).some(h=>x>h.rm[0]-4&&x<h.rm[0]+h.rm[2]+4&&y>h.rm[1]-3&&y<h.rm[1]+h.rm[3]+3)||(R.props||[]).some(p=>{const l=Lz.LIB[p[0]];return l&&p[2]!=null&&Math.abs(p[1]-x)<(l.w||2)+1&&(l.hang||p[2]-(l.h||3)<y+1&&p[2]>y)})||L.some(q=>Math.abs(q[0]-x)<9&&Math.abs(q[1]-y)<9);
  for(let x=8;x<W-8;x++)for(let y=3;y<H-10;y++){if(L.length>=26)return;if(at(x,y-1)!==1||at(x,y)!==0||at(x-1,y-1)!==1||at(x+1,y-1)!==1)continue;let f=y;while(f<H&&at(x,f)===0)f++;const d=f-y;if(d<10||d>17||at(x,f)===2)continue;const v=y+2+Math.max(0,d-13);let ok=!no(x,v)&&h9(x>>4,y>>3,83)<.72;for(let i=-4;i<=4&&ok;i++)for(let j=v;j<v+6;j++)if(at(x+i,j)===1)ok=false;if(ok)L.push([x,v,y])}}};
}
