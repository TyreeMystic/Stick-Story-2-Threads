// ================= choosing who, and choosing where. only for the fighting mode =================
// what each thing does in here, in as few words as it takes
V5.WD={none:'Just the scarf. Quick, and good at everything.',spade:'Heavy. The big swing sends headstones along the ground.',shears:'Fast. Every cut closes a moment later and hurts twice.',bell:'Whatever it hits burns. The big swing sets the floor alight.',needle:'The longest reach there is.',mirror:'Everything you swing, it swings again half a second later.',tooth:'Slow and enormous. Hits harder than anything.',moths:'Every hit leaves moths on them, and the moths bite.',firework:'The big swing lets it off. It goes a long way.',key:'The big swing opens a door in front of you, hard.',camera:'The big swing is a flash. It leaves them stunned.',anchor:'Small hits pull them in. The big one throws them out.',clock:'They barely feel it, until the big swing. Then they get all of it.',moon:'The big swing throws it. It cuts all the way out and back.',icicle:'Four hits and they crack.',brolly:'The big swing opens it and blows everybody back.',hornw:'The big swing charges you straight through them.',winter:'Slow. The big swing sends ice along the ground.'};
{
const P={pg:'who',row:1,x:0,sl:0,rule:0,lives:3,it:1,map:0,hit:[],t:0,mx:-9,my:-9,q:null,bs:[],th:{},thn:-1,im:{}};V5.pg5=P;
const LVN=['','Slow','Decent','Annoying'],maps=()=>V5.MAPS.filter(q=>!q.box),rule=()=>V5.RULES[P.rule],arms=()=>['none',...V5.ARM];
const rnd5=()=>{const U=P.q.map(q=>q&&q.look.c),L=C5ID.filter(k=>!U.includes(k)&&k!=='kira'),K=L.length?L:C5ID;return K[Math.random()*K.length|0]};
const mk=(c,bot)=>({look:crew5Clean({c,name:C5CH[c].n}),bot,...(c==='?'?{}:{})});
const init=()=>{if(P.q){const l=c5save().look;P.q[0].look=l;return}P.q=Array(8).fill(null);P.q[0]={look:c5save().look,bot:0};P.q[1]=mk(rnd5(),2);P.x=C5ID.indexOf(P.q[0].look.c)};
const keepMe=()=>{const s=c5save();s.look=crew5Clean(P.q[0].look);P.q[0].look=s.look};
const setC=(i,c)=>{if(c==='?')c=rnd5();const q=P.q[i];if(!q)return;if(i===0){const s=c5save(),l=s.look;if(l.c!==c){s.cs=s.cs||{};s.cs[l.c]={fit:l.fit,col:l.col,win:l.win,ent:l.ent,v:l.v};s.look=crew5Clean({win:l.win,ent:l.ent,...(s.cs[c]||{}),c,name:l.name===C5CH[l.c].n?'':l.name})}q.look=s.look;saveGame()}else q.look=crew5Clean({c,name:C5CH[c].n})};
const cycV=(i,d=1)=>{const q=P.q[i];if(!q||/^(sky|drawer)$/.test(rule().id)){sfx('clang');return}const A=arms(),v=A[(A.indexOf(V5.armOf(q.look))+d+A.length)%A.length];q.look=crew5Clean({...q.look,v});if(!i){keepMe();saveGame()}sfx('blip')};
const RO=()=>[...C5ID,'?'],n5=()=>P.q.filter(Boolean).length;
const rm=i=>{if(!i||!P.q[i])return;if(n5()<3){sfx('clang');return}P.q[i]=null;if(P.sl===i)P.sl=0;sfx('back')};
const addB=i=>{P.q[i]=mk(rnd5(),2);P.sl=i;P.row=1;P.x=C5ID.indexOf(P.q[i].look.c);sfx('select')};
const RUL=[['Rules',()=>rule().n,d=>P.rule=(P.rule+d+V5.RULES.length)%V5.RULES.length],['Lives',()=>/^(stocks|teams|sky|fuse)$/.test(rule().id)?String(P.lives):'–',d=>P.lives=(P.lives-1+d+5)%5+1],['Pickups',()=>P.it?'On':'Off',()=>P.it^=1]];
const go=()=>{const L=P.q.map((q,i)=>q&&{slot:i,look:q.look,name:q.look.name,bot:q.bot}).filter(Boolean),M=maps();if(rule().id==='teams'&&L.length<3){sfx('clang');P.say=['Two and Two needs at least three of you.',150];P.pg='who';return}keepMe();saveGame();sfx('heavy');V5.start({map:P.map<M.length?M[P.map].id:'any',rules:rule().id,players:L,items:!!P.it,lives:P.lives,solo:1})};
// ---- the stage grid is shared with the online room
const grid=(P,ud,lr,n)=>{const w=6;if(lr){const r=P.map/w|0,a=r*w,b=Math.min(w,n-a);P.map=a+((P.map-a)+lr+b)%b;sfx('blip')}if(ud){const r=(P.map/w|0)?0:1;P.map=Math.min(n-1,r*w+P.map%w);sfx('blip')}};
const mouse=o=>{const M=Input.mouse||{x:-9,y:-9},ck=takeClick(),mv=Math.abs(M.x-o.mx)+Math.abs(M.y-o.my)>1.5;let on=null;if(mv||ck){const x=ck?ck.x:M.x,y=ck?ck.y:M.y;if(o.mx>=0||ck)for(const q of o.hit)if(x>=q[0]&&x<=q[0]+q[2]&&y>=q[1]&&y<=q[1]+q[3])on=q}o.mx=M.x;o.my=M.y;if(on)on[4](!!ck);return !!(ck&&on)};
V5.pageStep=(m,ud,lr,cf,bk)=>{init();P.t++;if(P.say&&--P.say[1]<=0)P.say=null;P.pt=(P.pt||0)+1;if(P.pt<3)cf=false;mouse(P);if(!M5||!m.vs)return;
 if(P.pg==='where'){if(P.ck){P.ck=0;cf=true}grid(P,ud,lr,maps().length+1);if(bk){P.pg='who';P.row=3;P.pt=0;sfx('back')}else if(cf)go();return}
 if(P.ck){P.ck=0;cf=true}
 if(bk){if(P.row===1&&P.sl>0){P.row=2;sfx('back');return}m.vs=0;m.page='';keepMe();saveGame();sfx('back');return}
 if(ud){const a=P.row;P.row=clamp(P.row+ud,0,3);if(P.row!==a)sfx('blip');if(P.row===1&&a!==1&&P.q[P.sl])P.x=C5ID.indexOf(P.q[P.sl].look.c)}
 const sw=pressed('swap'),tl=pressed('tool');
 if(P.row===0){if(lr){P.rx=((P.rx||0)+lr+3)%3;sfx('blip')}if(cf||sw){RUL[P.rx||0][2](1);sfx('blip')}}
 else if(P.row===1){const L=RO();if(lr){P.x=(P.x+lr+L.length)%L.length;sfx('blip');if(L[P.x]!=='?')setC(P.sl,L[P.x])}if(sw)cycV(P.sl);if(tl&&!P.sl){dress(m);return}if(cf){if(L[P.x]==='?')setC(P.sl,'?');sfx('bell');P.nod=[P.sl,40];P.row=3;P.gp=0;P.sl=0}}
 else if(P.row===2){if(lr){P.sl=(P.sl+lr+8)%8;sfx('blip')}const q=P.q[P.sl];if(cf){if(!q)addB(P.sl);else{P.row=1;P.x=C5ID.indexOf(q.look.c);sfx('select')}}else if(sw&&q&&q.bot){q.bot=q.bot%3+1;sfx('blip')}else if(sw&&q)cycV(0);else if(tl)rm(P.sl)}
 else{if(lr){P.gp=P.gp?0:1;sfx('blip')}if(cf&&P.gp){keepMe();saveGame();sfx('heavy');V5.practise(c5save().look,maps()[Math.min(P.map,maps().length-1)].id);return}if(cf){P.pg='where';P.pt=0;sfx('select')}}
 if(P.nod&&--P.nod[1]<=0)P.nod=null};
// out to the wardrobe and back again
const dress=m=>{keepMe();sfx('select');m.vs=0;const o=c5open(m);o.ret='v5';c5go(o,'char',1)};
{const b0=c5back;c5back=function(o){if(o.pg==='char'&&o.ret==='v5'){sfx('back');saveGame();const m=M5;m.o5=c5u=null;m.vs=1;P.pg='who';P.row=1;P.sl=0;P.pt=0;return}return b0(o)}}
// ---- drawing
const el=(c,x,y,a,b=a)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,TAU);ctx.fill()};
const slab=(g,c,a)=>{g.save();g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.restore()};
const slant=(x,y,w,h,k=14)=>[[x+k,y],[x+w,y],[x+w-k,y+h],[x,y+h]],fillP=(L,c)=>{ctx.fillStyle=c;ctx.beginPath();L.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fill()},edge=(L,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin='round';ctx.beginPath();L.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.stroke()},clipP=L=>{ctx.beginPath();L.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.clip()};
const fitT=(t,w,z,wt)=>{ctx.font=`${wt} ${z}px ${SF}`;const v=ctx.measureText(t).width;return v>w?z*w/v:z},tx=(t,x,y,z,c,al,wt='700',w=999)=>text(t,x,y,fitT(t,w,z,wt),c,al,SF,wt);
const img=id=>{let i=P.im[id];if(!i){i=P.im[id]=new Image();i.src=V5.PIC[id]}return i.complete&&i.naturalWidth?i:null};
const ringC=(q,i)=>q.look.col.ring;
const SLOTS=['#ffc21a','#5cc8f0','#ff7ab0','#8fe070','#ff9450','#b79cff','#f2efe8','#ff6470'];
V5.places=(P,M,extra)=>{const n=M.length+(extra?1:0),sel=M[P.map],bx=60,by=84,bw=630,bh=354,big=slant(bx,by,bw,bh,26);ctx.save();clipP(big);ctx.fillStyle='#120c1c';ctx.fillRect(bx,by,bw,bh);if(sel){const i=img(sel.id);ctx.imageSmoothingQuality='high';if(i)ctx.drawImage(i,bx,by,bw,bh)}else tx('?',bx+bw/2,by+bh/2,190,'#ffb056','center');ctx.restore();edge(big,'#0b0810',9);edge(big,'#fff3dc',3);
 tx(sel?sel.n:'Anywhere',750,150,46,'#fff3dc','left','700',470);let y=206;for(const t of wrapText(sel?sel.s:'It picks one for you.',440,21,SF)){text(t,750,y,21,'#e2d6e6','left',SF,'500');y+=30}
 const w=186,h=104,g=10,x0=60;for(let i=0;i<n;i++){const x=x0+i%6*(w+g),yy=458+(i/6|0)*(h+g),on=P.map===i,L=slant(x,yy,w,h,16),q=M[i];ctx.save();clipP(L);ctx.fillStyle='#1a1226';ctx.fillRect(x,yy,w,h);if(q){const k=img(q.id);if(k)ctx.drawImage(k,x,yy,w,h);const G=ctx.createLinearGradient(0,yy+h-40,0,yy+h);G.addColorStop(0,'rgba(8,5,12,0)');G.addColorStop(.6,'rgba(8,5,12,.85)');ctx.fillStyle=G;ctx.fillRect(x,yy,w,h);if(!on){ctx.fillStyle='rgba(8,5,12,.3)';ctx.fillRect(x,yy,w,h)}}else tx('?',x+w/2,yy+h/2-8,54,'#ffb056','center');ctx.restore();edge(L,'#0b0810',6);edge(L,on?'#ffb056':'rgba(255,243,220,.3)',on?4:1.6);tx(q?q.n:'Anywhere',x+w/2-4,yy+h-14,16,on?'#fff':'#d8cddf','center','700',w-34);P.hit.push([x,yy,w,h,c=>{if(P.map!==i){P.map=i;sfx('blip')}if(c)P.ck=1}])}};
V5.pageDraw=m=>{init();P.hit=[];const g=ctx;slab(g,'#08050c',.62);
 if(P.pg==='where'){tx('Choose a place',60,48,38,'#fff3dc','left');const R=rule();tx(R.n,750,330,24,'#ffb056','left');let y=362;for(const t of wrapText(R.s,440,18,SF)){text(t,750,y,18,'#d8cddf','left',SF,'500');y+=25}tx(n5()+' fighting',750,y+12,20,'#8fd0ff','left');V5.places(P,maps(),1);hint(['@left','@right','@up','@down','choose','@confirm','fight here','@back','back'],60,H-22,'left',undefined,17);return}
 tx('Choose your fighter',60,46,38,'#fff3dc','left');
 let x=560;RUL.forEach((r,i)=>{const w=[340,130,170][i],on=P.row===0&&(P.rx||0)===i,L=slant(x,26,w,40,10);fillP(L,on?'#c4182e':'rgba(28,20,40,.92)');edge(L,on?'#ffd0c8':'rgba(255,243,220,.28)',on?3:1.5);tx(r[0],x+22,47,15,on?'#ffe0dc':'#a99db4','left','500');tx(r[1](),x+w-18,47,19,'#fff','right','700',w-(i?80:90));P.hit.push([x,26,w,40,c=>{if(P.row||P.rx!==i){P.row=0;P.rx=i;sfx('blip')}if(c)P.ck=1}]);x+=w+10});
 tx(P.say?P.say[0]:rule().s,1220,86,16,P.say?'#ff9aa0':'#c9bccf','right','500',900);
 // everybody there is
 const L=RO(),tw=Math.min(112,1160/L.length-8),x1=60+(1160-(L.length*(tw+8)-8))/2,act=P.q[P.sl]||P.q[0];
 L.forEach((c,i)=>{const X=x1+i*(tw+8),on=(P.row===1?P.x:C5ID.indexOf(act.look.c))===i,R=slant(X,106,tw,112,12),cc=c==='?'?'#ffb056':C5CH[c].col.ring;g.save();clipP(R);const G=g.createLinearGradient(0,106,0,218);G.addColorStop(0,on?cc:'#33284a');G.addColorStop(1,'#150e20');g.fillStyle=G;g.fillRect(X,106,tw,112);if(c==='?')tx('?',X+tw/2,152,54,'#fff3dc','center');else{const k=c5thumb(P,c);if(k)g.drawImage(k,X+tw/2-62,98,124,124)}g.fillStyle='rgba(8,5,12,.78)';g.fillRect(X,194,tw,24);g.restore();edge(R,'#0b0810',6);edge(R,on?'#fff':'rgba(255,243,220,.25)',on?(P.row===1?4.5:2.5):1.4);tx(c==='?'?'Any':C5CH[c].n,X+tw/2-3,206,15,on?'#fff':'#cfc3d8','center','700',tw-20);
  P.hit.push([X,106,tw,112,q=>{if(P.row!==1||P.x!==i){P.row=1;P.x=i;if(c!=='?')setC(P.sl,c);sfx('blip')}if(q)P.ck=1}]);
  const who=P.q.map((q,s)=>q&&q.look.c===c?s:-1).filter(s=>s>=0);who.slice(0,4).forEach((s,k)=>{el('#0b0810',X+20+k*16,116,7);el(SLOTS[s],X+20+k*16,116,5)})});
 // the one being picked
 const l=act.look,C=C5CH[l.c],v=/^(sky|drawer)$/.test(rule().id)?null:V5.armOf(l),st=crew5Stats(l);tx(C.n,60,262,40,l.col.ring,'left','700',300);let y=298;for(const t of wrapText(C.play,300,17,SF).slice(0,3)){text(t,60,y,17,'#e2d6e6','left',SF,'500');y+=23}
 hint(['@swap',P.row===2&&act.bot?'how good':'change weapon'],400,366,'left','#ffd6a8',15);if(v&&v!=='none'){el('rgba(255,255,255,.07)',452,300,50,40);wput(g,v,418,322,-.5,.62)}tx(v==null?rule().id==='drawer'?'Whatever’s next':'Bare hands':v==='none'?C.arm:WEP[v].n,520,262,25,'#ffb98a','left','700',300);y=294;for(const t of wrapText(v==null?rule().id==='drawer'?'Everybody starts with the same thing. A knockout gets you the next one.':'Weapons fall from the sky. Walk into one to take it.':v==='none'&&l.c!=='yellow'?'What they came with. Good at everything.':V5.WD[v],296,17,SF).slice(0,3)){text(t,520,y,17,'#e2d6e6','left',SF,'500');y+=23}
 [['Speed',st.run,.7,1.16],['Reach',st.reach,.72,1.26],['Power',st.dmg,.5,1.32],['Weight',st.weight,.55,1.32]].forEach((q,i)=>c5bar(880,262+i*27,...q,l.col.ring));
 // who's in
 for(let i=0;i<8;i++){const q=P.q[i],w=140,X=60+i*146,Y=392,h=238,on=P.row===2&&P.sl===i,ed=P.row===1&&P.sl===i,R=slant(X,Y,w,h,18),cl=SLOTS[i];g.save();clipP(R);const G=g.createLinearGradient(0,Y,0,Y+h);G.addColorStop(0,q?'#3a2c52':'rgba(26,18,38,.75)');G.addColorStop(1,'#110b1a');g.fillStyle=G;g.fillRect(X,Y,w,h);if(q){g.globalAlpha=.3;g.fillStyle=cl;g.fillRect(X,Y,w,h*.5);g.globalAlpha=1}g.restore();
  if(q){let b=P.bs[i];if(!b)b=P.bs[i]=new Body(1);crew5Apply(b,q.look);if(P.bt!==P.t||b.t5!==P.t){b.t5=P.t;if(P.nod&&P.nod[0]===i&&P.nod[1]===39)crew5Win(b,q.look);else if(!P.nod||P.nod[0]!==i)b.play(ed||on?'stance':'idle');b.update(0,0,i<4?1:-1,{floor:0,wind:-.3})}g.save();clipP(R);c5put(g,b,X+w/2,Y+184,1.42,'#ffe9c4');if(!/^(sky|drawer)$/.test(rule().id)){const k=V5.armOf(q.look);if(k!=='none')wput(g,k,X+w-52,Y+172,-.9,.34)}g.fillStyle='rgba(8,5,12,.82)';g.fillRect(X,Y+192,w,46);g.restore();
   tx(q.look.name,X+w/2-4,Y+206,17,'#fff','center','700',w-34);tx(i?LVN[q.bot]:'You',X+w/2-8,Y+226,14,cl,'center','600');
   if(i){const cx=X+w-20,cy=Y+18;ctx.strokeStyle=on?'#fff':'#a99db4';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-5,cy-5);ctx.lineTo(cx+5,cy+5);ctx.moveTo(cx+5,cy-5);ctx.lineTo(cx-5,cy+5);ctx.stroke()}}
  else{tx('+',X+w/2,Y+94,54,on?'#fff':'#8b7f9a','center','500');tx('Add one',X+w/2-4,Y+142,16,on?'#fff':'#a99db4','center','600')}
  edge(R,'#0b0810',7);edge(R,on||ed?'#fff':q?cl:'rgba(255,243,220,.18)',on?4.5:ed?3:2);
  P.hit.push([X,Y,w,h,c=>{if(P.row!==2||P.sl!==i){P.row=2;P.sl=i;sfx('blip')}if(c)P.ck=1}]);if(q&&i)P.hit.push([X+w-36,Y+2,34,34,c=>{if(c)rm(i)}])}
 // on
 const o3=P.row===3&&P.gp,B3=slant(736,648,184,52,16);fillP(B3,o3?'#c4182e':'rgba(28,20,40,.92)');edge(B3,o3?'#fff':'rgba(255,243,220,.4)',o3?4:1.6);tx('Practise',828,675,21,o3?'#fff':'#d8cddf','center');P.hit.push([736,648,184,52,c=>{if(P.row!==3||!P.gp){P.row=3;P.gp=1;sfx('blip')}if(c)P.ck=1}]);
 const on=P.row===3&&!P.gp,B=slant(930,648,290,52,16);fillP(B,on?'#c4182e':'rgba(60,20,32,.95)');edge(B,on?'#fff':'#ff9aa0',on?4:2);tx('Choose a place',1062,675,23,'#fff','center');c5P(g,'#fff',[[1188,675],[1176,667],[1176,683]]);P.hit.push([930,648,290,52,c=>{if(P.row!==3||P.gp){P.row=3;P.gp=0;sfx('blip')}if(c)P.ck=1}]);
 const q=P.q[P.sl];hint(P.row===0?['@confirm','change','@down','back to the fighters']:P.row===1?['@left','@right','who','@confirm','that one',...(P.sl?[]:['@tool','clothes and colours'])]:P.row===2?(q?['@confirm','swap them',...(P.sl?['@tool','take out']:[]),'@left','@right','next']:['@confirm','add a computer']):P.gp?['@confirm','try things out, no pressure','@up','fighters']:['@confirm','next','@left','practise','@up','fighters'],60,676,'left',undefined,17)};
// ---- online: the host picks the place off the same wall of pictures, and everybody picks what they carry
{const i0=c5items;c5items=function(o){if(o.pg==='place')return [{n:'Back',go:()=>c5back(o)}];const L=i0(o);if(o.pg==='room'&&o.mode==='vs'){const i=L.findIndex(q=>q.n==='Place');if(i>=0&&!L[i].lock)L[i].go=()=>{o.map%=c5maps().length;c5go(o,'place')}}
  if(o.pg==='char'){const s=c5save(),k=V5.armOf(s.look);L.splice(2,0,{n:'Weapon',v:k==='none'?C5CH[s.look.c].arm:WEP[k].n,lr:d=>{s.look=crew5Clean({...s.look,v:c5cyc(arms(),k,d)});c5fresh(o);o.dirty=1;sfx('blip')},d:'For fighting. '+V5.WD[k]})}return L}}
{const s0=crew5Step;crew5Step=function(m,ud,lr,cf,bk){const o=m.o5;if(!o||o.pg!=='place')return s0(m,ud,lr,cf,bk);if(!c5in()){return s0(m,0,0,false,false)}o.t++;o.pt++;const Q=P;Q.map=o.map;if(o.pt<3)cf=false;mouse(Q);if(Q.ck){Q.ck=0;cf=true}grid(Q,ud,lr,c5maps().length);if(o.map!==Q.map){o.map=Q.map;c5tell()}if(cf||bk){sfx(cf?'select':'back');c5go(o,'room',1)}}}
{const d0=crew5Draw;crew5Draw=function(m){const o=m.o5;if(!o||o.pg!=='place')return d0(m);P.hit=[];slab(ctx,'#08050c',.66);tx('Choose a place',60,48,38,'#fff3dc','left');P.map=o.map;V5.places(P,c5maps(),0);hint(['@left','@right','@up','@down','choose','@confirm','this one'],60,H-22,'left',undefined,17)}}
// ================= dressing up. five things to change, and big pictures of all of them =================
// going over something tries it on. pressing the button keeps it
{const TAB=[['who','Fighter'],['fit','Outfit'],['wep','Weapon'],['col','Colours'],['xtra','Name and poses']];
const SETS=[['Night','#8f6fe8','#5b78f0','#f6f4ee','#2b2636','#3b3f58'],['Rust','#f2913a','#e2643c','#ffc21a','#5a3626','#2b2636'],['Moss','#9ccb58','#4aa860','#efe4c8','#8b5e3c','#5a3626'],['Sweets','#ff6f9f','#c55fc4','#f6f4ee','#4fb8f2','#5b78f0'],['Bone','#f6f4ee','#efe4c8','#e8293f','#aab2c4','#6b7288'],['Sea','#4fb8f2','#24b5a2','#ffc21a','#3b3f58','#2b2636'],['Poppy','#e8293f','#2b2636','#f6f4ee','#e8293f','#2b2636']];
const kira=()=>c5save().look.c==='kira',isL=o=>o&&o.pg==='char',tabs=()=>kira()?TAB.filter(q=>!/fit|col/.test(q[0])):TAB,part=o=>C5COL[o.pt5||0][0];
const setL=(o,l)=>{const s=c5save();s.look=crew5Clean(l);c5fresh(o);o.dirty=1},rnd=o=>{const s=c5save(),l=s.look,r=crew5Random();setL(o,{...r,name:l.name===C5CH[l.c].n?C5CH[r.c].n:l.name});snd('page',{v:.8})};
const dye=(l,q)=>({...l,col:{ring:q[1],scarf:q[2],scarf2:q[3],coat:q[4],leg:q[5]}});
// small pictures of a whole body, made one a frame
function pic5(o,key,look){const q=o.lp5||(o.lp5={});if(q[key])return q[key];if(o.lpt===o.t)return null;o.lpt=o.t;const b=new Body(1);crew5Apply(b,look);for(let i=0;i<24;i++){b.play('idle');b.update(0,0,1,{floor:0,wind:-.3})}const c=document.createElement('canvas');c.width=150;c.height=230;const g=c.getContext('2d');g.translate(75,216);g.scale(2.05,2.05);b.draw(g,{rim:'#ffe9c4',rd:1});return q[key]=c}
// everything that can be pointed at on the page that is open
function cells(o){const s=c5save(),l=s.look,k=o.tb,L=[],X=60;
 if(k==='who')C5ID.forEach((c,i)=>L.push({x:X+i%4*156,y:158+(i/4|0)*150,w:146,h:140,n:C5CH[c].n,at:c===l.c,th:()=>c5thumb(o,c),cl:C5CH[c].col.ring,look:()=>crew5Clean({...((s.cs||{})[c]||{}),c,name:''}),go:()=>{const it=c5items(o)[0],d=i-C5ID.indexOf(l.c);if(d)it.lr(d);o.lp5=null}}));
 if(k==='fit')crew5Fits(l.c).forEach((f,i)=>{const lk=crew5Clean({...l,fit:f,col:{ring:l.col.ring,scarf:l.col.scarf,scarf2:l.col.scarf2}});L.push({x:X+i%5*125,y:158+(i/5|0)*182,w:116,h:172,n:f===C5CH[l.c].fit&&l.c!=='yellow'?'Their own':P5Rig.FITS[f].name,at:f===l.fit,pic:()=>pic5(o,f+l.c+l.col.ring+l.col.scarf+l.col.scarf2,lk),look:()=>lk,go:()=>setL(o,lk)})});
 if(k==='wep'){if(kira())SC5.RING.arms().forEach((q,i)=>L.push({x:X+i%3*208,y:158+(i/3|0)*96,w:198,h:86,n:q[1],big:1,wk:'kr_'+q[0],d:q[2],at:(l.w||'knife')===q[0],go:()=>{SC5.RING.setW(q[0]);c5fresh(o);o.dirty=1}}));
  else arms().forEach((v,i)=>L.push({x:X+i%6*104,y:158+(i/6|0)*122,w:96,h:116,n:v==='none'?C5CH[l.c].arm:WEP[v].n,wp:v,d:V5.WD[v],at:V5.armOf(l)===v,go:()=>{s.look=crew5Clean({...l,v});o.dirty=1}}))}
 if(k==='col'){const B=c5baseCol(l.c,l.fit),p=part(o),st=[['Their own',B.ring,B.scarf,B.scarf2,B.coat,B.leg],...SETS];st.forEach((q,i)=>L.push({x:X+i*77,y:184,w:70,h:84,n:q[0],set:q,at:C5COL.every(([k],j)=>l.col[k]===crew5Clean(dye(l,q)).col[k]),look:()=>crew5Clean(dye(l,q)),go:()=>setL(o,dye(l,q))}));
  C5COL.forEach(([c,n],i)=>L.push({x:X+i*123,y:322,w:116,h:54,n:c==='scarf'?C5CH[l.c].arm.split(' ').pop().replace(/^./,q=>q.toUpperCase()):n,big:1,dot:l.col[c],at:(o.pt5||0)===i,over:()=>{if(o.pt5!==i){o.pt5=i;return 1}},go:()=>{o.pt5=i;o.cur=L.findIndex(q=>q.sw&&q.at);if(o.cur<0)o.cur=st.length+5}}));
  [null,...C5PAL].forEach((h,i)=>{const lk=crew5Clean({...l,col:{...l.col,[p]:h||B[p]}});L.push({x:X+i%7*88,y:392+(i/7|0)*74,w:80,h:66,n:h?'':'Own',sw:h||B[p],at:lk.col[p]===l.col[p]&&(!h?l.col[p]===B[p].toLowerCase():l.col[p]!==B[p].toLowerCase()),look:()=>lk,go:()=>setL(o,lk)})})}
 if(k==='xtra'){L.push({x:X,y:158,w:380,h:62,n:'Name: '+l.name,big:1,go:()=>c5go(o,'name')},{x:X+392,y:158,w:222,h:62,n:'Surprise me',big:1,gold:1,go:()=>{rnd(o);o.lp5=null}});C5WIN.forEach((q,i)=>L.push({x:X+i%3*208,y:270+(i/3|0)*66,w:198,h:56,n:q[1],big:1,at:l.win===q[0],show:'win',look:()=>({...l,win:q[0]}),go:()=>setL(o,{...l,win:q[0]})}));C5ENT.forEach((q,i)=>L.push({x:X+i%2*312,y:450+(i/2|0)*66,w:302,h:56,n:q[1],big:1,at:l.ent===q[0],show:'ent',look:()=>({...l,ent:q[0]}),go:()=>setL(o,{...l,ent:q[0]})}))}
 return L}
const TOP=150,BOT=632,land=(o,L)=>{const i=L.findIndex(q=>q.at&&!q.dot);o.cur=o.tb==='col'?L.findIndex(q=>q.dot&&q.at):Math.max(0,i)};
// the nearest one that way
const near5=(L,i,dx,dy)=>{const a=L[i],ax=a.x+a.w/2,ay=a.y+a.h/2;let b=-1,bd=1e9;L.forEach((q,j)=>{if(j===i)return;const x=q.x+q.w/2-ax,y=q.y+q.h/2-ay;if(dx?x*dx<8||Math.abs(y)>8:y*dy<8)return;const d=dx?Math.abs(x):Math.abs(y)*6+Math.abs(x);if(d<bd){bd=d;b=j}});return b};
const tabTo=(o,k)=>{if(o.tb===k)return;o.tb=k;o.sc=0;o.pv=null;land(o,cells(o));sfx('blip')};
{const s0=crew5Step;crew5Step=function(m,ud,lr,cf,bk){const o=m.o5;if(!isL(o))return s0(m,ud,lr,cf,bk);const T0=tabs();if(!o.tb||!T0.some(q=>q[0]===o.tb)){o.tb=o.tb||'who';if(!T0.some(q=>q[0]===o.tb))o.tb='who';o.row5=1;o.sc=0;land(o,cells(o))}
 if((o.pt||0)<2)cf=false;const M=Input.mouse||{x:-9,y:-9},ck=takeClick(),mv=Math.abs(M.x-(o.mx||0))+Math.abs(M.y-(o.my||0))>1.5;let on=null;if((mv||ck)&&(o.mx>=0||ck)){const x=ck?ck.x:M.x,y=ck?ck.y:M.y;for(const q of o.hit)if(x>=q[0]&&x<=q[0]+q[2]&&y>=q[1]&&y<=q[1]+q[3])on=q}
 o.hit=[];o.sel=c5items(o).length-1;s0(m,0,0,false,false);if(!M5||M5.o5!==o||o.pg!=='char')return;
 if(on)on[4](ck);if(o.pg!=='char'||!M5.o5)return;const act=()=>{const L=cells(o),q=L[o.cur];if(!q)return;sfx(o.tb==='who'?'bell':'select');q.go();o.pv=null;if(M5&&M5.o5===o&&o.pg==='char'&&!tabs().some(t=>t[0]===o.tb))o.tb='who'};if(o.ck5){o.ck5=0;act();return}
 if(bk){o.pv=null;c5fresh(o);c5back(o);return}
 const side=(pressed('swap')?1:0)-(pressed('tool')?1:0);if(side){const i=T0.findIndex(q=>q[0]===o.tb);tabTo(o,T0[(i+side+T0.length)%T0.length][0]);o.row5=1;return}
 if(!o.row5){if(lr){const i=T0.findIndex(q=>q[0]===o.tb);tabTo(o,T0[(i+lr+T0.length)%T0.length][0])}if(ud>0||cf){o.row5=1;sfx('blip')}return}
 const L=cells(o);o.cur=clamp(o.cur||0,0,L.length-1);if(lr||ud){let j=near5(L,o.cur,lr,lr?0:ud);if(j<0&&ud<0){o.row5=0;sfx('blip')}else if(j>=0){if(ud>0&&o.tb==='col'&&L[j].sw&&!L[o.cur].sw){const k=L.findIndex(q=>q.sw&&q.at);if(k>=0)j=k}if(ud<0&&o.tb==='col'&&L[j].dot)j=L.findIndex(q=>q.dot&&q.at);o.cur=j;if(L[j].over)L[j].over();sfx('blip')}}
 if(cf)act()}}
// what is being pointed at goes on the body straight away
{const b0=c5body;c5body=function(o){if(!isL(o)||!o.tb)return b0(o);const s=c5save(),l=s.look,L=cells(o),q=o.row5?L[o.cur]:null,k=o.sel;let v=l;if(q&&q.look)v=q.look();if(q&&q.look&&o.tb==='who'&&q.at)v=l;s.look=v;o.pv=v;const w=q&&q.show;if(w!==o.sh5||o.cur!==o.shc){o.sh5=w;o.shc=o.cur;o.et=0;if(w)o.b.play('idle',true)}o.sel=w==='win'?8:w==='ent'?9:-1;try{b0(o)}finally{s.look=l;o.sel=k}}}
{const d0=crew5Draw;crew5Draw=function(m){const o=m.o5;if(!isL(o)||!o.tb)return d0(m);const g=ctx,s=c5save(),l=o.pv||s.look,C=C5CH[l.c],rim=REG[m.r].rim,L=cells(o);o.hit=[];slab(g,'#08050c',.55);c5put(g,o.b,846,562,2.9,rim);tx('Your character',60,46,38,'#fff3dc','left');
 let x=60;const T0=tabs(),W0=T0.map(q=>{g.font=`700 19px ${SF}`;return g.measureText(q[1]).width+44});T0.forEach((q,i)=>{const on=q[0]===o.tb,R=slant(x,84,W0[i],44,11);fillP(R,on?'#c4182e':'rgba(28,20,40,.92)');edge(R,on&&!o.row5?'#fff':on?'#ffd0c8':'rgba(255,243,220,.28)',on&&!o.row5?4:on?2.5:1.5);tx(q[1],x+W0[i]/2,107,19,on?'#fff':'#c9bccf','center');o.hit.push([x,84,W0[i],44,c=>{if(c){tabTo(o,q[0]);o.row5=1}}]);x+=W0[i]+4});
 // keep the one that is being pointed at in sight
 const cur=L[o.cur]||L[0],end=Math.max(0,...L.map(q=>q.y+q.h))-BOT;let to=o.sc||0;if(cur&&o.row5){if(cur.y+cur.h-to>BOT)to=cur.y+cur.h-BOT;if(cur.y-to<TOP+8)to=cur.y-TOP-8}to=clamp(to,0,Math.max(0,end));o.sc=(o.sc||0)+(to-(o.sc||0))*.35;if(Math.abs(to-o.sc)<.6)o.sc=to;
 if(o.tb==='col'){tx('Ready-made',60,164,17,'#ffb98a','left');tx('One at a time',60,302,17,'#ffb98a','left')}if(o.tb==='xtra'){tx('If you win',60,252,17,'#ffb98a','left');tx('Coming in',60,432,17,'#ffb98a','left')}
 g.save();g.beginPath();g.rect(40,TOP-6,650,BOT-TOP+12);g.clip();
 L.forEach((q,i)=>{const y=q.y-o.sc;if(y>BOT||y+q.h<TOP-8)return;const on=o.row5&&i===o.cur,R=slant(q.x,y,q.w,q.h,Math.min(14,q.h*.16));g.save();clipP(R);const G=g.createLinearGradient(0,y,0,y+q.h),hc=on?(q.cl||'#8a3a52'):q.at?'#4d3a63':'#33284a';G.addColorStop(0,q.sw||hc);G.addColorStop(1,q.sw?q.sw:q.gold?'#5a2a1a':'#150e20');g.fillStyle=G;g.fillRect(q.x,y,q.w,q.h);
  if(q.th){const k=q.th();if(k)g.drawImage(k,q.x+q.w/2-69,y-6,138,138)}if(q.pic){const k=q.pic();if(k)g.drawImage(k,q.x+q.w/2-49,y+2,98,150)}
  if(q.wp){if(q.wp==='none'){const k=c5thumb(o,l.c);if(k)g.drawImage(k,q.x+q.w/2-42,y+2,84,84)}else{el('rgba(255,255,255,.09)',q.x+q.w/2,y+42,34,30);wput(g,q.wp,q.x+q.w/2-24,y+62,-.6,.44)}}
  if(q.set)for(let j=0;j<5;j++){g.fillStyle=q.set[j+1];g.fillRect(q.x,y+j*12.4,q.w,12.6)}
  const nz=q.set?12.5:14,nm=q.big||q.sw?null:wrapText(q.wp?q.n.replace(/^The /,'').replace(/^./,z=>z.toUpperCase()):q.n,q.w-20,nz,SF).slice(0,2);
  if(nm&&!q.set){const h=nm.length*17+9;g.fillStyle='rgba(8,5,12,.84)';g.fillRect(q.x,y+q.h-h,q.w,h)}g.restore();
  edge(R,'#0b0810',6);edge(R,on?'#fff':q.at?'#ffb056':'rgba(255,243,220,.24)',on?4.5:q.at?3:1.4);
  if(q.wk)wput(g,q.wk,q.x+26,y+q.h/2+14,-.6,.3);if(q.big){const dx=q.dot?16:q.wk?26:0;if(q.dot){el('#0b0810',q.x+23,y+q.h/2,11);el(q.dot,q.x+23,y+q.h/2,8.5)}tx(q.n,q.x+q.w/2+dx,y+q.h/2,q.gold?21:18,on||q.at?'#fff':'#d8cddf','center','700',q.w-30-dx*2)}
  else if(q.sw){if(q.n)tx(q.n,q.x+q.w/2,y+q.h/2,14,c5lum(q.sw)>.5?'#17131f':'#fff','center')}
  else nm.forEach((t,j)=>tx(t,q.x+q.w/2-2,y+q.h-13-(nm.length-1-j)*16,nz,on||q.at?'#fff':'#cfc3d8','center','700',q.w-16));
  if(q.at&&!q.dot&&!q.gold){const cx=q.x+q.w-20,cy=y+17;el('#0b0810',cx,cy,10.5);el('#4aa860',cx,cy,8.5);c5S(g,'#fff',2.4,[[cx-4,cy],[cx-1,cy+3.4],[cx+4.4,cy-3.6]])}
  if(y+q.h<=BOT+8&&y>=TOP-8)o.hit.push([q.x,y,q.w,q.h,c=>{if(o.cur!==i||!o.row5){o.cur=i;o.row5=1;if(q.over)q.over();sfx('blip')}if(c)o.ck5=1}])});g.restore();
 if(end>4){const h=BOT-TOP,k=h/(h+end);g.fillStyle='rgba(255,243,220,.14)';g.fillRect(694,TOP,5,h);g.fillStyle='#ffb056';g.fillRect(694,TOP+(h-h*k)*(o.sc/end),5,h*k)}
 // and them, big
 tx(o.tb==='who'&&o.pv&&o.pv.c!==s.look.c?C.n:s.look.name,846,562+38,22,'#fff','center');
 const X=1000,st=crew5Stats(l);tx(C.n,X,64,34,l.col.ring,'left','700',240);tx(C.from,X,96,15,'#c9bccf','left','500');let y=130;const say=(t,z,c,st)=>{for(const q of wrapText(t,232,z,SF)){text(q,X,y,z,c,'left',SF,'500');y+=st}};say(C.d,15.5,'#efe4ee',21);y+=10;say(C.play,15.5,'#ffb98a',21);y+=14;
 for(const [n,v,a,b] of [['Health',st.hp,3.4,7],['Speed',st.run,.7,1.16],['Reach',st.reach,.72,1.26],['Power',st.dmg,.5,1.32],['Weight',st.weight,.55,1.32]]){c5bar(X,y,n,v,a,b,c5min(l.col.ring,.42,1));y+=24}y+=12;hint(['@swap',st.special],X,y,'left','#fff3dc',17);y+=26;say(st.text,15,'#d8cddf',20);
 const q=o.row5&&cur;if(o.tb==='wep'&&q&&q.d){y+=16;tx(q.n,X,y,18,'#ffb056','left','700',232);y+=24;say(q.d,15,'#e2d6e6',20)}if(o.tb==='fit'){y+=16;say(c5own().size+' of '+c5allFits()+' outfits found. You find the rest in the story.',15,'#c9bccf',20)}
 hint([...(o.row5?['@confirm',o.tb==='xtra'?'choose':o.tb==='who'?'be them':'keep it']:['@left','@right','choose']),'@tool','@swap','other pages','@back','done'],60,H-34,'left',undefined,17)}}
}
}
