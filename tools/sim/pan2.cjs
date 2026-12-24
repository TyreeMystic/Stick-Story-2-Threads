// two players in the long swings: both stand on something. any order, coming in late, or after a friend has been.  node pan2.cjs
const {game,run,base,prep,room,begin,idle,J,errs,line}=require('./lib.cjs');let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log((v?'ok   ':'BAD  ')+n,x)};
line(+process.argv[2]||80,20,.01);const gs=room(['A','B'],{hp:12,max:12,xm:2,ms:{c:3,s:9},bram:1,hpv:1,ab:{swing:1,ember:1,drop:1,grip:1,glide:1,bomb:1,latch:1}});begin(gs);
const st=()=>gs.map(g=>J(g,`({pan:s.pan&&s.pan.r,x:p.x|0,y:p.y|0,g:p.g,pl:s.pan?[...s.pan.V.pl[0]]:0,flo:s.pan?P5World.at(Math.floor(p.x/40),Math.floor((p.y+6)/40)):-1,hp:p.hp})`));
for(const r of [1,0,2,4,6,9]){for(const o of [[0,1],[1,0]]){for(const i of o){gs[i].ev(`Part5.pan(${r});1`);idle(gs,40)}idle(gs,120);const a=st();ok('place '+r+' order '+o,a.every(q=>q.pan===r&&q.g&&q.flo===1),JSON.stringify(a));
 // one goes home and the other is still stood there
 gs[o[1]].ev(`Part5._panOut&&Part5._panOut();1`);idle(gs,90);const b=st();ok('  one leaves',b[o[0]].pan===r&&b[o[0]].g,JSON.stringify(b[o[0]]))}}
const e=errs(gs);ok('errors',e==='none',JSON.stringify(e));process.exit(bad?1:0)
