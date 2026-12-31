// ================= nothing arrives while you're watching =================
// after a load, a death or a journey the screen stays black until the ground, the props, the people and the things lying
// about are all there. then it fades in on a finished picture. S.g9 is that wait: n frames so far, q quiet ones in a row
{const near9=()=>{const p=S.p;S.near=W5.OBJ.filter(o=>Math.abs(o.x-p.x)<1000&&Math.abs(o.y-p.y)<700);S.ringL=S.near.filter(o=>o.k==='ring')},
  folk9=()=>{if(!S.in&&!S.seq&&!V5.on)try{lifeTick()}catch(e){}},plain=()=>S&&S.p&&!S.in&&!S.seq&&!S.pan&&!V5.on&&!S.dead&&!(typeof SC5!=='undefined'&&SC5.world&&SC5.world());
 const w0=draw5;draw5=function(){if(!plain()){if(S)S.g9=null;return w0()}
  if(!S.near)near9();
  if(S.fade<.5)S.g9d=0;else if(S.fade>.9&&!S.g9&&(!S.g9d||!S.chunks.size)){S.g9={n:0,q:0};if(S.op==null)S.op=S.room||0;near9();folk9();for(let i=0;i<90;i++)camGo5(S.p)}
  const g=S.g9;if(!g)return w0();
  S.fade=1;if(S.title)S.title.t=0;if(S.born)S.born.t=0;S.prp=null;const r=w0();
  g.n++;g.q=S.painted||S.built?0:g.q+1;if(g.q>3&&g.n>7||g.n>45){S.g9=null;S.g9d=1}return r};
 // he takes a second to be put back together, and everybody else carries on meanwhile
 const b0=bornTick;bornTick=function(){b0();if(plain()&&S.born){if(S.t%12===0||!S.near||!S.near.length)near9();folk9();camGo5(S.p)}}}
