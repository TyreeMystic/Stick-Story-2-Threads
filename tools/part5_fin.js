// ================= nobody left =================
// everybody he met on the way down is dead, and he did it. so she comes
W5.LAIR.nettle=W5.LAIR.dad;
MB.nettle={hard:1,vh:1,n:'Nettle',s:'six years old, this morning',fit:'bone',sc:1,hp:620,c:'#c9dbe8',d:'#4a86a8',e:'#8fe4f0',h:'slits',w:0,pc:'#dff4ff',ps:'ice',mv:[],ink:0,z:[''],a:[['w','…']],q:[['w','…']]};
// she comes in at phase ph (1 to 5). also how a retry starts
function nwIn(ph=1){const A5=W5.LAIR.nettle,p=S.p;S.snk=0;S.cl7=null;S.lair={id:'nettle',ox:91*T,oy:15*T,A:A5,t:0,st:2,card:S.t,sn:[0,.12,.38,.64,.88,1][ph],hg:[0,0,.25,.5,.8,1][ph],ec:0};S.en=[];S.pr=[];S.mbp=[];S.bx=[];S.gone=[];S.hn6=S.sc6=S.eye6=S.ch6=null;go5((A5.x0+A5.x1)/2-320,A5.f-2);p.f=1;p.hp=S.sv.max;
 const m=MB.nettle,e=foe('mini',(A5.x0+A5.x1)/2+220,A5.f);Object.assign(e,{boss:1,mb:'nettle',hp:Math.round(m.hp*(1+.09*IK())),h:92,w:26,f:-1,m:'idle',s:60,k5:0,ph,po:0,hitd:0,vis:1,pose:'stand',pk:0,lf:0,hg:S.lair.hg,ink:[]});e.max=e.hp;e.hp=e.max*[1,1,.8,.6,.4,.16][ph];e.b=new Body(1);e.b.scarf=null;e.b.update(e.x,e.y,-1,{floor:A5.f});S.en=[e];return e}
// what happens between one phase and the next. the fight calls it, and carries on when done() comes back
function nwTurn(e,ph,done){e.ph=ph;S.lair.sn=[0,.12,.38,.64,.88,1][ph];S.lair.hg=e.hg=[0,0,.25,.5,.8,1][ph];done()}
function nwEnd(e){e.m='end';note('It stops snowing','')}
const nwSong=()=>S.lair.st===3?SONG[6]:'giantB';
