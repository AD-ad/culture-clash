"use strict";
const assert=require("node:assert/strict"), {spawn}=require("node:child_process");
const port=35000+Math.floor(Math.random()*2000), base="http://127.0.0.1:"+port;
const app=spawn(process.execPath,["-e",`
let clock=Date.now();Date.now=()=>clock;
const A=require("./live.cjs"), original=A.open;
A.open=(s,now)=>{const L=original(s,now);process.send({kind:"answers",start:s.round.start,answers:L.q.map(q=>q.opts.indexOf(q.right))});return L;};
process.on("message",m=>{clock=m.now;process.send({kind:"clock",now:clock});});
const server=require("./server.cjs");
if(server.listen)server.listen(+process.env.PORT,"127.0.0.1",()=>console.log("ready"));
`],{env:{...process.env,PORT:String(port)},stdio:["ignore","pipe","inherit","ipc"]});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fixture;
app.on("message",m=>{if(m.kind==="answers")fixture=m;});
async function setClock(now){
  await new Promise(resolve=>{const cb=m=>{if(m.kind==="clock"&&m.now===now){app.off("message",cb);resolve();}};app.on("message",cb);app.send({now});});
}
async function call(a,x,r,err=false){
  const res=await fetch(base+"/api/room",{method:"POST",body:JSON.stringify({a,x,token:r?.token,code:r?.code,v:r?.s?.v}),signal:AbortSignal.timeout(5000)});
  const b=await res.json();assert.equal(!res.ok,err,a+": "+b.error);return b;
}
async function stream(r){
  const abort=new AbortController();
  const res=await fetch(base+"/stream",{method:"POST",body:JSON.stringify({code:r.code,token:r.token}),signal:abort.signal});
  assert.equal(res.status,200);
  let frame, buffer="", failure;
  const reader=res.body.getReader(), decoder=new TextDecoder();
  const loop=(async()=>{try{for(;;){const {value,done}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});let i;
    while((i=buffer.indexOf("\n"))>=0){frame=JSON.parse(buffer.slice(0,i));buffer=buffer.slice(i+1);}
  }}catch(e){if(!abort.signal.aborted)failure=e;}})();
  return {async wait(test){for(let i=0;i<150;i++){if(failure)throw failure;if(frame&&test(frame))return frame;await sleep(20);}throw Error("Flux absent: "+JSON.stringify(frame));},close(){abort.abort();return loop;}};
}
let cases=0;
(async()=>{
try{
await new Promise(resolve=>app.stdout.once('data',resolve));
for(let track=0;track<3;track++){
let seats=[await call('create',{id:0,n:'A'})];
for(let i=1;i<6;i++)seats.push(await call('join',{id:i,n:'A'+i},seats[0]));
let host=await call('poll',null,seats[0]);
for(let [k,v] of [['variant',2],['game',0],['circuit',track]])host=await call('config',{k,v},host);
await call('start',10,host);
const poll=()=>Promise.all(seats.map(s=>call('poll',null,s)));
seats=await poll();await Promise.all(seats.map(s=>call('checkin',null,s)));seats=await poll();
const {start,end}=seats[0].s.round;
assert.equal(seats[0].s.round.track,track);
let streams=await Promise.all(seats.map(stream));
try{
await setClock(start+50);
await Promise.all(seats.map(s=>call('input',{keys:1,start,seq:1},s)));
await setClock(start+400);
await Promise.all(streams.map(st=>st.wait(f=>f.ps?.length===6)));
await streams[4].close();
const back=await call('poll',null,seats[4]);assert.equal(back.i,4);
streams[4]=await stream(back);await streams[4].wait(f=>f.ps?.length===6);
await setClock(end+1);
await Promise.all(streams.map(st=>st.wait(f=>f.done)));
let rows=await poll();for(let r of rows){assert.equal(r.s.phase,'result');assert.deepEqual(r.s.ps,rows[0].s.ps)}
console.log("Kart HTTP",track,"6 flux, reconnexion et scores identiques à expiration");
}finally{await Promise.all(streams.map(st=>st.close()))}
}
}finally{app.kill()}
})().catch(e=>{console.error(e);process.exitCode=1})
