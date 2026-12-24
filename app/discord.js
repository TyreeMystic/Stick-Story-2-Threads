// Discord desktop IPC. No account credentials, network service or native dependencies.
const net = require('node:net');
const applicationId = process.env.STICK2_DISCORD_ID || '1585488045921280197';
function presence(id = applicationId, onJoin) {
  const configured = /^\d{17,20}$/.test(id);
  let socket, timer, ready = false, activity, last = '', sent = 0, nonce = 0;
  const partyId = require('node:crypto').randomUUID();
  const start = Math.floor(Date.now()/1000);
  function send(op, data) {
    const body = Buffer.from(JSON.stringify(data)), header = Buffer.alloc(8);
    header.writeUInt32LE(op);
    header.writeUInt32LE(body.length,4);
    socket.write(Buffer.concat([header,body]));
  }
  function flush() {
    if (!ready || !activity || timer || JSON.stringify(activity) === last) return;
    const wait = sent + 15000 - Date.now();
    if (wait > 0) {
      timer = setTimeout(()=>{timer=null;flush()},wait);
      return;
    }
    last = JSON.stringify(activity);
    sent = Date.now();
    send(1,{cmd:'SET_ACTIVITY',args:{pid:process.pid,activity},nonce:String(++nonce)});
  }
  function connect(index=0) {
    if (!activity || socket) return;
    const s = socket = net.createConnection('\\\\?\\pipe\\discord-ipc-'+index);
    let buf = Buffer.alloc(0), connected = false;
    s.setTimeout(5000,()=>s.destroy());
    s.on('error',()=>s.destroy());
    s.once('connect',()=>{if(s===socket) send(0,{v:1,client_id:id})});
    s.on('data',chunk=>{
      if(s!==socket)return;
      buf=Buffer.concat([buf,chunk]);
      while(buf.length>=8){
        const op=buf.readUInt32LE(), len=buf.readUInt32LE(4);
        if(len>1048576)return s.destroy();
        if(buf.length<8+len)return;
        let msg;
        try{msg=JSON.parse(buf.subarray(8,8+len).toString())}catch{return s.destroy()}
        buf=buf.subarray(8+len);
        if(op===1&&msg?.evt==='ERROR'&&msg.nonce==='join')continue; // no Join button then, but the rest still works
        if(op===2 || msg?.evt==='ERROR')return s.destroy();
        if(op===1&&msg?.cmd==='DISPATCH'&&msg.evt==='ACTIVITY_JOIN'){
          const m=/^ss2-([A-Z]{5})$/.exec(msg.data?.secret);if(m&&onJoin)onJoin(m[1]);continue;
        }
        if(op===3)send(4,msg);
        if(op===1 && msg?.evt==='READY'){
          connected=ready=true;s.setTimeout(0);if(onJoin)send(1,{cmd:'SUBSCRIBE',args:{},evt:'ACTIVITY_JOIN',nonce:'join'});flush();
        }
      }
    });
    s.on('close',()=>{
      if(s!==socket)return;
      clearTimeout(timer);timer=null;socket=null;ready=false;last='';
      if(!activity)return;
      if(!connected && index<9)connect(index+1);
      else timer=setTimeout(()=>{timer=null;connect()},30000);
    });
  }
  function clear(){
    activity=null;clearTimeout(timer);timer=null;
    if(ready)send(1,{cmd:'SET_ACTIVITY',args:{pid:process.pid,activity:null},nonce:String(++nonce)});
    const s=socket;socket=null;ready=false;last='';
    if(s){s.end();s.setTimeout(1000,()=>s.destroy())}
  }
  function update(value){
    if(!configured || !value)return clear();
    if(![value.details,value.state].every(x=>typeof x==='string'&&x.length>=2&&Buffer.byteLength(x)<=128))return;
    activity={details:value.details,state:value.state,timestamps:{start}};
    const p=value.party;
    if(Array.isArray(p)&&p.length===2&&p.every(Number.isInteger)&&p[0]>0&&p[0]<=p[1]&&p[1]<=8)activity.party={id:partyId,size:[p[0],p[1]]};
    // the Join button. everybody in one room needs the same party id, and it must not be the code itself
    if(activity.party&&onJoin&&/^[A-Z]{5}$/.test(value.join)){
      activity.party.id=require('node:crypto').createHash('sha256').update('ss2 '+value.join).digest('hex').slice(0,32);
      activity.secrets={join:'ss2-'+value.join};activity.instance=true;
    }
    if(!socket&&!timer)connect();
    flush();
  }
  return {configured,update,clear};
}
module.exports=presence;
