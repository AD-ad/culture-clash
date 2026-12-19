const assert=require('node:assert/strict'),P=require('node:path');
const R=require(P.resolve(process.argv[2]||'rules.cjs'));
const seed=20261218;let a=seed;Math.random=()=>((a=Math.imul(a,1664525)+1013904223>>>0)/4294967296);
function session(hero=0){const s=R.fresh();R.join(s,{id:hero});R.join(s,{id:hero===1?2:1});R.step(s,0,'start',10,0);s.behind=[];s.cat=0;return s}
let s=session(),p=s.ps[0];
assert.equal(p.g,4);assert.equal(R.ECONOMY19.wallet,20);
R.reward(s,0,'quiz',p,false);assert.equal(p.g,4);
p.g=0;R.reward(s,0,'quiz',p,false);assert.equal(p.g,1);
R.reward(s,0,'quiz',p,true);assert.equal(p.g,3);
R.reward(s,0,'quiz',p,false,true);assert.equal(p.g,4);
p.g=19;assert.equal(R.creditGold19(p,8),1);assert.equal(p.g,20);assert.equal(R.creditGold19(p,1),0);
s=session(12);p=s.ps[0];R.reward(s,0,'quiz',p,true);assert.equal(p.g,7);
p.g=10;R.reward(s,0,'quiz',p,true);assert.equal(p.g,12);
s=session();p=s.ps[1];p.g=0;R.reward(s,0,'duel',p,true);assert.equal(p.g,1);
R.reward(s,0,'duel',p,false);assert.equal(p.g,1);
for(let id=0;id<20;id++){
 s=session(id);p=s.ps[0];
 for(const item of [3,12,15,17,24,26,33,35]){
   if(item<5&&Math.floor(id/4)!==item)continue;
   p.g=20;p.pts=1000;p.bestScore=1000;s.item=null;s.phase='board';
   const order=R.offer(s,p,item);if(!order.allowed)continue;
   R.step(s,0,'buy',item,0);const pre=p.g;
   R.reward(s,0,'quiz',p,true);assert(p.g-pre<=4,'un achat ne doit pas créer plus de 4 or sur une victoire');
   assert(p.g<=20);
 }
}
if(R.gearSlot19){
 for(let k=13;k<40;k++){
  assert.equal(R.costs[k],4);assert.equal(R.recipe12(k),null);assert.equal(R.offer(session(),session().ps[0],k).goal,0);
  assert.equal(R.outfit([k],k).length,1);
  const a=13+(k-13+9)%27;assert.deepEqual(R.outfit([k],a),[a]); // different family, same visual slot
  assert.notEqual(R.effectKind19(k),R.effectKind19(a)); // equal price, alternative effect
 }
 // True V18 final payouts via live engine, 1st +2, 2nd +1, others +0 (ties share place).
 const L=require(P.join(P.dirname(P.resolve(process.argv[2]||'rules.cjs')),'live.cjs'));
 const s=R.fresh();for(let i=0;i<4;i++)R.join(s,{id:i});
 R.step(s,0,'start',10,0);s.round={festival:true,game:18,ids:[0,1,2,3],format:0,teams:[0,1,2,3],ready:[0,1,2,3]};
 s.phase='lineup';s.pause=100;let live=L.open(s,100);
 // settle at start; there is no gameplay in this deliberate payout unit test
 live.ps.forEach((p,i)=>p.points=100-i*10);
 L.finish(s,live,s.round.start);
 // Some live engines initialize score at first frame, so check exact payouts only if ordered score retained.
 assert.deepEqual(s.ps.map(p=>p.g),[6,5,4,4]);
}
console.log('Economy seed',seed,': start, aid, cap, victory, duel, characters, items, sidegrades valid');
