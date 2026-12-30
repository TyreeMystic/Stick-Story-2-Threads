// ================= who gets which song, and the noises things make =================
{
const TUNE={over:'k_over',range:'k_range',third:'k_mask',beast:'k_giant',first:'k_first',rime:'bram'},has=k=>typeof P5MUS_DATA!=='undefined'&&P5MUS_DATA[k];
SC5.tune=B=>{let k=TUNE[B.i]||'k_mini';const e=B.E[0];if(B.i==='first'&&e.f1){const n=e.f1.ph;if(n<4)MU.get(n?'k_first2':'k_first1');k=n>2?'k_first2':n?'k_first1':k}if(B.i==='third'){if(e.mk)k='k_mask2';else if(e.p2)MU.get('k_mask2')}return has(k)?k:'bram'};
// a gust you can hear
{const b0=SC5.blow;let l9=-99;SC5.blow=(v,x)=>{b0(v,x);if(S&&Math.abs(v)>3.4&&Math.abs(S.t-l9)>40){l9=S.t;snd('kgust',{v:clamp(Math.abs(v)*.075,.2,.6),r:.9+Math.random()*.25})}}}
// what they sound like before they do it. at: how far into the move, then the noise
const N={over:{crack:[[1,'kwheel',.5]],cage:[[1,'kwheel',.7]],bag:[[1,'kjing',.7]],stomp:[[1,'kwheel',.45],[26,'kjing',.8]]},
 range:{volley:[[1,'kratch',.7]],mortar:[[1,'kratch',.6]],pop:[[1,'kratch',.5]],spin:[[1,'kratch',.9],[16,'kratch',.9]]},
 third:{cuts:[[1,'korb',.5]],fan:[[1,'kwing',.4]],floor9:[[28,'kbeam',.8]],gone:[[1,'kgust',.3]]},
 // the new five. each one's got a noise that's only theirs
 matron:{hook:[[1,'latch',.8,.7],[1,'cloth',.5,.6]],hug:[[1,'cloth',.9,.5],[8,'v_creep',.5,1.3]],hands:[[1,'scrape',.6,.7],[20,'creak',.5,1.4]],beds:[[1,'creak',.9,.55],[34,'bone',.6,.6]],tuck:[[1,'tear',.6,.7]]},
 tow:{rise:[[1,'kbreak',.45,.5],[20,'splash',.7,.5],[34,'kbreak',.7,.7]],sweep:[[1,'lap',1,.5],[14,'splash',.6,.6]],tail:[[1,'splash',.8,.4]],spit:[[1,'gore',.6,.5],[24,'splash',.7,.8]],sing:[[1,'a_groan',.9,.5]]},
 lodger:{leap:[[1,'squish',.9,.5],[8,'bone',.5,.7]],veins:[[1,'tear',.6,.6],[14,'squish',.6,.8]],beat:[[1,'heavy',.9,.5],[9,'heavy',.7,.42]],spit:[[1,'v_slime',.8,.6]],run:[[1,'bone',.7,.8],[10,'bone',.7,.9],[20,'bone',.7,1]]},
 general:{sabre:[[1,'scrape',.7,1.5]],charge:[[1,'gear',.6,.8],[6,'st_metal',.7,.8],[14,'st_metal',.8,.9]],volley:[[1,'lever',.9,.8],[18,'latch',.7,.9]],shells:[[1,'knock',.8,.5],[30,'thunder',.5,1.4]]},
 back9:{zips:[[1,'twirl',.6,.7],[5,'tri_pull',.4,.6]],draw:[[1,'scrape',.6,1.9]],after:[[1,'kgust',.5,.7]],back:[[1,'tri_pull',.6,.5]]},
 beast:{slam:[[1,'kgrowl',.8]],sweep:[[1,'kgrowl',.7]],roar:[[1,'kgrowl',1]],breath:[[1,'kgrowl',.6],[30,'kgust',.8]]}};
let W9=null;
const run=()=>{const B=SC5.MN.st();if(!B)return;const e=B.E[0];if(!e)return;const M=N[B.i],m=M&&e.m==='go'&&M[e.mv];if(m)for(const [t,k,v,r=1] of m)if(e.s===t)snd(k,{v,x:e.x,y:e.y-60,r:r*(.95+Math.random()*.1)});
 if(B.i==='range'&&e.dz9===160)snd('kratch',{v:.7,r:.5,x:e.x,y:e.y});if(B.i==='over'&&Math.abs(e.vx||0)>1&&S.t%46===0)snd('kjing',{v:.28,x:e.x,y:e.y-50});
 if(B.i==='rime'){const o=(e.wg||0)>.7;if(o&&!W9)snd('kwing',{v:.45,x:e.x,y:e.y-80});W9=o;if(e.dk===undefined&&e.fm9!==e.fm){if(e.fm9!=null&&e.fm>1)snd('kbreak',{v:1});e.fm9=e.fm}}};
// what she's wearing
let K9=0,Q9=0;
const worn=()=>{const p=S.p,b=p.b,f=((S.sv.k9||{}).fit||[])[0];if(!b||!b.rb9)return;if(f==='m_over'){const q=b.rb9.ky0;if(q&&q.p[2]){const x=q.p[2][0]-q.p[2][2]-(q.p[0][0]-(K9||q.p[0][0]));K9=q.p[0][0];Q9=Q9*.9+Math.abs(x);if(Q9>7&&S.t%5===0){Q9=0;snd('kjing',{v:.2+Math.random()*.12,r:.95+Math.random()*.2})}}}
 if(f==='m_rime'){const o=(b.wo9||0)>.3;if(o&&!worn.o)snd('kwing',{v:.3,r:1.25});worn.o=o}};
{const l0=live;live=function(...a){const r=l0(...a);if(S&&SC5.world()&&!S.mode&&!(S.stop>0)){run();if(!S.dead)worn()}return r}}
}
