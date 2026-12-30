// ================= light in the street. the lamps do something now, the rain's wet, and people have shadows =================
{
const {X,Y,HS,mix,h9,K5,fl,PPL}=SC5.H,PI2=Math.PI*2,R0=W5.REG?W5.REG[11]:REG[11],LMP=[50,92.9,105,131.8,152,176.6,201,224],hi=()=>!/^(low|perf)$/.test(gfx5()),floorX=x=>fl(Math.floor(x));
const here=()=>SC5.world&&SC5.world()&&S&&S.p&&!SC5.alt()&&!SC5.N.on()&&S.p.y<Y(40)&&S.p.x>X(41)&&S.p.x<X(236);
const near=x=>{let b=1e9,q=0;for(const l of LMP){const d=X(l)-x;if(Math.abs(d)<Math.abs(b)){b=d;q=l}}return[b,q]};
const STL={t_lull:'#b8a0ff',t_kit:'#ffa050',t_ada:'#ff7a4a',t_ves:'#a88aff'};
// a shadow, going away from whichever lamp's closest, and longer the further off it is
const shade=(g,x,y,h,w)=>{const [d]=near(x),k=clamp(1-Math.abs(d)/620,0,1),a=-Math.sign(d||1)*(14+Math.min(90,Math.abs(d)*.22)*k);g.save();g.fillStyle='rgba(6,2,14,.5)';g.beginPath();g.ellipse(x,y+2,w,4.6,0,0,PI2);g.fill();if(k>.05){const m=g.createLinearGradient(x,0,x+a*1.5,0);m.addColorStop(0,`rgba(6,2,14,${.42*k})`);m.addColorStop(1,'rgba(6,2,14,0)');g.fillStyle=m;g.beginPath();g.moveTo(x-w*.7,y);g.lineTo(x+a*1.5,y+3);g.lineTo(x+a*1.5,y+9);g.lineTo(x+w*.7,y+8);g.closePath();g.fill()}g.restore()};
const cone=(g,x,y,f,t,i)=>{const fk=.94+.06*Math.sin(t*.09+i*7)*Math.sin(t*.023+i);g.save();g.globalCompositeOperation='lighter';let m=g.createRadialGradient(x,y,4,x,y+30,250);m.addColorStop(0,`rgba(255,196,112,${.5*fk})`);m.addColorStop(.22,`rgba(255,160,84,${.2*fk})`);m.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=m;g.fillRect(x-250,y-220,500,500);
 for(let q=0;q<7;q++){const w=30+q*21;m=g.createLinearGradient(0,y,0,f);m.addColorStop(0,`rgba(255,206,132,${.05*fk})`);m.addColorStop(1,'rgba(255,170,90,.004)');g.fillStyle=m;g.beginPath();g.moveTo(x-5-q,y+4);g.lineTo(x+5+q,y+4);g.lineTo(x+w,f);g.lineTo(x-w,f);g.closePath();g.fill()}
 // you only see the rain where there's something to see it by
 g.strokeStyle='rgba(255,226,180,.4)';g.lineWidth=1.2;g.beginPath();for(let k=0;k<16;k++){const v=(t*.035+h9(k,i,811))%1,yy=y+10+v*(f-y-14),w=14+(yy-y)/(f-y)*104,xx=x+(h9(k,i,812)*2-1)*w;g.moveTo(xx,yy);g.lineTo(xx-3,yy+15)}g.stroke();
 m=g.createRadialGradient(0,0,2,0,0,170);m.addColorStop(0,`rgba(255,196,120,${.62*fk})`);m.addColorStop(1,'rgba(255,150,80,0)');{// only as far as there's ground
  const c=Math.floor(x/T)-SC5.H.OX,v=floorX(c);let a=c,b=c;while(c-a<5&&floorX(a-1)===v)a--;while(b-c<5&&floorX(b+1)===v)b++;g.beginPath();g.rect(X(a),f-8,(b-a+1)*T,30);g.clip()}g.translate(x,f+4);g.scale(1,.09);g.fillStyle=m;g.fillRect(-170,-170,340,340);g.restore()};
{const r0=roomsDraw;roomsDraw=function(vis,L,sx,sy,z,...r){if(!here())return r0.call(this,vis,L,sx,sy,z,...r);const g=ctx,t=S.t,A=hi();
 // soft light from up through the eyes, falling across the backs of things
 if(A){g.save();g.globalCompositeOperation='lighter';for(const [x,w,a] of [[74,300,.05],[118,240,.06],[163,340,.05],[212,260,.06]]){const u=X(x),y0=Y(6),y1=Y(34);if(!vis(u,Y(24),900))continue;const m=g.createLinearGradient(0,y0,0,y1);m.addColorStop(0,`rgba(150,170,230,${a*(1.3+.3*Math.sin(t*.008+x))})`);m.addColorStop(1,'rgba(150,170,230,0)');g.fillStyle=m;g.beginPath();g.moveTo(u,y0);g.lineTo(u+w,y0);g.lineTo(u+w-420,y1);g.lineTo(u-420-w*.4,y1);g.closePath();g.fill()}g.restore()}
 // dirt and dark, where a wall meets the ground and where a roof sticks out
 for(const h of HS){const x=X(h.x),w=h.w*T,f=Y(floorX(h.x+h.w/2)),y=Y(h.r);if(!vis(x+w/2,(f+y)/2,w))continue;let m=g.createLinearGradient(0,f-120,0,f);m.addColorStop(0,'rgba(10,4,20,0)');m.addColorStop(1,'rgba(10,4,20,.62)');g.fillStyle=m;g.fillRect(x+2,f-120,w-4,120);m=g.createLinearGradient(0,y+20,0,y+96);m.addColorStop(0,'rgba(8,3,18,.6)');m.addColorStop(1,'rgba(8,3,18,0)');g.fillStyle=m;g.fillRect(x+2,y+20,w-4,76);
  // it's still going, in there
  if(SC5.AF.on()&&!h.tw){const k=.5+.5*Math.sin(t*.07+h.x)*Math.sin(t*.031+h.x*2);L.push([sx(x+w*.32),sy(y+118),(150+30*k)*z*.8,'#ff5a24',.5+.4*k]);if(A)for(let i=0;i<4;i++){const v=(t*.0032*(1+h9(i,h.x|0))+h9(i,h.x|0,3))%1;g.globalAlpha=Math.sin(v*Math.PI)*.9;g.fillStyle=i&1?'#ffb060':'#ff6a34';const u=x+w*(.2+.6*h9(i,h.x|0,4))+Math.sin(t*.03+i*2+h.x)*16;g.fillRect(u,f-150-v*230,2.4,2.4)}g.globalAlpha=1}}
 LMP.forEach((l,i)=>{const x=X(l),f=Y(floorX(l)),y=f-128;if(!vis(x,y+60,420))return;cone(g,x,y,f,t,i);L.push([sx(x),sy(y+34),470*z*.8,'#ffb673',1],[sx(x),sy(y+80),240*z*.8,'#ffe0b0',.85])});
 const o=r0.call(this,vis,L,sx,sy,z,...r);
 for(const q of PPL)if(STL[q.id]&&q.X>0&&vis(q.X,q.Y,320)&&!(q.if&&!q.if())){const s=62*(q.sd||1);L.push([sx(q.X+s),sy(q.Y-78),300*z*.8,STL[q.id],.95],[sx(q.X+s*.3),sy(q.Y-92),190*z*.8,'#fff0e0',.7])}
 for(const q of PPL)if(q.X>0&&!STL[q.id]&&q.b&&vis(q.X,q.Y,60)&&q.Y<Y(41))shade(g,q.X,q.Y,80,17);if(S.p.g)shade(g,S.p.x,S.p.y,80,17);
 // mist, along the bottom of everything
 if(A){g.save();g.globalCompositeOperation='screen';const c0=S.cam.x;for(let i=0;i<9;i++){const u=((i*310+t*(.16+.1*h9(i,831)))%2600+2600)%2600,x=c0-1300+((u-c0*.0)%2600),xx=x,k=clamp((xx/T)-SC5.H.OX,42,235),f=Y(floorX(k));g.save();g.translate(xx,f-6-h9(i,832)*20);g.scale(1,.13);const m=g.createRadialGradient(0,0,4,0,0,250);m.addColorStop(0,'rgba(150,146,200,.2)');m.addColorStop(1,'rgba(150,146,200,0)');g.fillStyle=m;g.fillRect(-250,-250,500,500);g.restore()}g.restore()}
 L.push([sx(S.p.x),sy(S.p.y-46),210*z*.8,'#d8c4e8',.55]);
 // the dark's allowed to be dark now there's something to see by
 REG[11].amb=SC5.AF.on()?'#6d6997':'#8a86ac';const [d]=near(S.p.x);REG[11].rim=mix('#b4bcf0','#ffc88a',clamp(1.15-Math.abs(d)/330,0,1));return o}}
// ---- the front of the picture
let FG=null;const front=()=>{if(FG)return FG;const mk=(w,h,f)=>{const a=P5FX.mk(w,h),b=P5FX.mk(w,h),g=a.getContext('2d'),q=b.getContext('2d');g.fillStyle=g.strokeStyle='#07040d';g.lineCap=g.lineJoin='round';f(g);q.filter='blur(3px)';q.drawImage(a,0,0);return b};
 FG=[mk(640,230,g=>{// a railing somebody drove a cart through
  for(let i=0;i<9;i++){if(i===5)continue;const x=30+i*62,l=i>5?(i-5)*9:0;g.lineWidth=11;g.beginPath();g.moveTo(x,230);g.lineTo(x+l+(i===4?26:0),92+l*.7+(i===4?20:0));g.stroke();g.beginPath();g.moveTo(x+l-11+(i===4?26:0),96+l*.7+(i===4?20:0));g.lineTo(x+l+(i===4?26:0),66+l*.7+(i===4?20:0));g.lineTo(x+l+11+(i===4?26:0),96+l*.7+(i===4?20:0));g.fill()}g.lineWidth=9;g.beginPath();g.moveTo(10,124);g.lineTo(300,130);g.moveTo(388,150);g.lineTo(560,190);g.stroke();g.beginPath();g.moveTo(300,230);for(let i=0;i<=10;i++)g.lineTo(300+i*30,230-30-Math.sin(i*1.9)*14-(i%3)*12);g.lineTo(600,230);g.fill()}),
 mk(620,250,g=>{// roots, from up there
  for(let i=0;i<8;i++){let x=20+i*78,y=-10,w=17-(i%3)*4;for(let k=0;k<6;k++){const nx=x+(h9(i,k,841)-.45)*46,ny=y+22+h9(i,k,842)*24;g.lineWidth=Math.max(1.5,w);g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();if(k>1&&h9(i,k,843)<.5){g.lineWidth=Math.max(1,w*.4);g.beginPath();g.moveTo(nx,ny);g.lineTo(nx+(h9(i,k,844)-.5)*60,ny+24);g.stroke()}x=nx;y=ny;w*=.76}}g.fillRect(0,0,620,12)}),
 mk(420,240,g=>{// a cart on its side, and what fell off it
  g.lineWidth=13;g.beginPath();g.arc(120,160,74,0,TAU);g.stroke();g.lineWidth=7;for(let i=0;i<6;i++){const a=i*Math.PI/3+.3;g.beginPath();g.moveTo(120,160);g.lineTo(120+Math.cos(a)*74,160+Math.sin(a)*74);g.stroke()}g.beginPath();g.moveTo(170,240);g.lineTo(210,120);g.lineTo(390,150);g.lineTo(400,240);g.fill();for(let i=0;i<5;i++){g.beginPath();g.arc(230+i*34,128-(i%2)*8,17,0,TAU);g.fill()}})];return FG};
const FP=[[0,58,1],[1,76,0],[2,98,1],[1,121,0],[0,140,1],[1,166,0],[2,186,1],[0,207,1],[1,214,0]];
{const h0=hud;hud=function(sx,sy,...r){if(here()&&!S.mode&&!S.dead&&hi()&&!S.seq){const g=ctx,z=S.cam.z,k=cv.width/W;g.save();
 // it's been raining for three years. everything's got a bit of itself in the ground
 const X0=S.cam.x-W/2/z,n0=Math.floor(X0/T)-SC5.H.OX-1,n1=n0+Math.ceil(W/z/T)+3;let a=n0,ya=floorX(clamp(n0,43,235));g.globalCompositeOperation='screen';for(let x=n0+1;x<=n1;x++){const y=x===n1?-1:floorX(clamp(x,43,235));if(y===ya)continue;let u0=sx(X(a)),u1=sx(X(x));const v=sy(Y(ya)),hh=Math.min(150*z,v),dh=15*z;
  // not across the front of somebody's stall, if the stall's stood lower down
  for(const q of PPL)if(STL[q.id]&&q.X>0&&Math.abs(q.Y-Y(ya))>6){const d=q.sd||1,s0=sx(q.X+(d>0?-8:-138)),s1=sx(q.X+(d>0?138:8));if(s1>u0&&s0<u1){if(s0-u0>u1-s1)u1=s0;else u0=s1}}
  // and it dies away at both ends. nothing stops in a straight line
  if(u1-u0>30&&v>30&&v<H-4&&a>=42&&u1>0&&u0<W){const e=Math.min(46*z,(u1-u0)/2),P=[];for(let i=0;i<6;i++){P.push([u0+e*i/6,u0+e*(i+1)/6,(i+.5)/6],[u1-e*(i+1)/6,u1-e*i/6,(i+.5)/6])}P.push([u0+e,u1-e,1]);g.save();g.translate(0,v*2);g.scale(1,-1);const wb=Math.sin(S.t*.05)*.8;for(let [p,q,al] of P){p=Math.max(0,p);q=Math.min(W,q);if(q-p<.5)continue;g.globalAlpha=.42*al;g.drawImage(cv,p*k,(v-hh)*k,(q-p)*k,hh*k,p+wb,v-dh,q-p,dh)}g.restore()}a=x;ya=y}
 g.globalCompositeOperation='source-over';const F=front();for(const [i,x,dn] of FP){const c=F[i],s=.92*z,u=W/2+(X(x)-S.cam.x)*1.42*z,w=c.width*s,h=c.height*s;if(u<-w||u>W+w)continue;g.globalAlpha=.94;g.drawImage(c,u-w/2,dn?H-h*.62:-h*.12,w,h)}g.restore()}return h0.call(this,sx,sy,...r)}}
}
