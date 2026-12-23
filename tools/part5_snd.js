// Part V sound: real recordings, placed in the world. Falls back to the old synth sounds if anything is missing.
const P5Snd=(()=>{
const D=typeof P5SND_DATA==='undefined'?null:P5SND_DATA,B={},LB={},last={},gap={};let c=null,out=null,rev=null,send=null,ear={x:0,y:0},live=0,started=0,q=[],wet=.25;const L={};
const on=()=>c.state==='running'||c.off5;
const R=(a,b)=>a+Math.random()*(b-a);
const bytes=s=>{const a=atob(s),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return u.buffer};
function init(){if(!D||typeof AU==='undefined'||!AU.c||!AU.sfxG)return false;if(c===AU.c)return true;c=AU.c;live=0;
 out=c.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=3.2;out.attack.value=.004;out.release.value=.18;const g=c.createGain();g.gain.value=1.08;out.connect(g);g.connect(AU.sfxG);
 // the echo of a cave: a burst of fading, dulling noise
 const n=Math.floor(c.sampleRate*2.3),b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){const u=i/n,a=.75*(1-u)+.03;y+=(Math.random()*2-1-y)*a;d[i]=y*Math.pow(1-u,3.4)*(i<c.sampleRate*.018?0:1)}for(let e=0;e<7;e++){const i=Math.floor(c.sampleRate*(.03+e*.031+Math.random()*.02));d[i]+=(e%2?-1:1)*.5*(1-e/8)}}
 rev=c.createConvolver();rev.buffer=b;send=c.createGain();send.gain.value=.25;send.connect(rev);{const w=c.createGain();w.gain.value=.38;rev.connect(w);w.connect(out)}
 if(!started){started=1;for(const k in D.s)if(!DUMB[k])D.s[k].forEach((s,i)=>q.push([B[k]=B[k]||[],i,s]));for(const k in D.l)q.push([LB,k,D.l[k][0]]);D.s=Object.fromEntries(Object.keys(DUMB).filter(k=>D.s[k]).map(k=>[k,D.s[k]]));if(VOX)vox(1);const pump=()=>{for(let i=0;i<6&&q.length;i++){const [t,k,s]=q.shift();try{c.decodeAudioData(bytes(s),b=>{t[k]=b},()=>{})}catch(e){}}if(q.length)setTimeout(pump,16)};pump()}
 return true}
// v loudness, r pitch, x/y where it happens, w extra delay
// nothing down here has a throat. it is cloth and ink and stone, so that's what you hear
const DUMB={v_roar:[['rock',.75,.55],['thunder',.4,.62],['gong',.3,.5]],v_big:[['rock',.6,.6],['creak',.45,.5]],v_bigdie:[['boom',.7,.6],['rock',.7,.6],['tear',.5,.7]],v_creep:[['creak',.34,.72],['cloth',.4,.6]],v_die:[['tear',.6,.8],['ink',.6,.75]],v_hurt:[['soft',.6,.95],['cloth',.5,.9]],v_grunt:[['soft',.7,.7]],v_mon:[['ink',.6,.6],['cloth',.4,.6]],v_slime:[['squish',.6,.9]],v_bug:[['tick',.6,.75]],v_crow:[['flap',.7,.95]],v_dog:[['soft',.5,.8],['cloth',.5,1]],v_wood:[['creak',.5,.95],['wood',.4,.9]],v_laugh:[['chimes',.3,1.05]],v_spit:[['ink',.7,1.2]]};
// the old throats, for anybody who misses them. only unpacked when they're asked for
let VOX=0;function vox(on){VOX=on?1:0;if(!VOX||!c||!started)return;for(const k in DUMB)if(D.s[k]&&!B[k]){B[k]=[];D.s[k].forEach((s,i)=>{try{c.decodeAudioData(bytes(s),b=>{B[k][i]=b},()=>{})}catch(e){}})}}
function play(k,o={}){const M=DUMB[k];if(M&&!(VOX&&B[k])){let ok=false;for(const [q,v,r] of M)ok=play(q,{...o,v:(o.v==null?1:o.v)*v,r:r*Math.pow(o.r||1,.45)})||ok;return ok}if(!init()||!on())return false;const S=B[k];if(!S||!S.length)return false;const L2=S.filter(Boolean);if(!L2.length)return false;const t=c.currentTime,g0=o.gap==null?.035:o.gap;if(gap[k]!=null&&t>=gap[k]&&t-gap[k]<g0)return true;if(live>34)return true;gap[k]=t;
 let i=Math.random()*L2.length|0;if(L2.length>1&&i===last[k])i=(i+1)%L2.length;last[k]=i;let v=o.v==null?1:o.v,pan=0,cut=0;if(o.x!=null){const dx=o.x-ear.x,dy=(o.y==null?ear.y:o.y)-ear.y,d=Math.hypot(dx,dy);if(d>1500)return true;v*=1/(1+Math.pow(d/520,2));pan=Math.max(-.85,Math.min(.85,dx/620));if(d>380)cut=Math.max(700,9000-(d-380)*8)}if(v<.012)return true;
 const s=c.createBufferSource(),g=c.createGain();s.buffer=L2[i];s.playbackRate.value=(o.r||1)*R(1-(o.j==null?.07:o.j),1+(o.j==null?.07:o.j));g.gain.value=v*R(.88,1.06);let n=s;if(cut||o.lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=Math.min(cut||20000,o.lp||20000);n.connect(f);n=f}n.connect(g);n=g;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;n.connect(p);n=p}n.connect(out);if(o.wet!==0){const e=c.createGain();e.gain.value=o.wet==null?1:o.wet;n.connect(e);e.connect(send)}live++;s.onended=()=>{live--};s.start(t+(o.w||0));return true}
function loop(k,v,r=1,lp=20000){if(!init()||!on()||!LB[k])return;let o=L[k];if(!o){if(v<.004)return;const s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=LB[k];s.loop=true;s.loopStart=.2;s.loopEnd=.2+D.l[k][1];f.type='lowpass';f.frequency.value=lp;g.gain.value=0;s.connect(f);f.connect(g);g.connect(AU.sfxG);s.start(0,.2+Math.random()*D.l[k][1]*.8);o=L[k]={s,g,f,z:0}}
 const t=c.currentTime;o.g.gain.setTargetAtTime(v,t,.45);o.s.playbackRate.setTargetAtTime(r,t,.6);o.f.frequency.setTargetAtTime(lp,t,.5);o.z=v<.004?o.z+1:0;if(o.z>40){try{o.s.stop()}catch(e){}delete L[k]}}
const quiet=()=>{for(const k in L)loop(k,0)};
const listen=(x,y,w)=>{ear.x=x;ear.y=y;if(send&&w!=null)send.gain.setTargetAtTime(w,c.currentTime,.4)};
return {vox,play,loop,quiet,listen,init,get ready(){return Object.values(B).filter(a=>a.filter(Boolean).length).length},get B(){return B},get LB(){return LB},get L(){return L},get live(){return live}};
})();
// everyday names used all over Part V, now made of real sounds
const P5Sfx={
 slash:p=>p('swing',{v:.75})&&p('cloth',{v:.35}),hit:p=>p('hit',{v:.9}),heavy:p=>p('hard',{v:.9,r:.82})&&p('soft',{v:.9,r:.7}),jump:p=>p('cloth',{v:.6,r:1.1}),dash:p=>p('whoosh',{v:.8,r:.85})&&p('gear',{v:.55}),clang:p=>p('clang',{v:.75}),parry:p=>p('parry',{v:1})&&p('anvil',{v:.35,r:1.5}),
 hurt:p=>p('hard',{v:1})&&p('gore',{v:.8}),ko:p=>p('hard',{v:1,r:.9})&&p('bone',{v:.8}),boom:p=>p('rock',{v:1})&&p('boom',{v:.7,j:.03}),roar:p=>p('v_roar',{v:.9}),bell:p=>p('bell',{v:.6,j:.02}),heal:p=>p('gear',{v:.8})&&p('magic',{v:.35,r:1.15,j:.02}),tool:p=>p('thunk',{v:1})&&p('whip',{v:.5,r:1.2}),shoot:p=>p('v_spit',{v:.7}),fire:p=>p('match',{v:.9}),select:p=>p('page',{v:.75}),blip:p=>p('tick',{v:.5}),die:p=>p('boom',{v:.9,r:.8})&&p('v_creep',{v:.5,r:.7})};
const p5sfx=(n,o)=>{const f=P5Sfx[n];let ok=false;if(f)try{ok=f((k,q)=>P5Snd.play(k,{...q,...o,v:(q.v==null?1:q.v)*(o&&o.v!=null?o.v:1)}))}catch(e){}if(!ok)try{SFX[n]()}catch(e){}};
