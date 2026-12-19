const assert = require("node:assert/strict");
const R = require("./rules.cjs"),
  A = require("./live.cjs");
const { fresh, join, step, botDelay } = R;
assert.equal(R.items.length, 42);
assert.equal(R.heroes.length, 20);
let kinds = new Set(),
  chars = new Set(),
  answers = 0;
for (let n = 0; n < 100; n++) {
  let s = fresh(),
    t = 100;
  for (let j = 0; j < 2 + (n % 5); j++) step(s, 0, "botAdd", (j + n) % 4, t);
  s.ps.forEach((p) => chars.add(p.id));
  step(s, 0, "map", n % 4, t);
  step(s, 0, "config", { k: "variant", v: [0, 1, 3, 4][n % 4] }, t);
  step(s, 0, "start", 10, t);
  for (let k = 0; k < 2500 && s.phase !== "end"; k++) {
    if (s.phase === "quiz") {
      assert(s.quiz.opts.includes(s.quiz.right));
      answers++;
    }
    if (s.phase === "duel") kinds.add(s.kind);
    t += botDelay(s);
    step(s, 0, "auto", null, t);
    for (let p of s.ps) {
      assert(Number.isFinite(p.pts) && p.pts >= 0 && p.g >= 0);
      assert(R.worlds[s.map].nodes[p.pos]);
    }
  }
  assert.equal(s.phase, "end");
}
console.log(
  "100 parties locales simulées",
  chars.size,
  "héros",
  kinds.size,
  "duels",
  answers,
  "quiz",
);
for (let id = 0; id < 42; id++) {
  let s = fresh();
  join(s, { id: id < 5 ? id * 4 : 0 });
  join(s, { id: 1 });
  step(s, 0, "start", 10);
  let p = s.ps[0];
  p.g = 30;
  s.ps[1].pts = 100;
  p.pts = 5000;
  step(s, 0, "buy", id);
  assert.deepEqual(p.look, [id]);
  assert.throws(() => step(s, 0, "buy", id));
  step(s, 0, "roll");
  assert(s.d >= 1 && s.d <= 6);
  assert(s.path.length);
  assert.equal(s.path.at(-1), p.pos);
}
console.log("42 achats et lancers contrôlés");
for (let g = 0; g < 26; g++)
  for (let f = 0; f < 4; f++) {
    let s = fresh();
    s.variant = 2;
    s.v = 1;
    for (let i = 0; i < [6, 2, 4, 5][f]; i++) step(s, 0, "botAdd", i % 4, 0);
    step(s, 0, "start", 10, 0);
    A.prepare(
      s,
      s.ps.map((p, j) => j),
      g,
      f,
      100,
    );
    let l = A.open(s, 100);
    for (let t = s.round.start; t <= s.round.end; t += 100) {
      let d = A.frame(s, l, t);
      assert(!d.quiz?.right);
      for (let p of d.ps)
        assert(
          Number.isFinite(p.points) && p.points >= 0 && (d.quiz ? !("flag" in p) : Number.isFinite(p.x)),
        );
    }
    A.finish(s, l, s.round.end);
    assert.equal(s.phase, "result");
    assert(s.ps.some((p) => p.pts > 0));
  }
console.log("104 combinaisons arcade / format simulées");
{
  const s = fresh();
  for (let id = 0; id < 3; id++) join(s, { id });
  step(s, 0, "config", { k: "variant", v: 4 });
  step(s, 0, "start", 10, 100);
  for (let n = 0; n < 6; n++) {
    assert.equal(s.bar.kind, n % 3);
    let k = n % 3 === 2 ? s.bar.opts.indexOf(s.bar.right) : 0;
    assert(k >= 0);
    let drops = s.ps[2].drops;
    step(s, 2, "secret", { n, k: -1, b: 1 }, 200);
    step(s, 0, "secret", { n, k, b: 0 }, 201);
    step(s, 1, "secret", { n, k: n % 3 === 1 ? 2 : k, b: 0 }, 202);
    assert.equal(s.ps[2].drops, drops);
    assert(s.bar.rows[0].win);
    step(s, 0, "backBoard", null, 300);
    for (let j = 0; j < 3; j++) {
      s.phase = "result";
      step(s, 0, "next", null, 350);
      if(j===2){ assert(s.round.festival); const l=A.open(s,350); A.finish(s,l,s.round.end);step(s,0,"next",null,s.since+1); }
    }
  }
  step(s, 0, "secret", { n: 6, k: 1, b: 1 }, 400);
  const saved = JSON.stringify(s.ps);
  step(s, 0, "closeBar", null, s.since+46000);
  assert(s.bar.cancel);
  assert.equal(JSON.stringify(s.ps), saved);
}
{
  const s = fresh();
  for (let id = 0; id < 3; id++) join(s, { id });
  const [a, b, c] = s.ps;
  const hit = (k, j) => step(s, s.turn % 3, "zinc", { k, j });
  function turn(i) {
    s.turn = i;
    s.phase = "board";
    delete s.shot;
    s.ps[i].g = 10;
  }
  turn(0);
  assert.throws(() => hit(0, 1));
  s.variant = 4;
  c.pos = 1;
  assert.throws(() => hit(1, 2));
  assert.throws(() => hit(0, 0));
  hit(1, 1);
  assert.equal(a.g, 7);
  assert.equal(b.taken, 3);
  assert.throws(() => hit(0, 2));
  turn(1);
  hit(4);
  turn(0);
  hit(3);
  assert.equal(a.taken, 1);
  assert.equal(b.sent, 1);
  assert.equal(c.taken, 1);
  turn(1);
  hit(5, 2);
  assert(b.fizz);
  s.phase = "brief";
  s.test = "quiz";
  s.cat = 0;
  const t = 100;
  step(s, 1, "ready", null, t);
  assert(!b.fizz);
  const boosted = s.until;
  s.phase = "brief";
  step(s, 1, "ready", null, t);
  assert.equal(boosted - s.until, 6000);
  turn(0);
  a.pos = R.worlds[s.map].nodes[0].ways[0];
  hit(2);
  turn(1);
  step(s, 1, "roll");
  assert.equal(b.taken, 6);
  assert.equal(a.trap, undefined);
  console.log(
    "Zinc · proximité, cumul, refus, renvoi, piège, tournée et boost validés",
  );
}
{
  const s = fresh();
  join(s, { id: 0 });
  join(s, { id: 2 });
  step(s, 0, "start", 10);
  for (const bank of [...R.deck, R.underground]) {
    const qs = new Set();
    for (const _ of bank) {
      const q = R.question12(s, bank);
      assert(!qs.has(q));
      qs.add(q);
      assert.equal(new Set(q.split("|")).size, 5);
    }
  }
  console.log(
    "Questions sans répétition par paquet",
    R.deck.flat().length,
    R.underground.length,
  );
}
{
  let cases = 0;
  for (const [map, w] of R.worlds.entries()) {
    for (const [pos, target] of w.edges) {
      const c = w.nodes[target].v;
      if (c > 5 || w.nodes[pos].ways[0] !== target) continue;
      const s = fresh();
      join(s, { id: 0 });
      join(s, { id: 1 });
      s.map = map;
      step(s, 0, "start", 10);
      s.phase = "fork";
      s.left = 1;
      s.ps[0].pos = pos;
      step(s, 0, "lane", 0);
      assert.equal(s.cat, c);
      cases++;
      step(s, 0, "ready");
      assert(R.deck[c].some((q) => s.quiz.q.startsWith(q.split("|")[0])));
    }
  }
  console.log("Destinations de quiz vérifiées", cases);
}
for (const id of [9, 21, 30, 39]) {
  const s = fresh();
  s.map = 0; // Aucun gain mystère avant le premier carrefour.
  join(s, { id: 0 });
  join(s, { id: 1 });
  step(s, 0, "start", 10);
  let p = s.ps[0];
  p.g = 20;
  p.bestScore = 300;
  step(s, 0, "buy", id);
  step(s, 0, "roll");
  const expected = id === 9 ? s.d * 5 : 12;
  assert.equal(p.pts, expected);
  R.reward(s, 0, "quiz", p, true);
  assert.equal(p.pts, expected + 100);
}
{
  const s = fresh();
  join(s, { id: 0 });
  join(s, { id: 1 });
  step(s, 0, "start", 10);
  const p = s.ps[0];
  p.g = 100;
  assert.throws(() => step(s, 0, "buy", 5));
  p.pts = 5000;
  p.g = 9;
  assert.throws(() => step(s, 0, "buy", 5));
  p.g = 10;
  step(s, 0, "buy", 5);
  assert.equal(p.g, 0);
  p.g = 100;
  s.item = null;
  assert.throws(() => step(s, 0, "buy", 5));
}
console.log("Dé de poche, 3 auras et seuil légendaire vérifiés");
for (const [k, goal, price] of [
  [13, 100, 4],
  [22, 100, 4],
  [31, 100, 4],
  [5, 300, 10],
]) {
  const s = fresh();
  join(s, { id: 0 });
  join(s, { id: 1 });
  step(s, 0, "start", 10);
  const p = s.ps[0];
  p.pts = goal - 1;
  p.g = price;
  assert.throws(() => step(s, 0, "buy", k));
  p.pts = goal;
  p.g--;
  assert.throws(() => step(s, 0, "buy", k));
  p.g++;
  step(s, 0, "buy", k);
  assert.equal(p.g, 0);
  assert.equal(p.pts, goal);
}
assert.deepEqual(R.outfit([17, 6], 0), [6, 0]);
assert.deepEqual(R.outfit([0, 6], 17), [6, 17]);
for (const [map, w] of R.worlds.entries()) {
  const nodes = w.nodes;
  assert.equal(nodes.filter((n) => n.v >= 12 && n.v !== 16).length, 3);
  for (const [i, j] of w.edges)
    assert(Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) < 1.9);
  for (const dest of [7, 0]) {
    const s = fresh();
    join(s, { id: 0 });
    join(s, { id: 1 });
    s.map = map;
    step(s, 0, "start", 10);
    const p = s.ps[0];
    p.pos = w.edges.find(([i, j]) => j === dest)[0];
    s.phase = "fork";
    s.left = 2;
    step(s, 0, "lane", 0);
    assert.deepEqual(s.path, [dest, nodes[dest].ways[0]]);
    assert.equal(p.pos, s.path.at(-1));
    assert.equal(p.laps || 0, dest === 0 ? 1 : 0);
    if (!dest) assert(p.pts >= 45);
  }
}
for (const k of [40, 41]) {
  const s = fresh();
  for (let id = 0; id < 3; id++) join(s, { id });
  step(s, 0, "start", 10);
  const [p, r, l] = s.ps;
  p.pts = 500;
  r.pts = 200;
  l.pts = 30;
  step(s, 0, "buy", k);
  assert.equal(r.g, k === 40 ? 5 : 6);
  assert.equal(r.pts, k === 41 ? 188 : 200);
  assert.equal(l.pts, 30);
  assert.equal(l.g, 6);
  assert.equal(R.offer(s, r, 22).points, 0);
  assert.throws(() => step(s, 0, "buy", k));
}
for (const how of ["win", "lose", "late"]) {
  const s = fresh();
  join(s, { id: 0 });
  join(s, { id: 1 });
  step(s, 0, "start", 10);
  s.phase = "brief";
  s.test = "quiz";
  s.cat = 0;
  step(s, 0, "ready", null, 100);
  const answer = s.quiz.opts.findIndex(
    (x) => (x === s.quiz.right) === (how !== "lose"),
  );
  step(s, 0, "answer", answer, how === "late" ? s.until + 1 : s.until - 1);
  assert.equal(s.verdict.correct, s.quiz.right);
  assert.equal(s.verdict.ok, how === "win");
  step(s, 0, "next");
  assert(!s.verdict);
}
console.log("Boucles, pas restants, entraves et verdicts validés");
{
  const s = fresh();
  join(s, { id: 0 });
  join(s, { id: 1 });
  A.prepare(s, [0, 1], 0, 1, 100);
  const l = A.open(s, 100);
  A.command(s, l, 0, { keys: 1 }, s.round.start - 200);
  assert.equal(A.frame(s, l, s.round.start - 10).ps[0].prog, 0);
  assert(A.frame(s, l, s.round.start + 500).ps[0].prog > 0);
  A.prepare(s, [0, 1], 5, 1, 2000);
  const buz = A.open(s, 2000);
  const guess = { answer: buz.q[0].opts.indexOf(buz.q[0].right), index: 0 };
  A.command(s, buz, 0, guess, s.round.start - 50);
  assert.equal(A.frame(s, buz, s.round.start).quiz.correct, null);
  A.command(s, buz, 1, guess, s.round.start + 50);
  A.command(s, buz, 0, guess, s.round.start + 60);
  const frame = A.frame(s, buz, s.round.start + 100);
  assert.equal(frame.quiz.correct,null);
  assert.equal(A.frame(s,buz,s.round.start+6100).quiz.correct,guess.answer);
  assert.deepEqual(
    frame.ps.map((u) => u.points),
    [0, 0],
  );
}

// V12. Test server-side crafting independently of client previews.
function forgeGame12(id = 0) {
  const s = fresh();
  join(s,{id});
  join(s,{id:id===0?1:0});
  step(s,0,"start",10);
  s.behind = [0];
  const p = s.ps[0];
  Object.assign(p,{pts:900,g:30});
  return {s,p};
}
for(let k=0;k<R.items.length;k++){
  const {s,p}=forgeGame12(k<5?k*4:0);
  const rec=R.recipe12(k);
  assert.throws(()=>step(s,0,"forge",k));
  if(!rec)continue;
  p.look=[6,...rec.parts]; p.pts=R.offer(s,p,k).goal-1;
  assert.throws(()=>step(s,0,"forge",k));
  p.pts++;
  p.g=rec.price-1;
  assert.throws(()=>step(s,0,"forge",k));
  p.g++;
  step(s,0,"forge",k);
  assert.equal(p.g,0); assert.equal(s.item,k); assert.deepEqual(p.look,[6,k]);
  assert.throws(()=>step(s,0,"forge",k));
  if(k===5){
    p.g=30;s.item=null;p.look=[31,39];
    assert.throws(()=>step(s,0,"forge",5));
    assert.throws(()=>step(s,0,"buy",5));
  }
}
for(let a=0;a<3;a++){
  const base=13+a*9;
  for(let n=0;n<9;n++){
    const k=base+n;
    for(const state of ["win","loss","tie"]){
      const {s,p}=forgeGame12();
      step(s,0,"buy",k);
      p.st=1;
      const win=state==="win", tie=state==="tie";
      const before=p.g;
      R.reward(s,0,"quiz",p,win,tie);
      const bonus=win?[0,18,0,0,0,22,21,18,0][n]:(!tie&&!n?16:0);
      assert.equal(p.pts,900+(win?120:tie?50:0)+bonus);
      const extra=(win&&n===2?3:!win&&!tie&&n===4?2:0);
      const affinity=!win&&!tie&&(n===0||n===4)?1:0;
      assert.equal(p.g-before,(win?3:tie?2:1)+extra+affinity);
    }
    const {s,p}=forgeGame12();
    step(s,0,"buy",k);
    s.phase="brief";s.test="quiz";s.cat=0;
    step(s,0,"ready",null,100);
    assert.equal(s.until-100,n===3?25000:20000);
  }
  for(const win of [true,false]){
    const {s,p}=forgeGame12();
    p.look=[base,base+4];
    step(s,0,"buy",base+6);
    const before=p.g;
    R.reward(s,0,"quiz",p,win);
    assert.equal(p.g-before,win?3:2);
    assert.equal(p.pts,win?1021:900);
  }
}
for(const [id,pts,g,won] of [[0,32,1,false],[1,112,3,true],[2,122,3,true],[3,122,7,true],[4,130,3,true],[5,190,3,true],[5,30,1,false],[10,0,1,false],[11,-15,1,false],[11,135,3,true],[12,100,7,true],[12,0,2,false]]){
  const {s,p}=forgeGame12(id<5?id*4:0);
  step(s,0,"buy",id);
  if(id===4||id===10)p.st=1;
  const before=p.g;
  R.reward(s,0,"quiz",p,won);
  assert.equal(p.pts-900,pts);
  assert.equal(p.g-before,g);
  if(id===10)assert.equal(p.st,1);
}
for(const id of [1,6,7]){
  const {s,p}=forgeGame12(id===1?4:0);
  s.map=0;
  step(s,0,"buy",id);
  s.phase="fork";s.left=1;
  step(s,0,"lane",0);
  assert.equal(s.phase,"choose");
  step(s,0,"theme",0);
  step(s,0,"ready",null,0);
  if(id===6)assert.equal(s.quiz.opts.length,2);
  if(id===7)assert.equal(s.until,28000);
}
for(const type of [9,13]){
  const {s,p}=forgeGame12(6);
  s.map=1;
  const w=R.worlds[s.map];
  p.pos=w.edges.find(([i,j])=>w.nodes[i].ways[0]===j&&w.nodes[j].v===type)[0];
  step(s,0,"buy",8);
  const before=p.g;
  s.phase="fork";s.left=1;p.st=3;
  step(s,0,"lane",0);
  assert.equal(p.g,before);assert.equal(p.st,3);
}
console.log("Forge Éclipse, collections horizontales, dépenses, effets et affinités validés");

{
 const s=R.fresh();R.join(s,{id:5});R.join(s,{id:12});s.turn=0;
 const u=s.ps[1],g=u.g;u.st=3;
 for(let i=0;i<5;i++) R.reward(s,0,"duel",u,true);
 assert.equal(u.g-g,5);assert.equal(u.st,3);assert.equal(u.pts,250);
}
for (const id of [16,19,25,28,34,37]) {
 const {s,p}=forgeGame12(6);
 s.map=0;
 const w=R.worlds[s.map];
 p.pos=w.edges.find(([i,j])=>w.nodes[i].ways[0]===j&&[6,7].includes(w.nodes[j].v))[0];
 step(s,0,"buy",id);
 s.phase="fork";s.left=1;
 step(s,0,"lane",0);
 assert.equal(s.phase,"choose");
}

for(let n=0;n<9;n++){
 const {s,p}=forgeGame12();
 const ids=[13+n,22+n,31+n],offers=ids.map(id=>R.offer(s,p,id));
 for(const o of offers){assert.equal(o.goal,100);assert.equal(o.price,4);assert.equal(o.recipe,null)}
 assert.equal(R.items[ids[0]][1],R.items[ids[1]][1]);assert.equal(R.items[ids[1]][1],R.items[ids[2]][1]);
}
console.log("27 équipements horizontaux vérifiés");
