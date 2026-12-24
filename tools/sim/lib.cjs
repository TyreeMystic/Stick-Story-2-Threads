const S5=require('./sim.cjs'),{net,game,run}=S5;
// health is worked out from what has been found now, so a strong test save has to have found it: thirteen
const strong=o=>o&&o.max>14&&!o.nt?{hpv:1,pet:11,fl5:1,...o,got:{...Object.fromEntries('abcdefghijklmnop'.split('').map(c=>['spool_'+c,1])),...o.got},buy:{sp:2,hb:2,...o.buy},q:{pip:2,moss:2,...o.q}}:o;
const base=o0=>{const o=strong(o0);return JSON.stringify({hp:6,max:6,rest:'rest_10_15',rests:['rest_10_15'],got:{},ab:{},ch:[],ink:0,seen:'',fit:'wanderer',fits:['jumper','wanderer'],talk:{},lamps:0,moths:0,kills:0,v2:1,v3:1,pw:1,intro:1,ms:{c:1,s:9},...o})};
const prep=g=>{g.ev("Part5.menu({});N5=Part5.N5;S5=()=>Part5.s;1");return g};
const line=(l,j,p)=>{net.lat=l;net.jit=j;net.loss=p};
const idle=(gs,n,each)=>run(gs,n,i=>{for(const g of gs)if(!g.off){const b=g.ev("(()=>{const s=S5();return s&&(s.seq||s.in)?1:s&&(s.talk||s.born)?2:0})()");g.keys(b===2?(i%8<3?['confirm']:[]):b?(i%70<60?['back']:[]):g.hold||[])}each&&each(i)});
function room(names,sv,mode='coop'){const gs=names.map(n=>prep(game(n)));run(gs,5);const h=gs[0];h.ev(`G.save.p5W2={mark:1};G.save.p5co={v:1,id:'tst1',sv:${base(sv||{})}};N5.setLook({c:'yellow',fit:'wanderer',name:'Host'});N5.host('${mode}');1`);run(gs,20);for(const g of gs.slice(1)){g.ev(`G.save.p5W2={mark:1};N5.setLook({c:'yellow',fit:'wanderer',name:'${g.name}'});N5.join('${h.ev('N5.code')}');1`)}run(gs,120);return gs}
const begin=gs=>{gs[0].ev("N5.start({});1");idle(gs,200)};
const put=(g,x,y)=>g.ev(`(()=>{const p=S5().p;p.x=${x};p.y=${y};p.vx=p.vy=0;p.hp=S5().sv.max;S5().cam.x=p.x;S5().cam.y=p.y;S5().near=null;return 1})()`);
const J=(g,x)=>JSON.parse(g.ev(`JSON.stringify((()=>{const s=S5(),p=s&&s.p;return ${x}})())`)||'null');
const errs=gs=>{const o={};for(const g of gs){const e=[...new Set(g.errs.map(x=>x.slice(0,420)))];if(e.length)o[g.name]=e.slice(0,4)}return Object.keys(o).length?o:'none'};
const res={};const say=(k,v)=>{res[k]=v;console.log(k+': '+(typeof v==='string'?v:JSON.stringify(v)))};
module.exports={...S5,base,prep,line,idle,room,begin,put,J,errs,say};
