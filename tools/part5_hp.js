// ================= how much of him there is. six to start with, fourteen at the very most =================
// joined into part5_game.js by build_game.py. sv.max is never added to: it is worked out from what the save says he has found, so nothing can count twice and nobody can lose any
// everything that used to be a whole stitch is a piece of one now, and four pieces make one. all the petals and the grave are a whole one each. a cup takes one away
const HP0=6,HPM=14,HPL=3,HPR=250;
const hpP=sv=>{const g=sv.got||{},b=sv.buy||{},q=sv.q||{};let n=0;for(const k in g)if(g[k]&&k.startsWith('spool_'))n++;n=Math.min(16,n);for(const a of W5.ARENA)if(g[a.id]&&a.prize!=='charm'&&a.prize!=='story')n++;
 return n+(q.pip===2?1:0)+(q.moss===2?1:0)+(sv.nt&&sv.nt.q>=3?1:0)+Math.max(0,Math.min(2,b.sp|0))+Math.max(0,Math.min(2,b.hb|0))},
 hpPet=sv=>{let n=0;for(const k in sv.got||{})if(k.startsWith('petal_'))n++;return Math.max(n,sv.pet|0)>=11},
 hpCup=sv=>Array.isArray(sv.cup)?new Set(sv.cup).size:0,
 hpOf=sv=>sv.k9?sv.k9.mh||6:clamp(HP0+Math.min(6,hpP(sv)>>2)+(hpPet(sv)?1:0)+(sv.fl5?1:0)-hpCup(sv),HPL,HPM),
 hpLeft=()=>hpP(S.sv)<24;
// an old save, once: brought down to what the same finds are worth now, and paid for the difference
function hpMove(sv){if(!sv)return;const to=hpOf(sv);if(!sv.hpv){sv.hpv=1;const lost=Math.max(0,clamp(Math.round(+sv.max)||HP0,HPL,60)-to);if(lost){sv.ink=(sv.ink||0)+lost*HPR;sv.hpn=lost*HPR}}sv.max=to}
function hpFix(full){const sv=S.sv,p=S.p,o=sv.max;sv.max=hpOf(sv);if(p){if(full||sv.max>o)p.hp=sv.max;p.hp=Math.min(p.hp,HM())}}
const hpSay=k=>k>24?'A spare piece of a stitch. You’ve already got enough':k%4?'A piece of a stitch. '+k%4+' of 4':'A piece of a stitch. 4 of 4, so that’s one more health';
// add: she writes it down just after she hands it over
function hpGot(n,add=0){hpFix(1);S.p.b.heal();S.p.hp=HM();note(n,hpSay(hpP(S.sv)+add));S.note.long=1;S.hpT=440}
const hpD=w=>{const k=hpP(S.sv)%4;return w?'A piece of a stitch, still warm. Four make one more health. You have '+k+'.':'A piece of a stitch. Four make one more health, and you have '+k+'.'};
function hpTick(){const sv=S.sv;if(V5.on)return;if(S.hpT>0)S.hpT--;if(S.t%8===0||S.hpk==null){const k=hpP(sv);if(sv.max!==hpOf(sv)){hpFix();saveGame()}if(S.hpk!=null&&k>S.hpk)S.hpT=440;S.hpk=k}
 if(sv.hpn>0&&typeof RU5!=='undefined'&&!RU5&&!S.note&&!S.talk&&!S.mode&&!S.dead&&!S.lair&&S.t>90&&(!S.title||S.title.t>150)){const n=sv.hpn;delete sv.hpn;note('Health is worth more now','The most anybody can have is 14. You got '+n+' ink back for the rest');S.note.long=1;snd('coin',{v:.6});saveGame()}}
{const s0=supTick;supTick=function(){hpTick();s0()}}
// one stitch, drawn a quarter at a time
function hpMark(x,y,n,s=1){const A5=[[-6,-7],[6,-7],[6,7],[-6,7]],g=ctx;g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';for(const [c,w,m] of [['#0d0a14',10,4],['#9a6a72',2.2,4],['#ff4a5e',5.6,n]])for(let i=0;i<m;i++){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.lineTo(...A5[i]);g.stroke()}g.restore()}
function hpHud(){const n=hpP(S.sv),t=S.hpT||0;if(!t||n>=24||!(n%4))return;ctx.save();ctx.globalAlpha=Math.min(1,t/40,(440-t)/16);hpMark(60+S.sv.max*27,Math.sin(S.sv.max*.9+S.t*.04)*2-4,n%4);ctx.restore()}
function hpBag(){const n=hpP(S.sv),l=n>=24;text('Health',680,70,22,'#ff7a86','left',SF,'italic 700');text(String(S.sv.max),778,70,22,'#fff3dc','left',SF,'700');if(!l)hpMark(830,63,n%4,.9);text(l?'You’ve found every piece there is to use':n%4+' of 4 pieces of the next one',l?812:850,70,17,'#c9bfd0','left',SF,'500')}
const HPT={p:sv=>hpP(sv),of:sv=>hpOf(sv),move:sv=>hpMove(sv),D:()=>hpD(),items:()=>ITEMS};
