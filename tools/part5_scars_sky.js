// ================= weather for Scars. the same rain, snow, wind and storms Threads has, changing the same way =================
// each place belongs to a kind of sky. open: it can get in here. shut: you only hear it on the roof
{
const {X,Y,OX,OY}=SC5.H,Lz=SC5.L;
const CL={town:['calm','rain','calm','gale','storm','fog'],crown:['calm','gale','rain','storm','fog'],cave:['calm','drip','fog','drip'],works:['calm','rain','storm','gale','fog','rain'],forge:['calm','ash','cinder','calm'],high:['fog','calm','snow','storm','gale','rain'],snow:['snow','calm','blizzard','snow'],wood:['calm','snow','blizzard','snow','fog'],glass:['calm','gale','sunrain','snow'],rods:['storm','rain','storm','blizzard'],under:['calm','sunrain','rain','calm','gale','storm'],market:['rain','calm','rain','storm'],forest:['calm','spore','rain','fog','sunrain'],still:['calm']};
const PL={crown:{top:'crown',ear:'-crown',sinus:'cave',blown:'crown',jaw:'crown',think:'-crown',throat:'cave'},mine:{spoil:'crown',loft:'cave',seam:'cave',drip:'still',wet:'still',haul:'cave',cages:'cave',crawl:'cave',shaft:'cave',heart:'still',over:'still',walk:'still',dig:'cave'},works:{gate:'works',yard:'-works',roof:'works',foot:'cave',crawl:'-works',shells:'-works',files:'-works',flue:'forge',barr:'-works',firing:'-works',gantry:'forge',smelt:'forge',walk2:'-works',coal:'-works',sump:'cave',drain:'cave'},high:{ramp:'high',back:'-high',tubes:'-high',hole:'still',crypt:'still',stair:'high',chap:'high',masks:'-high',rec:'-high',well:'-high',mirr:'-high',cells:'still',vault:'still'},snow:{boil:'still',blue:'still',pipes:'-snow',deep:'still',thaw:'-snow',cabin:'snow',pass:'snow',root:'snow',organ:'snow',hollow:'-snow',slide:'snow',foot:'-snow'},wood:{canopy:'wood',root9:'still',cold:'still',pine:'wood',glass:'glass',lake:'wood',trunk:'-wood',rods:'rods',throne:'-wood'},under:{drains:'cave',cellar:'still',lint:'still',warp:'still',melt:'cave',street:'under',market:'market',well:'under',forest:'forest',door:'under',garden:'forest',baths:'still',bandit:'-under',bridge:'under',loom:'-under'}};
let q=null,CO=null,ck='';
const spot=()=>{const p=S.p,x=p.x/T-OX;if(SC5.X.on())return 'still';if(SC5.L.on())return SC5.HR.inn(x,p.y/T-OY)?'still':(PL[Lz.id()]||{})[Lz.place()]||'still';if(SC5.N.on())return 'still';return x<42&&p.y<Y(30)?'-town':x<233&&p.y>Y(41)?'-town':'town'};
// how far down the sky comes in this column. the floor under the first open place, and nothing under that
const skyRow=x=>{if(SC5.X.on()||SC5.N.on())return -1;if(!SC5.L.on()){if(x<42||x>=LW9)return -1;let y=2;while(y<HH9&&at9(x,y)===1)y++;while(y<HH9&&at9(x,y)!==1)y++;return y}
 const R=Lz.reg(),P=PL[R.id]||{},py=S.cam.y/T-OY;const pl=Lz.place();let best=-1,bd=1e9;for(const h of R.halls){if(x<h.x0||x>=h.x1)continue;const c=P[h.p],shut=!c||h.rm9||c[0]==='-'||c==='cave'||c==='still'||c==='forge';const c0=Lz.st9(h.c,x);let y=c0;while(y<HH9&&at9(x,y)!==1)y++;const d=py<c0?c0-py:py>y?py-y:0;const v=d+(h.p===pl?0:.5);// if the nearest room has a roof on, that's that
  if(v<bd){bd=v;best=shut?-1:y}}return best},LW9=382,HH9=78,at9=(x,y)=>x<0||y<0||x>=LW9||y>=HH9?1:W5.g[W5.id(OX+x,OY+y)];
{const s0=SKYY;SKYY=x=>{if(!SC5.world())return s0(x);const u=Math.floor(x/T)-OX,k=(SC5.L.on()?Lz.id()+Lz.place():'t')+((S.cam.y/T/6)|0)+((S.t/90)|0);if(k!==ck){ck=k;CO=new Map()}let v=CO.get(u);if(v===undefined){const r=skyRow(u);v=r<0?-1e9:Y(r);CO.set(u,v)}return v}}
// a gust: something big landed, or somebody's leaning on the weather. it's just wind, so everything that knows about wind feels it
SC5.blow=(v,x)=>{if(!S||S.wind==null)return;const k=x==null?1:clamp(1.25-Math.abs(S.p.x-x)/900,0,1);S.wind=clamp(S.wind+v*k*(x==null?1:sg(S.p.x-x)||1),-9,9)};
// how hard it's pulling on something hanging up. less with a roof on
SC5.pull=()=>P5Rig.WX?P5Rig.WX*(.35+.65*(S.ex||0)):0;
SC5.W={
 // the sky keeps its own clock in each kind of place, so walking back outside finds the weather where she left it
 tick(){const k=spot().replace('-','');if(SC5.X.on()&&S.wx&&S.wx.p>0){S.wx.k='calm';S.wx.p=0;S.lwp=0}if(!S.sv.wxs||!S.sv.wxs.k9){S.sv.wxs={k9:1};for(const w in WX)S.sv.wxs[w]=1}const L=CL[k]||CL.still,x=S.wx||(S.wx={k:'calm',p:0,r:11,left:1e9,n:0});x.r=11;x.left=1e9;x.fresh=0;if(!q||q.S!==S)q={S,k:'',M:{}};if(q.k!==k){q.k=k;q.M[k]||(q.M[k]={n:L[(Math.random()*Math.min(3,L.length))|0],t:R(1700,4200)|0})}const m=q.M[k];if(--m.t<=0){let n=L[(Math.random()*L.length)|0];if(n===m.n)n=L[(L.indexOf(n)+1)%L.length];m.n=n;m.t=R(3200,6200)|0}x.next=m.n},
 now:()=>q&&q.k,set(n){SC5.W.tick();const m=q.M[q.k];m.n=n;m.t=6000},spot,
 // how hard it's doing it, for the backdrops: 0 to 1
 much:re=>S&&S.wx&&re.test(S.wx.k)?S.wx.p:0};
}
