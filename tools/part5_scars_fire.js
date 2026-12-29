// ================= where she rests. a small red fire that hangs in the air. only she can see it, so nobody mentions it and it doesn't explain itself =================
{
const {X,Y,OX,OY,K5,F5,INKW,USE}=SC5.H,E9=SC5.E,h9=(a,b)=>H0(a+511,b+77,29);
// x, row. never more than a short walk from trouble
const FR=[[137.4,32],[102.2,65],[264.9,40],[356.8,34],[188,41,'mine']].map(([x,y,w],i)=>({x:X(x),y:Y(y),i,w,v:0,h:62}));
let RS=null;
// not one of them is there until she has the triangle (k9.tri)
const has=()=>!!S.sv.k9.tri,here=o=>has()&&(SC5.X.on()?o.w==='mine':!o.w&&!SC5.N.on());
function rest(o){const p=S.p,k=S.sv.k9;RS={o,t:0};if(!o.w)k.fr=o.i;p.vx=0;p.f=o.x>=p.x?1:-1;if(Math.abs(p.x-o.x)<30)p.x=o.x-p.f*32;snd('fire',{v:.5,r:1.3});snd('magic',{v:.3,r:.7})}
const R=SC5.R={rest,FR,has,on:()=>!!RS,
 // back to the last one she sat at
 back(){const o=FR[S.sv.k9.fr];return o&&!SC5.X.on()?[o.x-32,o.y]:null},
 tick(){const p=S.p;for(const o of FR){if(!here(o)){o.v=0;continue}const d=Math.hypot(p.x-o.x,(p.y-o.y)*1.4),want=RS&&RS.o===o?1.25:clamp((210-d)/150,0,1);o.v+=(want-o.v)*.05;o.h+=((RS&&RS.o===o?42:62)-o.h)*.05;if(o.v>.5&&S.t%46===0)snd('fire',{v:.09*o.v,r:1.5,x:o.x,y:o.y});if(o.v>.3&&S.t%Math.round(26-14*Math.min(1,o.v))===0)S.fx.push({k:'d',x:o.x+R9(-5,5),y:up(o)-R9(14,30),vx:R9(-.25,.25),vy:-R9(.6,1.5),l:44,m:44,c:S.t%2?'#ff5a62':'#ff9a8a',s:R9(.8,1.7),g:-.012})}
  if(!RS)return;const r=RS;r.t++;Input.held={};p.vx=0;p.b.play('kneel');p.b.update(p.x,p.y,p.f,{floor:p.y,wind:.08});if(r.t===34){p.hp=S.sv.max;p.b.heal();sfx('heal');ring(r.o.x,up(r.o)-10,'#ff6a72',70);SC5.keep()}if(r.t>84){RS=null;p.b.play('idle')}},
 live(vis,L,sx,sy,z){for(const o of FR){if(!here(o)||!vis(o.x,o.y-30,120))continue;draw9(ctx,o.x,up(o),o.v,S.t+o.i*97);const fl=.94+.06*Math.sin(S.t*.21+o.i);L.push([sx(o.x),sy(up(o)-12),(54+190*o.v)*z*.7*fl,'#ff4a58',.28+.62*Math.min(1,o.v)])}}};
// how high it hangs, and it's never quite still
const up=o=>o.y-o.h+Math.sin(S.t*.035+o.i*2)*3.2;
const R9=(a,b)=>a+Math.random()*(b-a);
// the owner's sketch: one ragged flame wrapped right round the triangle. [x,y,1] is a tip, and tips stay sharp
const FL=[[425,436,1],[452,492],[461,556],[516,632],[534,684],[575,742,1],[582,680],[612,640],[660,628,1],[631,720],[628,806],[612,902],[662,980],[664,1032],[618,1078],[440,1080],[320,1054],[246,1030],[204,990],[226,956],[211,908],[190,886],[182,822,1],[236,876],[270,850],[256,752],[281,684,1],[322,774,1],[363,738,1],[362,590],[396,500]].map(([x,y,e])=>[(x-435)*.068,(y-1000)*.068,e]),
 TR=[[440,738],[598,1016],[268,992]].map(([x,y])=>[(x-435)*.068,(y-1000)*.068]);
function draw9(g,x,y,v,t){const q=clamp(v,0,1.25),n=Math.min(1,q);g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';
 {const m=g.createRadialGradient(0,-8,1,0,-8,36+30*q);m.addColorStop(0,`rgba(255,60,75,${.14+.3*q})`);m.addColorStop(1,'rgba(255,50,70,0)');g.fillStyle=m;g.fillRect(-68,-76,136,136)}
 // the higher up a point is the more it leans about; far off, the tongues sink
 const pt=([px,py,e],k)=>{const h=Math.max(0,-py)/38,c=Math.sin(t*.075-h*2.6+k)*4.2*h+Math.sin(t*.16-h*5+px*.2+k)*1.5*h,u=.72+.28*q+(e?.09*Math.sin(t*.13+px+k):0);return[px+c,py>0?py:py*u]},
 blob=(s,oy,k)=>{const P=FL.map(p=>{const a=pt(p,k);return[a[0]*s,(a[1]-5)*s+5+oy,p[2]]}),N=P.length,mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];g.beginPath();g.moveTo(P[0][0],P[0][1]);for(let i=1;i<=N;i++){const p=P[i%N],w=P[(i+1)%N];if(p[2])g.lineTo(p[0],p[1]);else{const m=w[2]?w:mid(p,w);g.quadraticCurveTo(p[0],p[1],m[0],m[1])}}g.closePath()},
 tri=k=>{g.beginPath();TR.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]*k,(p[1]+5)*k-5));g.closePath()};
 g.globalAlpha=.36+.6*n;blob(1,0,0);g.strokeStyle=INKW;g.lineWidth=3.4;g.stroke();g.fillStyle=q>.5?'#c41f39':'#8e1a30';g.fill();g.strokeStyle='#ff5d68';g.globalAlpha*=.25+.5*n;g.lineWidth=1;g.stroke();
 if(q>.08){g.globalAlpha=.85*n;blob(.8,1,.7);g.fillStyle='#f0384c';g.fill();g.globalAlpha=.8*n;blob(.58,1.5,1.5);g.fillStyle='#ff7f74';g.fill()}
 // the triangle. it's what's burning, and it never gets any smaller
 g.globalAlpha=.6+.4*n;tri(1);g.strokeStyle=INKW;g.lineWidth=5;g.stroke();g.fillStyle='#3a0c18';g.fill();if(q>.1){g.globalAlpha=n*(.8+.2*Math.sin(t*.11));g.fillStyle='#ffd9cc';g.fill()}g.globalAlpha=.6+.4*n;g.strokeStyle=q>.35?'#ff4a5a':'#a82a3e';g.lineWidth=2;g.stroke();
 // loose sparks, going up and round again
 for(let i=0;i<7;i++){const u=(t*.0055+h9(i,2))%1,sx=(h9(i,3)-.5)*30+Math.sin(t*.04+i*2)*3;g.globalAlpha=(.3+.7*n)*Math.sin(u*Math.PI);g.fillStyle=i%2?'#ff6a70':'#ffb0a0';g.beginPath();g.arc(sx,-18-u*(26+20*q),.9+h9(i,4)*.6,0,TAU);g.fill()}
 g.globalAlpha=1;g.restore()}
for(const o of FR)if(!o.w)USE.push({x:o.x/T-OX,y:o.y/T-OY,l:'Rest',if:has,go:()=>rest(o)});
}
