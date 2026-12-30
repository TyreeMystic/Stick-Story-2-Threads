// ================= weather for Scars. the same rain, snow, wind and storms Threads has, changing the same way =================
// each place belongs to a kind of sky. open: it can get in here. shut: you only hear it on the roof
{
const {X,Y,OX,OY}=SC5.H,Lz=SC5.L;
const CL={town:['calm','rain','calm','gale','storm','fog'],crown:['calm','gale','rain','storm','fog'],cave:['calm','drip','fog','drip'],works:['calm','rain','storm','gale','fog','rain'],forge:['calm','ash','cinder','calm'],high:['fog','calm','snow','storm','gale','rain'],snow:['snow','calm','blizzard','snow'],wood:['calm','snow','blizzard','snow','fog'],glass:['calm','gale','sunrain','snow'],rods:['storm','rain','storm','blizzard'],under:['calm','sunrain','rain','calm','gale','storm'],market:['rain','calm','rain','storm'],forest:['calm','spore','rain','fog','sunrain'],still:['calm'],home9:['calm','gale','ash','calm']};
const PL={crown:{top:'crown',ear:'-crown',sinus:'cave',blown:'crown',jaw:'crown',think:'-crown',throat:'cave'},mine:{spoil:'crown',loft:'cave',seam:'cave',drip:'still',wet:'still',haul:'cave',cages:'cave',crawl:'cave',shaft:'cave',heart:'still',over:'still',walk:'still',dig:'cave'},works:{gate:'works',yard:'-works',roof:'works',foot:'cave',crawl:'-works',shells:'-works',files:'-works',flue:'forge',barr:'-works',firing:'-works',gantry:'forge',smelt:'forge',walk2:'-works',coal:'-works',sump:'cave',drain:'cave'},high:{ramp:'high',back:'-high',tubes:'-high',hole:'still',crypt:'still',stair:'high',chap:'high',masks:'-high',rec:'-high',well:'-high',mirr:'-high',cells:'still',vault:'still'},snow:{boil:'still',blue:'still',pipes:'-snow',deep:'still',thaw:'-snow',cabin:'snow',pass:'snow',root:'snow',organ:'snow',hollow:'-snow',slide:'snow',foot:'-snow'},wood:{canopy:'wood',root9:'still',cold:'still',pine:'wood',glass:'glass',lake:'wood',trunk:'-wood',rods:'rods',throne:'-wood'},under:{drains:'cave',cellar:'still',lint:'still',warp:'still',melt:'cave',street:'under',market:'market',well:'under',forest:'forest',door:'under',garden:'forest',baths:'still',bandit:'-under',bridge:'under',loom:'-under'},orph:{yard:'crown',hall:'-crown',dine:'-crown',dorm:'-crown',cls:'-crown',nurs:'-crown',attic:'-crown',cell:'still',off:'-crown'},drown:{quay:'snow',roofs:'snow',street:'still',in9:'still',bells:'still',deep9:'still'},ribs:{},war:{field:'crown',crat:'crown',trench:'-crown',mud9:'cave',hq:'-crown'},home9:{lane:'home9',home:'home9'}};
let q=null,CO=null,ck='';
// a place only counts as outside if you can't see a roof on it. a cave can drip if it's a big one. anywhere small stays dry
const BIG=12,tall=h=>{if(h.t9==null){const v=[];for(let x=Math.ceil(h.x0);x<h.x1;x++)v.push(Lz.st9(h.f,x)-Lz.st9(h.c,x));v.sort((a,b)=>a-b);h.t9=v.length?v[v.length>>1]:0}return h.t9};
const room=(x,y)=>{let b=null,d=1e9;for(const h of Lz.reg().halls){if(x<h.x0||x>=h.x1)continue;const c=Lz.st9(h.c,x),f=Lz.st9(h.f,x),q=y<c?c-y:y>f+1?y-f-1:0;if(q<d){d=q;b=h}}return b};
const kind=(x,y)=>{const k=(PL[Lz.id()]||{})[Lz.place()]||'still',h=room(x,y-.5);if(!h||tall(h)>=BIG&&Lz.st9(h.f,x)-Lz.st9(h.c,x)>=BIG-3||k[0]==='-')return k;return k==='cave'||k==='forge'||k==='still'?'still':'-'+k};
const spot=()=>{if(!S||!S.p)return 'still';const p=S.p,x=p.x/T-OX;if(SC5.X.on())return 'still';if(SC5.L.on())return SC5.HR.inn(x,p.y/T-OY)?'still':kind(x,p.y/T-OY);if(SC5.N.on())return 'still';return x<42&&p.y<Y(30)?'-town':x<233&&p.y>Y(41)?'-town':'town'};
// how far down the sky comes in this column. the floor under the first open place, and nothing under that
const skyRow=x=>{if(SC5.X.on()||SC5.N.on())return -1;if(!SC5.L.on()){if(x<42||x>=LW9)return -1;let y=2;while(y<HH9&&at9(x,y)===1)y++;while(y<HH9&&at9(x,y)!==1)y++;return y}
 const R=Lz.reg(),P=PL[R.id]||{},py=S.cam.y/T-OY;const pl=Lz.place();let best=-1,bd=1e9;for(const h of R.halls){if(x<h.x0||x>=h.x1)continue;const c=P[h.p],shut=!c||h.rm9||c[0]==='-'||c==='cave'||c==='still'||c==='forge'||tall(h)<BIG||Lz.st9(h.f,x)-Lz.st9(h.c,x)<BIG-3;const c0=Lz.st9(h.c,x);let y=c0;while(y<HH9&&at9(x,y)!==1)y++;const d=py<c0?c0-py:py>y?py-y:0;const v=d+(h.p===pl?0:.5);// if the nearest room has a roof on, that's that
  if(v<bd){bd=v;best=shut?-1:y}}return best},LW9=382,HH9=78,at9=(x,y)=>x<0||y<0||x>=LW9||y>=HH9?1:W5.g[W5.id(OX+x,OY+y)];
{const s0=SKYY;SKYY=x=>{if(!SC5.world())return s0(x);const u=Math.floor(x/T)-OX,k=(SC5.L.on()?Lz.id()+Lz.place():'t')+((S.cam.y/T/6)|0)+((S.t/90)|0);if(k!==ck){ck=k;CO=new Map()}let v=CO.get(u);if(v===undefined){const r=skyRow(u);v=r<0?-1e9:Y(r);CO.set(u,v)}return v}}
// a gust: something big landed, or somebody's leaning on the weather. it's just wind, so everything that knows about wind feels it
SC5.blow=(v,x)=>{if(!S||S.wind==null)return;const k=x==null?1:clamp(1.25-Math.abs(S.p.x-x)/900,0,1);S.wind=clamp(S.wind+v*k*(x==null?1:sg(S.p.x-x)||1),-9,9)};
// how hard it's pulling on something hanging up. less with a roof on
SC5.pull=()=>P5Rig.WX?P5Rig.WX*(.35+.65*(S.ex||0)):0;
// and every drop asks the room it's in
{const M9=new Map();let mk='';const dry=(x,y)=>{const u=Math.floor(x/T)-OX,v=Math.floor(y/T)-OY,k=u*200+v;let d=M9.get(k);if(d===undefined){let a=v,b=v;while(a>=0&&at9(u,a)!==1)a--;while(b<HH9&&at9(u,b)!==1)b++;const h=room(u,v+.5);d=!h||!!h.rm9||a>=0&&b-a-1<BIG-1;M9.set(k,d)}return d};
const w0=wxTick;wxTick=function(){w0();if(!SC5.world())return;
 // when it rains here it blows as well
 {const x=S.wx,K=x&&{rain:3.6,storm:6,sunrain:2.4,snow:1.6}[x.k];if(K){const u=S.wi*(.15+.85*(S.ex||0)),d=(S.wv&&S.wv[0]<0?-1:1)*K*u*(.8+.25*Math.sin(S.t*.021)+.2*Math.sin(S.t*.057)+.35*(S.gust||0));if(Math.abs(d)>Math.abs(S.wind)||d*S.wind<0)S.wind+=(d-S.wind)*.035*u}}
 if(!SC5.L.on()||!S.rn)return;if(mk!==Lz.id()){mk=Lz.id();M9.clear()}for(const d of S.rn)if(d.ok&&!d.in&&dry(d.x,d.y)){d.ok=false;d.in=1}}}
SC5.W={
 // the sky keeps its own clock in each kind of place, so walking back outside finds the weather where she left it
 tick(){const k=spot().replace('-','');if(SC5.X.on()&&S.wx&&S.wx.p>0){S.wx.k='calm';S.wx.p=0;S.lwp=0}if(!S.sv.wxs||!S.sv.wxs.k9){S.sv.wxs={k9:1};for(const w in WX)S.sv.wxs[w]=1}const L=CL[k]||CL.still,x=S.wx||(S.wx={k:'calm',p:0,r:11,left:1e9,n:0});x.r=11;x.left=1e9;x.fresh=0;if(!q||q.S!==S)q={S,k:'',M:{}};if(q.k!==k){q.k=k;q.M[k]||(q.M[k]={n:L[(Math.random()*Math.min(3,L.length))|0],t:R(1700,4200)|0})}const m=q.M[k];if(--m.t<=0){let n=L[(Math.random()*L.length)|0];if(n===m.n)n=L[(L.indexOf(n)+1)%L.length];m.n=n;m.t=R(3200,6200)|0}x.next=m.n},
 now:()=>q&&q.k,set(n){SC5.W.tick();const m=q.M[q.k];m.n=n;m.t=6000},spot,
 // how hard it's doing it, for the backdrops: 0 to 1
 much:re=>S&&S.wx&&re.test(S.wx.k)?S.wx.p:0};
}
