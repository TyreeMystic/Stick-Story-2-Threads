// ================= the friends update: emotes, drawings above your head, carrying somebody who's down =================
{const s=Math.sin,np=P5Rig.np,E={
 e_wave:t=>np({lean:-2,bend:3+s(t*.05)*2,tw:14,hd:-5+s(t*.05)*2,aF:136+s(t*.24)*21,xF:1,aB:-8,xB:.93,fx:8,bx:-9}),
 e_laugh:t=>{const j=Math.abs(s(t*.3));return np({py:-2-j*2.6,lean:-7+j*4,bend:-4+j*9,tw:12,hd:-13+j*7,aF:42+j*7,xF:.62,aB:34+j*6,xB:.6,fx:9,bx:-9})},
 e_point:t=>np({py:-3+s(t*.05)*.6,lean:7,bend:4,tw:22,hd:-2,aF:91+s(t*.09)*2,xF:1,aB:-26,xB:.8,fx:15,bx:-13,tb:8}),
 e_dance:t=>{const a=t*.17,k=s(a),q=Math.abs(k);return np({px:k*5,py:-7+q*6,lean:k*8,bend:5-k*7,tw:k*46,hd:-k*9,aF:78+k*66,xF:.82,aB:70-k*70,xB:.82,fx:9,fy:Math.max(0,k)*13,bx:-9,by:Math.max(0,-k)*13,tx:k>0?22:0,tb:k<0?22:0})},
 e_clap:t=>{const k=s(t*.34);return np({py:-1.4+k*.7,lean:2,bend:4,tw:4,hd:-4+k*2,aF:84+k*15,xF:.74,aB:80-k*17,xB:.78,fx:8,bx:-9})},
 e_cry:t=>{const j=s(t*.42)*.9,b=s(t*.06);return np({py:-4+j*.5,lean:13+b*2,bend:22+b*3+j,tw:10,hd:24+b*2,aF:128+j*2,xF:.5,aB:120-j*2,xB:.5,fx:6,bx:-5})},
 e_sit:t=>{const b=s(t*.04);return np({py:-25.5,lean:-9+b,bend:9+b*2,tw:14,hd:2-b*2,aF:-30,xF:.9,aB:-38,xB:.92,fx:27,bx:19,tx:-14,tb:-10})},
 e_draw:t=>{const b=s(t*.13);return np({lean:9,bend:12,tw:12,hd:16,aF:58+b*7,xF:.66+s(t*.21)*.06,aB:66,xB:.55,fx:7,bx:-8})},
 e_held:t=>{const b=s(t*.05);return np({px:-8,py:26+b*.6,lean:4,bend:26,hd:16,rot:86,aF:62+b*4,xF:.95,aB:48-b*4,xB:.95,fx:4,bx:-7,tx:12,tb:18})},
 e_tied:t=>{const k=s(t*.5);return np({py:6,lean:k*6,bend:k*7,tw:0,hd:-6-k*5,aF:6,xF:.8,aB:-4,xB:.8,fx:2+k*2,fy:5,bx:-2+k*2,by:6,tx:24,tb:26})}};for(const k in E)P5Rig.L2[k]=E[k]}
const EM5=[['wave','Wave'],['laugh','Laugh'],['point','Point'],['dance','Dance'],['clap','Clap'],['cry','Cry'],['sit','Sit'],['draw','Draw']],EMN=8;
const em5={sel:0,hold:0,B:null,my:null,d:null,sent:0,pt:{on:0},lk:0};
const emT=()=>G.t*16.667;
const emOk=()=>S&&!V5.on&&!S.seq&&!S.in&&!S.born&&!S.dead&&!S.talk&&!S.fs7&&!N5.ca&&!(typeof du5!=='undefined'&&du5&&du5.got)&&S.p.g&&!S.p.atk&&!S.p.zip&&!S.p.th&&!(S.p.stun>0);
const emOff=()=>{if(S&&S.p)S.p.em5=null};
const emAn=p=>p.em5?'e_'+p.em5:'';
// where the mouse is, and whether it's down: only the drawing needs to know
{const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]},P=em5.pt;
 cv.addEventListener('pointerdown',e=>{[P.x,P.y]=at(e);P.on=1;P.q=[[P.x,P.y,1]]});cv.addEventListener('pointermove',e=>{[P.x,P.y]=at(e);P.mv=1;if(P.on&&P.q&&P.q.length<400)P.q.push([P.x,P.y,0])});addEventListener('pointerup',()=>{P.on=0});addEventListener('pointercancel',()=>{P.on=0})}
// ---- the wheel
function emOpen(){S.mode='emo';em5.sel=-1;em5.o=emT();S.p.em5=null;S.p.vx=0;Input.click=null;sfx('blip');em5.B=EM5.map(([k])=>{const b=new Body(1),q=S.p.b;b.scarf=q.scarf;if(q.c5)try{crew5Apply(b,q.c5)}catch(e){}if(b.fit!==q.fit)b.dress(q.fit);b.play('e_'+k);b.t=R(0,60)|0;return b})}
const emAt=i=>{const a=-Math.PI/2+i/EMN*TAU;return [W/2+Math.cos(a)*218,H/2+6+Math.sin(a)*218]};
function emPick(i){const k=EM5[i][0];sfx('select');if(k==='draw'){drOpen();return}S.mode='';S.p.em5=k;S.p.b.play('e_'+k);em5.t0=S.t}
function emStep(cf,bk){const mx=(held('right')?1:0)-(held('left')?1:0),my=(held('down')?1:0)-(held('up')?1:0),P=em5.pt;S.p.b.update(S.p.x,S.p.y,S.p.f,{air:false,floor:S.p.y,wind:S.wind*.4});for(const b of em5.B)b.update(0,0,1,{floor:0});
 if(mx||my){const i=Math.round((Math.atan2(my,mx)+Math.PI/2)/TAU*EMN+EMN)%EMN;if(i!==em5.sel){em5.sel=i;sfx('blip')}}
 if(P.mv){P.mv=0;const d=Math.hypot(P.x-W/2,P.y-H/2-6);if(d>90&&d<330){const i=Math.round((Math.atan2(P.y-H/2-6,P.x-W/2)+Math.PI/2)/TAU*EMN+EMN)%EMN;if(i!==em5.sel){em5.sel=i;sfx('blip')}}}
 for(let i=0;i<8;i++)if(Input.lastTaps&&Input.lastTaps['Digit'+(i+1)]){emPick(i);return}
 const c=takeClick();if(c){for(let i=0;i<EMN;i++){const [x,y]=emAt(i);if(Math.hypot(c.x-x,c.y-y)<76){emPick(i);return}}S.mode='';return}
 if(cf&&em5.sel>=0){emPick(em5.sel);return}if(bk||pressed('emote')){S.mode='';sfx('blip')}}
function emWheel(){const g=ctx,u=clamp((emT()-em5.o)/170,0,1),k=1-Math.pow(1-u,3);g.fillStyle=`rgba(8,5,12,${.62*k})`;g.fillRect(0,0,W,H);g.save();g.globalAlpha=k;
 EM5.forEach(([id,n],i)=>{let [x,y]=emAt(i);x=W/2+(x-W/2)*(.7+.3*k);y=H/2+(y-H/2)*(.7+.3*k);const on=i===em5.sel,r=on?76:68;g.fillStyle=on?'rgba(58,18,30,.97)':'rgba(20,14,26,.94)';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle=on?'#e8293f':'rgba(200,186,210,.28)';g.lineWidth=on?4:1.6;g.stroke();const b=em5.B[i];if(b&&b.j){g.save();g.translate(x,y+(id==='sit'?28:34));const z=on?.86:.76;g.scale(z,z);b.draw(g,{rim:REG[S.reg].rim,rd:1.1});g.restore()}text(n,x,y+r-15,on?17:15,on?'#fff':'#d8cddf','center',SF,'700')});
 text(em5.sel>=0?EM5[em5.sel][1]:'Emotes',W/2,H/2+2,30,'#fff3dc','center',SF,'700');g.restore();hint(pad()?['@left','@right','aim','@confirm','do it','@back','close']:['1','to','8','or click','@back','close'],W/2,H-34,'center','#fff3dc',16)}
// ---- drawings. a stroke is a colour, a width, and points on a 256 by 192 sheet, three letters each
const DRC=['#1c1620','#e8293f','#ff8a2a','#ffc93a','#3fae5a','#3a8fe0','#8a5ad8','#ffffff'],DRW=[3,7,15],DRA='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',DRMAX=700;
const drPack=L=>L.map(s=>''+s.c+s.w+s.p.map(([x,y])=>{const v=clamp(Math.round(x),0,255)<<8|clamp(Math.round(y),0,255);return DRA[v>>12&15]+DRA[v>>6&63]+DRA[v&63]}).join('')).join('.');
function drRead(s){if(typeof s!=='string'||!s||s.length>2600)return null;const L=[];let n=0;for(const q of s.split('.')){if(!/^[0-7][0-2](?:[A-P][A-Za-z0-9_-]{2})+$/.test(q)||L.length>=160)return null;const p=[];for(let i=2;i<q.length;i+=3){const v=DRA.indexOf(q[i])<<12|DRA.indexOf(q[i+1])<<6|DRA.indexOf(q[i+2]);p.push([v>>8,Math.min(192,v&255)])}n+=p.length;L.push({c:+q[0],w:+q[1],p})}return n>DRMAX?null:L}
function drInk(g,L,x,y,k){g.save();g.beginPath();g.rect(x,y,256*k,192*k);g.clip();g.lineCap=g.lineJoin='round';for(const s of L){g.strokeStyle=g.fillStyle=DRC[s.c];g.lineWidth=DRW[s.w]*k;const p=s.p;if(p.length<2){g.beginPath();g.arc(x+p[0][0]*k,y+p[0][1]*k,DRW[s.w]*k/2,0,TAU);g.fill();continue}g.beginPath();g.moveTo(x+p[0][0]*k,y+p[0][1]*k);for(let i=1;i<p.length-1;i++)g.quadraticCurveTo(x+p[i][0]*k,y+p[i][1]*k,x+(p[i][0]+p[i+1][0])/2*k,y+(p[i][1]+p[i+1][1])/2*k);const e=p[p.length-1];g.lineTo(x+e[0]*k,y+e[1]*k);g.stroke()}g.restore()}
const drSheet=L=>{const c=document.createElement('canvas');c.width=400;c.height=300;const g=c.getContext('2d');g.fillStyle='#f6ecd6';g.fillRect(0,0,400,300);drInk(g,L,0,0,400/256);return c};
const DRX=W/2-320,DRY=62,DRK=2.5;   // the pad on the screen: 640 by 480
function drOpen(){S.mode='draw5';S.p.em5='draw';S.p.b.play('e_draw');em5.d={L:[],c:0,w:1,x:W/2,y:DRY+240,s:null,n:0,pad:lastDevice==='pad'};em5.pt.q=null;em5.pt.on=0;Input.click=null}
function drEnd(send){const d=em5.d;em5.d=null;S.mode='';emOff();if(!send||!d||!d.L.length){sfx('blip');return}const s=drPack(d.L);if(!drRead(s))return;G.save.p5Drw=s;saveGame();em5.my={c:drSheet(d.L),t:emT()};sfx('select');snd('paper',{v:.9});if(N5.on&&N5.pl.size)n5Out('_dr',s)}
const DRB=[['Undo',d=>{d.s=null;const s=d.L.pop();if(s)d.n-=s.p.length;sfx('blip')}],['Clear',d=>{d.L=[];d.n=0;d.s=null;sfx('blip')}],['Last one',d=>{const L=drRead(G.save.p5Drw);if(L){d.L=L;d.n=L.reduce((a,s)=>a+s.p.length,0);d.s=null;snd('paper',{v:.6})}else sfx('clang')}],['Show it',()=>drEnd(1)],['Close',()=>drEnd(0)]];
const drHit=(x,y)=>{for(let i=0;i<8;i++)if(Math.hypot(x-(DRX-50),y-(DRY+30+i*60))<27)return ['c',i];for(let i=0;i<3;i++)if(Math.hypot(x-(DRX+690),y-(DRY+34+i*56))<27)return ['w',i];for(let i=0;i<5;i++)if(x>DRX+i*130&&x<DRX+i*130+120&&y>DRY+494&&y<DRY+536)return ['b',i];return null},drIn=(x,y)=>x>=DRX&&x<=DRX+640&&y>=DRY&&y<=DRY+480;
function drStep(){const d=em5.d,P=em5.pt,p=S.p;if(!d){S.mode='';return}p.b.play('e_draw');p.b.update(p.x,p.y,p.f,{air:false,floor:p.y,wind:S.wind*.4});Input.click=null;
 const pt=(x,y,down)=>{const X=(x-DRX)/DRK,Y=(y-DRY)/DRK;if(down||!d.s){if(d.n>=DRMAX||d.L.length>=150)return;d.s={c:d.c,w:d.w,p:[[X,Y]]};d.L.push(d.s);d.n++;return}const q=d.s.p[d.s.p.length-1];if(Math.hypot(X-q[0],Y-q[1])>2.4&&d.n<DRMAX){d.s.p.push([clamp(X,0,255),clamp(Y,0,192)]);d.n++}};
 const tap=(x,y)=>{const h=drHit(x,y);if(!h)return false;if(h[0]==='c'){d.c=h[1];sfx('blip')}else if(h[0]==='w'){d.w=h[1];sfx('blip')}else DRB[h[1]][1](d);return true};
 if(P.q){const Q=P.q;P.q=P.on?[]:null;d.pad=false;for(const [x,y,dn] of Q){if(dn){d.s=null;d.no=tap(x,y)||!drIn(x,y);if(!em5.d||S.mode!=='draw5')return}if(!d.no){if(drIn(x,y))pt(x,y,dn);else d.s=null}}if(!P.on)d.s=null}
 if(P.mv){P.mv=0;d.x=P.x;d.y=P.y;d.pad=false}
 // a stick, or the arrows: a pen you steer
 const g=pad(),ax=g?g.axes[0]||0:0,ay=g?g.axes[1]||0:0,mx=Math.abs(ax)>.18?ax:(held('right')?1:0)-(held('left')?1:0),my=Math.abs(ay)>.18?ay:(held('down')?1:0)-(held('up')?1:0);
 if(mx||my){d.pad=true;d.v=Math.min(1,(d.v||.3)+.04);d.x=clamp(d.x+mx*8*d.v,DRX-60,DRX+710);d.y=clamp(d.y+my*8*d.v,DRY,DRY+530)}else d.v=.3;
 if(d.pad){if(held('jump')){const f=pressed('jump');if(f){d.s=null;d.no=tap(d.x,d.y)||!drIn(d.x,d.y);if(!em5.d||S.mode!=='draw5')return}if(!d.no&&drIn(d.x,d.y))pt(d.x,d.y,f)}else d.s=null}
 const T=Input.lastTaps||{};for(let i=0;i<8;i++)if(T['Digit'+(i+1)]){d.c=i;sfx('blip')}if(T.KeyZ&&(Input.keys.ControlLeft||Input.keys.ControlRight)||T.Backspace||pressed('attack')&&lastDevice==='pad'){DRB[0][1](d);return}
 if(pressed('cycle')&&lastDevice==='pad'){d.c=(d.c+1)%8;sfx('blip')}if(pressed('heal')&&lastDevice==='pad'){d.w=(d.w+1)%3;sfx('blip')}
 if(T.Enter||pressed('tool')&&lastDevice==='pad'){drEnd(1);return}if(T.Escape||pressed('dash')&&lastDevice==='pad')drEnd(0)}
function drPad(){const g=ctx,d=em5.d;if(!d)return;g.fillStyle='rgba(8,5,12,.72)';g.fillRect(0,0,W,H);g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=22;g.shadowOffsetY=6;g.fillStyle='#f6ecd6';g.fillRect(DRX,DRY,640,480);g.shadowColor='transparent';drInk(g,d.L,DRX,DRY,DRK);if(!d.L.length)text('Draw something. It pops up above your head.',W/2,DRY+240,22,'rgba(90,70,60,.5)','center',SF,'italic 600');
 DRC.forEach((c,i)=>{const y=DRY+30+i*60;g.fillStyle=c;g.beginPath();g.arc(DRX-50,y,d.c===i?24:18,0,TAU);g.fill();g.strokeStyle=d.c===i?'#ffb056':'rgba(255,255,255,.35)';g.lineWidth=d.c===i?4:1.6;g.stroke()});
 DRW.forEach((w,i)=>{const y=DRY+34+i*56;g.fillStyle=d.w===i?'rgba(232,41,63,.35)':'rgba(255,255,255,.08)';g.beginPath();g.arc(DRX+690,y,25,0,TAU);g.fill();g.fillStyle='#fff3dc';g.beginPath();g.arc(DRX+690,y,w*.95,0,TAU);g.fill()});
 const left=1-d.n/DRMAX;g.fillStyle='rgba(255,255,255,.12)';g.fillRect(DRX+684,DRY+230,12,230);g.fillStyle=left<.15?'#ff5a4a':'#e8293f';g.fillRect(DRX+684,DRY+460-230*left,12,230*left);text('ink',DRX+690,DRY+474,14,'#c9bfd0','center',SF,'600');
 const h=drHit(d.x,d.y);DRB.forEach(([n],i)=>{const x=DRX+i*130,on=h&&h[0]==='b'&&h[1]===i;g.fillStyle=i===3?on?'#ff4a5c':'#c4213a':on?'rgba(255,255,255,.22)':'rgba(255,255,255,.1)';g.beginPath();g.roundRect(x,DRY+494,120,42,9);g.fill();text(n,x+60,DRY+516,18,'#fff','center',SF,'700')});
 if(d.pad){g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(d.x,d.y,DRW[d.w]*DRK/2+4,0,TAU);g.stroke();g.strokeStyle='#17111d';g.lineWidth=2;g.stroke()}g.restore();
 hint(lastDevice==='pad'?['@jump','draw','@cycle','colour','@heal','size','@attack','undo','@tool','show it','@dash','close']:['1','to','8','colour','Enter','show it','Esc','close'],W/2,H-30,'center','#fff3dc',15)}
n5Msg._dr=(d,f)=>{const q=N5.pl.get(f),now=n5Now();if(!q||now-(q.drT||-1e5)<1500)return;q.drT=now;if((G.save.set||{}).p5Draw===false)return;const L=drRead(d);if(!L)return;q.dr={c:drSheet(L),t:emT()};if(S&&Math.hypot(q.x-S.p.x,q.y-S.p.y)<1400)snd('paper',{v:.7})};
const DRT=10000;function drCard(o,x,y,z){const u=emT()-o.t;if(u>DRT)return false;const a=clamp(u/220,0,1),b=clamp((DRT-u)/300,0,1),k=(a<1?1-Math.pow(1-a,3)*(1-a*.9):1)*b*clamp(z,.85,1.25)*(1+.12*Math.sin(Math.min(1,u/420)*Math.PI)),w=184,h=138,g=ctx;if(k<=.02)return true;const X=clamp(x,w*k/2+12,W-w*k/2-12),Y=Math.max(y,h*k+26);
 g.save();g.translate(X,Y);g.rotate(Math.sin(u*.0018)*.022);g.scale(k,k);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=10;g.fillStyle='#f6ecd6';g.beginPath();g.moveTo(-9,-11);g.lineTo(9,-11);g.lineTo(0,3);g.fill();g.fillRect(-w/2-5,-h-16,w+10,h+10);g.shadowColor='transparent';g.drawImage(o.c,-w/2,-h-11,w,h);g.strokeStyle='rgba(60,40,40,.35)';g.lineWidth=1;g.strokeRect(-w/2-5,-h-16,w+10,h+10);g.restore();return true}
// ---- what goes on round somebody doing one
function emFx(b,x,y,f){const n=b.name;if(!n||n[0]!=='e'||n[1]!=='_')return;const t=S.t;if(Math.hypot(x-S.p.x,y-S.p.y)>1100)return;
 if(n==='e_clap'&&t%18===0)snd('soft',{v:.34,r:2.5+R(0,.3),x,y});else if(n==='e_dance'){if(t%18===0)foot(x,y,.35);if(t%9===0)puff(x+R(-14,14),y,1,'#b9c4bd',1,{vy:-.4})}else if(n==='e_cry'){if(t%16===0)S.fx.push({k:'d',x:x+f*R(8,13),y:y-R(62,68),vx:f*R(.2,.7),vy:.4,l:30,m:30,c:'#9fd8ff',s:2.6,g:.16})}}
function emMarks(b,x,y,f,z){const n=b.name;if(n!=='e_laugh'&&n!=='e_dance')return;const g=ctx,t=S.t;g.save();for(let i=0;i<2;i++){const u=((t+i*30)%60)/60;g.globalAlpha=Math.sin(u*Math.PI)*.95;g.shadowColor='#000';g.shadowBlur=5;const X=x+(f*(22+u*20)+(i?-6:6))*z,Y=y-(92+u*26)*z;if(n==='e_laugh')text(i?'ha':'HA',X,Y,(i?15:19)*z*.8,'#fff3dc','center',SF,'800');else text(i?'♪':'♫',X,Y,22*z*.8,['#ffc93a','#ff8a9a'][i],'center',SF,'700')}g.restore()}
// ---- carrying. whoever is carried goes where the one carrying them goes
function caDrop(say){const c=N5.ca;if(!c)return;N5.ca=null;n5Out('_ca',[c.s,0]);if(say){sfx('blip');n5c.cd5=S.t+30}}
n5Msg._ca=(d,f)=>{if(!Array.isArray(d)||!n5Slot(d[0]))return;const M=N5.cr||(N5.cr=new Map());if(d[0]===N5.me){if(!N5.dn)return;if(d[1]){N5.dn.cb=f;N5.dn.cg=0;const q=N5.pl.get(f);if(q)n5Feed(q.name+' is carrying you')}else if(N5.dn.cb===f)N5.dn.cb=null;return}if(d[1])M.set(d[0],f);else if(M.get(d[0])===f)M.delete(d[0])};
// is somebody holding me? true when it moved me
function caMe(){const d=N5.dn,p=S.p;if(!d||d.cb==null)return false;const q=N5.pl.get(d.cb);if(!q||!q.on||q.gone||q.down||q.dead||q.pl!==n5Place()||Math.hypot(q.x-p.x,q.y-p.y)>700&&(d.cg=(d.cg||0)+1)>20){d.cb=null;p.vx=p.vy=0;return false}d.t=Math.min(d.t,400);p.x=q.x;p.y=q.y;p.vx=q.vx||0;p.vy=0;p.f=q.f;p.g=true;const b=p.b;b.lash=b.trail=b.tether=b.grip=null;b.tilt=0;b.play('e_held');b.update(p.x,p.y,p.f,{air:true,floor:1e6,wind:-p.vx*.1});return true}
function caTick(){const p=S.p,M=N5.cr;if(M)for(const [d,c] of M){const q=N5.pl.get(d),k=N5.pl.get(c);if(!q||!q.down||!k||!k.on||k.gone||k.down)M.delete(d)}
 const c=N5.ca;if(c){const q=N5.pl.get(c.s);if(!q||q.gone||!q.on||!q.down||N5.dn||S.dead||S.seq||q.pl!==n5Place()&&++c.w>60){caDrop();return}c.t++;if(!n5Busy()&&c.t>12&&em5.put){em5.put=0;caDrop(1)}em5.put=0;return}
 em5.put=0;if(n5Busy()||N5.dn||!(p.g||p.swm)||p.atk||n5c.cd5>S.t)return;let b=null,bd=84;for(const q of N5.pl.values())if(q.down&&q.on&&!q.gone&&!(M&&M.has(q.slot))){const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;b=q}}em5.near=b;if(b&&!prompt&&!S.talk&&pressed('up')){N5.ca={s:b.slot,t:0,w:0};emOff();n5t.up=0;p.th=null;n5Out('_ca',[b.slot,1]);snd('cloth',{v:.7});sfx('select')}}
function caPlace(){const M=N5.cr,c=N5.ca,put=(q,o)=>{if(!q)return;q.car=1;q.x=o.x;q.y=o.y;q.f=o.f;q.b.play('e_held');q.b.update(q.x,q.y,q.f,{air:true,floor:1e6,wind:0})};if(c)put(N5.pl.get(c.s),S.p);if(M)for(const [d,k] of M){const o=N5.pl.get(k);if(o)put(N5.pl.get(d),o)}}
// ---- the hooks
{const c0=control;control=function(){const p=S.p;
  if(typeof duHeld==='function'&&duHeld())return;
  if(N5.ca){const h=Input.held,k={...h};em5.put=pressed('dash')?1:0;for(const a of ['attack','dash','tool','parry','cycle','swap'])delete k[a];Input.held=k;try{c0()}finally{Input.held=h}if(S&&S.p===p){p.vx=clamp(p.vx,-3,3);if(p.vy<-11)p.vy=-11}return}
  if(p.em5&&(held('left')||held('right')||held('jump')||held('attack')||held('dash')||held('tool')||held('parry')||held('heal')||held('down')||!p.g||p.stun>0||p.guard))p.em5=null;
  if(pressed('emote')&&emOk())emOpen();
  return c0()};
 const m0=menu;menu=function(mk){if(S.mode==='emo'){emStep(pressed('confirm')||pressed('jump'),pressed('back')||pressed('pause'));return}if(S.mode==='draw5'){drStep();return}return m0(mk)};
 const d0=menus;menus=function(){if(S.mode==='emo')return emWheel();if(S.mode==='draw5')return drPad();return d0()};
 const l0=live;live=function(p,mk){const r=l0(p,mk);if(S&&S.p){emFx(S.p.b,S.p.x,S.p.y,S.p.f);if(N5.on){for(const q of N5.pl.values())if(q.on&&!q.gone)emFx(q.b,q.x,q.y,q.f);if(n5On())caTick()}else N5.ca=null}return r};
 const n0=n5Draw;n5Draw=function(L,sx,sy,z){for(const q of N5.pl.values())q.car=0;if(N5.ca||N5.cr&&N5.cr.size)caPlace();return n0(L,sx,sy,z)};
 const h0=hud;hud=function(sx,sy){const r=h0(sx,sy);if(!S||V5.on)return r;const z=sx(1)-sx(0),p=S.p,g=ctx;if(!S.seq){if(!S.mode)emMarks(p.b,sx(p.x),sy(p.y),p.f,z);if(em5.my&&!drCard(em5.my,sx(p.x),sy(p.y-96),z/1.6))em5.my=null;
   if(N5.on)for(const q of N5.pl.values()){if(!q.on||q.gone)continue;const x=sx(q.x),y=sy(q.y);if(x<-60||x>W+60||y<-40||y>H+160)continue;emMarks(q.b,x,y,q.f,z);if(q.dr&&!drCard(q.dr,x,sy(q.y-134),z/1.6))q.dr=null}
   if(n5On()&&!n5Busy()){if(N5.ca)hint(['@dash','put down','@heal','hold: get them up'],clamp(sx(p.x),200,W-200),sy(p.y)+44,'center','#fff3dc',15);else if(em5.near&&em5.near.down&&!prompt&&Math.hypot(em5.near.x-p.x,em5.near.y-p.y)<90)hint(['@up','carry'],sx(em5.near.x),sy(em5.near.y)+40,'center','#fff3dc',15)}}return r}}
