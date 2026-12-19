const assert=require("node:assert/strict"),R=require("./rules.cjs"),A=require("./live.cjs");
for(const w of R.worlds){
 const counts=[0,1,2,3,4,5,18,19,20].map(v=>w.nodes.filter(n=>n.v===v).length);
 assert(Math.min(...counts)>=6&&Math.max(...counts)-Math.min(...counts)<=1)
}
for(let n=0;n<100;n++){
 const s=R.fresh();let bag=[],prev=[];
 for(let i=0;i<45;i++){
 const choices=R.offerThemes(s,0);
 assert.equal(choices.length,2);assert(!choices.some(x=>prev.includes(x)));
 prev=choices;bag.push(...choices)
 }
 for(let i=0;i<90;i+=9)assert.equal(new Set(bag.slice(i,i+9)).size,9)
}
function start(n,format=0){
 const s=R.fresh();for(let i=0;i<n;i++)R.join(s,{id:i});
 R.step(s,0,"start",10);A.prepare(s,s.ps.map(p=>p.id),1,format,100);
 const l=A.open(s,100),tick=ms=>A.frame(s,l,s.round.start+ms);return {s,l,tick}
}
for(let n=2;n<=6;n++)for(const order of [[0,0],[1,0,1],[0,1,1]]){
 const {s,l,tick}=start(n);let ms=0;
 for(let j=0;j<order.length;j++){
  const champ=order[j];
  assert.equal(l.sumo.round,j+1);assert.equal(l.sumo.radius,8);
  if(j===2)assert(l.ps.slice(2).every(p=>p.out>50));
  l.ps.forEach((p,i)=>{if(i!==champ)p.x=10});
  tick(ms+=20);assert.equal(l.sumo.winner,champ);
  if(j+1!==order.length){assert(!l.done18);tick(ms+=2040)}
 }
 assert(l.done18);assert.equal(l.ps[order.at(-1)].points,2);
 A.finish(s,l,s.round.start+ms);assert.equal(s.phase,'result')
}
for(const [n,format] of [[2,1],[4,2],[6,0],[6,3]]){
 const {s,l,tick}=start(n,format);const initial=tick(0).sumo.radius;
 assert(tick(7000).sumo.radius<initial);tick(47000);
 assert(l.done18);assert.equal(Math.max(...l.ps.map(p=>p.points)),2);
 assert(l.sumo.round<=3);
}
console.log("Atlas · 4 plateaux équilibrés, 4 500 paires, 19 matches sumo dont équipes, éliminations, 2–0, 2–1 et limite de temps");
