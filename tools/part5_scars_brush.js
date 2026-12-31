// ================= the same brush as the backgrounds: whatever stands about gets painted in the light of the place it's in =================
// no black outlines: the ink goes to the deepest colour the place has, strokes run over everything, and there's light along the top left edge
{
const {X,Y,OX,OY,mix,h9,rr,tex,K5,F5,INKW}=SC5.H,Lz=SC5.L;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
const deep=G=>mix(mix(G.a,G.b,.55),'#0a0612',.12),lite=G=>mix(G.d[3],'#fff6e4',.46);
// one sheet of strokes, light and dark, that meets itself at the edges
let GR=null;const grain=()=>{if(GR)return GR;GR=mk(600,400);const g=GR.getContext('2d');for(let i=0;i<760;i++){const x=h9(i,1,301)*600,y=h9(i,2,302)*400;for(const u of [-600,0,600])for(const v of [-400,0,400])if(x+u>-90&&x+u<690&&y+v>-90&&y+v<490)A.dab(g,x+u,y+v,24+h9(i,3,303)*46,5+h9(i,4,304)*8,(h9(i,5,305)-.5)*(i&1?1.2:.5)+(i%7===4?1.5:0),i%2?'#ffffff':'#0a0612',.55,i)}return GR};
// L: canvas, tr: the transform it was drawn with, box in world pixels, pal(tileX,tileY) -> the ground colours there
const small=(nx,ny,f)=>{const c=mk(nx,ny),h=c.getContext('2d');for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){h.fillStyle=f(x,y);h.fillRect(x,y,1,1)}return c};
function treat(L,tr,wx,wy,ww,wh,pal,o={}){const l=L.getContext('2d'),W9=L.width,H9=L.height,M=mk(W9,H9),R=mk(W9,H9),q=tr.a,m=M.getContext('2d'),r=R.getContext('2d');m.drawImage(L,0,0);const nx=Math.max(1,Math.ceil(ww/(T*4))+1),ny=Math.max(1,Math.ceil(wh/(T*4))+1),pg=(x,y)=>pal((wx+x*T*4)/T-OX,(wy+y*T*4)/T-OY);
 const wash=(f,op,a)=>{l.save();l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation=op;l.globalAlpha=a;l.imageSmoothingEnabled=true;const s=T*4*q;l.drawImage(small(nx,ny,(x,y)=>f(pg(x,y))),-s*.5+(wx*q+tr.e),-s*.5+(wy*q+tr.f),nx*s,ny*s);l.restore()};
 wash(deep,'lighten',.94);wash(G=>mix(G.d[2],G.d[3],.4),'color',o.tint==null?.2:o.tint);
 // strokes, both ways, in the light and the dark of the place
 l.save();l.setTransform(tr);l.globalCompositeOperation='soft-light';l.globalAlpha=o.str||.8;const p=grain();for(let y=Math.floor(wy/400)*400;y<wy+wh;y+=400)for(let x=Math.floor(wx/600)*600;x<wx+ww;x+=600)l.drawImage(p,x,y,600.5,400.5);l.restore();
 // where the light catches, and where it doesn't
 const edge=(dx,dy,c,op,a)=>{r.setTransform(1,0,0,1,0,0);r.globalCompositeOperation='copy';r.drawImage(M,0,0);r.globalCompositeOperation='destination-out';r.drawImage(M,dx*q,dy*q);{/* where it carries on into the next piece, that isn't an edge */const u=Math.ceil(Math.abs(dx*q)),v=Math.ceil(Math.abs(dy*q)),x=dx>0?0:W9-u,y=dy>0?0:H9-v;if(o.whole!==1){r.drawImage(M,x,0,u,H9,x,0,u,H9);r.drawImage(M,0,y,W9,v,0,y,W9,v)}}r.globalCompositeOperation='source-in';if(typeof c==='string'){r.fillStyle=c;r.fillRect(0,0,W9,H9)}else{r.imageSmoothingEnabled=true;const s=T*4*q;r.drawImage(small(nx,ny,(x,y)=>c(pg(x,y))),-s*.5+(wx*q+tr.e),-s*.5+(wy*q+tr.f),nx*s,ny*s)}l.save();l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation=op;l.globalAlpha=a;l.drawImage(R,0,0);l.restore()};
 edge(-4,-6,'#120a1c','multiply',.34);edge(1.7,2.3,lite,'screen',.62);
 l.save();l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation='destination-in';l.drawImage(M,0,0);
 // and never quite sharp
 m.globalCompositeOperation='copy';m.imageSmoothingEnabled=true;const f=3.2*q/1.7;m.drawImage(L,0,0,W9/f,H9/f);r.setTransform(1,0,0,1,0,0);r.globalCompositeOperation='copy';r.imageSmoothingEnabled=true;r.drawImage(M,0,0,W9/f,H9/f,0,0,W9,H9);l.globalCompositeOperation='destination-over';l.globalAlpha=.7;l.drawImage(R,0,0);l.restore()}
const palAt=(x,y)=>{const R=Lz.reg();return R.places[Lz.plc(x,y)].g};
const SPR=new Map();
Lz.brush={treat,palAt,mk,deep,lite,
 // a whole chunk's worth at once
 layer(g,x0,y0,x1,y1,fn){const tr=g.getTransform(),L=mk(g.canvas.width,g.canvas.height),l=L.getContext('2d');l.setTransform(tr);l.lineCap=l.lineJoin='round';if(!fn(l))return;treat(L,tr,X(x0),Y(y0),(x1-x0+1)*T,(y1-y0+1)*T,palAt);g.save();g.setTransform(1,0,0,1,0,0);g===ctx?g.drawImage(L,0,0,W,H):g.drawImage(L,0,0);g.restore()},
 // one thing, painted once and kept. drawn about 0,0 in a box [left,top,width,height]
 sprite(key,x,y,[bx,by,bw,bh],fn,o={}){const pk=Lz.id()+Lz.plc(x/T-OX,y/T-OY-.5),k=pk+key;let s=SPR.get(k);if(!s){const q=1.8;s=mk(bw*q,bh*q);const g=s.getContext('2d');g.scale(q,q);g.translate(-bx,-by);g.lineCap=g.lineJoin='round';fn(g);const G=palAt(x/T-OX,y/T-OY-.5),tr=g.getTransform();treat(s,tr,bx,by,bw,bh,()=>G,{...o});SC5.skin&&SC5.skin(s,g,bx,by,bw,bh);if(SPR.size>140)SPR.delete(SPR.keys().next().value);SPR.set(k,s)}return s},
 stamp(g,key,x,y,b,fn,o){const s=Lz.brush.sprite(key,x,y,b,fn,o);g.drawImage(s,x+b[0],y+b[1],b[2],b[3])}};
}
