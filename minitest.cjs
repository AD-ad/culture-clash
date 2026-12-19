const assert = require("node:assert/strict");
const R = require("./rules.cjs");
const A = require("./live.cjs");

function duel(game) {
  const s = R.fresh();
  s.variant = 2;
  for (let id = 0; id < 2; id++) R.join(s, { id });
  A.prepare(s, [0, 1], game, 1, 100);
  const L = A.open(s, 100), start = s.round.start;
  const frame = ms => A.frame(s, L, start + ms);
  const command = (x, ms = 0, id = 0) => A.command(s, L, id, x, start + ms);
  assert.equal(frame(-3000).ms, -3000);
  return { s, L, frame, command, p: L.ps[0], q: L.ps[1] };
}
{
  const { p, command, frame } = duel(0);
  command({keys:1},1000);
  assert.equal(p.prog, 0);
  Object.assign(p,{prog:25,side:2.4,vel:10});
  frame(1020);
  assert(p.boost > 1 && p.vel > 16);
  frame(5000);
  assert(p.points > 25);
}
for (const game of [1,7]) {
  const { p, q, frame, command } = duel(game);
  Object.assign(p,{x:0,y:0});
  Object.assign(q,{x:1,y:0});
  command({keys:24});
  frame(20);
  assert(q.vx > 12);
  if (game===7) assert.equal(p.points,10);
  q.x = 9;
  frame(40);
  assert.equal(q.falls,1);
}
{
  const { p, L, frame } = duel(2);
  Object.assign(L.ball,{x:9.99,y:2.1,vx:4});
  frame(20);
  assert.equal(p.points,0);
  Object.assign(L.ball,{x:9.99,y:1.6,vx:4});
  frame(40);
  assert.equal(p.points,1);
  assert.equal(L.ball.x,0);
}
{
  const { p, frame } = duel(3);
  Object.assign(p, frame(0).obs[0]);
  frame(100);
  assert.equal(p.hits,1);
}
{
  const { p, frame, command } = duel(4);
  command({keys:1});
  frame(1100);
  assert(p.prog<1);
  command({keys:17},1900);
  frame(2400);
  assert(p.prog>9);
}
{
  const { p, q, frame, command, L } = duel(5);
  assert.equal(frame(0).quiz.correct,null);
  const answer=L.q[0].opts.indexOf(L.q[0].right);
  command({answer,index:0},120);
  command({answer,index:0},130,1);
  assert.equal(p.points,130);
  assert.equal(q.points,130);
  assert.equal(frame(200).quiz.correct,null);
  assert.equal(frame(6000).quiz.correct,answer);
}
{
  const { p, command, frame } = duel(6);
  const click={...frame(950).target,at:.95};
  command(click,1080);
  command(click,1100);
  assert.equal(p.points,20);
  command(click,20000);
  assert.equal(p.points,20);
}
{
  const {s,L}=duel(6);
  A.finish(s,L,s.round.end);
  assert.match(s.log,/Égalité/);
  assert.equal(s.ps[0].pts,s.ps[1].pts);
}
console.log("8 épreuves réseau contrôlées et égalité vérifiée");
for(let game=8;game<16;game++){
  const {p,q,L,frame,command}=duel(game);
  assert.equal(frame(-1500).quiz.opts.length,0);
  const a=L.q[0].opts.indexOf(L.q[0].right),b=(a+1)%L.q[0].opts.length;
  command({answer:b,index:0},120);
  command({answer:a,index:0},121);
  command({answer:a,index:0},122,1);
  const publicFrame=frame(125);
  assert.deepEqual(publicFrame.ps.map(p=>p.points),[0,0]);
  assert(!("flag" in publicFrame.ps[0]));
  assert.equal(A.forSeat(publicFrame,L,0).quiz.mine,b);
  assert.equal(A.forSeat(publicFrame,L,1).quiz.mine,a);
  assert.equal(A.forSeat(publicFrame,L,2).quiz.mine,null);
  assert.equal(p.points,0);assert.equal(q.points,130);
  assert.equal(frame(6001).quiz.correct,a);
  command({answer:a,index:0},8010);
  assert.equal(frame(8020).quiz.i,1);
  assert.equal(p.points,0);
}
console.log("8 thèmes • choix privés, double clic, retard, spectateur et correction");
