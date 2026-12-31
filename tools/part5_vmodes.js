// ================= the fighting mode: more to pick up, more ways to play, and somewhere to practise =================
{
const V=V5._,{send,pos,body,live5,by,ref,own,as,col,hurt5}=V,F9=()=>V5.s.F,arm=()=>V5.on&&V5.s.c?V5.s.c.arms:0;
let PL=[],pn=0,cc=null,fs=null,hop5=0;
// ---- things to pick up. some are worn there and then, some go in a pocket until they're put down
V5.BITS=['spool','lantern','lantern','bell','boots','big','thimble','drum','snare'];
const WORN={boots:['Quick',480,'#7fe0ff'],big:['Huge',420,'#ffb056'],thimble:['One hit for free',0,'#dfe6f2']};
V5.wear=(f,k,x,y)=>{const w=WORN[k];if(!w)return false;if(k==='thimble')f.shd=1;else f[k==='big'?'bigT':'bts']=w[1];V5.s.words.push({t:w[0],x,y:y-90,c:w[2],l:60,z:22});if(k==='big'){snd('boom',{v:.6,r:.7,x,y});ring(x,y-50,w[2],190)}else snd('twirl',{v:.7,r:1.4,x,y});return true};
const shOff=(f,x,y)=>{f.shd=0;ring(x,y,'#dfe6f2',110);puff(x,y,18,['#dfe6f2','#aab2c4','#fff'],7,{g:.2});snd('clang',{v:.9,r:1.8,x,y})};
V5.shield=(f,h)=>{if(!f.shd||!(h.d>0))return false;shOff(f,f.p.x,f.p.y-46);f.inv5=Math.max(f.inv5,16);send('shd',f.slot);return true};
N5.onMsg('vs:shd',(a,s)=>{const f=V5.on&&by(s);if(f&&!f.loc&&f.shd){const [x,y]=pos(f);shOff(f,x,y-46)}});
// put down. the one who did it says where, so it's in the same place for everybody
V5.put=z=>{if(z.w!=='drum'&&z.w!=='snare')return false;PL.push({i:z.i||0,k:z.w,x:z.x,y:z.y,s:z.s,t:0,sq:0});if(PL.length>10)PL.shift();snd('thunk',{v:.7,r:z.w==='drum'?1.3:1.7,x:z.x,y:z.y});return true};
V5.putAt=f=>{const p=f.p,x=p.x+(p.g?p.f*(f.item==='snare'?44:0):0),y=p.g?floorY(x,p.y-10,3)??p.y:p.y+30;return {i:f.slot*1e4+(++pn),x:Math.round(p.g&&floorY(x,p.y-10,2)==null?p.x:x),y:Math.round(y)}};
const trip=(f,q)=>{q.gone=1;const p=f.p;if(f.loc){as(f,()=>{p.atk=p.th=p.zip=null;p.vx=0;p.vy=0;p.dash=p.sprint=p.dive=0;p.stun=54;p.b.play('hurt',true)});f.fr=Math.min(300,f.fr+8);f.last=q.s;f.lastT=420;send('hp',{s:f.slot,fr:+f.fr.toFixed(1)});send('trp',{i:q.i,s:f.slot})}const [x,y]=pos(f);ring(x,y-40,'#ff4a5e',90);puff(x,y-30,14,['#ff4a5e','#ffd0c8'],5);snd('whip',{v:.9,r:1.3,x,y});V5.s.words.push({t:'Tied',x,y:y-104,c:'#ff8a8f',l:46,z:20})};
N5.onMsg('vs:trp',(a,d)=>{const q=d&&PL.find(q=>q.i===d.i&&!q.gone),f=d&&by(d.s);if(V5.on&&q&&f&&!f.loc)trip(f,q)});
function bits(){for(const q of PL){q.t++;q.sq*=.86;if(q.t>(q.k==='drum'?600:1100))q.gone=1;if(q.gone)continue;for(const f of F9()){if(!f.loc||!live5(f))continue;const p=f.p;
  if(q.k==='drum'){if(Math.abs(p.x-q.x)<42&&p.y>q.y-40&&p.y<q.y+16&&(p.vy>0||p.g&&q.t>20)&&!(f.ht>0)&&!p.zip&&(f.drm||0)<S.t){f.drm=S.t+16;as(f,()=>{p.vy=-17.5;p.y=q.y-34;p.dj=true;p.ad=0;p.dive=0;p.g=false;p.coy=0;p.fall=0;p.bump=22;p.b.play('flip',true)});q.sq=1;snd('heavy',{v:.6,x:q.x,y:q.y});snd('thunk',{v:1,r:.7,x:q.x,y:q.y});ring(q.x,q.y-30,'#fff2b8',90)}}
  else if(q.t>28&&f.slot!==q.s&&f.team!==(by(q.s)||{}).team&&p.g&&Math.abs(p.x-q.x)<46&&Math.abs(p.y-q.y)<16&&!(f.inv5>0)&&!(p.dash>0)){trip(f,q);break}}}PL=PL.filter(q=>!q.gone);
 for(const f of F9())if(f.loc){const k=(f.bigT>0?1:0)+(f.bts>0?2:0)+(f.shd?4:0);if(k!==f.wrn||k&&(S.t+f.slot*7)%40===0){f.wrn=k;send('wr',{s:f.slot,g:f.bigT||0,b:f.bts||0,h:f.shd?1:0})}}}
// whoever's wearing it says so
N5.onMsg('vs:wr',(a,d)=>{const f=V5.on&&d&&by(d.s);if(f&&!f.loc){f.bigT=clamp(+d.g||0,0,420);f.bts=clamp(+d.b||0,0,480);f.shd=d.h?1:0}});
// ---- how big, how quick. worked out on every screen from the same few numbers
function sizes(){const a=arm();for(const f of F9()){f.k0=f.k0||f.k;const giant=a==='big'&&hop5===f.slot,hold=a==='fuse'&&fs&&fs.s===f.slot;if(f.dead>0){f.bts=f.bigT=f.shd=0}if(f.bts>0)f.bts--;if(f.bigT>0)f.bigT--;const g=giant||f.bigT>0,key=(g?1:0)+(f.bts>0?2:0)+(hold?4:0);f.giant=g;if(f.k5!==key){f.k5=key;const k=f.k0;f.k={...k,spd:k.spd*(f.bts>0?1.32:1)*(g?.93:1)*(hold?1.12:1),jmp:k.jmp*(f.bts>0?1.13:1)*(g?1.04:1),pow:k.pow*(giant?1.08:g?1.2:1),wt:k.wt*(giant?1.3:g?1.4:1)}}
  const s=C5CH[f.look.c].s;f.gz=lerpn(f.gz||1,g?1.45:1,.14);for(const b of [f.p.b,f.q&&f.q.b])if(b)b.s=s*(Math.abs(f.gz-1)<.01?1:f.gz);if(f.bts>0&&S.t%4===0){const [x,y]=pos(f);S.fx.push({k:'d',x:x+R(-12,12),y:y-R(0,16),vx:0,vy:-.6,l:18,m:18,c:'#7fe0ff',s:R(2,4),g:0})}}}
// ---- a new weapon for every one of them you put down, and bare hands for the last
const drawer=()=>{const L=V5.ARM.slice(),o=[];let s=V5.s.c.seed%9973||7;while(o.length<7){s=(s*137+61)%9973;o.push(L.splice(s%L.length,1)[0])}return [...o,'fist']};
let DL=null;const dw=f=>DL[clamp(V5.s.sc.pts[f.slot]||0,0,7)];
V5.modeW=f=>arm()==='drawer'?(DL||(DL=drawer()),dw(f)):null;
// ---- the big one
V5.worth=(z,a)=>arm()!=='big'||a.slot===hop5||z.s===hop5?1:0;
const least=x=>F9().filter(f=>f.slot!==x&&!f.gone).sort((a,b)=>(V5.s.sc.pts[a.slot]||0)-(V5.s.sc.pts[b.slot]||0)||a.slot-b.slot)[0];
const crown=s=>{hop5=s;const f=by(s);if(!f)return;const [x,y]=pos(f);ring(x,y-50,'#ffb056',240);snd('boom',{v:.8,r:.6});V5.s.words.push({t:f.name+' is the big one',x,y:y-150,c:'#ffb056',l:80,z:26})};
V5.koed=z=>{if(arm()==='big'&&z.s===hop5&&ref()){const a=by(z.by),n=a&&a.slot!==z.s?a:least(z.s);if(n){crown(n.slot);send('bg5',hop5)}}if(arm()==='fuse'&&fs&&fs.s===z.s&&ref())pass(null)};
// ---- the lit one. hit somebody and it's theirs
const LEN=()=>Math.max(300,660-V5.s.ck/14|0),tell=()=>send('fus',fs);
function pass(s,keep){const L=F9().filter(f=>live5(f));if(s==null){const Q=L.filter(f=>!fs||f.slot!==fs.s);s=(Q.length?Q[Math.random()*Q.length|0]:L[0]||{}).slot;if(s==null){fs=null;tell();return}}fs={s,t:keep?fs.t:LEN(),im:S.t+34};fs.d=fs.t;tell();got()}
const got=()=>{const f=fs&&by(fs.s);if(!f)return;const [x,y]=pos(f);snd('whoosh',{v:.7,r:1.5,x,y});ring(x,y-60,'#ff8a30',90);V5.s.words.push({t:f.p===S.p?'You have it':'Lit',x,y:y-118,c:'#ffb056',l:50,z:f.p===S.p?26:20})};
N5.onMsg('vs:fus',(a,d)=>{if(!V5.on||ref())return;const o=fs&&fs.s;fs=d&&by(d.s)?{s:d.s,t:+d.t||300,d:+d.d||300,im:0}:null;if(fs&&fs.s!==o)got()});
const blow5=s=>{const f=by(s);if(!f)return;const [x,y]=pos(f);snd('boom',{v:1,r:.8,x,y});for(const [r,c] of [[260,'#ffd37a'],[170,'#ff7a28'],[100,'#fff']])ring(x,y-50,c,r);puff(x,y-50,50,['#ffd37a','#ff8a30','#c9341a','#2a0f0e'],11,{g:-.02});S.shake=Math.max(S.shake,16);if(f.loc){f.last=null;V.ko(f,'fuse')}};
N5.onMsg('vs:blw',(a,s)=>{if(V5.on)blow5(s)});
V5.landed=z=>{if(arm()==='fuse'&&ref()&&fs&&z.r==='hit'&&z.s===fs.s&&z.to!==z.s&&S.t>fs.im&&V5.s.ph==='play'){const f=by(z.to);if(f&&live5(f))pass(z.to,1)}};
function fuse(){if(V5.s.ph!=='play'){if(V5.s.ph==='count')fs=null;return}if(ref()){if(!fs){if(V5.s.ck>90)pass(null)}else if(--fs.t<=0){const s=fs.s;fs=null;tell();send('blw',s);blow5(s)}else if(V5.s.ck%45===0)tell()}else if(fs&&fs.t>1)fs.t--;
 if(fs){const f=by(fs.s);if(f&&live5(f)){const [x,y]=pos(f);if(S.t%2===0)S.fx.push({k:'d',x:x+R(-3,3),y:y-88-50*(f.gz||1)-20+R(-3,3),vx:R(-1.6,1.6),vy:R(-2.6,-.4),l:16,m:16,c:S.t%4?'#ffd37a':'#fff',s:R(2,4),g:.06});const n=Math.ceil(fs.t/60);if(n<=5&&n!==fs.n){fs.n=n;snd('tick',{v:1,r:1.2,x,y});S.cam.kx+=0}}}}
// what a computer makes of all that: [x, y, go straight there]
V5.want5=(f,o)=>{const p=f.p;if(arm()==='fuse'&&fs){if(fs.s===f.slot){const q=F9().filter(q=>q!==f&&live5(q)).sort((a,b)=>Math.hypot(pos(a)[0]-p.x,pos(a)[1]-p.y)-Math.hypot(pos(b)[0]-p.x,pos(b)[1]-p.y))[0];return q?[...pos(q),0]:null}const h=by(fs.s);if(h&&live5(h)){const [x,y]=pos(h),d=Math.hypot(x-p.x,y-p.y);if(d<360){const A=V5.s.A,s=x<p.x?1:-1,e=s>0?A.x1-p.x:p.x-A.x0;return [e<200?x-s*420:p.x+s*260,d<150?p.y-120:p.y,1]}}}
 for(const q of PL)if(q.k==='snare'&&q.s!==f.slot&&f.bot>1&&p.g&&Math.abs(q.y-p.y)<20&&Math.abs(q.x-p.x)<110&&(q.x-p.x)*(pos(o)[0]-p.x)>0&&!p.dcd)return [p.x+Math.sign(q.x-p.x)*30,p.y-160,1];return null};
V5.pick5=(f,E)=>arm()==='big'&&f.slot!==hop5?E.find(q=>q.slot===hop5)||null:null;
// ---- somewhere to practise. nobody loses anything
const PR={d:0,on:()=>arm()==='prac'},DN=['Stands still','Jumps about','Guards','Fights back'];V5.PR=PR;V5.now5=()=>({fs,hop5,PL});
V5.practise=(look,map)=>{V5.start({map:map||'tide',rules:'first5',arms:'prac',items:false,time:0,solo:1,players:[{slot:0,look,name:look.name},{slot:1,look:crew5Clean({c:look.c==='tully'?'ida':'tully',name:'Dummy',v:'none'}),name:'Dummy',bot:2}]})};
V5.dummy=f=>{if(!PR.on()||!f.bot||PR.d===3)return null;const h={},p=f.p;if(PR.d===1&&S.t%70<20)h.jump=true;if(PR.d===2)h.parry=S.t%200<185;if(!p.g&&p.x<V5.s.A.cx-60)h.right=true;else if(!p.g&&p.x>V5.s.A.cx+60)h.left=true;if(p.g&&Math.abs(p.x-V5.s.A.cx)>330)h[p.x<V5.s.A.cx?'right':'left']=true;if(!p.g&&p.y>V5.s.spans.reduce((m,s)=>Math.max(m,s.y),-1e9)-20&&p.dj&&S.t%8===0)h.jump=true;return h};
const wipe=()=>{for(const f of F9()){f.fr=0;f.brn=f.chl=f.clk=f.bit=f.snp=0;f.p.mend=V.FULL;f.p.b.heal()}};
V5.pauseL=()=>PR.on()?[['Carry on'],['The dummy: '+DN[PR.d],()=>{PR.d=(PR.d+1)%4},1],['Weapon: '+(V.me().tw&&WEP[V.me().tw]&&V.me().tw!=='none'?WEP[V.me().tw].n:C5CH[V.me().look.c].arm),()=>nextW(1),1],['Back to 0%',wipe],['Special move ready at once: '+(PR.cd?'On':'Off'),()=>{PR.cd=PR.cd?0:1},1],['Leave',0]]:[['Carry on'],[V5.s.c.solo?'Leave':'Leave the match',0]];
const nextW=d=>{const f=V.me();if(!f||f.w)return;const A=['none',...V5.ARM],i=A.indexOf(f.tw);f.tw=f.pw5=A[(Math.max(0,i)+d+A.length)%A.length];const [x,y]=pos(f);V5.s.words.push({t:f.tw==='none'?C5CH[f.look.c].arm:WEP[f.tw].n,x,y:y-118,c:'#ffd37a',l:54,z:20});snd('twirl',{v:.6,r:1.2})};
// ---- every frame
{const t0=V5.tick;V5.tick=()=>{const s=V5.s;if(cc!==s.c){cc=s.c;PL=[];fs=null;DL=null;hop5=s.c?s.c.players[(s.c.seed||0)%s.c.players.length].slot:0;PR.d=0;for(const f of s.F)f.k0=f.k5=null}
  t0();if(!V5.on)return;const q=V5.s;if(q.pm&&q.c.solo)return;if(q.ph==='count'&&q.pt<3)PL=[];sizes();if(q.ph!=='play'&&q.ph!=='end')return;bits();const a=arm();if(a==='fuse')fuse();
  if(a==='drawer'){if(!DL)DL=drawer();for(const f of q.F)if(f.loc&&live5(f)&&!f.p.atk&&f.tw!==dw(f)){V5.take(f,dw(f))}}
  if(a==='big'&&q.ck%60===7){const g=by(hop5);if(ref()){if(!g||g.gone){const n=least(hop5);if(n)crown(n.slot)}send('bg5',hop5)}}
  if(a==='prac'){for(const f of q.F){if(f.bot&&f.fr>250)f.fr=250;f.p.mend=Math.max(f.p.mend,V.FULL*(f.bot?0:1))}const m=V.me();if(m&&pressed('cycle'))nextW(1);if(m&&PR.cd&&!m.bot)m.c5[0]=0}}}
N5.onMsg('vs:bg5',(a,s)=>{if(V5.on&&!ref()&&by(s)&&hop5!==s)crown(s)});
// ---- drawing
const tri=(L,c)=>{ctx.fillStyle=c;ctx.beginPath();L.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fill()},st=(c,w,L)=>c5S(ctx,c,w,L);
V5.bitPic=k=>{const g=ctx;if(k==='boots'){for(const d of [-9,7]){tri([[d-7,0],[d+11,0],[d+11,-6],[d+3,-10],[d+3,-24],[d-7,-24]],'#0b0810');tri([[d-5,-2],[d+9,-2],[d+8,-5],[d+1,-9],[d+1,-22],[d-5,-22]],'#4fb8f2');st('#fff',2,[[d-5,-19],[d+1,-19]])}st('#7fe0ff',2,[[-24,-8],[-18,-8]]);st('#7fe0ff',2,[[-26,-15],[-18,-15]])}
 else if(k==='big'){tri([[-15,0],[15,0],[11,-26],[17,-20],[21,-25],[10,-36],[-10,-36],[-21,-25],[-17,-20],[-11,-26]],'#0b0810');tri([[-12,-2],[12,-2],[9,-28],[16,-23],[18,-25],[9,-33],[-9,-33],[-18,-25],[-16,-23],[-9,-28]],'#e2643c');st('#ffd37a',2,[[0,-32],[0,-3]]);for(const y of [-24,-16,-8])c5E(g,'#ffd37a',4,y,1.6)}
 else if(k==='thimble'){tri([[-13,0],[13,0],[10,-28],[-10,-28]],'#0b0810');c5E(g,'#0b0810',0,-28,10,6);tri([[-10,-2],[10,-2],[8,-27],[-8,-27]],'#aab2c4');c5E(g,'#dfe6f2',0,-27,8,4.6);for(let i=0;i<9;i++)c5E(g,'#6b7288',-5+i%3*5,-22+(i/3|0)*5.4,1.3);st('#fff',2.4,[[-11,-3],[11,-3]])}
 else if(k==='drum'){g.save();g.scale(.42,.62);PAINT.drum?g.drawImage(objSprite('drum',PAINT.drum),-70,-95,140,140):0;g.restore()}
 else{for(const d of [-15,15]){tri([[d-4,2],[d+4,2],[d+3,-20],[d-3,-20]],'#0b0810');tri([[d-2,0],[d+2,0],[d+1.6,-18],[d-1.6,-18]],'#e8c68c')}st('#0b0810',5,[[-15,-14],[0,-7,15,-14]]);st('#ff4a5e',2.6,[[-15,-14],[0,-7,15,-14]])}};
{const d0=V5.draw;V5.draw=(L,sx,sy,z)=>{const s=V5.s,g=ctx;if(s.M&&s.ph!=='res')for(const q of PL){const a=q.t>(q.k==='drum'?520:1000)&&S.t%10<5?.35:1;g.save();g.globalAlpha=a;g.translate(q.x,q.y+1);if(q.k==='drum'){g.scale(1+q.sq*.16,1-q.sq*.34);g.drawImage(objSprite('drum',PAINT.drum),-52,-71,104,104)}else{const v=Math.sin(S.t*.2)*1.4,c=col(by(q.s)||s.F[0]);for(const d of [-1,1]){g.fillStyle='#0b0810';g.fillRect(d*42-3,-18,6,19);g.fillStyle=c;g.fillRect(d*42-1.5,-16,3,16)}st('#0b0810',4,[[-42,-11],[0,-6+v,42,-11]]);st(c,2,[[-42,-11],[0,-6+v,42,-11]])}g.restore()}
  d0(L,sx,sy,z);if(!s.M||s.ph==='res')return;for(const f of s.F){if(!live5(f))continue;const [x,y]=pos(f),k=f.gz||1;
   if(f.shd){g.save();g.globalAlpha=.55+.2*Math.sin(S.t*.14);g.strokeStyle='#dfe6f2';g.lineWidth=3;g.beginPath();g.ellipse(x,y-44*k,36*k,54*k,0,0,TAU);g.stroke();g.restore()}
   if(fs&&fs.s===f.slot){const Y=y-88-50*k,n=Math.ceil(fs.t/60),hot=n<4&&S.t%10<5;c5E(g,'#0b0810',x,Y,16);c5E(g,hot?'#ff4a28':'#2b2636',x,Y,13);c5S(g,'#e8c68c',3,[[x+6,Y-12],[x+13,Y-20]]);text(String(n),x,Y+1,17,'#fff','center',SF,'700');L.push([sx(x),sy(Y),220*z,'#ff9a45',1])}}}}
{const h0=V5.hud;V5.hud=(sx,sy)=>{h0(sx,sy);const s=V5.s;if(!s.M||s.pm||s.ph!=='play')return;const m=V.me();
 if(arm()==='drawer'&&m){const i=clamp(s.sc.pts[m.slot]||0,0,7),n=DL&&DL[i+1];text((i+1)+' of 8'+(n?'.  Next: '+(n==='fist'?'bare hands':WEP[n].n):'.  Bare hands. Finish it'),W/2,72,17,'#ffd6a8','center',SF,'600')}
 if(arm()==='big'){const f=by(hop5);if(f)text(f===m?'You’re the big one':f.name+' is the big one',W/2,72,17,'#ffb056','center',SF,'600')}
 if(arm()==='fuse'&&fs){const f=by(fs.s);if(f)text(f===m?'Hit somebody to pass it on':f.name+' has it. Keep away',W/2,72,17,f===m?'#ff9a8a':'#ffd6a8','center',SF,'600')}
 if(arm()==='prac')hint(['@cycle','next weapon','@pause','change the dummy'],W/2,40,'center','#e9dcc4',17)}}
}
