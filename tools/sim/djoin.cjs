// pressing Join on Discord: from the menu, from the middle of a story, from another room, and into a game that has started.  node djoin.cjs
const {game,run,base,prep,room,begin,idle,J}=require('./lib.cjs');let bad=0;const ck=(n,v,x)=>{if(!v)bad=1;console.log(n,v?'ok':'BAD',x)};
const st=g=>JSON.parse(g.ev("JSON.stringify([!!Part5.N5.on,Part5.N5.role,Part5.N5.code,Part5.N5.list().length,!!Part5.s,Part5.m&&Part5.m.page,Part5.m&&Part5.m.o5&&Part5.m.o5.pg,G.save.p5W2&&G.save.p5W2.ink])"));
const host=n=>{const h=prep(game(n));run([h],5);h.ev("Part5.menu({});Part5.N5.host('coop');1");run([h],40);return [h,h.ev('Part5.N5.code')]};
const [h,c]=host('H'),[h2,c2]=host('H2'),g=prep(game('G'));run([g],5);
g.ev(`Part5.joinRoom('${c}');1`);run([h,h2,g],240);let s=st(g);ck('from the menu',s[0]&&s[2]===c&&s[6]==='room',s);
g.ev(`Part5.joinRoom('${c2}');1`);run([h,h2,g],300);s=st(g);ck('from one room to another',s[0]&&s[2]===c2&&s[6]==='room',s);ck('the first room let him go',st(h)[3]===0,st(h));
const a=prep(game('A'));run([a],5);a.ev(`G.save.p5W2=${base({hp:20,max:20,ms:{c:1,s:9},ink:77})};Part5.start(null);1`);run([a],200);a.ev(`Part5.joinRoom('${c}');1`);run([h,a],240);s=st(a);ck('from his own story, which is kept',s[0]&&s[2]===c&&!s[4]&&s[7]===77,s);
a.ev("Part5.joinRoom('ZZZZZ');1");run([h,a],1700);s=st(a);ck('a room that is gone just says so',!s[0]&&s[6]==='err',s);
const r=room(['X','Y'],{});begin(r);const n=prep(game('N')),cc=r[0].ev('Part5.N5.code');run([...r,n],5);n.ev(`Part5.joinRoom('${cc}');1`);idle([...r,n],500);s=st(n);ck('into one that has started',s[0]&&s[3]===2&&s[4],s);
for(const q of [h,h2,g,a,...r,n])if(q.errs.length){bad=1;console.log(q.name,q.errs.slice(0,2).map(x=>x.slice(0,300)))}
process.exit(bad);
