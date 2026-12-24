// ================= the last winter: the fight =================
function nellTick(e){e.t++;if(e.hit)e.hit--;e.f=S.p.x>e.x?1:-1}
function nellHit(e,d,kx,kind){if(e.m!=='idle'&&e.m!=='rec')return;e.hp-=d;e.hit=6}
const nellCam=()=>null;
