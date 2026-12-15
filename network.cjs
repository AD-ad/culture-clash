const assert = require("node:assert/strict");
const port = 32000 + Math.floor(Math.random() * 2000),
  base = "http://127.0.0.1:" + port;
const app = require("node:child_process").spawn(
  process.execPath,
  ["server.cjs"],
  { env: { ...process.env, PORT: port }, stdio: ["ignore", "pipe", "inherit"] },
);
async function call(a, x, r, err = false) {
  let res = await fetch(base + "/api/room", {
    method: "POST",
    body: JSON.stringify({ a, x, token: r?.token, v: r?.s.v, code: r?.code }),
  });
  let b = await res.json();
  assert.equal(!res.ok, err, a + ": " + b.error);
  return b;
}
app.stdout.once("data", async () => {
  try {
    let p = await call("create", { id: 1, n: "Jade" }),
      q = await call("join", { id: 2, n: "Or" }, p);
    p = await call("poll", null, p);
    p = await call("start", 10, p);
    q = await call("poll", null, q);
    await call("roll", null, q, true);
    await call("score", 999, p, true);
    await call("poll", null, { ...q, token: null }, true);
    let old = p;
    p = await call("buy", 6, p);
    let stale = await call("roll", null, old);
    assert.equal(stale.s.phase, "board");
    q = await call("poll", null, q);
    assert.deepEqual(p.s, q.s);
    p = await call("pause", null, p);
    await call("roll", null, p, true);
    p = await call("pause", null, p);
    p = await call("roll", null, p);
    assert(p.s.d >= 1 && p.s.d <= 6);
    if (p.s.phase === "fork") p = await call("lane", 0, p);
    p = await call("theme", 6, p);
    p = await call("ready", null, p);
    assert.equal(p.s.phase, "quiz");
    assert(!p.s.pool && !p.s.quiz.right);
    assert.equal(p.s.quiz.opts.length, 2);
    p = await call("answer", 0, p);
    q = await call("poll", null, q);
    assert.equal(p.s.phase, "result");
    assert.deepEqual(q.s, p.s);
    console.log(
      "HTTP • 2 sessions, autorisations, version, pause, objet, dé, quiz et synchronisation validés.",
    );
  } finally {
    app.kill();
  }
});
