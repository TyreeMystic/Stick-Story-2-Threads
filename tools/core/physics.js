// ================= physics =================
function move(o,hw,h,drop,ghost){const hard=c=>c===1||c===4||c===7||c===8||c===5&&!ghost;o.wall=0;const n=Math.max(1,Math.ceil(Math.max(Math.abs(o.vx),Math.abs(o.vy))/17));o.g=false;
 const vx=o.vx/n,vy=o.vy/n;for(let q=0;q<n;q++){
  if(vx&&o.vx){o.x+=vx;const c=Math.floor((o.x+sg(vx)*hw)/T);for(let r=Math.floor((o.y-h+2)/T);r<=Math.floor((o.y-2)/T);r++)if(hard(at(c,r))){o.x=vx>0?c*T-hw-.01:(c+1)*T+hw+.01;o.wall=sg(vx);o.vx=0;break}}
  if(o.g)continue;const y0=o.y;o.y+=vy;const c0=Math.floor((o.x-hw+1)/T),c1=Math.floor((o.x+hw-1)/T);
  if(vy>=0){const r=Math.floor(o.y/T);for(let c=c0;c<=c1;c++){const k=at(c,r);if(hard(k)||k===2&&!drop&&y0<=r*T+.6){o.y=r*T;o.vy=0;o.g=true;o.on=k;break}}}
  else{const r=Math.floor((o.y-h)/T);for(let c=c0;c<=c1;c++)if(hard(at(c,r))){o.y=(r+1)*T+h;o.vy=0;break}if(!o.vy)break}}if(V5.on)V5.plat(o,drop)}
const solidAt=(x,y)=>{const c=at(Math.floor(x/T),Math.floor(y/T));return c===1||c===4||c===5||c===7||c===8};
const wallAt=(p,d)=>{const c=Math.floor((p.x+d*13)/T);return [p.y-14,p.y-44].every(y=>at(c,Math.floor(y/T))===1)};
const inWind=(x,y)=>W5.WIND.some(a=>x>a[0]&&x<a[0]+a[2]&&y>a[1]&&y<a[1]+a[3]);
const puff=(x,y,n,c,v=3,o={})=>{for(let i=0;i<n;i++){const a=R(0,TAU),q=R(.2,1)*v;S.fx.push({k:'d',x,y,vx:Math.cos(a)*q+(o.vx||0),vy:Math.sin(a)*q+(o.vy||0),l:R(14,34)|0,m:34,c:Array.isArray(c)?c[i%c.length]:c,s:R(1.4,3.8)*(o.s||1),g:o.g==null?.14:o.g})}};
const ring=(x,y,c,r=50)=>S.fx.push({k:'ring',x,y,r,l:15,m:15,c,vx:0,vy:0,g:0});
const punch=(n,sh,x=0,y=0)=>{S.stop=Math.max(S.stop,n);S.shake=Math.max(S.shake,sh*(G.save.set.shake===false?0:1));S.cam.kx+=x;S.cam.ky+=y;if(sh>4)buzz(60+n*14,Math.min(1,sh/16),.4)};
const floorY=(x,y,m=9)=>{const c=Math.floor(x/T);for(let r=Math.floor(y/T),n=0;n<m;r++,n++){const k=at(c,r);if(k===1||k===2||k===4)return r*T}return null};
function stain(x,y,r,ink){if(!blood()&&!ink)return;const f=floorY(x,y-6,3);if(f==null)return;S.dec.push({ink,x,y:f,r,k:Math.random(),t:S.t});if(S.dec.length>260)S.dec.shift()}
function gore(x,y,d,n,dir,c){if(!blood())c='#1a1222';for(let i=0;i<n;i++){const m=Math.random(),a=-.2-Math.random()*.8,v=2+m*m*11*d;S.fx.push({k:'gore',x,y,vx:Math.cos(a)*v*dir+R(-1,1),vy:Math.sin(a)*v,l:60,m:60,c:c||'#8a0d20',s:i<n*.2?R(2,4.4):R(.7,1.7),g:.42})}}

