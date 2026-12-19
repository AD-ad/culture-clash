const assert = require("node:assert/strict");
const port = 32000 + Math.floor(Math.random() * 2000),
  base = "http://127.0.0.1:" + port;
const app = require("node:child_process").spawn(
  process.execPath,
  [
    "-e",
    `
    const wallClock=Date.now;
    let offset=0;
    Date.now=()=>wallClock()+offset;
    process.on("message",ms=>{offset+=ms;process.send("advanced");});
    const R=require("./rules.cjs"), original=R.step;
    R.step=(s,i,a,x,now)=>{
      original(s,i,a,x,now);
      if(a==="start" && s.ps[0].n==="FestivalTest")Object.assign(s,{turn:1,phase:"result"});
      if(a==="start" && s.ps[0].n==="SecretTest"){
        Object.assign(s,{phase:"brief",test:"task",task:"Fais deviner musée sans dire Louvre.",pause:now});
      }
    };
    require("./server.cjs").listen(+process.env.PORT,"127.0.0.1",()=>console.log("ready"));
  `,
  ],
  {
    env: { ...process.env, PORT: port },
    stdio: ["ignore", "pipe", "inherit", "ipc"],
  },
);
// Only this child has a test clock. There is no clock endpoint in production.
async function advance(ms) {
  await new Promise((resolve) => {
    app.once("message", resolve);
    app.send(ms);
  });
  await new Promise((resolve) => setTimeout(resolve, 150));
}
async function call(a, x, r, err = false, compact = false) {
  let res = await fetch(base + "/api/room", {
    method: "POST",
    body: JSON.stringify({
      a,
      x,
      compact,
      token: r?.token,
      v: r?.s.v,
      code: r?.code,
    }),
  });
  let b = await res.json();
  assert.equal(!res.ok, err, a + ": " + b.error);
  return b;
}
app.stdout.once("data", async () => {
  try {
    {
      let host=await call("create",{id:1,n:"SecretTest"});
      let guest=await call("join",{id:2,n:"Ami"},host);
      host=await call("poll",null,host);
      for(const action of ["start","ready","propose"]){
        host=await call(action,action==="start"?10:null,host);
        guest=await call("poll",null,guest);
        assert.match(host.s.task,/musée/);
        assert.doesNotMatch(JSON.stringify(guest),/musée|Louvre/i);
      }
      guest=await call("ballot",1,guest);
      assert.match(guest.s.log,/musée/);
      console.log("Secret en ligne masqué du briefing au scrutin puis révélé");
    }
    {
      let h=await call("create",{id:1,n:"FestivalTest"}),g=await call("join",{id:2,n:"Ami"},h);
      h=await call("start",10,await call("poll",null,h));
      h=await call("next",null,h);
      assert.equal(h.s.phase,"lineup");assert.equal(h.s.round.game,18);
      g=await call("poll",null,g);
      h=await call("checkin",null,h);
      assert.equal(h.s.phase,"lineup");
      g=await call("checkin",null,g);
      assert.equal(g.s.phase,"live");
      h=await call("poll",null,h);
      assert.deepEqual(h.s.round,g.s.round);
      await call("input",{start:g.s.round.start,keys:8,seq:1},g);
      await advance(27500);
      h=await call("poll",null,h);g=await call("poll",null,g);
      assert.equal(h.s.phase,"result");assert.deepEqual(h.s.ps,g.s.ps);
      h=await call("next",null,h);
      assert.equal(h.s.turn,2);assert.equal(h.s.phase,"board");
      console.log("Festival HTTP • 2 clients synchronisés, prêts, récompenses et reprise");
    }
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
    await call("theme", [0,1,2].find(i=>!p.s.offered.includes(i)),p,true);
    p = await call("theme", p.s.offered[0], p);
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
    let h = await call("create", { id: 3, n: "A" }),
      guest = await call("join", { id: 5, n: "B" }, h);
    h = await call(
      "config",
      { k: "variant", v: 4 },
      await call("poll", null, h),
    );
    h = await call("start", 10, h);
    guest = await call("poll", null, guest);
    assert.equal(h.s.phase, "bar");
    await call("secret", { n: 0, k: 0, b: 99 }, h, true);
    h = await call("secret", { n: 0, k: 0, b: 3 }, h);
    assert.deepEqual(h.s.bar.picks, [true, null]);
    await call("secret", { n: 0, k: 1, b: 0 }, h, true);
    guest = await call("secret", { n: 0, k: 0, b: 5 }, guest);
    assert.equal(guest.s.phase, "reveal");
    assert.deepEqual(
      guest.s.ps.map((p) => [p.pts, p.drops]),
      [
        [37, 2],
        [25, 7],
      ],
    );
    await call("backBoard", null, guest, true);
    h = await call("backBoard", null, await call("poll", null, h));
    assert.equal(h.s.phase, "board");
    guest = await call("poll", null, guest);
    await call("zinc", { k: 1, j: 0 }, guest, true);
    h = await call("zinc", { k: 1, j: 1 }, h);
    guest = await call("poll", null, guest);
    assert.deepEqual(guest.s, h.s);
    assert.equal(guest.s.ps[1].taken, 3);
    await call("zinc", { k: 0, j: 1 }, h, true);
    console.log(
      "Comptoir en ligne · votes masqués, simultanéité, achats et retour validés",
    );

    // A compact check transmits no board data when nothing changed.
    const short = await call("poll", null, h, false, true);
    assert(short.unchanged && !short.s && !short.token);
    // Duplicate simultaneous readiness commands are valid for one lineup only.
    async function arcade() {
      let host = await call("create", { id: 0, n: "Host" });
      let other = await call("join", { id: 1, n: "Other" }, host);
      host = await call(
        "config",
        { k: "variant", v: 2 },
        await call("poll", null, host),
      );
      host = await call("config",{k:"circuit",v:2},host);
      host = await call("start", 10, host);
      return [host, await call("poll", null, other)];
    }
    const [u, v] = await arcade();
    const wrong = await call("checkin", null, { ...v, s: { v: v.s.v - 1 } });
    assert(wrong.stale && !wrong.s.round.ready.length);
    await Promise.all([u, v].map((r) => call("checkin", null, r)));
    let running = await call("poll", null, u);
    assert.equal(running.s.phase, "live");
    assert.equal(running.s.round.track,2);
    assert.equal(running.s.round.ready.length, 2);
    const auth = { code: running.code, token: running.token };
    const stream = await fetch(base + "/stream", {
      method: "POST",
      body: JSON.stringify(auth),
    });
    assert(stream.ok);
    const reader = stream.body.getReader();
    const frame = JSON.parse(
      new TextDecoder().decode((await reader.read()).value).split("\n")[0],
    );
    assert.equal(frame.ps.length, 2);
    await reader.cancel();
    const { start } = running.s.round;
    await call("input", { start, seq: 7, keys: 1 }, running);
    await call("input", { start, seq: 6, keys: 0 }, running);
    await advance(3600);
    const resumed = await call("poll", null, v);
    assert.equal(resumed.s.round.start, start);
    await advance(running.s.round.end-start+1000);
    assert.equal((await call("poll", null, v)).s.phase, "result");
    const [host, missing] = await arcade();
    await call("checkin", null, host);
    // Refresh the host after each jump. The second player never confirms.
    for (let i = 0; i < 3; i++) {
      await advance(16000);
      await call("poll", null, host);
    }
    let aborted = await call("poll", null, host);
    assert.equal(aborted.s.phase, "result");
    assert.deepEqual(aborted.away, [1]);
    assert.equal(aborted.s.ps[0].pts, 0);
    const rejoined = await call("poll", null, missing);
    assert.deepEqual(rejoined.away, []);
    assert.equal(rejoined.i, 1);
    // Stale inputs from an old session cannot resume an expired round.
    assert.deepEqual(await call("input", { start, keys: 1, seq: 8 }, running), {
      done: true,
    });
    const owner = await call("create", { id: 2, n: "Host" });
    const peer = await call("join", { id: 3, n: "Guest" }, owner);
    const started = await call("start", 10, await call("poll", null, owner));
    await call("pause", null, started);
    for (let i = 0; i < 3; i++) {
      await advance(16000);
      await call("poll", null, peer);
    }
    assert(!(await call("poll", null, peer)).s.hold);
    for (let i = 0; i < 5; i++) {
      await advance(15000);
      await call("poll", null, peer);
    }
    const unblocked = await call("poll", null, owner);
    assert.equal(unblocked.s.turn, 1);
    assert.equal(unblocked.s.phase, "board");
    console.log(
      "Présence, reconnexion, entrées périmées, flux et départ simultané vérifiés",
    );
  } finally {
    app.kill();
  }
});
