const assert=require("node:assert/strict"),R=require("./rules.cjs");
for(let map=0;map<4;map++)for(let n=2;n<=6;n++){
 const s=R.fresh();s.map=map;for(let j=0;j<n;j++)R.join(s,{id:j,n:"H"+j});
 R.step(s,0,"start",20);
 const roll=(o,i)=>R.step(o,i,"roll","surge17");
 assert.throws(()=>roll(s,0));
 for(let i=0;i<n;i++)for(let j=0;j<12;j++){
  const a=structuredClone(s),p=a.ps[i];
  a.turn=n+i;
  assert.equal(R.surge17(a),true);
  assert.throws(()=>roll({...a,item:0},i));
  assert.throws(()=>roll({...a,variant:4},i));
  if(R.festivals17[map][2]){let b=structuredClone(a);b.ps[i].g=0;assert.throws(()=>roll(b,i))}
  roll(a,i);assert.equal(a.journey17,map);
  assert.ok(a.d>0&&a.d<7);assert.ok(a.event.includes(R.festivals17[map][0]));
  if(!map)assert.equal(a.path.length,Math.min(6,a.d+2));
  if(map===1&&a.d>=4)assert.ok(p.pts>=50);
  if(map===2){while(a.phase==="fork")R.step(a,i,"lane",0);assert.equal(a.phase,"choose");assert.ok(p.pts>=20)}
  if(map===3)assert.ok(a.d<=3);
 }
}
console.log("4 événements de 2 à 6 joueurs · 960 lancers, restrictions et embranchements validés");
