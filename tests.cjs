const assert = require("node:assert/strict");
const R = require("./rules.cjs"),
  A = require("./live.cjs");
const { fresh, join, step, botDelay } = R;
assert.equal(R.items.length, 40);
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
for (let id = 0; id < 40; id++) {
  let s = fresh();
  join(s, { id: id < 5 ? id * 4 : 0 });
  join(s, { id: 1 });
  step(s, 0, "start", 10);
  let p = s.ps[0];
  p.g = 30;
  p.pts = 5000;
  step(s, 0, "buy", id);
  assert.deepEqual(p.look, [id]);
  assert.throws(() => step(s, 0, "buy", id));
  step(s, 0, "roll");
  assert(s.d >= 1 && s.d <= 6);
  assert(s.path.length);
  assert.equal(s.path.at(-1), p.pos);
}
console.log("40 achats et lancers contrôlés");
for (let g = 0; g < 8; g++)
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
          Number.isFinite(p.points) && p.points >= 0 && Number.isFinite(p.x),
        );
    }
    A.finish(s, l, s.round.end);
    assert.equal(s.phase, "result");
    assert(s.ps.some((p) => p.pts > 0));
  }
console.log("32 combinaisons arcade / format simulées");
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
    }
  }
  step(s, 0, "secret", { n: 6, k: 1, b: 1 }, 400);
  const saved = JSON.stringify(s.ps);
  step(s, 0, "closeBar", null, 46000);
  assert(s.bar.cancel);
  assert.equal(JSON.stringify(s.ps), saved);
}
