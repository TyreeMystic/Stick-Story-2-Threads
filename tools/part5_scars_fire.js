// ================= where she rests. a small red fire that hangs in the air. only she can see it, so nobody mentions it and it doesn't explain itself =================
{
const {X,Y,OX,OY,K5,F5,INKW,USE}=SC5.H,E9=SC5.E,h9=(a,b)=>H0(a+511,b+77,29);
// x, row. never more than a short walk from trouble
const FR=[[137.4,32],[102.2,65],[264.9,40],[356.8,34],[188,41,'mine'],[74,70,'cave'],[154,71.3,'cave']].map(([x,y,w],i)=>({x:X(x),y:Y(y),i,w,v:0,h:62}));
let RS=null;
// not one of them is there until she has the triangle (k9.tri)
const has=()=>!!S.sv.k9.tri,here=o=>SC5.L.on()&&!SC5.X.on()?o.l===SC5.L.id():!o.l&&has()&&(SC5.X.on()?(o.w==='cave'?SC5.X.st().got:o.w==='mine'&&SC5.X.st().s!=='cave'):!o.w&&!SC5.N.on());
function rest(o,then){const p=S.p,k=S.sv.k9;RS={o,t:0,then};if(o.l)SC5.L.st().cp=[o.x-32,o.fy||o.y];else if(!o.w)k.fr=o.i;p.vx=0;p.f=o.x>=p.x?1:-1;if(Math.abs(p.x-o.x)<42)p.x=o.x-p.f*42;snd('fire',{v:.5,r:1.3});snd('magic',{v:.3,r:.7})}
const R=SC5.R={rest,FR,has,on:()=>!!RS,
 // back to the last one she sat at
 back(){const o=FR[S.sv.k9.fr];return o&&!SC5.alt()?[o.x-32,o.y]:null},
 tick(){const p=S.p;for(const o of FR){if(!here(o)){o.v=0;continue}const d=Math.hypot(p.x-o.x,(p.y-o.y)*1.4),want=RS&&RS.o===o?1.25:clamp((210-d)/150,0,1);o.v+=(want-o.v)*.05;o.h+=((RS&&RS.o===o?42:62)-o.h)*.05;if(o.v>.5&&S.t%46===0)snd('fire',{v:.09*o.v,r:1.5,x:o.x,y:o.y});if(o.v>.3&&S.t%Math.round(26-14*Math.min(1,o.v))===0)S.fx.push({k:'d',x:o.x+R9(-5,5),y:up(o)-R9(14,30),vx:R9(-.25,.25),vy:-R9(.6,1.5),l:44,m:44,c:S.t%2?'#ff5a62':'#ff9a8a',s:R9(.8,1.7),g:-.012})}
  SC5.K.tick();if(!RS)return;const r=RS;r.t++;p.vx=0;p.b.play('kneel');p.b.update(p.x,p.y,p.f,{floor:p.y,wind:.08});if(r.t===34){p.hp=S.sv.max;p.b.heal();S.sv.w7U=0;sfx('heal');ring(r.o.x,up(r.o)-10,'#ff6a72',70);SC5.keep()}
  if(SC5.K.open()){SC5.K.step();return}if(r.t<52)return;const end=()=>{RS=null;p.b.play('idle');Input.prev={...Input.held};r.then&&r.then()};
  // the first time, it shows her. after that she can ask
  if(r.then&&r.t>78||pressed('confirm')||pressed('up'))SC5.K.show(end);else if(!r.then&&['left','right','jump','back','pause','attack','dash','down'].some(a=>pressed(a)))end()},
 wait:()=>!!RS&&RS.t>=52&&!RS.then,
 live(vis,L,sx,sy,z){for(const o of FR){if(!here(o)||!vis(o.x,o.y-30,120))continue;draw9(ctx,o.x,up(o),o.v,S.t+o.i*97);const fl=.94+.06*Math.sin(S.t*.21+o.i);L.push([sx(o.x),sy(up(o)-12),(36+140*o.v)*z*.7*fl,'#ff4a58',.14+.46*Math.min(1,o.v)])}}};
// how high it hangs, and it's never quite still
const up=o=>o.y-o.h+Math.sin(S.t*.035+o.i*2)*3.2;
const R9=(a,b)=>a+Math.random()*(b-a);
// soft tongues of flame wrapped round the triangle: it sits down inside the fire, and the fire comes off it
const TR=[[0,-6.6],[6.7,5],[-6.7,5]];
function draw9(g,x,y,v,t){const q=clamp(v,0,1.25),n=Math.min(1,q),H=30+16*q,W0=13.5+2.5*q;g.save();g.translate(x,y);g.scale(.76,.76);g.lineCap=g.lineJoin='round';
 {const m=g.createRadialGradient(0,-8,1,0,-8,36+30*q);m.addColorStop(0,`rgba(255,60,75,${.08+.2*q})`);m.addColorStop(1,'rgba(255,50,70,0)');g.fillStyle=m;g.fillRect(-68,-76,136,136)}
 // one tongue: round at the bottom, one sharp tip, never still. x0 = where it stands, ln = which way it leans
 const tongue=(x0,w,h,ln,s,c0,c1,a)=>{const sw=ln+Math.sin(t*.08+s)*2.4+Math.sin(t*.17+s*2.1)*1.3,hh=h*(1+.07*Math.sin(t*.12+s)+.04*Math.sin(t*.27+s*3)),b=9,m=g.createLinearGradient(0,b,0,-hh);m.addColorStop(0,c1);m.addColorStop(.45,c0);m.addColorStop(1,c0);g.globalAlpha=a;g.fillStyle=m;g.beginPath();g.moveTo(x0,b);g.bezierCurveTo(x0-w*1.15,b,x0-w*1.3,-hh*.2,x0-w*.62+sw*.2,-hh*.46);g.bezierCurveTo(x0-w*.25+sw*.4,-hh*.66,x0+sw*.5,-hh*.76,x0+sw,-hh);g.bezierCurveTo(x0+w*.2+sw*.8,-hh*.68,x0+w*.5+sw*.4,-hh*.56,x0+w*.74+sw*.2,-hh*.4);g.bezierCurveTo(x0+w*1.3,-hh*.12,x0+w*1.12,b,x0,b);g.fill()},al=.2+.56*n;
 tongue(-W0*.5,W0*.62,H*.62,-6,1.1,'#8d1428','#6d0f22',al);tongue(W0*.52,W0*.6,H*.72,6.5,2.7,'#8d1428','#6d0f22',al);
 tongue(0,W0*1.05,H*1.04,0,0,'#a3172f','#7d1026',al);
 tongue(-W0*.42,W0*.5,H*.5,-4.5,1.4,'#e02a44','#c21f3a',al*.9);tongue(W0*.44,W0*.48,H*.58,5,3,'#e02a44','#c21f3a',al*.9);
 tongue(0,W0*.86,H*.86,0,.5,'#ec3449','#d0263f',al*.95);
 if(q>.06){tongue(0,W0*.62,H*.64,0,1.2,'#ff7468','#f0485a',n*.75);tongue(0,W0*.34,H*.46,0,2,'#ffd2bd','#ff9a86',n*.72)}
 // the triangle. it's what's burning, and it never gets any smaller
 const tri=k=>{g.beginPath();TR.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]*k,(p[1]+1)*k-1));g.closePath()};
 g.globalAlpha=.35+.5*n;tri(1);g.strokeStyle='#4a0b1b';g.lineWidth=3.6;g.stroke();g.fillStyle='#4a0b1b';g.fill();if(q>.08){g.globalAlpha=n*(.82+.18*Math.sin(t*.11));tri(.86);g.fillStyle='#ffe3d3';g.fill()}g.globalAlpha=.4+.5*n;tri(1);g.strokeStyle=q>.35?'#ff5a66':'#b02c40';g.lineWidth=1.6;g.stroke();
 // loose sparks, going up and round again
 for(let i=0;i<7;i++){const u=(t*.0055+h9(i,2))%1,sx=(h9(i,3)-.5)*30+Math.sin(t*.04+i*2)*3;g.globalAlpha=(.3+.7*n)*Math.sin(u*Math.PI);g.fillStyle=i%2?'#ff6a70':'#ffb0a0';g.beginPath();g.arc(sx,-22-u*(26+20*q),.8+h9(i,4)*.6,0,TAU);g.fill()}
 g.globalAlpha=1;g.restore()}
// just the triangle, on its own. s = size, q = how lit it is
R.tri=(g,x,y,s,q)=>{g.save();g.translate(x,y);g.scale(s,s);g.lineCap=g.lineJoin='round';const tr=k=>{g.beginPath();for(const [i,p] of [[0,-10],[10,7],[-10,7]].entries())g[i?'lineTo':'moveTo'](p[0]*k,p[1]*k);g.closePath()};tr(1);g.strokeStyle='#4a0b1b';g.lineWidth=5;g.stroke();g.fillStyle='#4a0b1b';g.fill();g.globalAlpha=q;tr(.8);g.fillStyle='#ffe3d3';g.fill();tr(1);g.strokeStyle='#ff5a66';g.lineWidth=2.2;g.stroke();g.restore()};
for(const o of FR)if(!o.w)USE.push({x:o.x/T-OX,y:o.y/T-OY,l:'Rest',if:has,go:()=>rest(o)});
}
