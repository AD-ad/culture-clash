const assert=require('node:assert/strict'),R=require('./rules.cjs'),A=require('./live.cjs');
let count=0;
for(const n of [2,6])for(const game of R.gameList.keys())for(const k of game===0?[0,1,2]:[0]){
const s=R.fresh();s.variant=2;s.circuit=k;
for(let id=0;id<n;id++)R.join(s,{id});
A.prepare(s,s.ps.map((_,i)=>i),game,0,100);
const l=A.open(s,100),r=s.round;
for(let now=r.start;now<r.end;now+=100){
if(game===0)for(let i=0;i<n;i++)A.command(s,l,i,{keys:i===n-1?0:1,seq:now,start:r.start},now);
A.frame(s,l,now);
}
A.frame(s,l,r.end);A.finish(s,l,r.end);
assert.equal(s.phase,'result');assert(s.ps.every(p=>Number.isFinite(p.pts)&&p.g>=0&&p.g<=20));
count++;
}
console.log(count,'sessions moteur, 26 entrées du catalogue, 2 et 6 sièges, 3 circuits');
