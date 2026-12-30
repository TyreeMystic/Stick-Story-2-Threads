// ================= a brush over everything. once a square of the world's been drawn, it gets painted: strokes that follow what's there and take their colour from it =================
{
const {OX,OY,h9,mix}=SC5.H,B=SC5.L.brush,Q4=3;let SM=null;
// the street never had a palette of its own. rotten plaster, wet slate, a bit of lamp
const TOWN={a:'#1a1024',b:'#3a2844',d:['#2a1c34','#4c3850','#78627a','#c4aeb2']};
// stains, runs and scratches, made once, and they meet themselves at the edges
let ST=null;const stains=()=>{if(ST)return ST;ST=B.mk(640,640);const g=ST.getContext('2d'),at=(x,y,r,f)=>{for(const u of [-640,0,640])for(const v of [-640,0,640])if(x+u>-r&&x+u<640+r&&y+v>-r&&y+v<640+r){g.save();g.translate(x+u,y+v);f();g.restore()}};
 for(let i=0;i<46;i++){const x=h9(i,1,901)*640,y=h9(i,2,902)*640,r=40+h9(i,3,903)*90,d=i%2;at(x,y,r,()=>{g.scale(1,.5+h9(i,4,904)*.8);const m=g.createRadialGradient(0,0,0,0,0,r);m.addColorStop(0,d?'rgba(255,240,220,.3)':'rgba(6,2,14,.42)');m.addColorStop(1,d?'rgba(255,240,220,0)':'rgba(6,2,14,0)');g.fillStyle=m;g.fillRect(-r,-r,r*2,r*2)})}
 g.lineCap='round';for(let i=0;i<120;i++){const x=h9(i,5,905)*640,y=h9(i,6,906)*640,l=14+h9(i,7,907)*70;at(x,y,90,()=>{const m=g.createLinearGradient(0,0,0,l);m.addColorStop(0,`rgba(8,3,14,${.2+.24*h9(i,8,908)})`);m.addColorStop(1,'rgba(8,3,14,0)');g.strokeStyle=m;g.lineWidth=1.4+h9(i,9,909)*4;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo((h9(i,10,910)-.5)*8,l*.5,(h9(i,11,911)-.5)*6,l);g.stroke()})}
 for(let i=0;i<90;i++){const x=h9(i,12,912)*640,y=h9(i,13,913)*640,a=(h9(i,14,914)-.5)*1.2+(i%3?0:1.5),l=5+h9(i,15,915)*26;at(x,y,40,()=>{g.rotate(a);g.strokeStyle=i%2?'rgba(255,246,230,.34)':'rgba(6,2,12,.42)';g.lineWidth=.7+h9(i,16,916)*.9;g.beginPath();g.moveTo(0,0);g.lineTo(l,(h9(i,17,917)-.5)*4);g.stroke()})}
 for(let i=0;i<170;i++){const x=h9(i,18,918)*640,y=h9(i,19,919)*640,r=.4+h9(i,20,920)*1;at(x,y,4,()=>{g.fillStyle=i%2?'rgba(255,244,226,.4)':'rgba(4,1,10,.5)';g.beginPath();g.ellipse(0,0,r*1.4,r,h9(i,21,921)*3,0,TAU);g.fill()})}return ST};
const lv=()=>gfx5()==='low'||gfx5()==='perf'?0:1;
// j: 0 the street's own light, 1 look at it, 2 to 5 the strokes, 6 the dirt
SC5.finish=(q,j)=>{const g=q.g,c=q.c;if(!g)return;const W9=c.width,wx=q.cx*CS*T,wy=q.cy*CS*T,S9=CS*T;
 if(j===0){if(!SC5.alt()&&!SC5.N.on())B.treat(c,g.getTransform(),wx,wy,S9,S9,()=>TOWN,{tint:.06,str:.75});return}
 if(j===1){const n=Math.ceil(W9/Q4);if(!SM||SM.width!==n){SM=B.mk(n,n);SM.x=SM.getContext('2d',{willReadFrequently:true})}const x=SM.x;x.globalCompositeOperation='copy';x.imageSmoothingEnabled=true;x.drawImage(c,0,0,n,n);const D=x.getImageData(0,0,n,n).data,L=new Uint8Array(n*n);for(let i=0;i<n*n;i++)L[i]=D[i*4+3]<40?0:(D[i*4]*3+D[i*4+1]*6+D[i*4+2])/10;q.D=D;q.L=L;q.sn=n;return}
 if(!q.D)return;
 if(j<6){const D=q.D,L=q.L,n=q.sn,k=W9/n/g.getTransform().a,hi=lv(),sb=(j-2)*n/4,se=sb+n/4;g.save();g.lineCap='round';g.lineJoin='round';
  const go=(st,wd,ln,al,edge)=>{for(let y=sb-(sb%st);y<se;y+=st){if(y<sb)continue;for(let x=0;x<n;x+=st){const X9=q.cx*977+x,Y9=q.cy*977+y,a=h9(X9,Y9,edge?41:31),b=h9(X9,Y9,edge?42:32),px=Math.min(n-2,Math.max(1,x+a*st|0)),py=Math.min(n-2,Math.max(1,y+b*st|0)),i=py*n+px,A9=D[i*4+3];if(A9<120)continue;const gx=L[i+1]-L[i-1],gy=L[i+n]-L[i-n],m=Math.abs(gx)+Math.abs(gy);if(edge?m<20:m>34)continue;
     // along the edge of whatever it's on. on something flat, whichever way the brush was going
     const t=m>9?Math.atan2(gx,-gy):(noiseA((q.x0+px*k/T)*.5,(q.y0+py*k/T)*.5)*.55+(b-.5)*.9),c9=h9(X9,Y9,33),v=1+(c9-.5)*(edge?.22:.34),R9=D[i*4]*v+(edge?0:5*(b-.5)*4),G9=D[i*4+1]*v,B9=D[i*4+2]*v+(edge?0:5*(a-.5)*4),u=wx+px*k,w=wy+py*k,bd=Math.min(px,py,n-px,n-py)*k,fade=Math.min(1,bd/16),l=ln*(.55+a*.9)*(m>9?.75:1),dx=Math.cos(t)*l/2,dy=Math.sin(t)*l/2,cv9=(c9-.5)*l*.22;
     g.globalAlpha=al*(.6+.4*b)*fade;g.strokeStyle=`rgb(${Math.min(255,R9)|0},${Math.min(255,G9)|0},${Math.min(255,B9)|0})`;g.lineWidth=wd*(.55+.8*c9);g.beginPath();g.moveTo(u-dx,w-dy);g.quadraticCurveTo(u-dy/l*2*cv9,w+dx/l*2*cv9,u+dx,w+dy);g.stroke()}}};
  g.globalCompositeOperation='source-atop';go(hi?6:9,8,26,.3,0);go(hi?3:5,2.3,13,.42,1);if(hi)go(6,1.7,20,.3,0);
  // the outside edge of things isn't cut out with scissors either
  g.globalCompositeOperation='source-over';for(let y=Math.floor(sb);y<se;y+=2)for(let x=1;x<n-1;x+=2){const i=y*n+x;if(y<1||y>n-2||D[i*4+3]<200)continue;const r=D[(i+1)*4+3]<60,l=D[(i-1)*4+3]<60,d=D[(i+n)*4+3]<60;if(!r&&!l&&!d)continue;const a=h9(q.cx*977+x,q.cy*977+y,51);if(a<.45)continue;const u=wx+x*k,w=wy+y*k,t=d?.12+(a-.7)*1.1:1.57+(a-.7)*.7,z=4+a*7;g.globalAlpha=.7;g.strokeStyle=`rgb(${D[i*4]},${D[i*4+1]},${D[i*4+2]})`;g.lineWidth=1.4+a*1.8;g.beginPath();g.moveTo(u-Math.cos(t)*z/2,w-Math.sin(t)*z/2);g.lineTo(u+Math.cos(t)*z/2,w+Math.sin(t)*z/2);g.stroke()}
  g.restore();return}
 // j 6
 g.save();g.globalCompositeOperation='source-atop';const p=stains();g.globalAlpha=.55;const cp=g.globalCompositeOperation;for(let y=Math.floor(wy/640)*640;y<wy+S9;y+=640)for(let x=Math.floor(wx/640)*640;x<wx+S9;x+=640)g.drawImage(p,x,y,640,640);g.globalCompositeOperation=cp;g.restore();q.D=q.L=null};
}
