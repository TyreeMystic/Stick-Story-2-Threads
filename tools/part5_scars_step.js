// ================= how she gets about. nothing here changes where she goes, only what it looks like getting there =================
{
const me=b=>S&&S.p&&S.p.b===b&&SC5.world&&SC5.world()&&!SC5.N.on(),PR=P5Rig.Body.prototype,CP=P5Rig.CLIP;
// hit: folds round it, staggers, gets her feet back
if(CP&&CP.hurt)CP.k_hurt=(()=>{const n=P5Rig.np,K=(...L)=>{let p=n({py:-8,lean:10});return L.map(([f,o,e])=>[f,p=n(o,p),e])};return K([0,{px:-7,py:-5,lean:-26,bend:-20,tw:40,hd:30,aF:96,xF:.9,aB:-84,xB:.9,fx:17,fy:7,tx:22,bx:-9},'l'],[4,{px:-12,py:-10,lean:12,bend:24,hd:-26,aF:62,xF:.5,aB:36,xB:.5,fx:13,fy:0,tx:0,bx:-19,tb:-22,by:2},'o'],[11,{px:-7,py:-12,lean:30,bend:20,hd:-20,aF:56,xF:.46,aB:-12,xB:.8,fx:15,bx:-15},'io'],[22,{px:-1,py:-3,lean:6,bend:8,tw:12,hd:-2,aF:-4,xF:.7,aB:14,fx:9,bx:-6,by:0,tb:0},'io'])})();
const p0=PR.play;PR.play=function(n,f){return p0.call(this,n==='hurt'&&CP.k_hurt&&me(this)?'k_hurt':n,f)};
// turning round. she starts from exactly how she was standing, the other way about, and comes round out of it: arms and legs swing through, shoulders follow. nothing gets squashed
const FLIP=['px','lean','bend','hd','aF','aB','fx','bx','tx','tb','rot'],round9=b=>{const n=b.lp5(b.name)(b.clock+1,b.ph,b),o={};for(const k in n)if(typeof n[k]==='number'&&typeof b.cur[k]==='number')o[k]=(FLIP.includes(k)?-b.cur[k]:b.cur[k])-n[k];b.off=o;b.offT=0;b.blend=9;
 for(const k of ['aF','aB','bend','hd']){const L=b.lag[k];if(L){L.x*=-1;L.v*=-1}}b.cl*=-1;b.cv*=-1;b.armo=-(b.armo||0);b.armv=-(b.armv||0);b.head.x*=-1;b.head.v*=-1;b.sv-=.9};
const u0=PR.update;PR.update=function(x,y,f,o={}){if(!me(this))return u0.call(this,x,y,f,o);const v=S.p.vx||0,run=/run|dash/.test(this.name);
 this.br9=clamp((this.br9||0)+(run?.0022:this.name==='idle'?-.0042:0),0,1);
 if(this.f8!=null&&this.f8!==f&&this.cur&&!CP[this.name])round9(this);this.f8=f;
 // the faster she's going the more of it there is in her clothes. it settles after she does
 this.wd9=lerpn(this.wd9||0,-f*Math.min(9,Math.abs(v))*.075,.12);return u0.call(this,x,y,f,{...o,wind:(o.wind||0)+this.wd9})};
}
