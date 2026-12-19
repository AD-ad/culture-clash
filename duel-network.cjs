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
async function scenario(n,format){
  fixture=null;
  let clients=[await call("create",{id:0,n:"J0"})];
  for(let j=1;j<n;j++)clients.push(await call("join",{id:j,n:"J"+j},clients[0]));
  clients[0]=await call("poll",null,clients[0]);
  for(const [k,v] of [["variant",2],["game",5],["format",format]])clients[0]=await call("config",{k,v},clients[0]);
  clients[0]=await call("start",10,clients[0]);
  clients=await Promise.all(clients.map(r=>call("poll",null,r)));
  await Promise.all(clients.map(r=>call("checkin",null,r)));
  clients=await Promise.all(clients.map(r=>call("poll",null,r)));
  assert(clients.every(r=>r.s.phase==="live"));
  for(let i=0;!fixture&&i<30;i++)await sleep(20);
  assert(fixture);
  const {start,answers}=fixture;
  let seq=Array(n).fill(0), scores=Array(n).fill(0);
  const input=(j,index,answer,extras={})=>call("input",{start,seq:++seq[j],index,answer,...extras},clients[j]);
  const streams=await Promise.all(clients.map(stream));
  try{
    await setClock(start-1);
    let fs=await Promise.all(streams.map(st=>st.wait(f=>f.quiz&&f.ms===-1)));
    assert(fs.every(f=>!f.quiz.prompt&&f.quiz.correct===null));
    assert.equal((await input(0,0,answers[0])).accepted,false);
    for(let i=0;i<6;i++){
      const time=start+i*8000, correct=answers[i], base=scores.slice();
      await setClock(time+1000);
      fs=await Promise.all(streams.map(st=>st.wait(f=>f.quiz?.i===i&&f.ms===i*8000+1000)));
      const wrong=(correct+1)%fs[0].quiz.opts.length;
      assert(fs.every(f=>f.quiz.correct===null&&f.quiz.mine===null&&f.quiz.solution===null));
      assert.equal((await input(0,i,100)).accepted,false);
      assert.equal((await input(0,i+1,correct)).accepted,false);
      if(i===0){assert.deepEqual(await input(0,i,correct,{start:start-1}),{done:true});}
      // Deux réponses au même instant par requêtes concurrentes.
      const first=await Promise.all([input(0,i,correct),input(1,i,i===1?wrong:correct)]);
      assert(first.every(x=>x.accepted));scores[0]+=130;if(i!==1)scores[1]+=130;
      assert.equal((await input(0,i,wrong)).accepted,false);
      fs=await Promise.all(streams.map((st,j)=>st.wait(f=>f.quiz?.i===i&&f.ms===i*8000+1000&&f.quiz.mine===(j===0?correct:j===1?(i===1?wrong:correct):null))));
      for(const f of fs){assert.deepEqual(f.ps.map(p=>p.points),base);assert.equal(f.quiz.correct,null);assert.equal(f.quiz.bonus,null);assert(f.ps.every(p=>!("flag"in p)));}
      // Reconnexion : le jeton retrouve uniquement son propre choix.
      if(i===0){
        const reconnect=await stream(clients[0]);try{const f=await reconnect.wait(f=>f.quiz?.mine===correct);assert.equal(f.quiz.correct,null);}finally{await reconnect.close();}
      }
      if(n>2){
        await setClock(time+3000);
        const mid=await Promise.all(Array.from({length:n-2},(_,k)=>input(k+2,i,correct)));
        assert(mid.every(x=>x.accepted));for(let j=2;j<n;j++)scores[j]+=120;
      }
      await setClock(time+5999);
      fs=await Promise.all(streams.map(st=>st.wait(f=>f.quiz?.i===i&&f.ms===i*8000+5999)));
      assert(fs.every(f=>f.quiz.correct===null&&f.quiz.earned===null));
      await setClock(time+6000);
      assert.equal((await input(0,i,correct)).accepted,false);
      fs=await Promise.all(streams.map(st=>st.wait(f=>f.quiz?.i===i&&f.quiz.correct!==null)));
      fs.forEach((f,j)=>{assert.equal(f.quiz.correct,correct);assert.deepEqual(f.ps.map(p=>p.points),scores);
        assert.equal(f.quiz.earned,j===1&&i===1?0:j<2?130:120);});
      cases++;
    }
    await setClock(start+48000);
    await Promise.all(streams.map(st=>st.wait(f=>f.done)));
    const result=await Promise.all(clients.map(r=>call("poll",null,r)));
    assert(result.every(r=>r.s.phase==="result"));
    result.forEach(r=>assert.deepEqual(r.s.ps,result[0].s.ps));
    const end=await call("next",null,result[0]);
    assert.equal(end.s.phase,"end");
    const guest=await call("poll",null,result[1]);
    await call("rematch",null,guest,true);
    const lobby=await call("rematch",null,end);
    assert.equal(lobby.code,end.code);
    for(const [seat,c] of clients.entries()){
      const again=await call("poll",null,c);
      assert.equal(again.i,seat);assert.equal(again.s.phase,"lobby");
      assert.deepEqual(again.s.ps.map(p=>p.n),end.s.ps.map(p=>p.n));
      assert(again.s.ps.every(p=>p.pts===0&&p.g===4));
    }
    console.log("Revanche vérifiée",n);
    console.log("HTTP NDJSON : "+n+" clients, "+(format===2?"2v2":format===1?"1v1":"chacun pour soi")+" · six manches et résultat synchronisés.");
  }finally{await Promise.all(streams.map(st=>st.close()));}
}
(async()=>{
  try{
    await new Promise((resolve,reject)=>{app.stdout.once("data",resolve);app.once("exit",code=>reject(Error("Serveur arrêté "+code)));});
    await scenario(2,1);await scenario(4,2);await scenario(6,0);
    console.log("HTTP : "+cases+" manches testées, envois concurrents, réponses privées, reconnexion, clôture et scores.");
  }finally{app.kill();}
})().catch(err=>{console.error(err);process.exitCode=1;});
