// ================= who sells what. everybody's got their own rail, and nobody's got everything =================
{
const {X,Y,mix,h9,rr,K5,F5,INKW,PPL}=SC5.H,Lz=SC5.L,{LIB,REG}=Lz,k9=()=>S.sv.k9;
// L: what they have (ids in SC5.F.list). anything that isn't in one of these goes to Quill in town
SC5.SELL={
 crumb:{n:'Crumb’s',s:'It washes out. Most of it',q:'“Cold water. Never hot.”',L:['gore','buzz']},
 rook:{n:'Old Rook’s',s:'Made for people who crawl for a living',q:'“Mind the knees. They’re the good bit.”',L:['delver','static']},
 button:{n:'Buttons & Son',s:'Fireproof, mostly',q:'“If it smokes, take it off.”',L:['fume','gilt','ram']},
 vane:{n:'Vane’s',s:'Cut for officers. They won’t be needing them',q:'“It suits you better than it did him.”',L:['ranger','dawn','talon']},
 una:{n:'Una’s',s:'Nobody’s frozen in one of mine',q:'“Do it up to the top. To the TOP.”',L:['rime','billow','flyer']},
 bramble:{n:'Bramble’s',s:'It all grew here, one way or another',q:'“It’ll want watering.”',L:['fletch','wing','sprout']},
 lace:{n:'Madame Lace',s:'Worn once, by somebody famous',q:'“They’ll look at you now, darling.”',L:['sun','drift']}};
// a rail of somebody else's clothes, moving about in whatever wind there is
LIB.rail9={w:3,h:4,d:(g,u,f,o)=>{for(const s of [-1,1]){K5(g,INKW,9,[[u+s*76,f],[u+s*76,f-118]]);K5(g,'#8a5d48',5,[[u+s*76,f],[u+s*76,f-118]]);K5(g,INKW,8,[[u+s*76-15,f-2],[u+s*76+15,f-2]]);K5(g,'#8a5d48',4,[[u+s*76-14,f-2],[u+s*76+14,f-2]])}K5(g,INKW,8,[[u-84,f-116],[u+84,f-116]]);K5(g,'#c9ced8',3.6,[[u-84,f-116],[u+84,f-116]]);
  // the sign on top
  K5(g,INKW,5,[[u-34,f-116],[u-34,f-136]]);K5(g,INKW,5,[[u+34,f-116],[u+34,f-136]]);rr(g,u-62,f-166,124,32,o.c||'#5a2438',4,5);g.save();g.translate(u,f-150);for(let i=-1;i<2;i++){g.fillStyle=INKW;g.beginPath();g.arc(i*30,0,10,0,TAU);g.fill();g.fillStyle=(o.k||['#ff8a9a','#ffd48a','#9ad0c0'])[i+1];g.beginPath();g.arc(i*30,0,7.4,0,TAU);g.fill();g.fillStyle=INKW;for(const [a,b] of [[-2,-2],[2,-2],[-2,2],[2,2]]){g.beginPath();g.arc(i*30+a,b,1.1,0,TAU);g.fill()}}g.restore()},
 an:(g,u,f,o,t,p)=>{const L=SC5.sells(o.wh),q=p.r9||(p.r9=[]),n=6;for(let i=0;i<n;i++){const it=L[i%Math.max(1,L.length)],c=i%2&&it?mix(it.c,'#ffffff',.18):it?it.c:'#a07a8a',x=u-62+i*25,a=q[i]||(q[i]={a:0,v:0}),P=S.p,w=SC5.pull();a.v+=-a.a*.03-w*.0022*(1+.3*Math.sin(t*.07+i));if(Math.abs(P.x-x)<18&&Math.abs(P.y-f)<20)a.v-=clamp(P.vx,-10,10)*.0022;a.v*=.94;a.a=clamp(a.a+a.v,-.9,.9);g.save();g.translate(x,f-116);g.rotate(a.a);g.strokeStyle=INKW;g.lineWidth=2.6;g.beginPath();g.arc(0,-2,3.4,2.4,6.6);g.stroke();const l=50+h9(i,u|0)*20,W9=13;F5(g,INKW,[[-5,3],[5,3],[W9+3,13],[W9+1,l+3],[-W9-1,l+3],[-W9-3,13]]);F5(g,c,[[-4,6],[4,6],[W9,14],[W9-1,l],[-W9+1,l],[-W9,14]]);F5(g,'rgba(20,10,30,.26)',[[-W9,14],[-6,10],[-5,l],[-W9+1,l]]);K5(g,'rgba(255,255,255,.3)',1.6,[[7,16],[7,l-6]]);g.restore()}},lit:[[0,-150,240,'#ffd8b0',.8]]};
const seller=(id,shop,n,l9,x,y,o,first,again)=>{PPL.push({id,n,x,y,l9,s:1,...o,say:m=>{const q=m?again:first;q.done=()=>SC5.clothes(shop);Lz.say9(q,()=>SC5.clothes(shop))}});NAMES[id]=[n,o.c];REG[l9].props.push(['rail9',x+3.2,y,{wh:shop,c:o.sg,k:o.bt}])};
seller('v1','crumb','Crumb','crown',10.6,58,{fit:'butcher',s:1.06,c:'#f0b8a8',d:'#b07868',sg:'#8a2434'},[['v1','You’ve got something on you.'],['kr','That’s my face.'],['v1','Then you’ll fit right in. Have a look at the rail.']],[['v1','Cold water. I tell everybody.']]);
seller('v2','rook','Old Rook','mine',108,70,{fit:'raincoat',s:.96,c:'#d8c0a0',d:'#98805e',sg:'#4a5a6a'},[['v2','Forty years I crawled along here.'],['kr','What for?'],['v2','Trousers, in the end. There’s more money in trousers.']],[['v2','Knees all right?']]);
seller('v3','button','Buttons','works',165,44,{fit:'jumper',s:1.02,c:'#f0d0a0',d:'#b0905e',sg:'#8a4a2a'},[['v3','Everything on that rail’s been set on fire at least once.'],['kr','Is that good?'],['v3','It’s still here, isn’t it?']],[['v3','Not near the furnace with your sleeves like that.']]);
seller('v4','vane','Vane','high',225,36,{fit:'marshal',s:1.04,c:'#d0d4e8',d:'#8c90a8',sg:'#3a4468'},[['v4','I did the uniforms for this whole place.'],['kr','And they let you stay?'],['v4','Nobody’s told me to leave. I don’t think they know where I am.'],['v4','That makes these mine.']],[['v4','Stand up straight. There.']]);
seller('v5','una','Una','snow',94,32,{fit:'cloak',s:1,c:'#f4d8c8',d:'#b49888',sg:'#2f5a7a'},[['v5','You came up here in THAT?'],['kr','I didn’t have a lot of warning.'],['v5','No. Nobody ever does. Come here, you’re blue.'],['kr','That bit’s always blue.']],[['v5','Fingers. Show me. All ten? Good.']]);
seller('v6','bramble','Bramble','wood',10.6,56,{fit:'grave',s:1.04,c:'#c8e0a8',d:'#88a068',sg:'#3a6a3e'},[['v6','I don’t make them. I just pick them when they’re ready.'],['kr','You grow coats.'],['v6','You don’t?']],[['v6','The green one’s ripe.']]);
seller('v7','lace','Madame Lace','under',112,22,{fit:'mourning',s:1.08,c:'#f0c8e0',d:'#b088a0',sg:'#7a2a5a'},[['v7','Darling. Who’s dressing you?'],['kr','Me.'],['v7','Well, we all start somewhere.']],[['v7','Back again. I knew it.']]);
// ---- the button tin. sixty more
const TIN=`wine:Wine:#6e1f38 cherry:Cherry:#d8243c scarlet:Scarlet:#ff3b30 brick:Brick:#9c3f34 coral:Coral:#ff7a62 salmon:Salmon:#f7a08a peach:Peach:#ffc4a0 apricot:Apricot:#f9a860
orange:Orange:#f47a20 amber:Amber:#ffb01c mustard:Mustard:#c8981e honey:Honey:#e9b850 butter:Butter:#fae08c lemon:Lemon:#ffe93e cream:Cream:#fbf0d4 sand:Sand:#cbb288
gold:Old gold:#b8892c copper:Copper:#c0703c bronze:Bronze:#80602c toffee:Toffee:#9a6236 cocoa:Cocoa:#5e3c2c umber:Umber:#3e2c26 olive:Olive:#75722c khaki:Khaki:#a49c6c
lime:Lime:#a6dc34 leaf:Leaf:#4fae3e emerald:Emerald:#109a5c pine:Pine:#1d5440 sage:Sage:#9ab08c jade:Jade:#30b490 sea:Sea glass:#a4e2d0 bottle:Bottle:#0f4a3a
lagoon:Lagoon:#18b8c0 petrol:Petrol:#155a6e ice:Ice:#ccf0fa duck:Duck egg:#a6d4d4 denim:Denim:#4c6c98 cobalt:Cobalt:#2050d8 royal:Royal:#3432a4 midnight:Midnight:#141c44
storm:Storm:#5a6a80 slate:Slate:#3c4858 steel:Steel:#93a4b4 dove:Dove:#c8ccd4 ash:Ash:#7c7a80 soot:Soot:#141218 white:Fresh snow:#ffffff pearl:Pearl:#ebe4f0
violet:Violet:#7a3ce0 grape:Grape:#4c2470 lilac:Lilac:#c4a4ea lavender:Lavender:#9c92da orchid:Orchid:#c85cd0 berry:Berry:#8e2464 magenta:Magenta:#e61c94 hot:Hot pink:#ff58ac
bubble:Bubblegum:#ff9ccc candy:Candy:#f8c8dc ballet:Ballet:#f2b4b0 scab:Scab:#5c1a22`;
for(const [,id,n,c] of TIN.matchAll(/([a-z]+):([^:]+):(#[0-9a-f]{6})/g))SC5.F.dyes.push({id:'t_'+id,n,c});
}
