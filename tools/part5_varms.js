// ================= the fighting mode: what everybody's holding. his things from the story, each one doing something nobody else's does =================
{
const V=V5._,{hurt5,send,pos,body,live5,by,ref,ax,ay,boom}=V,MV=V5.MV;
// damage, push. the speed and the reach come with the thing itself
const T5={spade:[1.35,1.2],shears:[.7,.8],bell:[.95,1],needle:[.88,.95],mirror:[.8,.95],tooth:[1.3,1.35],moths:[.72,.85],firework:[.9,.95],key:[.95,1],camera:[.85,.9],anchor:[1.2,1.1],clock:[.5,.3],moon:[1.02,1],icicle:[.88,.85],brolly:[.9,1.3],hornw:[1.05,1.15],winter:[1.3,1.25],fist:[.72,.88]};
const ARM=Object.keys(T5).filter(k=>k!=='fist'),HM={yellow:'none',ida:'bell',finch:'brolly',morrow:'anchor',perrin:'clock',tully:'hornw',roe:'moon',ansel:'firework',june:'spade',otto:'key',marlo:'needle',kira:'none'};
const FIN=/^(lash4|beat|crack)$/;
for(const k in T5)for(const n of ['lash1','lash2','lash3','lash4','beat','airlash','top','lashU','lashD','slide','crack']){const m=MV[n],[d,q]=T5[k],w=k==='clock'&&FIN.test(n)?1:q;MV['w_'+k+'_'+n]={...m,d:+(m.d*d).toFixed(1),b:m.b*w,g:m.g*w,wc:k==='fist'?'#fff3dc':WEP[k].c}}
Object.assign(MV,{w_shock:{d:11,b:8,g:.07,a:74,s:6,h:12},w_moonb:{d:7,b:5,g:.045,a:62,s:4,h:9},w_door:{d:12,b:9,g:.08,a:84,s:7,h:12},w_gust:{d:6,b:10.5,g:.07,a:36,s:5,h:12},w_echo:{d:5,b:4.6,g:.04,a:48,s:3,h:9},w_flash:{d:4,b:3,g:.01,a:60,s:5,h:26},w_throw:{d:13,b:7.4,g:.075,a:40,s:7,h:13}});
// punches: his ordinary moves without the scarf in them. quick, and you have to be close
const FM={};{const w0=wmove;wmove=function(n){if(!V5.on||S.sv.wep!=='fist')return w0(n);const m=MOVES[n];if(!m)return m;if(FM[n])return FM[n];const sp=n==='lashD'||n==='slide'?1:.76,q=v=>Math.max(1,Math.round(v*sp));return FM[n]={...m,wp:'fist',sp,a:q(m.a),b:Math.max(q(m.a)+2,q(m.b)),n:q(m.n),r:m.r*.66,ox:m.ox*.55,l:null}}}
V5.armOf=l=>l&&(l.v==='none'||ARM.includes(l.v))?l.v:HM[l&&l.c]||'none';V5.ARM=ARM;
V5.dress=f=>{f.brn=f.chl=f.clk=f.bit=f.snp=0;const c=V5.s.c,a=c&&c.arms;if(f.w&&(a==='sky'||a==='drawer'))f.w=null;if(f.w)return;f.tw=a==='sky'?'fist':V5.modeW(f)||f.pw5||V5.armOf(f.look)};
V5.take=(f,k)=>{f.tw=k;if(k==='fist'){V5.s.words.push({t:'Bare hands',x:f.p.x,y:f.p.y-118,c:'#ffd37a',l:54,z:18});return}const [x,y]=pos(f);ring(x,y-46,WEP[k].c,90);snd('twirl',{v:.6,r:1.2,x,y});V5.s.words.push({t:WEP[k].n,x,y:y-118,c:WEP[k].c,l:54,z:18})};
let Z=[],TH=[],itm=0,sd0=null;const R9=(a,b)=>a+Math.random()*(b-a);
// ---- swinging it. the one holding it says what came out, and every screen runs the same thing
function out(w,f,o={}){const z={w,s:f.slot,x:Math.round(o.x!=null?o.x:f.p.x),y:Math.round(o.y!=null?o.y:f.p.y),f:f.p.f,r:o.r||0};go(z);send('arm',z)}
V5.swung=f=>{const p=f.p,a=p.atk,k=f.tw;if(k==='fist'||!k)return;if(V5.s.c.arms==='sky'&&pressed('tool')&&!p.stun){lob(f);return}if(k==='none'||!a){f.sw5=null;return}
 if(f.sw5!==a){f.sw5=a;f.sw6=0;if(k==='mirror'&&a.m.d)out('echo',f,{x:p.x+p.f*a.m.ox,y:p.y+a.m.oy,r:Math.round(a.m.r)});if(k==='hornw'&&a.n==='crack'){p.vx=p.f*18;snd('whoosh',{v:.8,r:.7})}}
 if(!f.sw6&&FIN.test(a.n)&&a.t>=a.m.a+2){f.sw6=1;if(/^(spade|winter|tooth)$/.test(k)&&p.g||/^(firework|moon|key|brolly|camera|bell)$/.test(k))out(k,f)}};
function lob(f){const p=f.p,k=f.tw,up=held('up'),z={k,s:f.slot,x:Math.round(p.x+p.f*20),y:Math.round(p.y-52),vx:+(up?p.f*5:p.f*17+p.vx*.3).toFixed(1),vy:up?-15:-2.4};p.th=null;Input.prev.tool=true;p.b.play('toss',true);air(z);send('lob',z)}
function air(z){const f=by(z.s);if(f)f.tw='fist';TH.push({...z,t:0,a:0});snd('whoosh',{v:.7,r:1.1,x:z.x,y:z.y})}
N5.onMsg('vs:arm',(a,z)=>{if(V5.on&&z)go(z)});// whoever holds it says what it is, so every screen shows the same thing
N5.onMsg('vs:tw',(a,z)=>{if(!V5.on||!z||z.k!=='fist'&&!(typeof z.k==='string'&&Object.hasOwn(WEP,z.k)))return;const f=by(z.s);if(f&&!f.loc&&!f.w)f.tw=z.k});
N5.onMsg('vs:lob',(a,z)=>{if(V5.on&&z&&WEP[z.k])air(z)});
const near=(x,y,r,s,n,H)=>{for(const f of V5.s.F)if(f.loc&&live5(f)&&f.slot!==s&&!(H&&H.has(f.slot))&&Math.hypot(f.p.x-x,f.p.y-40-y)<r+18){if(H)H.add(f.slot);hurt5(f,n,x,s)}};
function go(z){const x=z.x,y=z.y,f=z.f;if(z.w==='bell'){for(const i of [60,120])V5.s.fires.push({x:x+f*i,y,l:110,w:30,s:z.s});snd('bell',{v:.8,r:.8,x,y});return}
 if(z.w==='brolly'){ring(x+f*50,y-46,'#8fb0ea',150);ring(x+f*50,y-46,'#fff',90);puff(x+f*60,y-46,18,['#8fb0ea','#fff'],8,{vx:f*6});snd('cloth',{v:1,r:.8,x,y});near(x+f*56,y-46,104,z.s,'w_gust')}
 if(z.w==='camera'){S.white=2;ring(x+f*80,y-46,'#fff',170);snd('glass',{v:.6,r:1.6,x,y});near(x+f*80,y-46,120,z.s,'w_flash')}
 if(/^(spade|winter|tooth)$/.test(z.w)){snd('rock',{v:.9,r:z.w==='winter'?1.3:.8,x,y});S.shake=Math.max(S.shake,8)}if(z.w==='moon')snd('whoosh',{v:.7,r:1.5,x,y});if(z.w==='firework')snd('whoosh',{v:.8,r:1.3,x,y});
 Z.push({...z,t:0,H:new Set(),x0:x})}
function zones(){for(const q of Z){q.t++;const t=q.t;
  if(q.w==='echo'){if(t===26){near(q.x,q.y,q.r,q.s,'w_echo');ring(q.x,q.y,'#c9b0ff',q.r);snd('glass',{v:.35,r:1.3,x:q.x,y:q.y})}if(t>34)q.x9=1}
  else if(q.w==='firework'){if(t<17){q.x+=q.f*15;q.y-=t<3?14:1.4;puff(q.x,q.y,2,['#ff7ab8','#ffe08a'],2)}else{near(q.x,q.y,112,q.s,'boom',q.H);sfx('boom',{x:q.x,y:q.y});S.shake=Math.max(S.shake,9);for(const [c,r] of [['#ff7ab8',120],['#ffe08a',80],['#9fe8ff',46]]){ring(q.x,q.y,c,r);puff(q.x,q.y,16,[c,'#fff'],9)}q.x9=1}}
  else if(q.w==='moon'){const u=t/52;if(t===1)q.y-=46;q.x=q.x0+q.f*(60+Math.sin(u*Math.PI)*250);if(t%17===0)q.H.clear();near(q.x,q.y,38,q.s,'w_moonb',q.H);if(t>=52)q.x9=1}
  else if(q.w==='key'){if(t===1)q.x+=q.f*96;if(t===18){near(q.x,q.y-50,62,q.s,'w_door');snd('creak',{v:.8,r:1.3,x:q.x,y:q.y});snd('thunk',{v:.8,x:q.x,y:q.y});puff(q.x,q.y-50,20,['#e8c050','#2a1a3a'],7)}if(t>44)q.x9=1}
  else{const w=q.w==='tooth'?17:22;q.x=q.x0+q.f*(50+t*12);const y=floorY(q.x,q.y-24,2);if(y==null||Math.abs(y-q.y)>44||t>w){q.x9=1;continue}q.y=y;if(t%2===0)puff(q.x,y,4,q.w==='winter'?['#dff4ff','#8cc4e6']:q.w==='tooth'?['#fff0c8','#c9a98a']:['#a9b3b6','#5a5044'],5,{vy:-5});near(q.x,y-30,q.w==='tooth'?56:40,q.s,'w_shock',q.H)}}Z=Z.filter(q=>!q.x9);
 for(const q of TH){q.t++;q.vy+=.34;const n=2;for(let i=0;i<n&&!q.x9;i++){q.x+=q.vx/n;q.y+=q.vy/n;const o=V5.s.F.find(f=>{if(f.slot===q.s||!live5(f))return false;const [x,y]=pos(f);return Math.abs(x-q.x)<30&&q.y>y-94&&q.y<y+6});if(o){q.x9=1;if(o.loc)hurt5(o,'w_throw',q.x-q.vx,q.s);puff(q.x,q.y,18,[WEP[q.k].c,'#fff'],8);ring(q.x,q.y,WEP[q.k].c,90);snd('clang',{v:.9,r:1.1,x:q.x,y:q.y})}
   else if(solidAt(q.x,q.y)||q.vy>0&&W5.at(Math.floor(q.x/T),Math.floor(q.y/T))===2){q.x9=1;snd('thunk',{v:.7,x:q.x,y:q.y});if(ref()){const y=floorY(q.x-q.vx,q.y-30,5);if(y!=null)drop(q.k,q.x-q.vx,y,48)}}}q.a+=q.vx*.045;if(q.y>ay(30))q.x9=1}TH=TH.filter(q=>!q.x9)}
// ---- being hit by it. only the one who's hit works it out
V5.hitBy=(f,h)=>{const m=/^w_([a-z]+)_(\w+)$/.exec(h.n);if(!m)return;const p=f.p,k=m[1],fin=FIN.test(m[2]);
 if(k==='bell'){f.brn=96;f.bs=h.s}if(k==='moths'){f.bit=50}if(k==='shears'){f.snp=9;f.sd=h.d*.7}
 if(k==='icicle'&&(f.chl=(f.chl||0)+1)>=4){f.chl=0;f.fr=Math.min(300,f.fr+9);p.vx*=1.4;p.vy*=1.4;ring(p.x,p.y-46,'#bfe6ff',140);puff(p.x,p.y-46,30,['#bfe6ff','#fff','#8cc4e6'],9);snd('glass',{v:1,r:.9,x:p.x,y:p.y})}
 if(k==='clock'){if(fin){const c=f.clk||0;f.clk=0;f.fr=Math.min(300,f.fr+c*1.25);const q=1+Math.min(.9,c/45);p.vx*=q;p.vy*=q;if(c){snd('bell',{v:.7,r:1.3,x:p.x,y:p.y});ring(p.x,p.y-46,'#ffd678',130)}}else{f.clk=(f.clk||0)+h.d;f.ckT=170}}
 if(k==='anchor'&&!fin&&/^(lash[123]|airlash)$/.test(m[2]))p.vx=-h.f*Math.min(6,Math.abs(p.vx)*.8)};
const hp=f=>send('hp',{s:f.slot,fr:+f.fr.toFixed(1)});
function hurts(){for(const f of V5.s.F){if(!f.loc||!live5(f))continue;const p=f.p;
  if(f.brn>0){f.brn--;if(f.brn%5===0)S.fx.push({k:'d',x:p.x+R9(-14,14),y:p.y-R9(10,80),vx:0,vy:-1.8,l:22,m:22,c:f.brn%2?'#ff8a30':'#ffd37a',s:R9(3,6),g:-.03});if(f.brn%24===0){f.fr=Math.min(300,f.fr+1.5);hp(f)}}
  if(f.bit>0){f.bit--;if(f.bit%24===0){f.fr=Math.min(300,f.fr+2);hp(f);puff(p.x+R9(-10,10),p.y-R9(30,70),6,['#ffe08a','#fff2c0'],3)}}
  if(f.snp>0&&--f.snp===0){f.fr=Math.min(300,f.fr+f.sd);hp(f);S.fx.push({k:'cut',x:p.x,y:p.y-46,a:.9,l:8,m:8,vx:0,vy:0,g:0,r:60});snd('scrape',{v:.5,r:1.9,x:p.x,y:p.y})}
  if(f.clk>0&&--f.ckT<=0){f.fr=Math.min(300,f.fr+f.clk);f.clk=0;hp(f);snd('tick',{v:.8,x:p.x,y:p.y})}}}
// ---- out of the sky
function drop(k,x,y,t=0){const i={i:1e5+(++itm),k:'w:'+k,x:Math.round(x),y:Math.round(y)};V5.s.items.push({...i,t});send('it',i)}
function sky(){const s=V5.s,n=s.F.filter(f=>!f.gone&&!f.out).length,L=s.items.filter(i=>i.k[1]===':'),ev=Math.max(70,Math.round(330/n));if(!ref()||s.ck<20||s.ck%ev!==20||L.length>=Math.max(2,n))return;const sp=[...s.M.it,...s.M.sp].filter(q=>!L.some(i=>Math.abs(i.x-ax(q[0])-20)<60&&Math.abs(i.y-ay(q[1]))<40)&&ay(q[1])<V.ink()-40);if(!sp.length)return;const q=sp[Math.random()*sp.length|0];drop(ARM[Math.random()*ARM.length|0],ax(q[0])+20,ay(q[1]))}
V5.fell=(i,L,sx,sy,z)=>{const k=i.k.slice(2),g=ctx,u=clamp(i.t/48,0,1),y=i.y-34-(1-u*u)*620,c=WEP[k].c;if(i.t>1380&&i.t%10<5)return;if(u<1){const q=g.createLinearGradient(0,y-190,0,y);q.addColorStop(0,c+'00');q.addColorStop(1,c+'99');g.fillStyle=q;g.beginPath();g.moveTo(i.x-3,y-190);g.lineTo(i.x+3,y-190);g.lineTo(i.x+13,y);g.lineTo(i.x-13,y);g.fill()}else if(i.t===49){ring(i.x,i.y-20,c,70);puff(i.x,i.y,10,['#fff',c],4)}
 g.save();g.globalAlpha*=.4+.2*Math.sin(S.t*.1);g.fillStyle=c;g.beginPath();g.ellipse(i.x,i.y+1,30,5,0,0,TAU);g.fill();g.restore();wput(g,k,i.x-12,y+22+(u<1?0:Math.sin(S.t*.06+i.x)*4),-1.1+(u<1?i.t*.12:0),.52);L.push([sx(i.x),sy(y),170*z,c,.9])};
{const t0=V5.tick;V5.tick=()=>{const s=V5.s;if(sd0!==s.c){sd0=s.c;Z=[];TH=[]}if(V5.on&&s.F.length)for(const f of s.F)if(f.tw==null&&!f.w)V5.dress(f);t0();if(!V5.on)return;const q=V5.s;if(q.pm&&q.c.solo)return;for(const f of q.F)if(f.loc&&f.tw&&!f.w&&(f.twS!==f.tw||q.ck%45===f.slot)){f.twS=f.tw;send('tw',{s:f.slot,k:f.tw})}if(q.ph==='play'||q.ph==='end'){zones();hurts()}else{Z=[];TH=[]}if(q.ph==='play'&&q.c.arms==='sky')sky();S.wpq=S.stl=null}}
{const d0=V5.draw;V5.draw=(L,sx,sy,z)=>{d0(L,sx,sy,z);const s=V5.s,g=ctx;if(!s.M||s.ph==='res')return;const m=V.me();S.sv.wep='none';
 for(const f of s.F){if(!f.tw||f.w||!WEP[f.tw]||f.tw==='none'||!live5(f))continue;const b=body(f);if(!b||!b.j)continue;const [x,y]=pos(f);g.save();n5Wep({wep:f.tw,b,x,y,g:f.loc?f.p.g:f.q?f.q.g:f.p.g,atk:f.loc?f.p.atk:b.lash});g.restore()}
 for(const q of Z){if(q.w==='moon'){wput(g,'moon',q.x,q.y,S.t*.5,.62);L.push([sx(q.x),sy(q.y),200*z,'#fff3c0',.9])}else if(q.w==='firework'){wput(g,'firework',q.x-q.f*30,q.y,q.f>0?-.06:Math.PI+.06,.6)}
  else if(q.w==='key'&&q.t>1){const u=clamp(q.t/8,0,1)*clamp((44-q.t)/10,0,1),o=clamp((q.t-14)/5,0,1);g.save();g.translate(q.x,q.y);g.scale(1,u);g.fillStyle='#0b0810';g.fillRect(-30,-104,60,104);g.fillStyle='#ffe0a0';g.fillRect(-25,-99,50,99);g.fillStyle='#8a5a24';g.fillRect(-25,-99,50*(1-o*.8),99);g.fillStyle='#e8c050';g.beginPath();g.arc(-25+42*(1-o*.8),-48,4,0,TAU);g.fill();g.restore()}
  else if(/^(spade|winter|tooth)$/.test(q.w)){const h=q.w==='tooth'?70:54;g.fillStyle='#0b0810';g.beginPath();g.moveTo(q.x-24,q.y+3);g.lineTo(q.x+q.f*8,q.y-h);g.lineTo(q.x+24,q.y+3);g.fill();g.fillStyle=WEP[q.w].c;g.beginPath();g.moveTo(q.x-18,q.y+3);g.lineTo(q.x+q.f*7,q.y-h+9);g.lineTo(q.x+18,q.y+3);g.fill()}}
 for(const q of TH)wput(g,q.k,q.x,q.y,q.a*3,.6)}}
}
more5v();
