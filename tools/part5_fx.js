// Part V world: painted depth layers, light, water, thread combat, chapters.
const P5FX=(()=>{
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const glows={};
function glow(c){if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];if(glows[c])return glows[c];const k=mk(128,128),g=k.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64),q=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)).join();
 for(const [s,a] of [[0,1],[.12,.72],[.3,.32],[.6,.09],[1,0]])r.addColorStop(s,`rgba(${q},${a})`);g.fillStyle=r;g.fillRect(0,0,128,128);return glows[c]=k}
const add=(x,y,r,c,a=1,sy=1)=>{if(!(a>.004))return;{const m=ctx.getTransform?ctx.getTransform():null;if(m&&m.b===0){const X=m.a*x+m.e,Y=m.d*y+m.f,rr=r*Math.abs(m.a);if(X<-rr||X>cv.width+rr||Y<-rr*sy||Y>cv.height+rr*sy)return}}ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;ctx.drawImage(glow(c),x-r,y-r*sy,r*2,r*2*sy);ctx.restore()};
const LW=320,LH=180,lm=mk(LW,LH),lg=lm.getContext('2d');
function light(ambient,list){lg.globalCompositeOperation='source-over';lg.globalAlpha=1;lg.fillStyle=ambient;lg.fillRect(0,0,LW,LH);lg.globalCompositeOperation='lighter';
 for(const [x,y,r,c,a] of list){if(x<-r||x>W+r||y<-r||y>H+r)continue;lg.globalAlpha=a;lg.drawImage(glow(c),(x-r)/4,(y-r)/4,r/2,r/2)}
 if(low5()&&vg){lg.globalCompositeOperation='source-over';lg.globalAlpha=1;lg.drawImage(vg,0,0,LW,LH)}
 ctx.save();ctx.globalCompositeOperation='multiply';ctx.imageSmoothingEnabled=true;ctx.drawImage(lm,0,0,W,H);ctx.restore()}
const b1=mk(320,180),g1=b1.getContext('2d'),b2=mk(80,45),g2=b2.getContext('2d'),b3=mk(320,180),g3=b3.getContext('2d'),low5=()=>/^(low|perf)$/.test(gfx5());
function bloom(a=.5){g1.globalCompositeOperation='copy';g1.drawImage(cv,0,0,cv.width,cv.height,0,0,320,180);g1.globalCompositeOperation='multiply';g1.drawImage(b1,0,0);g1.drawImage(b1,0,0);
 g2.globalCompositeOperation='copy';g2.imageSmoothingEnabled=true;g2.drawImage(b1,0,0,80,45);
 // both glows go into one small picture first, so the screen is only covered once
 const md=gfx5()==='mid';g3.globalCompositeOperation='copy';g3.globalAlpha=1;g3.imageSmoothingQuality='high';g3.drawImage(b2,0,0,320,180);if(!md){g3.globalCompositeOperation='lighter';g3.globalAlpha=.6;g3.drawImage(b1,0,0)}
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='low';if(md)a*=1.35;ctx.globalAlpha=a;ctx.drawImage(b3,0,0,W,H);ctx.restore()}
const wm=mk(640,360),wg=wm.getContext('2d');let vg=null;function vignette(c='4,6,16',a=.7){const k=c+a;if(!vg||vg.k!==k){vg=mk(320,180);vg.k=k;const g=vg.getContext('2d'),r=g.createRadialGradient(160,86,62,160,90,198);r.addColorStop(0,`rgba(${c},0)`);r.addColorStop(1,`rgba(${c},${a})`);g.fillStyle=r;g.fillRect(0,0,320,180)}if(!low5())ctx.drawImage(vg,0,0,W,H)}
// mirror the lit picture above the waterline
function water(y,t,tint,deep){if(y>=H)return;const k=cv.width/W,h=H-y;ctx.save();ctx.beginPath();ctx.rect(0,y,W,h);ctx.clip();
 const sh=Math.min(y,h*1.55+14);if(!low5()){wg.globalCompositeOperation='copy';wg.drawImage(cv,0,(y-sh)*k,cv.width,sh*k,0,0,640,sh/2);for(let i=0;i<h;i+=5){const sy=y-i*1.55-7;if(sy<0)break;const w=Math.sin(t*.045+i*.17)*(1+i*.035)+Math.sin(t*.07-i*.07)*(1+i*.02);ctx.drawImage(wm,0,(sy-y+sh)/2,640,3.5,w-8,y+i,W+16,6)}}
 const g=ctx.createLinearGradient(0,y,0,H);g.addColorStop(0,tint);g.addColorStop(1,deep);ctx.fillStyle=g;ctx.fillRect(0,y,W,h);
 ctx.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const yy=y+Math.pow((i*.618)%1,1.4)*h,w=20+(i*37%90)*(.4+(yy-y)/h),x=((i*211+t*(.12+i%4*.06))%(W+200))-100;ctx.fillStyle=`rgba(150,220,225,${.05+.09*Math.max(0,Math.sin(t*.03+i*1.7))})`;ctx.fillRect(x,yy,w,1.6)}
 ctx.fillStyle='rgba(190,240,240,.4)';ctx.fillRect(0,y,W,1.5);ctx.restore()}
return {mk,glow,add,light,bloom,vignette,water};
})();

