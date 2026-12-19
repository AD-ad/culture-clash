const assert=require('node:assert/strict'),R=require('./rules.cjs'),A=require('./live.cjs');
const s=R.fresh();R.join(s,{id:0});R.join(s,{id:1});R.step(s,0,'start',10);
assert.deepEqual(s.ps.map(p=>p.g),[4,4]);s.ps.forEach(p=>p.g=6); // isolate toll and pilot scenario
for(const x of [0,7,1.2,'3'])assert.throws(()=>R.step(s,0,'roll',x));
R.step(s,0,'roll',6);assert.equal(s.d,6);assert.equal(s.phase,'fork');assert.equal(s.ps[0].g,3);
R.step(s,0,'capture');assert.equal(s.ps[0].g,1);
assert.throws(()=>R.step(s,0,'capture'));
s.phase='board';s.turn=1;R.step(s,1,'roll',6);
assert.equal(s.ps[1].g,1);assert.equal(s.ps[0].g,3);
assert.throws(()=>R.step(s,1,'capture'));
s.turn=0;s.ps[0].g=20;
for(const pos of [2,3,4]){s.ps[0].pos=pos;R.step(s,0,'capture')}
assert.equal(s.ps[0].pts,120);
s.phase='board';s.turn=4;s.ps[0].pos=0;
R.step(s,0,'roll',2);assert.equal(s.phase,'pick');
for(const game of [0,3]){
 A.prepare(s,[0,1],game,1,100);const L=A.open(s,100),p=L.ps[0],start=s.round.start;
 if(game===0){
 Object.assign(p,{prog:25,side:2.4,vel:10});A.frame(s,L,start+30);assert.equal(p.chain,1);
 Object.assign(p,{prog:75,side:require('./live.cjs').padAt?.(1)??-2.4});A.frame(s,L,start+80);assert.equal(p.chain,2);
 }else{
 A.command(s,L,0,{keys:24},start);A.frame(s,L,start+50);assert(p.inv>.2);
 }
}
console.log("Orbite • dé piloté, captures, péages, constellation, tempête, turbo et esquive validés");
