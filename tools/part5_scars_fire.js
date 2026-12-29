// ================= where she rests. a small red fire that hangs in the air. only she can see it, so nobody mentions it and it doesn't explain itself =================
{
const {X,Y,OX,OY,K5,F5,INKW,USE}=SC5.H,E9=SC5.E,h9=(a,b)=>H0(a+511,b+77,29);
// x, row. never more than a short walk from trouble
const FR=[[137.4,32],[102.2,65],[264.9,40],[356.8,34],[188,41,'mine']].map(([x,y,w],i)=>({x:X(x),y:Y(y),i,w,v:0,h:62}));
let RS=null;
const here=o=>SC5.X.on()?o.w==='mine':!o.w&&!SC5.N.on();
function rest(o){const p=S.p,k=S.sv.k9;RS={o,t:0};if(!o.w)k.fr=o.i;p.vx=0;p.f=o.x>=p.x?1:-1;if(Math.abs(p.x-o.x)<30)p.x=o.x-p.f*32;snd('fire',{v:.5,r:1.3});snd('magic',{v:.3,r:.7})}
const R=SC5.R={rest,FR,on:()=>!!RS,
 // back to the last one she sat at
 back(){const o=FR[S.sv.k9.fr];return o&&!SC5.X.on()?[o.x-32,o.y]:null},
 tick(){const p=S.p;for(const o of FR){if(!here(o)){o.v=0;continue}const d=Math.hypot(p.x-o.x,(p.y-o.y)*1.4),want=RS&&RS.o===o?1.25:clamp((210-d)/150,0,1);o.v+=(want-o.v)*.05;o.h+=((RS&&RS.o===o?42:62)-o.h)*.05;if(o.v>.5&&S.t%46===0)snd('fire',{v:.09*o.v,r:1.5,x:o.x,y:o.y});if(o.v>.3&&S.t%Math.round(26-14*Math.min(1,o.v))===0)S.fx.push({k:'d',x:o.x+R9(-5,5),y:up(o)-R9(14,30),vx:R9(-.25,.25),vy:-R9(.6,1.5),l:44,m:44,c:S.t%2?'#ff5a62':'#ff9a8a',s:R9(.8,1.7),g:-.012})}
  if(!RS)return;const r=RS;r.t++;Input.held={};p.vx=0;p.b.play('kneel');p.b.update(p.x,p.y,p.f,{floor:p.y,wind:.08});if(r.t===34){p.hp=S.sv.max;p.b.heal();sfx('heal');ring(r.o.x,up(r.o)-10,'#ff6a72',70);SC5.keep()}if(r.t>84){RS=null;p.b.play('idle')}},
 live(vis,L,sx,sy,z){for(const o of FR){if(!here(o)||!vis(o.x,o.y-30,120))continue;draw9(ctx,o.x,up(o),o.v,S.t+o.i*97);const fl=.94+.06*Math.sin(S.t*.21+o.i);L.push([sx(o.x),sy(up(o)-12),(54+190*o.v)*z*.7*fl,'#ff4a58',.28+.62*Math.min(1,o.v)])}}};
// how high it hangs, and it's never quite still
const up=o=>o.y-o.h+Math.sin(S.t*.035+o.i*2)*3.2;
const R9=(a,b)=>a+Math.random()*(b-a);
// a flame is three tongues, one inside the other, and none of them ever stands still
function draw9(g,x,y,v,t){const q=Math.min(1.25,v),al=.34+.6*Math.min(1,q),H=14+20*q,W0=6+4.4*q;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';
 // the triangle. it's what's burning, and it never gets any smaller
 const T9=[[0,-6],[-9.5,9.4],[9.5,9.4]],tri=k=>{g.beginPath();T9.forEach((p,i)=>i?g.lineTo(p[0]*k,(p[1]-4)*k+4):g.moveTo(p[0]*k,(p[1]-4)*k+4));g.closePath()};
 {const m=g.createRadialGradient(0,-10,1,0,-10,30+30*q);m.addColorStop(0,`rgba(255,60,75,${.16+.3*q})`);m.addColorStop(1,'rgba(255,50,70,0)');g.fillStyle=m;g.fillRect(-62,-72,124,124)}
 const tongue=(w,h,s,c,a)=>{const sw=Math.sin(t*.09+s)*2.2+Math.sin(t*.17+s*2.1)*1.4,hh=h*(1+.09*Math.sin(t*.13+s)+.05*Math.sin(t*.29+s*3));g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.moveTo(-w,-1);g.bezierCurveTo(-w*1.25,-hh*.42,-w*.25+sw*.3,-hh*.52,sw,-hh);g.bezierCurveTo(w*.34+sw*.4,-hh*.56,w*1.25,-hh*.4,w,-1);g.quadraticCurveTo(0,2.6,-w,-1);g.fill()};
 g.save();g.translate(0,-5);
 tongue(W0*1.16,H*1.06,0,'#7d1026',al*.8);tongue(W0,H*.92,1.3,'#e02a44',al*.9);
 // small ones that come and go at the side
 for(const s of [-1,1]){const u=.5+.5*Math.sin(t*.07+s*2);g.save();g.translate(s*W0*.7,0);tongue(W0*.42,H*.5*u,3+s,'#c21f3a',al*.75);g.restore()}
 tongue(W0*.56,H*.6,2.2,q>.5?'#ff8a80':'#d8475a',al*.85);if(q>.45)tongue(W0*.27,H*.34,4,'#ffe6da',(q-.45)*1.3);g.restore();
 g.globalAlpha=.55+.45*Math.min(1,q);tri(1.24);g.fillStyle=INKW;g.fill();tri(1);g.fillStyle=q>.5?'#8d1a30':'#4a1422';g.fill();tri(.98);g.strokeStyle=q>.35?'#ff5a68':'#a82a3e';g.lineWidth=2.1;g.stroke();if(q>.25){g.globalAlpha=Math.min(1,q)*(.7+.3*Math.sin(t*.11));tri(.52);g.fillStyle='#ffb3a4';g.fill()}
 g.globalAlpha=1;g.restore()}
for(const o of FR)if(!o.w)USE.push({x:o.x/T-OX,y:o.y/T-OY,l:'Rest',go:()=>rest(o)});
}
