// Run with node tools/test_discord.cjs. No connection to a real Discord profile.
const assert=require('node:assert/strict');
const net=require('node:net'),{EventEmitter}=require('node:events');
const create=require('../app/discord');
const client=new EventEmitter(),frames=[],got=[];
client.setTimeout=()=>{};
client.end=()=>client.emit('close');
client.write=b=>{
 assert.equal(b.readUInt32LE(4),b.length-8);
 frames.push([b.readUInt32LE(),JSON.parse(b.subarray(8).toString())]);
};
const original=net.createConnection;
net.createConnection=()=>client;
try{
 const rpc=create('1585488045921280197',c=>got.push(c));
 const status={details:'Chapter 3: The Laughing One',state:'Fighting Vey',party:[2,8],join:'QWERT'};
 rpc.update(status);
 client.emit('connect');
 assert.deepEqual(frames.shift(),[0,{v:1,client_id:'1585488045921280197'}]);
 assert.equal(create().configured,true);
 const ready=Buffer.from('{"evt":"READY"}'),header=Buffer.alloc(8);
 header.writeUInt32LE(1);header.writeUInt32LE(ready.length,4);
 client.emit('data',header.subarray(0,5));
 client.emit('data',Buffer.concat([header.subarray(5),ready]));
 assert.equal(frames.shift()[1].evt,'ACTIVITY_JOIN');
 const [op,msg]=frames.shift();
 assert.equal(op,1);
 assert.equal(msg.cmd,'SET_ACTIVITY');
 assert.equal(msg.args.activity.details,status.details);
 assert.equal(msg.args.activity.state,status.state);
 const say=o=>{const b=Buffer.from(JSON.stringify(o)),h=Buffer.alloc(8);h.writeUInt32LE(1);h.writeUInt32LE(b.length,4);client.emit('data',Buffer.concat([h,b]))};
 assert.deepEqual(msg.args.activity.party.size,[2,8]);
 assert.equal(msg.args.activity.secrets.join,'ss2-QWERT');assert.ok(!msg.args.activity.party.id.includes('QWERT'));
 say({cmd:'DISPATCH',evt:'ACTIVITY_JOIN',data:{secret:'ss2-ABCDE'}});say({cmd:'DISPATCH',evt:'ACTIVITY_JOIN',data:{secret:'<b>nope'}});
 assert.deepEqual(got,['ABCDE']);
 rpc.update(status);
 rpc.update({...status,state:'Paused'});
 assert.equal(frames.length,0);
 rpc.clear();
 assert.equal(frames.shift()[1].args.activity,null);
 console.log('Handshake, activity, joining, throttling and clearing passed');
}finally{net.createConnection=original}
