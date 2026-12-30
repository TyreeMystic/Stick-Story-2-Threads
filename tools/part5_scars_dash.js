// ================= how she dashes: a cut left open behind her, three of her still catching up, and splinters off the triangle =================
{
const {T5r,RED,HOTP,K5}=SC5.kit,h1=(i,s)=>{const v=Math.sin(i*91.7+s*271.3)*43758.5453;return v-Math.floor(v)},LF=20,CW=190,CH=150;
let D=[],SH=[],SX=[],was=0,own=null;const free=[];
// it comes with the triangle. before that she just runs at things
const mine=()=>S&&S.kr&&S.p&&S.p.b.j&&SC5.world&&(S.sv.k9?S.sv.k9.tri:1)&&!(SC5.X.bare&&SC5.X.bare());
// a flat red print of her, the way she was that instant
const print=(p,i)=>{const c=free.pop()||P5FX.mk(CW,CH),g=c.getContext('2d'),m=p.b.j.mid;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,CW,CH);g.save();g.translate(CW/2-m[0],CH/2-m[1]);p.b.draw(g,{color:'#ffd1dc',back:'#dc9fab'});g.restore();g.globalCompositeOperation='source-in';const G=g.createLinearGradient(p.f>0?0:CW,0,p.f>0?CW:0,0);G.addColorStop(.1,'#7a0a22');G.addColorStop(.55,RED);G.addColorStop(1,HOTP);g.fillStyle=G;g.fillRect(0,0,CW,CH);SH.push({c,x:m[0],y:m[1],t:0,i})};
const tick=()=>{const p=S.p,on=p.dash>0&&mine();if(own!==S){own=S;D=[];SH=[];SX=[];was=0}
 for(const q of D)for(const o of q.P)o.t++;for(const q of SH)q.t++;for(const q of SX){q.t++;q.x+=q.vx;q.y+=q.vy;q.vx*=.93;q.vy=q.vy*.95+.12;q.a+=q.va}
 while(SH.length&&SH[0].t>13)free.push(SH.shift().c);SX=SX.filter(q=>q.t<q.l);D=D.filter(q=>q===D[D.length-1]&&on||q.P.length&&q.P[q.P.length-1].t<LF);
 if(!on){was=0;return}
 const m=p.b.j.mid;if(!was){D.push({P:[],s:(S.t*7)%97,f:p.f});for(let i=0;i<8;i++)SX.push({x:m[0]-p.f*R(0,16),y:m[1]+R(-26,22),vx:-p.f*R(.4,3.4)+p.vx*.12,vy:R(-2.6,.8),a:R(0,6),va:R(-.3,.3),r:R(2.4,6),t:0,l:R(18,34)|0})}
 const q=D[D.length-1],e=q.P[q.P.length-1];if(!e||Math.hypot(m[0]-e.x,m[1]-e.y)>3)q.P.push({x:m[0],y:m[1]+2,t:0});if(was%3===1&&SH.length<6)print(p,was);if(was%2===0)SX.push({x:m[0]-p.f*14,y:m[1]+R(-24,26),vx:p.vx*.2,vy:R(-1,.6),a:R(0,6),va:R(-.3,.3),r:R(1.4,3.2),t:0,l:R(10,20)|0});
 if(p.g&&was%2===0)S.fx.push({k:'d',x:p.x-p.f*18,y:p.y-2,vx:-p.f*R(1,4),vy:-R(.6,2.6),l:16,m:16,c:Math.random()<.5?HOTP:RED,s:1.7,g:.16});was++};
// one strand of it. thick by her, nothing at the far end, torn along both edges
const strand=(g,q,off,W0,cols,wv)=>{const P=q.P,n=P.length;if(n<2)return;for(const [k,c] of cols){const A=[],B=[];for(let i=0;i<n;i++){const o=P[i],u=i/(n-1),l=clamp(1-o.t/LF,0,1),w=W0*k*Math.pow(u,.8)*Math.pow(l,1.1)*(i===n-1?.55:1),a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],d=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/d,ny=(b.x-a.x)/d,j=(h1(i,q.s)-.5)*w*.9,j2=(h1(i,q.s+3)-.5)*w*.9,y=o.y+off*(.35+.65*u)+Math.sin(i*.8+q.s+o.t*.16)*wv*(1-l*.6);A.push([o.x+nx*(w+j),y+ny*(w+j)]);B.unshift([o.x-nx*(w+j2),y-ny*(w+j2)])}g.fillStyle=c;g.beginPath();[...A,...B].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill()}};
const draw=g=>{if(!D.length&&!SH.length&&!SX.length)return;g.save();const sq=S.sv.k9&&S.sv.k9.sq;
 for(const q of D){const n=q.P.length;if(n>1){const e=q.P[n-1],s=q.P[0],l=clamp(1-e.t/LF,0,1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.34*l;const G=g.createLinearGradient(s.x,0,e.x||s.x+1,0);G.addColorStop(0,'rgba(255,30,60,0)');G.addColorStop(.5,'rgba(255,50,80,1)');G.addColorStop(.86,'rgba(255,50,80,0)');g.strokeStyle=G;g.lineJoin='round';for(const w of [50,28]){g.lineWidth=w*(.4+.6*l);g.beginPath();q.P.slice(0,Math.max(2,n-1)).forEach((o,i)=>i?g.lineTo(o.x,o.y):g.moveTo(o.x,o.y));g.stroke()}g.restore()}
  strand(g,q,-22,4.4,[[1.7,'#12040a'],[1,RED],[.35,HOTP]],3);strand(g,q,21,5,[[1.6,'#12040a'],[1,sq?'#3f7dff':'#c21a36'],[.35,sq?'#d6e6ff':HOTP]],3);strand(g,q,0,12,[[1.28,'#12040a'],[1,'#8f0f28'],[.72,RED],[.3,'#ffe3e6']],1.6)}
 for(const q of SH){const l=1-q.t/13,k=1+q.t*.012;g.globalAlpha=.85*Math.pow(l,1.4);g.drawImage(q.c,q.x-CW/2*k,q.y-CH/2,CW*k,CH)}
 for(const q of SX){const l=1-q.t/q.l,V=T5r(q.x,q.y,q.r*(.4+.6*l),q.a);g.globalAlpha=Math.min(1,l*1.8);K5(g,'#12040a',2.6,V,1);K5(g,q.r>4?RED:HOTP,1.2,V,1)}g.restore()};
// the ground under all of it can change its numbers when one place turns into the next
SC5.D9=(x,y)=>{for(const q of D)for(const o of q.P){o.x+=x;o.y+=y}for(const q of SH){q.x+=x;q.y+=y}for(const q of SX){q.x+=x;q.y+=y}};
{const t0=wTick;wTick=function(...a){const r=t0.apply(this,a);if(S&&S.kr)tick();return r};
 const g0=gliderDraw;gliderDraw=function(p){if(S&&S.kr&&p===S.p){draw(ctx);for(const f of SC5.bk9)f(ctx)}return g0.apply(this,arguments)}}
}
