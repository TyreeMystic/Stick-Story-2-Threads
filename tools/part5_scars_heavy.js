// ================= the driller. the front of him is a drill, so go round. slow to turn, and he can't stop once he's off =================
{
const {X,Y}=SC5.H,Lz=SC5.L,F=Lz.FT.driller,FO=SC5.FO,R9=(a,b)=>a+Math.random()*(b-a),STEEL=['#fff4d0','#ffb45a','#a4b0c2'];
const REACH=104,SEE=400,alone=e=>!S.en.some(q=>q!==e&&/tell|hit/.test(q.m)&&Math.abs(q.x-e.x)<500),
 // is that a wall at the end of him, or only the end of the floor
 wall=(e,s)=>{const r=Math.round((e.fy-Y(0))/T),c=Math.floor(((s>0?e.B+26:e.A-26)-X(0))/T+(s>0?.5:-.5));return Lz.at9(c,r-1)===1},
 front=e=>sg(S.p.x-e.x)===e.f&&S.p.y>e.y-e.h*.85,
 tell=(e,k)=>{e.m='tell';e.s=0;e.k9=k;e.done=0;e.gn=0;e.b.play(k==='turn'?'guard':'brace',true);ring(e.x+e.f*8,e.y-e.h,k==='turn'?'#ff5a6e':'#ffd08a',k==='turn'?44:30);snd('scrape',{v:.6,r:k==='turn'?1.5:.8,x:e.x,y:e.y})},
 stop=(e,m,n)=>{e.m=m;e.s=0;e.n9=n;e.vx=0;e.po=0;e.bh=0},
 clip=(e,x0,x1,up,k)=>{const p=S.p,u=(p.x-e.x)*e.f,v=p.y-e.y;if(e.done||u<x0||u>x1||v<-up||v>60)return;const r=hurt(1,(sg(p.x-e.x)||e.f)*k);if(r==='parry'){stop(e,'hurt',64);e.vx=-e.f*7;e.b.play('hurt',true)}else if(r)e.done=1};
Object.assign(F,{rg:150,block(e,d,kx,kind){const p=S.p,y=e.y-e.h*.55;kind=String(kind||'');if(e.fz9>0||!e.b)return false;
  const open=/hurt|stuck|walk/.test(e.m);
  if(!open&&front(e)&&!/dive|bind/.test(kind)){e.al=1;
   // the big ones knock it out of the way. not every time
   if(S.t-(e.gb||-999)>200&&(/lash4|slide/.test(kind)&&/sword|scythe/.test(S.sv.wep)||S.t-(SC5.MV.swT||-99)<14)){e.gb=S.t;stop(e,'hurt',34);e.vx=-e.f*5;e.b.play('hurt',true);snd('glass',{v:.8,r:.8,x:e.x,y});ring(e.x,y,'#fff4d0',80);return true}
   if(e.m!=='hit'){e.gn=S.t-(e.gt||-999)>80?1:(e.gn||0)+1;e.gt=S.t}
   snd('clang',{v:.8,r:.8+Math.random()*.2,x:e.x,y});puff(e.x+e.f*52,y,8,STEEL,5);ring(e.x+e.f*44,y,'#fff4d0',34);if(p.g)p.vx=e.f*4.4;
   if(e.gn>=3&&e.m==='run')tell(e,'turn');return true}
  if(e.m==='stuck')d*=1.5;if(e.hp-d<=0){e.hp=Math.min(e.hp,d);return false}
  e.hp-=d;e.hit=6;e.al=1;p.mend=Math.min(MX(),p.mend+1.5);snd('hit',{v:.8,x:e.x,y});snd('hard',{v:.7,x:e.x,y});gore(e.x,y,.4,5,-(sg(p.x-e.x)||1));S.fx.push({k:'cut',x:e.x,y,a:R9(-.7,.7),l:8,m:8,vx:0,vy:0,g:0,r:60});punch(3,5,sg(kx));
  if(e.m==='walk'){e.m='seen';e.s=0}
  if(!open){e.bh=(e.bh||0)+1;e.po=(e.po||0)+d;if(e.m!=='hit'&&e.po>e.max*.3){stop(e,'hurt',24);e.vx=(sg(kx)||p.f)*4;e.ag=1;e.b.play('hurt',true)}}return true},
 tick(e,p,dx,D,dy){const b=e.b,dl=FO.dl(),same=Math.abs(dy)<150,near=D<(e.al?680:400)&&same&&!S.talk&&!S.dead,wu=Math.max(28,F.wu-dl*1.6|0),step=(v,a)=>{b.play(a);b.ph=(b.ph+Math.abs(v)/(DIST[a]*b.s))%1};
  if(near&&!e.al||e.al&&e.m==='walk'&&near){e.al=1;e.m='seen';e.s=0;snd('scrape',{v:.4,r:.7,x:e.x,y:e.y})}
  if(e.al&&!near&&e.m==='run'&&!S.talk){e.al=0;e.m='walk';e.s=0}
  if(S.talk){e.vx=0;b.play('stance')}
  else if(e.m==='walk'){if(e.wt>0){e.wt--;b.play('idle');e.vx*=.8;if(!e.wt)e.f*=-1}else{e.vx=1.1*e.f;step(1.1,'walk');if(e.f>0&&e.x>=Math.min(e.B,e.hx+230)||e.f<0&&e.x<=Math.max(e.A,e.hx-230))e.wt=90}}
  else if(e.m==='seen'){e.f=sg(dx)||e.f;e.vx*=.7;b.play('brace');if(e.s>22){e.m='run';e.s=0;e.tn=0;e.cd=Math.min(e.cd,20)}}
  else if(e.m==='run'){if(e.cd>0)e.cd--;const beh=(sg(dx)||e.f)!==e.f;
   // all that weight has to come round with him
   if(beh){e.vx*=.7;b.play('brace');if(++e.tn>Math.max(20,38-dl*2)){e.f*=-1;e.tn=0;e.cd=Math.max(e.cd,10);snd('scrape',{v:.4,r:1,x:e.x,y:e.y})}}else e.tn=0;
   if((e.ag||e.bh>=5)&&D<150){e.ag=e.bh=0;tell(e,'turn')}
   else if(!beh){const go=D>90;e.vx=lerpn(e.vx,go?e.f*F.sp:0,.14);Math.abs(e.vx)>.5?step(e.vx,'walk'):b.play('brace');if(e.cd<=0&&D<SEE&&alone(e))tell(e,'go')}}
  else if(e.m==='tell'){e.vx*=.7;if(e.k9==='turn'){if(e.s>22){e.m='hit';e.s=0;b.play('lash4',true);e.sl={t:0};snd('swing',{v:.9,r:.6,x:e.x,y:e.y})}}
   else{if(e.s<8)e.f=sg(dx)||e.f;b.play('brace');e.vx=-e.f*.8;if(e.s%4===0){puff(e.x+e.f*56,e.y-44,2,STEEL,2+e.s*.06);snd('scrape',{v:.12+e.s*.006,r:.7+e.s*.02,gap:.04,x:e.x,y:e.y})}if(e.s>(e.tw?26:wu)){e.m='hit';e.s=0;snd('whoosh',{v:.9,r:.7,x:e.x,y:e.y})}}}
  // right the way round. jump it, or don't be there
  else if(e.m==='hit'&&e.k9==='turn'){e.vx*=.8;if(e.s===6){e.f*=-1;b.play('lash2',true);e.sl={t:0}}if(e.s<13)clip(e,-124,124,54,9);if(e.s>40){e.m='run';e.s=0;e.cd=26;e.tn=0}}
  else if(e.m==='hit'){e.vx=e.f*Math.min(10+dl*.3,3+e.s*1.2);step(e.vx,'run');b.ph%=1;if(e.s%3===0){puff(e.x+e.f*56,e.y-44,3,STEEL,3);snd('scrape',{v:.24,gap:.05,x:e.x,y:e.y})}clip(e,-16,REACH,58,8);
   if(e.m==='hit'){const end=e.f>0?e.x+e.vx>=e.B:e.x+e.vx<=e.A,w=end&&wall(e,e.f);
    if(w){e.x=e.f>0?e.B:e.A;e.tw=0;stop(e,'stuck',e.done?40:Math.max(70,108-dl*5));b.play('heavyland',true);snd('rock',{v:1,r:.7,x:e.x,y:e.y});punch(e.f*8,4);puff(e.x+e.f*50,e.y-46,22,['#94828a','#d8c8c0','#5a4a50'],6)}
    else if(end||e.s>54||dx*e.f<-90){// he's missed. he digs in before he's gone too far, and that's when to hit him
     // half dead and he'll come straight back the other way, once
     if(!e.tw&&e.hp<e.max*.5){e.f=sg(dx)||e.f;tell(e,'go');e.tw=1}else{e.tw=0;stop(e,'stuck',e.done?24:Math.max(58,84-dl*4));b.play('heavyland',true);snd('rock',{v:.7,r:1,x:e.x,y:e.y});puff(e.x+e.f*50,e.y-6,14,['#94828a','#d8c8c0'],4)}}}}
  else if(e.m==='stuck'){e.vx=0;b.play('heavyland');if(e.s%9===0){puff(e.x+e.f*50,e.y-30,3,STEEL,3);snd('scrape',{v:.2,r:1.4,x:e.x,y:e.y})}if(e.s>e.n9){e.m='run';e.s=0;e.cd=30;e.tn=0}}
  else{e.vx*=.84;b.play('hurt');if(e.s>(e.n9||20)){e.n9=0;e.m='run';e.s=0;e.al=1;e.tn=0;e.cd=Math.max(e.cd,14)}}
  e.x=clamp(e.x+e.vx,e.A,e.B);b.update(e.x,e.y,e.f,{floor:e.y,wind:-e.vx*.07})}});
}
// ================= the ice cutter. watch the saw. low, and she jumps it. high, and she isn't under it, and then it's stuck in the floor =================
{
const Lz=SC5.L,F=Lz.FT.sawyer,FO=SC5.FO,R9=(a,b)=>a+Math.random()*(b-a),ICE=['#ffffff','#c4d4e4','#8fb0d0'];
const alone=e=>!S.en.some(q=>q!==e&&/tell|hit/.test(q.m)&&Math.abs(q.x-e.x)<500),front=e=>sg(S.p.x-e.x)===e.f,
 tell=(e,k)=>{e.m='tell';e.s=0;e.k9=k;e.done=0;e.b.play(k==='high'?'lashU':k==='low'?'slide':'guard',true);snd('scrape',{v:.6,r:k==='high'?1.6:k==='low'?.6:1.1,x:e.x,y:e.y})},
 rest=(e,m,n)=>{e.m=m;e.s=0;e.n9=n;e.vx=0},
 clip=(e,x0,x1,lo,up,k)=>{const p=S.p,u=(p.x-e.x)*e.f,v=e.y-p.y;if(e.done||u<x0||u>x1||v<lo||v>up)return;const r=hurt(1,(sg(p.x-e.x)||e.f)*k);if(r==='parry'){rest(e,'hurt',60);e.vx=-e.f*7;e.b.play('hurt',true)}else if(r)e.done=1};
Object.assign(F,{rg:170,block(e,d,kx,kind){const p=S.p,y=e.y-e.h*.55;kind=String(kind||'');if(e.fz9>0||!e.b)return false;const open=/hurt|stuck|over|walk/.test(e.m);
  // he holds the flat of it up. it's a big flat thing
  if(!open&&front(e)&&!/dive|bind/.test(kind)){e.al=1;e.gn=S.t-(e.gt||-999)>90?1:(e.gn||0)+1;e.gt=S.t;snd('clang',{v:.8,r:1.1+Math.random()*.2,x:e.x,y});puff(e.x+e.f*40,y,8,ICE,5);ring(e.x+e.f*36,y,'#e8f4ff',32);if(p.g)p.vx=e.f*4;if(e.gn>=3&&e.m==='run')tell(e,'shove');return true}
  if(e.m==='stuck')d*=1.5;if(e.hp-d<=0){e.hp=Math.min(e.hp,d);return false}
  e.hp-=d;e.hit=6;e.al=1;p.mend=Math.min(MX(),p.mend+1.5);snd('hit',{v:.8,x:e.x,y});snd('hard',{v:.7,x:e.x,y});gore(e.x,y,.4,5,-(sg(p.x-e.x)||1));S.fx.push({k:'cut',x:e.x,y,a:R9(-.7,.7),l:8,m:8,vx:0,vy:0,g:0,r:60});punch(3,5,sg(kx));if(e.m==='walk'){e.m='seen';e.s=0}return true},
 tick(e,p,dx,D,dy){const b=e.b,dl=FO.dl(),near=D<(e.al?680:400)&&Math.abs(dy)<160&&!S.talk&&!S.dead,wu=Math.max(22,36-dl*1.4|0),step=(v,a)=>{b.play(a);b.ph=(b.ph+Math.abs(v)/(DIST[a]*b.s))%1};
  if(near&&e.m==='walk'){e.al=1;e.m='seen';e.s=0;snd('scrape',{v:.5,r:1.2,x:e.x,y:e.y})}if(e.al&&!near&&e.m==='run'&&!S.talk){e.al=0;e.m='walk';e.s=0}
  if(S.talk){e.vx=0;b.play('stance')}
  else if(e.m==='walk'){if(e.wt>0){e.wt--;b.play('idle');e.vx*=.8;if(!e.wt)e.f*=-1}else{e.vx=1.1*e.f;step(1.1,'walk');if(e.f>0&&e.x>=Math.min(e.B,e.hx+230)||e.f<0&&e.x<=Math.max(e.A,e.hx-230))e.wt=90}}
  else if(e.m==='seen'){e.f=sg(dx)||e.f;e.vx*=.7;b.play('brace');if(e.s>20){e.m='run';e.s=0;e.cd=Math.min(e.cd||0,16)}}
  else if(e.m==='run'){if(e.cd>0)e.cd--;if((sg(dx)||e.f)!==e.f){if(++e.tn>16){e.f*=-1;e.tn=0}}else e.tn=0;const go=D>120;e.vx=lerpn(e.vx,go?e.f*F.sp*1.15:0,.14);Math.abs(e.vx)>.5?step(e.vx,'walk'):b.play('guard');
   // never the same one more than twice, so it has to be watched and not learnt
   if(e.cd<=0&&D<190&&alone(e)){let k=Math.random()<.5?'low':'high';if(k===e.l1&&k===e.l2)k=k==='low'?'high':'low';e.l2=e.l1;e.l1=k;tell(e,k)}}
  else if(e.m==='tell'){e.vx*=.7;if(e.s<8)e.f=sg(dx)||e.f;const n=e.k9==='shove'?14:e.fst?Math.max(16,wu-12):wu;
   if(e.k9==='low'){b.play('slide');if(b.t>4)b.t=4;if(e.s%3===0){puff(e.x-e.f*46,e.y-3,3,ICE,3+e.s*.05);snd('scrape',{v:.2,r:.6+e.s*.01,gap:.05,x:e.x,y:e.y})}}
   else if(e.k9==='high'){b.play('lashU');if(b.t>9)b.t=9;if(e.s===4)ring(e.x,e.y-e.h-24,'#ffffff',46);if(e.s%6===0)puff(e.x,e.y-e.h-30,2,ICE,2)}
   if(e.s>n){e.m='hit';e.s=0;e.fst=0;if(e.k9!=='shove'){b.play(e.k9==='low'?'lash2':'lash4',true);snd('swing',{v:1,r:e.k9==='low'?.7:.5,x:e.x,y:e.y})}else snd('whoosh',{v:.8,r:.8,x:e.x,y:e.y});e.sl={t:0};e.vx=e.f*(e.k9==='shove'?9:e.k9==='low'?7:4)}}
  else if(e.m==='hit'){e.vx*=.88;
   if(e.k9==='shove'){if(e.s<10)clip(e,-10,92,-30,90,13);if(e.s>20){e.m='run';e.s=0;e.cd=18}}
   // along the floor, right round him. anyone off the ground is fine
   else if(e.k9==='low'){if(e.s<13){clip(e,-60,150,-20,34,8);puff(e.x+e.f*(40+e.s*8),e.y-3,3,ICE,5)}if(e.s===13&&e.hp<e.max*.55&&!e.two&&dl>1){e.two=1;e.fst=1;e.f=sg(dx)||e.f;tell(e,'high')}else if(e.s>16){e.two=0;rest(e,'over',Math.max(24,40-dl*2))}}
   else{if(e.s>5&&e.s<13)clip(e,14,140,-30,150,7);if(e.s===9){e.two=0;snd('rock',{v:1,r:1.2,x:e.x,y:e.y});snd('glass',{v:.7,r:.7,x:e.x,y:e.y});punch(0,7);puff(e.x+e.f*84,e.y-4,22,ICE,7)}if(e.s>14){rest(e,'stuck',Math.max(60,96-dl*5));b.play('heavyland',true)}}}
  else if(e.m==='stuck'){e.vx=0;b.play('heavyland');const sh=e.s%18<4;if(sh&&e.s%2){puff(e.x+e.f*78,e.y-6,1,ICE,3)}if(e.s%18===1)snd('scrape',{v:.3,r:1.4,x:e.x,y:e.y});
   // it bends. land on it and it throws her
   const u=(p.x-e.x)*e.f;if(!e.spr&&p.vy>3&&u>34&&u<120&&p.y>e.y-34){e.spr=1;p.vy=-14.5;p.g=false;p.dj=true;p.ad=0;snd('clang',{v:.7,r:1.7,x:p.x,y:p.y});ring(p.x,p.y,'#fff',60);e.n9+=16}
   if(e.s>e.n9){e.spr=0;e.m='run';e.s=0;e.cd=26;snd('scrape',{v:.6,r:1.7,x:e.x,y:e.y})}}
  else{e.vx*=.84;b.play(e.m==='over'?'brace':'hurt');if(e.s>(e.n9||20)){e.n9=0;e.m='run';e.s=0;e.al=1;e.cd=Math.max(e.cd||0,14)}}
  e.x=clamp(e.x+e.vx,e.A,e.B);b.update(e.x,e.y,e.f,{floor:e.y,wind:-e.vx*.07})}});
}
// ================= the white stag. nobody beats him from the front and nobody stands behind him. get over him =================
{
const {X,Y}=SC5.H,Lz=SC5.L,F=Lz.FT.stag,FO=SC5.FO,W=['#ffffff','#e4d4e8','#ffc4d0'],R9=(a,b)=>a+Math.random()*(b-a),front=e=>sg(S.p.x-e.x)===e.f,
 wall=(e,s)=>{const r=Math.round((e.fy-Y(0))/T),c=Math.floor(((s>0?e.B+26:e.A-26)-X(0))/T+(s>0?.5:-.5));return Lz.at9(c,r-1)===1};
F.hp=13;
F.block=(e,d,kx,kind)=>{const p=S.p,y=e.y-e.h*.6;kind=String(kind||'');if(e.fz9>0)return false;const open=/skid|daze/.test(e.m),over=!p.g&&p.y<e.y-46;e.al=1;
 // she's caught in his horns, and up she goes. which is where she wants to be
 if(!open&&!over&&front(e)&&Math.abs(p.x-e.x)<150&&!/bind|arrow|^s/.test(kind)){snd('clang',{v:.6,r:.7,x:e.x,y});ring(e.x+e.f*50,y,'#ffffff',40);puff(e.x+e.f*50,y,8,W,5);if(S.t-(e.tos||-999)>40){/* once is a lift. twice and it's horns */if(S.t-(e.tos||-999)<420)hurt(1,-e.f*4);e.tos=S.t;p.vy=-13.5;p.g=false;p.dj=true;p.ad=0;p.vx=-e.f*1.5;p.atk=null;e.m='toss';e.s=0;snd('whoosh',{v:.8,r:.7,x:p.x,y:p.y})}return true}
 if(!open&&!over&&front(e)){snd('clang',{v:.5,r:1.3,x:e.x,y});puff(e.x+e.f*40,y,5,W,4);return true}
 if(over){d*=1.35;p.vy=Math.min(p.vy,-6.5);e.bk=0}else if(!open&&!front(e))e.bk=(e.bk||0)+1;
 if(e.hp-d<=0){e.hp=Math.min(e.hp,d);return false}
 e.hp-=d;e.hit=6;p.mend=Math.min(MX(),p.mend+1.5);snd('hit',{v:.8,x:e.x,y});snd('hard',{v:.6,x:e.x,y});puff(e.x,y,8,W,4);S.fx.push({k:'cut',x:e.x,y,a:R9(-.7,.7),l:8,m:8,vx:0,vy:0,g:0,r:60});punch(3,5,sg(kx));return true};
F.tick=(e,p,dx,D,dy)=>{const dl=FO.dl(),near=D<460&&Math.abs(dy)<130&&!S.talk&&!S.dead,beh=!front(e);if(e.cd>0)e.cd--;e.f=e.f||1;
 const dust=(x,n=4)=>puff(x,e.y,n,W,3);
 if(S.talk){e.vx=0}
 else if(e.m==='walk'){e.vx=e.f*1.2;if(e.x>=e.B-6||e.x<=e.A+6||Math.abs(e.x-e.hx)>220&&sg(e.x-e.hx)===e.f)e.f*=-1;
  // stand behind him, or keep hitting him there, and he kicks
  if(near&&beh&&D<120&&p.g&&e.cd<70||e.bk>=2){e.bk=0;e.m='rear';e.s=0;snd('v_creep',{v:.5,r:1.1,x:e.x,y:e.y})}
  else if(near&&e.cd<=0){e.m='tell';e.s=0;e.n2=0;snd('v_creep',{v:.5,r:.6,x:e.x,y:e.y})}}
 else if(e.m==='rear'){e.vx=0;if(e.s%4===0)dust(e.x-e.f*34,2);if(e.s===16){snd('swing',{v:.9,r:.6,x:e.x,y:e.y});dust(e.x-e.f*50,10)}if(e.s>=16&&e.s<24&&!e.kd){const u=(p.x-e.x)*-e.f;if(u>-6&&u<118&&p.y>e.y-70){const r=hurt(1,-e.f*13);if(r)e.kd=1;if(r==='parry'){e.m='daze';e.s=0;e.kd=0}}}if(e.s>40){e.kd=0;e.m='walk';e.s=0;e.cd=20;e.f=sg(dx)||e.f}}
 else if(e.m==='toss'){e.vx=0;if(e.s>34){e.m='walk';e.s=0;e.cd=20}}
 else if(e.m==='tell'){e.vx=-e.f*.5;if(e.s<14)e.f=sg(dx)||e.f;if(e.s%10===0){dust(e.x+e.f*30,6);snd('scrape',{v:.4,r:.6,x:e.x,y:e.y})}if(e.s>Math.max(24,(e.n2?22:42)-dl*1.6)){e.m='hit';e.s=0;e.done=0;snd('whoosh',{v:.8,r:.6,x:e.x,y:e.y})}}
 else if(e.m==='hit'){e.vx=lerpn(e.vx,e.f*(11+dl*.25),.12);if(e.s%4===0)dust(e.x-e.f*30,3);
  if(!e.done&&dx*e.f>-14&&dx*e.f<76&&p.y>e.y-84&&p.y<e.y+50){const r=hurt(1,e.f*11);if(r)e.done=1;if(r==='parry'){e.m='daze';e.s=0;e.vx=-e.f*4}}
  if(e.m==='hit'){const end=e.f>0?e.x+e.vx>=e.B-4:e.x+e.vx<=e.A+4;if(end&&wall(e,e.f)){e.m='daze';e.s=0;e.vx=-e.f*2;snd('rock',{v:1,r:.8,x:e.x,y:e.y});punch(e.f*7,5);puff(e.x+e.f*50,e.y-60,20,W,6)}else if(end||e.s>60||dx*e.f<-110){e.m='skid';e.s=0;snd('scrape',{v:.8,r:.7,x:e.x,y:e.y})}}}
 // he can't stop on that. this is the other time to hit him
 else if(e.m==='skid'){e.vx*=.9;if(e.s%3===0)dust(e.x+e.f*28,3);if(e.s>Math.max(26,44-dl*2)){e.f=sg(dx)||e.f;if(e.hp<e.max*.5&&!e.n2&&near){e.m='tell';e.s=0;e.n2=1}else{e.m='walk';e.s=0;e.n2=0;e.cd=Math.max(40,80-dl*4)}}}
 else{e.vx*=.8;if(e.s%14===0)puff(e.x+e.f*24,e.y-e.h-6,2,['#ffe28a','#ffffff'],2);if(e.s>Math.max(50,84-dl*4)){e.m='walk';e.s=0;e.cd=30}}
 e.x=clamp(e.x+e.vx,e.A,e.B)};
}
