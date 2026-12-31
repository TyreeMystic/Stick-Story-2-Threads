
// ================= more: how hard it is, the way it was, and everybody again in a row =================
// joined into part5_game.js by build_game.py, last. it wraps what's already there instead of changing it
// ---- how hard it is. every number is in here and nowhere else
// dmg: what a hit takes. fall: the most a spike or a drop is multiplied by. hp: how much they've got. fast: one extra step in every n for them (minus: one missed). mend: what mending costs. up: extra health back per mend
const DIFFS5={story:{n:'Story',d:'Hits take half as much, they go down sooner, mending is cheap',dmg:.5,fall:.5,hp:.72,fast:-6,mend:.67,up:1},
 normal:{n:'Normal',d:'The way it was made to be played',dmg:1,fall:1,hp:1,fast:0,mend:1,up:0},
 hard:{n:'Hard',d:'Hits take half as much again, they’re tougher and quicker',dmg:1.5,fall:1,hp:1.25,fast:9,mend:1.25,up:0},
 ink:{n:'Ink',d:'One mistake is three hits’ worth. Mending costs a lot',dmg:3,fall:1.5,hp:1.25,fast:7,mend:1.5,up:0}},DK5=Object.keys(DIFFS5);
const sv5=()=>S?S.sv:G.save.p5W2,dfOf5=sv=>sv&&DIFFS5[sv.df]?sv.df:'normal',DF5=()=>DIFFS5[dfOf5(sv5())];
function setDf5(k){const sv=sv5();if(!sv||RU5)return false;if(k==='normal')delete sv.df;else sv.df=k;saveGame();return true}
// what's left of a hit that wasn't a whole one waits for the next
{const h0=hurt;hurt=function(n,kx,force,part){const D=DF5(),p=S.p,k=force?Math.min(D.dmg,D.fall):D.dmg,c0=S.dfC||0,hp=p.hp;let q=n;if(k!==1&&n>0){const m=Math.min(6,n*k)+c0;q=Math.floor(m+1e-6);S.dfC=m-q}const r=h0(q,kx,force,part);if(r!==true)S.dfC=c0;else if(RU5&&(RU5.ph==='fight')&&n>0)RU5.hits++;return r}}
{const f0=foes;foes=function(){const D=DF5();for(const e of S.en){const k=e.df5||1;if(k!==D.hp){e.hp*=D.hp/k;e.max*=D.hp/k;e.df5=D.hp}}if(D.fast<0&&S.t%-D.fast===0&&!S.dead)return;f0();if(D.fast>0&&S.t%D.fast===0&&!S.dead&&!S.seq&&!S.talk)f0()}}
{const c0=control;control=function(){const p=S.p,h=p.hp,m=p.mend;c0();const u=DF5().up;if(u&&p.hp>h&&p.mend<m)p.hp=Math.min(S.sv.max,p.hp+u)}}
const pick5df=(m,go)=>[...DK5.map(k=>[DIFFS5[k].n,()=>go(k)]),['Back',()=>{m.page='';m.sel=0}]];
let DGO5=null;const diffPg5=go=>{DGO5=go;M5.page='diff';M5.sel=1};
// ---- the way it was. each of these puts one new thing back
const sw5=(n,k,off,a,b)=>[n,s=>s[k]===off?b:a,s=>{s[k]=s[k]===off?'on':off;old5()}];
const OLD5=[['Falling at the start',s=>s.p5Fall==='old'?'Quick, the old way':'With the flower',s=>{s.p5Fall=s.p5Fall==='old'?'new':'old'}],
 ['Text',s=>s.p5Quick==='on'?'Goes sooner, the old way':'Stays longer',s=>{s.p5Quick=s.p5Quick==='on'?'off':'on';old5()}],
 ['Creature voices',s=>s.p5Vox==='on'?'On, the old way':'Off',s=>{s.p5Vox=s.p5Vox==='on'?'off':'on';old5();P5Snd.play('v_mon',{v:.8})}],
 sw5('Yellow talks during the last fight','p5Talk7','off','On','Off, the old way'),
 ['Screen shake',s=>s.shake===false?'Off':'On',s=>{s.shake=s.shake===false}],
 sw5('The lake turns black','p5Lake','off','On','Off, the old way'),
 sw5('What the villagers say, over their heads','p5Bub','off','On','Off, the old way')];
const WORD0=JSON.parse(JSON.stringify(WORDS));
function old5(){const s=G.save.set;for(const k of ['slow','normal','fast'])WORDS[k][1]=WORD0[k][1]*(s.p5Quick==='on'?.55:1);P5Snd.vox(s.p5Vox==='on')}
{const b0=bubDraw;bubDraw=function(){if(G.save.set.p5Bub!=='off')b0.apply(this,arguments)}}
{const s0=say7;say7=function(q){if(G.save.set.p5Talk7==='off'&&q.every(l=>l[0]==='y'))return false;return s0.apply(this,arguments)}}
const WAY5='The way it was';
OPTS.push(['Difficulty',()=>!sv5()?'Asked when you begin':DF5().n+(RU5?' (this run)':''),(s,d)=>{setDf5(DK5[(DK5.indexOf(dfOf5(sv5()))+(d||1)+4)%4])}],[WAY5,()=>'Open',()=>{}]);
{const s0=optStep;optStep=function(o,ud,lr,cf,bk){if(!o.old5){if(OPTS[o.osel][0]===WAY5&&(cf||lr>0)&&!ud){o.old5=1;o.oi=0;sfx('select');return false}return s0(o,ud,lr,cf,bk)}
 if(bk){o.old5=0;sfx('blip');return false}if(ud){o.oi=(o.oi+ud+OLD5.length)%OLD5.length;sfx('blip')}if(lr||cf){OLD5[o.oi][2](G.save.set,lr||1);saveGame();sfx('select')}return false}}
{const d0=optDraw;optDraw=function(o){if(!o.old5){d0(o);if(OPTS[o.osel][0]==='Difficulty'&&sv5())text(RU5?'You can’t change it in the middle of Boss Rush':DF5().d,620,246+o.osel*Math.min(56,338/(OPTS.length-1)),19,'#c9bfd0','left',SF,'italic 500');return}
 ctx.fillStyle='rgba(10,7,14,.72)';ctx.fillRect(100,86,892,540);text(WAY5,130,130,50,'#fff3dc','left',SF,'700');text('Put any one new thing back to how it used to be.',132,180,20,'#c9bfd0','left',SF,'italic 500');OLD5.forEach((q,i)=>{const on=o.oi===i,y=246+i*56;text(q[0],132+(on?8:0),y,26,on?'#fff':'#9d92a6','left',SF,on?'700':'500');text(q[1](G.save.set),960,y,24,on?'#ffb056':'#9d92a6','right',SF,'600');if(on)under(132,y+20,830)});hint(['@left','@right','change','@back','back'],132,H-46,'left')}}

// ---- two outfits you can only get by doing it all again
{const F5=P5Rig.FITS,q=(id,name,how,flat,body)=>{F5[id]={name,how,shirt:flat.shirt,body,cols:F5.raincoat.cols,flat}},
 ln=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((o,i)=>i?(o.length>2?g.quadraticCurveTo(...o):g.lineTo(...o)):g.moveTo(...o));g.stroke()},
 sh=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach((o,i)=>i?(o.length>2?g.quadraticCurveTo(...o):g.lineTo(...o)):g.moveTo(...o));g.closePath();g.fill()};
 // a fighter's robe, a towel, and tape on his hands
 q('laststand','Still Standing','Finish Boss Rush',{coat:'#1f3a34',shade:'#10211e',inner:'#c98f34',trim:'#e0b84a',edge:1,sleeve:'#1f3a34',arm:.8,cuff:13,leg:'#17151c',len:.6,flare:9.6,shoe:'#e8e0d0',boot:1,shirt:'#2a2230',glove:'#e8e0d0',wristc:'#cfc4b0',scarf:['#c4182e','#7a0f20','#ffb0b0'],
  over:g=>{sh(g,'#a89c86',[[-9,-3],[9,-3],[11,2],[10,17],[5,17],[4,4],[-3,4],[-5,15],[-10,15],[-10.6,2]]);sh(g,'#efe8da',[[-8,-2.2],[8,-2.2],[9.8,2],[9,15.6],[6,15.6],[5,2.6],[-3.8,2.6],[-5.8,13.6],[-9,13.6],[-9.4,2]]);for(const [a,b,y] of [[6,9,12],[-9,-5.8,10]])ln(g,'#c4182e',1.1,[[a,y],[b,y]])},deco:()=>{}},[34,326,34,13,8,.6]);
 // not a mark on it
 q('spotless','Not a Mark on Him','A P on everybody in Boss Rush',{coat:'#f4f0e8',shade:'#b9b2c4',inner:'#6a48e0',trim:'#d9b8ff',edge:1,sleeve:'#f4f0e8',arm:.92,cuff:9.4,leg:'#e4deea',len:.96,flare:7.4,shoe:'#f4f0e8',sole:'#b9b2c4',boot:1,shirt:'#2a2038',glove:'#f4f0e8',wristc:'#d9b8ff',scarf:['#e8293f','#a3123b','#fff'],
  over:(g,t)=>{sh(g,'#b9b2c4',[[-7.4,-3],[8.4,-3],[4.4,8],[.6,2.4],[-3.4,7.6]]);sh(g,'#fff',[[-6.4,-2.4],[7.4,-2.4],[4.2,6],[.6,1.2],[-3,5.8]]);const k=.6+.4*Math.sin((t||0)*.05);g.globalAlpha=k;for(const [x,y] of [[-4.6,12],[5.4,14.6],[-2.6,20]]){ln(g,'#b48cff',1,[[x-1.6,y],[x+1.6,y]]);ln(g,'#b48cff',1,[[x,y-1.6],[x,y+1.6]])}g.globalAlpha=1},deco:()=>{}},[60,300,56,17,10,.24])}

// ================= Boss Rush =================
// G.save.p5Rush is all it ever writes: {open, run, best, rank, fits, done}. the story is copied, and the copy is thrown away
const RUSH5=[[['harb','hob','road','bram'],0,'garden'],[['drum','garden','armour','vey'],1,'armour'],[['cask','stoke','king','kerr'],3,'stoke'],[['winter','sixty','hale','issa'],4,'winter'],[['clap','overdue','last','none'],5,'overdue'],[['butch','under','dad'],6,'king']],
 RL5=RUSH5.flatMap(([L,ik,room],g)=>L.map((id,i)=>({id,ik,room,g,first:!i}))),PAR5={bram:100,vey:110,kerr:130,issa:150,none:130,dad:330},RKO5='CBASP',RKC5={P:'#ffe28a',S:'#ff8fa0',A:'#c79bff',B:'#8fd3d6',C:'#a79bb0'},AGAIN5='Start this fight again',HALF0=HALF.slice();
let RU5=null;
const rec5=()=>G.save.p5Rush||(G.save.p5Rush={}),nm5=id=>id==='bram'?'Bram':MB[id].n.replace(/,.*/,''),clock5=f=>{const s=f/60;return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')+'.'+Math.floor(s*10%10)};
function rushOpen5(){const sv=G.save.p5W2,r=G.save.p5Rush;if(r&&r.open)return true;if(sv&&(sv.dad||sv.fin||sv.stay)){rec5().open=1;saveGame();return true}return false}
const rushItem5=()=>[rushOpen5()?'Boss Rush':'Boss Rush  (locked)',()=>{if(!rushOpen5()){M5.lk5=M5.t;sfx('clang');return}M5.page='rush';M5.sel=0;M5.res=null}];
// ---- where you are is written down after everybody
function rushSave5(){const r=RU5;if(!r)return;const sv=r.sv;rec5().run={k:r.k,t:r.t,hp:r.hp,mend:r.mend,deaths:r.deaths,d:r.d,rk:r.rk,df:dfOf5(sv),fit:sv.fit,eq:sv.eq,wep:sv.wep||null,rested:r.rested};saveGame()}
function rushBegin5(cont){const src=G.save.p5W2,run=cont&&rec5().run,sv=JSON.parse(JSON.stringify(src));place();fixSave(sv);
 sv.mb={under:1};for(const k of MBN)sv.mb[k]=1;sv.mbs={...sv.mb,vey:1,kerr:1,issa:1,none:1,dad:1};for(const k of ['vey','kerr','issa','none','bram','dad','stay','drop'])delete sv[k];sv.brM=1;sv.pan=[0,1,2,3,4,5,6,7,8,9,10,11];sv.ms={...(sv.ms||{}),c:7,s:2};sv.c7={k:3};if(sv.q)sv.q.tea=0;sv.xm=2;sv.swn=9;sv.tuU=sv.whU=sv.w7U=sv.w11U=0;
 if(run){if(run.df&&run.df!=='normal')sv.df=run.df;else delete sv.df;if(sv.fits.includes(run.fit))sv.fit=run.fit;if(run.eq)sv.eq=run.eq.filter(c=>sv.ch.includes(c));if(run.wep)sv.wep=run.wep}
 RU5={sv,k:0,t:0,hp:null,mend:0,deaths:0,d:0,rk:[],hits:0,ft:0,ph:'',ik:0,rested:0,...(run?{k:run.k,t:run.t,hp:run.hp,mend:run.mend||0,deaths:run.deaths,d:run.d||0,rk:run.rk||[],rested:run.rested}:{})};
 HALF.splice(0,HALF.length,'Resume','Outfits','What you carry',AGAIN5,'Options','Main menu');M5=null;MU.stop();rushEnter5()}
function rushEnter5(){const r=RU5,q=RL5[r.k];if(!q){rushDone5();return}rushSave5();if(q.first&&!r.rested)rushRest5(q);else rushFight5(q)}
const start0=start;
function rushAt5(A5,x,h){const r=RU5;treeOut5();start0(null,{sv:r.sv,x,y:A5.f-2});S.title=null;S.en=[];S.noteQ=[];S.fade=1;S.p.f=1;if(h!=null)S.p.hp=clamp(h,1,S.sv.max);S.p.mend=r.mend||0}
// ---- somewhere quiet, with a branch in it
const treeOut5=()=>{for(let i=W5.OBJ.length-1;i>=0;i--)if(W5.OBJ[i].p5r)W5.OBJ.splice(i,1)};
function rushRest5(q){const r=RU5,A5=W5.LAIR[q.room];r.ph='rest';r.ik=q.ik;rushAt5(A5,(A5.x0+A5.x1)/2-190,r.hp);S.lair={id:q.room,ox:0,oy:0,A:A5,t:0,st:3,card:0};S.mbp=[];const o={k:'rest',x:(A5.x0+A5.x1)/2+90,y:A5.f,r:A5.r,id:'rest_p5r'+q.g,p5r:1};W5.OBJ.push(o);S.near=null;note(q.g?'That’s '+r.k+' of '+RL5.length:'Everybody, one more time','Rest if you want. The way on is the tear in the wall');S.note.long=1}
function rushFight5(q){const r=RU5,id=q.id,A5=id==='bram'?{...BY,f:BY.f}:W5.LAIR[id];r.ph='fight';r.ik=q.ik;r.hits=0;r.ft=0;r.w=0;r.rested=1;const hp=r.d?S&&S.sv.max:r.hp;rushAt5(A5,id==='bram'?BY.x0+900:A5.x0+110,r.d?r.sv.max:hp);if(r.d)S.p.hp=S.sv.max;S.bs=null;
 const sv=S.sv;for(const k of ['vey','kerr','issa','none','bram','dad'])delete sv[k];sv.tuU=sv.whU=sv.w7U=sv.w11U=0;
 if(id==='bram'){}else if(id==='dad')dad5r(0);else if(id==='vey')veyIn();else if(id==='kerr')kerrIn();else if(id==='issa')issaIn();else if(id==='none')noneIn();else lairIn({who:id,x:0,y:0});S.near=null;S.title=null}
function dad5r(top){const h=S.p.hp,e=dadIn(top);if(top)S.p.hp=Math.min(S.sv.max,h+3);else S.p.hp=h;S.bk7=null;S.lair.st=2;S.lair.card=S.t;e.s=70;S.p.x=mid7()-(top?200:0);S.cam.x=S.p.x;S.fade=1}
// ---- somebody's down. how did that go?
function rank5(r,id){if(r.d)return 'C';if(!r.hits)return 'P';const par=(PAR5[id]||75)*60*DF5().hp,h=r.hits;return h<=2&&r.ft<par?'S':h<=4&&r.ft<par*1.5?'A':h<=7?'B':'C'}
function rushWon5(e){const r=RU5,q=RL5[r.k];if(!r||r.ph!=='fight')return;const x=e?e.x:S.p.x,y=e?e.y:S.p.y,p=S.p;r.ph='won';r.w=0;r.got=rank5(r,q.id);r.rk[r.k]=r.got;const R0=rec5(),K5=R0.rank||(R0.rank={});if(!K5[q.id]||RKO5.indexOf(r.got)>RKO5.indexOf(K5[q.id]))K5[q.id]=r.got;
 S.mbp=[];S.bx=[];S.pr=[];S.gls=[];S.gu7=null;S.bs=null;S.en=[];S.talk=null;S.seq=null;S.tk=null;S.mode='';S.ask=null;p.th=p.zip=p.atk=null;p.dash=p.sprint=p.dive=0;p.stun=0;p.b.lash=null;if(S.lair)S.lair.st=3;S.white=6;S.stop=10;punch(8,14);sfx('heal');snd('chimes',{v:.8});if(r.got==='P')snd('bell',{v:.7,r:1.4});
 ring(x,y-70,RKC5[r.got],220);for(let i=0;i<44;i++)puff(x+R(-40,40),y-R(0,150),1,['#0b0810','#8f6cff','#fff'],3,{g:-.03});
 r.hp=Math.min(S.sv.max,p.hp+2);p.hp=r.hp;r.mend=p.mend;r.d=0;r.k++;r.rested=RL5[r.k]&&RL5[r.k].first?0:1;rushSave5()}
function rushLeave5(){treeOut5();RU5=null;HALF.splice(0,HALF.length,...HALF0);hush();S=null;menuOpen(null,true)}
function rushDone5(){const r=RU5,R0=rec5(),df=dfOf5(r.sv),B=R0.best||(R0.best={}),o=B[df],nb=!o||r.t<o.t;if(nb)B[df]={t:Math.round(r.t),deaths:r.deaths};R0.run=null;R0.done=(R0.done|0)+1;const got=[],F=R0.fits||(R0.fits=[]),K5=R0.rank||{};if(!F.includes('laststand')){F.push('laststand');got.push('laststand')}if(RL5.every(q=>K5[q.id]==='P')&&!F.includes('spotless')){F.push('spotless');got.push('spotless')}
 const res={t:r.t,deaths:r.deaths,rk:r.rk,nb,got,df};fitsIn5(G.save.p5W2);saveGame();rushLeave5();M5.page='rush';M5.res=res;M5.sel=0;sfx('heal');snd('chimes',{v:1})}
const fitsIn5=sv=>{for(const k of G.save.p5Rush&&G.save.p5Rush.fits||[])if(sv&&sv.fits&&!sv.fits.includes(k))sv.fits.push(k)};
// ---- what the rest of the game does differently while it's on
start=function(done,opt){if(!RU5){old5();fitsIn5(G.save.p5W2);return start0(done,opt)}if(RU5.ph==='rest'){rushRest5(RL5[RU5.k]);return}if(RU5.ph!=='fight'){rushEnter5();return}RU5.deaths++;RU5.d++;rushSave5();rushFight5(RL5[RU5.k])};
{const l0=leave;leave=function(){if(!RU5)return l0();if(RU5.ph==='fight'&&S.p.hp>0){RU5.d=RU5.d||0}rushSave5();rushLeave5()}}
{const m0=menuOpen;menuOpen=function(){if(RU5){treeOut5();RU5=null;HALF.splice(0,HALF.length,...HALF0)}return m0.apply(this,arguments)}}
{const o0=lairOut;lairOut=function(){if(!RU5)return o0();if(RU5.ph!=='rest'||RU5.fd)return;snd('tear',{v:.8});RU5.rested=1;RU5.hp=S.p.hp;RU5.mend=S.p.mend;RU5.fd=1}}
{const s0=sitDown;sitDown=function(o){if(!RU5)return s0(o);const p=S.p;S.sv.tuU=S.sv.whU=S.sv.w7U=S.sv.w11U=0;S.rb={o,t:0,hp:p.hp,first:false,f:FEEL[RU5.k%FEEL.length],i:0};p.vx=p.vy=0;p.th=p.zip=p.atk=null;p.b.lash=p.b.tether=p.b.grip=null;p.f=o.x>p.x?1:-1;S.mode='rest';snd('magic',{v:.7,r:.7});snd('leaves',{v:.7});snd('chimes',{v:.5,r:.9});buzz(300,.05,.25)}}
{const t0=talk5;talk5=function(e,q,done){if(RU5){done();return}return t0(e,q,done)}}
{const w0=lairWon;lairWon=function(e){if(!RU5)return w0(e);const sv=S.sv,k=JSON.stringify([sv.ink,sv.fits,sv.ch,sv.eq,sv.pt,sv.ab]);w0(e);[sv.ink,sv.fits,sv.ch,sv.eq,sv.pt,sv.ab]=JSON.parse(k);S.note=null;S.noteQ=[];S.ink=[];rushWon5(e)}}
{const a=[veyEnd,kerrEnd,noneEnd,issaGive,bramEnd,dadEnd],w=i=>function(e){if(!RU5)return a[i](e);e.fin=2;rushWon5(e)};veyEnd=w(0);kerrEnd=w(1);noneEnd=w(2);issaGive=w(3);bramEnd=w(4);dadEnd=w(5)}
{const c0=climbIn;climbIn=function(){if(!RU5)return c0();dad5r(1)}}
{const w0=world;world=function(){w0();if(RU5&&RU5.ph!=='rest')prompt=null}}
// scenes with talking in them have been seen. everything they do still happens
{const s0=step;step=function(){s0();const r=RU5;if(!S||!r)return;if(r.sv!==S.sv)return;
 if(S.seq&&S.seq.q.some(s=>s.talk)&&r.ph==='fight'){const f=S.fade;skipSeq();if(!S||!RU5)return;S.fade=Math.max(f,.5);S.p.inv=Math.max(S.p.inv||0,50)}
 if(S.talk&&!S.seq){S.talk=null;S.tk=null}if(S.noteQ&&S.noteQ.length)S.noteQ=[]; // nobody stops to think out loud in here
 if(S.mode==='ask'&&S.ask&&r.ph==='fight'){const a=S.ask;S.mode='';S.ask=null;a.pick('no')}
 if(r.ph==='fight'&&!S.mode&&!S.seq&&!S.talk&&!S.dead&&(S.lair&&S.lair.st===2||S.bs&&S.bs.on)){r.t++;r.ft++}
 if(r.ph==='won'&&!S.mode&&++r.w>150)r.fd=r.fd||1;
 if(r.fd){r.fd++;S.fade=Math.min(1,r.fd/24);if(r.fd>25){r.fd=0;r.ph==='rest'?rushFight5(RL5[r.k]):rushEnter5()}}}}
{const h0=hud;hud=function(sx,sy){h0(sx,sy);const r=RU5;if(!r||!S||S.mode||S.fade>=1)return;const n=RL5.length;ctx.save();ctx.shadowColor='#000';ctx.shadowBlur=8;text(clock5(r.t),W-40,40,24,'#fff3dc','right',SF,'700');text((Math.min(n,r.k+(r.ph==='won'?0:1)))+' of '+n+(r.ph==='fight'?'  ·  '+(r.hits?'hit '+r.hits+(r.hits>1?' times':' time'):'not hit yet'):''),W-40,66,16,r.ph==='fight'&&!r.hits&&!r.d?'#ffe28a':'#cbbfd2','right',SF,'600');
 if(r.ph==='won'){const a=clamp(Math.min(r.w/12,(150-r.w)/18),0,1),k=1+Math.max(0,1-r.w/12)*.7,q=RL5[r.k-1];ctx.globalAlpha=a;text(nm5(q.id),W/2,H/2-150,30,'#fff3dc','center',SF,'700');text(r.got,W/2,H/2-66,120*k,RKC5[r.got],'center',SF,'700');text(r.got==='P'?'Not a mark on you':clock5(r.ft)+'  ·  hit '+r.hits+(r.hits===1?' time':' times'),W/2,H/2+12,19,'#e9dcc4','center',SF,'italic 500');ctx.globalAlpha=1}ctx.restore()}}
// ---- its page on the menu
const PG5={diff:m=>pick5df(m,k=>DGO5(k)),rush:m=>{const run=rec5().run,L=[];if(run)L.push(['Carry on',()=>fadeTo(()=>rushBegin5(1))]);L.push([run?'Start again':'Begin',()=>fadeTo(()=>rushBegin5(0))],['Back',()=>{m.page='';m.sel=0;m.res=null}]);return L}};
function pgHead5(m){if(m.page==='diff'){text('How hard should it be? You can change it later in Settings.',120,300,20,'#ffb056','left',SF,'600');const k=DK5[m.sel];if(k){text(DIFFS5[k].d,320,358+m.sel*52,19,'#e9dcc4','left',SF,'italic 500')}return}
 const R0=rec5(),z=m.res,df=z?z.df:dfOf5(G.save.p5W2),b=(R0.best||{})[df],run=R0.run,K5=R0.rank||{},n=RL5.length;text(z?(z.nb?'All of them. Your best time yet.':'All of them.'):'Everybody you fought, one after another.',120,300,21,'#ffb056','left',SF,'600');
 const y0=358+3*56+14,ln=[];if(z)ln.push('This time  '+clock5(z.t)+(z.deaths?'  ·  fell '+z.deaths+(z.deaths>1?' times':' time'):'  ·  never fell'));if(b)ln.push('Best on '+DIFFS5[df].n+'  '+clock5(b.t));if(run&&RL5[run.k])ln.push('Next is '+nm5(RL5[run.k].id)+'.  '+run.k+' of '+n+',  '+clock5(run.t));if(z)for(const f of z.got)ln.push('New outfit: '+P5Rig.FITS[f].name);if(!ln.length)ln.push('It saves after everybody. Stop whenever you like.');ln.forEach((s,i)=>text(s,122,y0+i*27,18,'#e9dcc4','left',SF,'500'));
 ctx.fillStyle='rgba(10,7,14,.8)';ctx.fillRect(652,86,600,560);text('Never get hit and it’s a P',952,118,19,'#ffe28a','center',SF,'italic 600');RL5.forEach((q,i)=>{const c=i<12?0:1,x=672+c*294,y=158+(i%12)*39,v=z?z.rk[i]:K5[q.id];text(nm5(q.id),x,y,nm5(q.id).length>20?14.5:17,v?'#fff3dc':'#7d7288','left',SF,'600');text(v||'·',x+264,y,25,v?RKC5[v]:'#5a5162','right',SF,'700')})}
{const d0=menuDraw;menuDraw=function(){d0();const m=M5;if(m&&m.lk5!=null&&!m.page&&!menuList5){const a=clamp((170-(m.t-m.lk5))/30,0,1);if(a>0){ctx.globalAlpha=a;const [y0,st]=mlay5(mitems().length,'');text('Finish the story first.',430,y0+m.sel*st,20,'#ffb98a','left',SF,'italic 600');ctx.globalAlpha=1}}}}
