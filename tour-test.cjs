const fs=require("fs"),assert=require("node:assert/strict"),vm=require("vm"),R=require("./rules.cjs"),A=require("./live.cjs");
const q={racerLabel18:require("./race18.cjs").racerLabel18};vm.createContext(q);
vm.runInContext(fs.readFileSync("tour20.js","utf8").split("let tour20")[0],q);
const pad={axes:[.75,0],buttons:Array.from({length:16},(_,i)=>({pressed:i===7||i===0}))};
assert.equal(q.padMask20(pad,true),25);assert.equal(q.padMask20(null,true),0);
const total=[0,0,0,0];
for(let k=0;k<3;k++){
 const s=R.fresh();s.circuit=k;
 for(let i=0;i<4;i++)R.join(s,{id:i});
 R.step(s,0,"start",10);A.prepare(s,[0,1,2,3],0,0,100);s.round.festival=true;
 const L=A.open(s,0);assert.equal(s.round.track,k);L.keys.fill(1);
 for(let i=1;i<4;i++){s.ps[i].bot=true;s.ps[i].rate=55+i*5}
 A.frame(s,L,s.round.start+45000);A.finish(s,L,s.round.end);
 const rows=q.score20(L.ps,total);assert.equal(rows.length,4);assert.equal(rows[0].award,10);
}
assert(total.every(p=>p>=6&&p<=30));console.log("Coupe 3 circuits, manette et cumul OK",total);
