// every ledge of every long swing, both players: stand, world copied again, fall, put back on the last ledge.  node pan3.cjs
const {room,begin,idle,J,errs,line}=require('./lib.cjs');line(80,20,.02);
const gs=room(['A','B'],{hp:12,max:12,xm:2,ms:{c:3,s:9},bram:'spare',hpv:1,ab:{swing:1,ember:1,drop:1,grip:1}});begin(gs);let bad=0;
for(const r of [0,1,2,4,6,9]){for(const g of gs)g.ev(`Part5.pan(${r});1`);idle(gs,200);const n=J(gs[0],'s.pan.V.pl.length'),run=J(gs[0],'!!s.pan.V.run'),out=[];
 for(let i=0;i<n-1;i++){const f=()=>gs.map(g=>J(g,`(()=>{const l=s.pan&&s.pan.V.pl[${i}];return l?[s.pan.safe,p.g,Math.abs(p.y-(-256+l[1])*40)<30].join():'gone'})()`)),put=`(()=>{const s=S5(),p=s.p,l=s.pan.V.pl[${i}];p.x=(138+l[0]+l[2]/2)*40;p.y=(-256+l[1])*40-3;p.vx=p.vy=0;s.pan.wl=p.x-2500;return 1})()`;
  for(const g of gs)g.ev(put);idle(gs,12);const a=f();gs[1].ev('N5.sf5();1');idle(gs,30);const b=f();for(const g of gs)g.ev('S5().p.y+=2600;1');idle(gs,12);const c=f();const w=i+',true,true';if([...a,...b,...c].some(x=>x!==w)){bad++;out.push([i,a,b,c])}}
 console.log(r,n,run,out.length?'BAD '+JSON.stringify(out):'ok');for(const g of gs)g.ev('S5().pan&&Part5._panOut();1');idle(gs,40)}
console.log(errs(gs));
