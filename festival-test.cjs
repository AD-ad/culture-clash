const assert=require("node:assert/strict"),R=require("./rules.cjs"),A=require("./live.cjs");
const all=[...R.deck.flat(),...R.underground];
assert.equal(new Set(all.map(x=>x.split("|")[0])).size,all.length);
for(const line of all){const parts=line.split("|");assert(parts.length===5&&parts.every(x=>x.trim().length>0)&&new Set(parts).size===5)}
console.log(all.length,"énoncés distincts et quatre choix par question");
for(let n=2;n<=6;n++){
 const s=R.fresh();for(let i=0;i<n;i++)R.join(s,{id:i});
 R.step(s,0,"start",40,100);
 let now=100;
 for(const game of [...require("./mechanics15.cjs").cycle15,18]){
  for(let turn=0;turn<n;turn++){
   s.phase="result";R.step(s,0,"next",null,++now);
   if(turn<n-1)assert.equal(s.phase,"board");
  }
  assert.equal(s.phase,"lineup");assert.equal(s.round.game,game);assert.equal(s.round.ids.length,n);
  const old=s.turn,pts=s.ps.map(p=>p.pts),end=s.end,L=A.open(s,now);
  now=s.round.start;
  for(let j=0;j<n;j++)A.command(s,L,j,{keys:1<<(j%4)},now);
  A.frame(s,L,now+300);if(game===0){assert(L.ps[0].prog>0);assert(L.ps[1].vx<0)}else if(![22,23,24].includes(game))assert(L.ps.every(u=>Math.hypot(u.vx,u.vy)>0));
  now=s.round.end;A.finish(s,L,now);
  assert(s.ps.every((u,j)=>u.pts>pts[j]));assert.equal(s.phase,"result");
  assert(s.end>end);R.step(s,0,"next",null,now);assert.equal(s.turn,old+1);assert.equal(s.phase,"board");
 }
 s.turn=n-1;s.end=now;s.phase="result";R.step(s,0,"next",null,now);
 const l=A.open(s,now);A.finish(s,l,s.round.end);R.step(s,0,"next",null,s.round.end+1);
 assert.equal(s.phase,"end");
}
console.log("Finales pour 2 à 6 joueurs, rotation, chrono, scores et fin de partie validés");
