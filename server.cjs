const http = require("node:http"),
  fs = require("node:fs"),
  crypto = require("node:crypto"),
  path = require("node:path");
const { fresh, join, step, actor, botDelay } = require("./rules.cjs"),
  live = require("./live.cjs");
const rooms = new Map(),
  token = () => crypto.randomBytes(24).toString("hex");
const reply = (res, status, data) => {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
};
// Keep seat numbers stable. A return to a live room reuses the original token.
const AWAY_MS = 25000;
function missing(room, now) {
  return room.tokens.flatMap((t, i) =>
    t && now - room.heartbeat[i] > AWAY_MS ? [i] : [],
  );
}
function view(room, t, stale = false) {
  const i = room.tokens.indexOf(t);
  if (i < 0) throw Error("Salon perdu ou session expirée.");
  // Never clone or send the question deck for a client view.
  const { pool, ...visible } = room.state;
  const state = structuredClone(visible);
  if (state.votes)
    state.votes = Object.fromEntries(
      Object.keys(state.votes).map((key) => [key, true]),
    );
  if (state.bar && !state.bar.rows) {
    delete state.bar.right;
    state.bar.picks = state.bar.picks.map((x) => (x ? true : null));
  }
  if(state.task && i!==actor(state)){
    state.task = "Consigne secrète · écoute les indices et propose ta réponse à voix haute.";
  }
  if (state.quiz) delete state.quiz.right;
  return {
    s: state,
    i,
    code: room.code,
    token: t,
    now: Date.now(),
    away: missing(room, Date.now()),
    stale,
  };
}
function action({ a, x, token: t, code: c, v, compact }) {
  let room = rooms.get(c),
    now = Date.now();
  if (a === "create") {
    if (rooms.size >= 400) throw Error("Serveur complet.");
    do {
      c = crypto.randomBytes(4).toString("hex").slice(0, 6).toUpperCase();
    } while (rooms.has(c));
    const state = fresh();
    join(state, x);
    state.v = 1;
    t = token();
    room = { code: c, state, tokens: [t], heartbeat: [now], updated: now };
    rooms.set(c, room);
    return view(room, t);
  }
  if (!room) throw Error("Salon perdu ou expiré.");
  if (a === "peek")
    return {
      closed: room.state.phase !== "lobby",
      roster: room.state.ps.map((p) => p.id),
    };
  if (a === "join") {
    join(room.state, x);
    t = token();
    room.tokens.push(t);
    room.heartbeat.push(now);
    room.updated = now;
    room.state.v++;
    return view(room, t);
  }
  const i = room.tokens.indexOf(t);
  if (i < 0 || typeof t !== "string") throw Error("Session expirée.");
  room.updated = room.heartbeat[i] = now;
  let S = room.state;
  if (a === "poll") {
    if (compact === true && v === S.v)
      return { unchanged: true, now, away: missing(room, now) };
    return view(room, t);
  }
  if (S.hold && a !== "pause") throw Error("Partie en pause");
  if (a === "input") {
    if (S.phase !== "live" || S.round.start !== x?.start) return { done: true };
    if (Number.isSafeInteger(x.seq) && x.seq > (room.seq[i] || 0)) {
      room.seq[i] = x.seq;
      const accepted = live.command(S, room.live, i, x, now);
      room.seen[i] = now;
      if (S.round.game === 5) return { ok: true, accepted: accepted === true };
    }
    return S.round.game === 5 ? { ok: true, accepted: false } : { ok: true };
  }
  // Readiness and ballots can arrive concurrently, but must belong to this phase.
  if (
    (a === "checkin" || a === "ballot") &&
    (!Number.isSafeInteger(v) || v < (room.batchStart ?? S.v) || v > S.v)
  )
    return view(room, t, true);
  if (a === "checkin" && S.phase === "lineup" && S.round.ids.includes(i)) {
    let r = S.round;
    if (!r.ready.includes(i)) {
      r.ready.push(i);
      S.v++;
    }
    if (r.ready.length === r.ids.length) begin(room, now);
    return view(room, t);
  }
  if (
    S.phase === "voting" &&
    a === "ballot" &&
    i !== actor(S) &&
    [0, 1].includes(x)
  ) {
    if (Object.hasOwn(S.votes, i)) return view(room, t, true);
    S.votes[i] = x;
    S.v++;
    tally(S, now);
    return view(room, t);
  }
  if (v !== S.v && !(S.phase === "bar" && a === "secret"))
    return view(room, t, true);
  if (a === "skip" && ["live", "lineup", "voting"].includes(S.phase))
    throw Error("Épreuve en cours.");
  if (a === "pause" && i === 0 && !["lobby", "live", "end"].includes(S.phase)) {
    if (S.hold) {
      let d = now - S.hold;
      for (let key of ["end", "since", "until", "pause"])
        if (S[key]) S[key] += d;
      delete S.hold;
    } else S.hold = now;
    S.v++;
    return view(room, t);
  }
  if (S.hold) throw Error("Partie en pause");
  if (a === "score" || a === "vote" || (a === "auto" && i !== 0))
    throw Error("Action interdite.");
  if(a==="rematch"){
    if(i!==0||S.phase!=="end") throw Error("Revanche indisponible");
    const next=fresh();
    for(const k of ["map","level","variant","game","circuit","format","min"]) next[k]=S[k];
    for(const p of S.ps){
      join(next,p);
      if(p.bot) Object.assign(next.ps.at(-1),{bot:true,l:p.l,rate:p.rate});
    }
    next.v=S.v+1;
    room.state=next;room.live=null;room.batchStart=next.v;
    return view(room,t);
  }
  const state = structuredClone(S),
    old = state.ps.length;
  if (
    state.phase === "result" &&
    state.variant === 2 &&
    a === "next" &&
    i === 0
  )
    state.phase = "end";
  else if (a === "propose" && state.phase === "task" && i === actor(state)) {
    state.votes = {};
    state.ps.forEach((p, k) => {
      if (p.bot && k !== i)
        state.votes[k] = Math.random() * 100 < p.rate ? 1 : 0;
    });
    state.phase = "voting";
    state.since = now;
    tally(state, now);
  } else step(state, i, a, x, now);
  if (a === "start" && state.variant === 2)
    live.prepare(
      state,
      state.ps.map((_, k) => k),
      state.game,
      state.format,
      now,
    );
  if (state.phase === "pick" && S.phase !== "pick")
    state.kind = crypto.randomInt(10)<3 ? [8,9,10,11,12,13,14,15,26][crypto.randomInt(9)] : crypto.randomInt(8);
  if (state.phase === "consent")
    live.prepare(state, [state.turn % old, state.r], state.kind, 1, now);
  if (a === "kick") {
    room.tokens.splice(x, 1);
    room.heartbeat.splice(x, 1);
  }
  if (state.ps.length > old) {
    room.tokens.push(null);
    room.heartbeat.push(now);
  }
  state.v++;
  if (state.phase !== S.phase && ["lineup", "voting"].includes(state.phase))
    room.batchStart = state.v;
  room.state = state;
  if (
    state.phase === "lineup" &&
    state.round.ready.length === state.round.ids.length
  )
    begin(room, now);
  if (S.phase === "live" && state.phase !== "live") closeStreams(room);
  return view(room, t);
}
function closeStreams(room) {
  for (const res of room.peers || []) res.end('{"done":true}\n');
  room.peers?.clear();
  room.live = null;
}
// Monitor presence outside game state: a heartbeat never invalidates an action.
function maintain(room, now) {
  const s = room.state;
  if (["lobby", "end", "live"].includes(s.phase)) return;
  const away = missing(room, now),
    hostGone = away.includes(0),
    age = now - s.since;
  if (!away.length || !room.tokens.some((t, i) => t && !away.includes(i)))
    return;
  const host = (a) => {
    const stamp = room.heartbeat[0];
    try {
      action({ a, code: room.code, v: s.v, token: room.tokens[0] });
    } finally {
      room.heartbeat[0] = stamp;
    }
  };
  if (s.hold) {
    if (hostGone && now - s.hold >= 45000) host("pause");
    return;
  }
  if (s.phase === "lineup") {
    // Never start the timer for someone who is still reading.
    if (
      age >= 45000 &&
      s.round.ids.some((i) => away.includes(i) && !s.round.ready.includes(i))
    ) {
      s.phase = "result";
      s.log = "Épreuve annulée · joueur absent. Aucun point attribué.";
      s.since = now;
      s.end += now - s.pause;
      s.pause = null;
      s.v++;
    }
    return;
  }
  if (s.phase === "bar") {
    if (
      age >= 45000 &&
      s.bar.picks.every((pick, i) => pick || away.includes(i))
    )
      host("closeBar");
    return;
  }
  if (s.phase === "reveal") {
    if (hostGone && age >= 8000) host("backBoard");
    return;
  }
  if (s.phase === "result") {
    if (age >= 8000 && (hostGone || away.includes(actor(s)))) host("next");
    return;
  }
  if (s.phase === "voting") return;
  if (
    hostGone &&
    s.ps[actor(s)]?.bot &&
    botDelay(s) &&
    age >= botDelay(s) + 3600
  ) {
    host("auto");
    return;
  }
  if (away.includes(actor(s)) && age >= 65000) host("skip");
}
function tally(s, now) {
  let votes = Object.values(s.votes);
  if (votes.length < s.ps.length - 1 && now - s.since < 18000) return;
  s.phase = "task";
  step(
    s,
    actor(s),
    "vote",
    +(votes.filter(Boolean).length > votes.length / 2),
    now,
  );
  s.v++;
}
function begin(room, now) {
  room.live = live.open(room.state, now);
  room.seq = {};
  room.seen = {};
  room.state.v++;
}
setInterval(() => {
  let now = Date.now();
  for (let [c, r] of rooms) {
    let s = r.state;
    if (now - r.updated > 6 * 3600000) {
      closeStreams(r);
      rooms.delete(c);
      continue;
    }
    if (now >= (r.nextCheck || 0)) {
      r.nextCheck = now + 1000;
      try {
        maintain(r, now);
      } catch (err) {
        console.error("Presence", err.message);
      }
      s = r.state;
    }
    if (s.hold) continue;
    if (s.phase === "quiz" && s.until + 350 < now) {
      step(s, actor(s), "answer", -1, now);
      s.v++;
    }
    if (s.phase === "voting") tally(s, now);
    if (s.phase !== "live") {
      if (r.live) {
        r.live = null;
      }
      continue;
    }
    for (let i in r.seen)
      if (now - r.seen[i] > 550) r.live.keys[s.round.ids.indexOf(+i)] = 0;
    let data = live.frame(s, r.live, now);
    if (now >= s.round.end || r.live.done18) {
      live.finish(s, r.live, now);
      r.live = null;
      data = { done: true };
    }
    if (r.peers?.size) {
      const shared = data.quiz ? null : JSON.stringify(data) + "\n";
      for (const res of r.peers) {
        const packet=shared ?? JSON.stringify(live.forSeat(data,r.live,res.seat))+"\n";
        if (data.done) res.end(packet);
        else if (!res.writableNeedDrain) res.write(packet);
      }
      if (data.done) r.peers.clear();
    }
  }
}, 50).unref();
let files = new Map();
for (let f of [
  "index.html",
  "manifest.webmanifest",
  "sw.js",
  "game.js",
  "game.css",
  ...fs.readdirSync(path.join(__dirname, "assets")).map((x) => "assets/" + x),
]) {
  let buf = fs.readFileSync(path.join(__dirname, f));
  files.set("/" + f, [buf, require("node:zlib").gzipSync(buf)]);
}
const server = http.createServer((req, res) => {
  let u = req.url.split("?")[0];
  if (u === "/") u = "/index.html";
  if (req.method === "GET" && files.has(u)) {
    let gz = /\bgzip\b/.test(req.headers["accept-encoding"] || "");
    res.writeHead(200, {
      "Content-Type":
        {
          js: "text/javascript",
          wasm: "application/wasm",
          webp: "image/webp",
          svg: "image/svg+xml",
          png: "image/png",
          webmanifest: "application/manifest+json",
          css: "text/css",
          html: "text/html",
          woff2: "font/woff2",
        }[u.split(".").pop()] || "text/plain",
      "Cache-Control": "no-cache",
      Vary: "Accept-Encoding",
      ...(gz ? { "Content-Encoding": "gzip" } : {}),
    });
    return res.end(files.get(u)[+gz]);
  }
  if (req.method !== "POST" || !["/api/room", "/stream"].includes(u))
    return reply(res, 404, { error: "Page inconnue" });
  let body = "";
  req.on("data", (d) => {
    body += d;
    if (body.length > 16000) req.destroy();
  });
  req.on("end", () => {
    try {
      let b = JSON.parse(body);
      if (u === "/stream") {
        let room = rooms.get(b.code);
        if (
          !room ||
          !b.token ||
          !room.tokens.includes(b.token) ||
          room.state.phase !== "live"
        )
          throw Error("Session expirée.");
        room.peers ??= new Set();
        if (room.peers.size >= Math.max(16, room.tokens.length * 3))
          throw Error("Trop de connexions");
        res.writeHead(200, {
          "Content-Type": "application/x-ndjson",
          "Cache-Control": "no-store, no-transform",
          "X-Accel-Buffering": "no",
        });
        res.flushHeaders();
        res.seat=room.tokens.indexOf(b.token);
        room.peers.add(res);
        res.on("close", () => room.peers.delete(res));
        return;
      }
      reply(res, 200, action(b));
    } catch (e) {
      reply(res, 400, { error: e.message || "Action impossible" });
    }
  });
});
if(require.main!==module)module.exports=server;
else server.listen(process.env.PORT || 3000, "0.0.0.0", () =>
  console.log(
    "Culture Clash XIX • http://localhost:" + (process.env.PORT || 3000),
  ),
);
