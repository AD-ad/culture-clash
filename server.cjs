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
function view(room, t) {
  const i = room.tokens.indexOf(t);
  if (i < 0) throw Error("Salon perdu ou session expirée.");
  const state = structuredClone(room.state);
  delete state.pool;
  if (state.bar && !state.bar.rows) {
    delete state.bar.right;
    state.bar.picks = state.bar.picks.map((x) => (x ? true : null));
  }
  if (state.quiz) delete state.quiz.right;
  return { s: state, i, code: room.code, token: t, now: Date.now() };
}
function action({ a, x, token: t, code: c, v }) {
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
    room = { code: c, state, tokens: [t], updated: now };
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
    room.state.v++;
    return view(room, t);
  }
  const i = room.tokens.indexOf(t);
  if (i < 0 || typeof t !== "string") throw Error("Session expirée.");
  room.updated = now;
  let S = room.state;
  if (a === "poll") return view(room, t);
  if (S.hold && a !== "pause") throw Error("Partie en pause");
  if (a === "input") {
    if (S.phase !== "live" || S.round.start !== x?.start) return { done: true };
    if (Number.isSafeInteger(x.seq) && x.seq > (room.seq[i] || 0)) {
      room.seq[i] = x.seq;
      live.command(S, room.live, i, x, now);
      room.seen[i] = now;
    }
    return { ok: true };
  }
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
    S.votes[i] = x;
    S.v++;
    tally(S, now);
    return view(room, t);
  }
  if (v !== S.v && !(S.phase === "bar" && a === "secret")) return view(room, t);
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
    state.kind = crypto.randomInt(8);
  if (state.phase === "consent")
    live.prepare(state, [state.turn % old, state.r], state.kind, 1, now);
  if (a === "kick") room.tokens.splice(x, 1);
  if (state.ps.length > old) room.tokens.push(null);
  state.v++;
  room.state = state;
  if (
    state.phase === "lineup" &&
    state.round.ready.length === state.round.ids.length
  )
    begin(room, now);
  return view(room, t);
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
      rooms.delete(c);
      continue;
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
    if (now >= s.round.end) {
      live.finish(s, r.live, now);
      r.live = null;
      data = { done: true };
    }
    if (r.peers?.size) {
      const packet = JSON.stringify(data) + "\n";
      for (const res of r.peers) {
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
        if (room.peers.size >= 16) throw Error("Trop de connexions");
        res.writeHead(200, {
          "Content-Type": "application/x-ndjson",
          "Cache-Control": "no-store, no-transform",
          "X-Accel-Buffering": "no",
        });
        res.flushHeaders();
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
server.listen(process.env.PORT || 3000, "0.0.0.0", () =>
  console.log(
    "Culture Clash XI • http://localhost:" + (process.env.PORT || 3000),
  ),
);
