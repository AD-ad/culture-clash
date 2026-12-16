const { deck, mix, reward, question12 } = require("./rules.cjs");
const clamp = (x, a, b) => Math.max(a, Math.min(x, b)),
  dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const timers = [30, 24, 40, 25, 25, 30, 20, 25];
function prepare(s, ids, game, format, now) {
  if ((format === 1 && ids.length !== 2) || (format === 2 && ids.length !== 4))
    throw Error("Effectif incompatible avec le format choisi.");
  if (game === 2 && format === 0) format = ids.length === 2 ? 1 : 4;
  s.phase = "lineup";
  s.since = now;
  s.pause ??= now;
  s.round = {
    game,
    ids,
    format,
    ready: ids.filter((i) => s.ps[i].bot),
    teams: ids.map((i, j) =>
      format === 3 ? +(j > 0) : format >= 2 ? j % 2 : j,
    ),
  };
}
function open(s, now) {
  let r = s.round;
  s.phase = "live";
  s.since = now;
  r.start = now + 3500;
  r.end = r.start + timers[r.game] * 1000;
  let q = (
    r.game === 5
      ? Array.from({ length: 6 }, () => question12(s, deck.flat()))
      : []
  ).map((a) => {
    let [prompt, right, ...bad] = a.split("|");
    return { prompt, opts: mix([...bad, right]), right };
  });
  let ps = r.ids.map((i, j) => {
    let a = (j * 6.283) / r.ids.length,
      team = r.teams[j];
    return {
      id: i,
      team,
      x: r.game === 2 ? (team === 0 ? -5 : 5) : Math.cos(a) * 3,
      y: r.game === 2 ? (Math.floor(j / 2) - 0.5) * 2 : Math.sin(a) * 3,
      vx: 0,
      vy: 0,
      points: 0,
      prog: 0,
      side: (j - (r.ids.length - 1) / 2) * 0.74,
      vel: 0,
      last: -3000,
      air: 0,
      flag: -1,
    };
  });
  return {
    ps,
    q,
    keys: ps.map(() => 0),
    ball: { x: 0, y: 0, vx: 0, vy: 0 },
    elapsed: 0,
    clock: r.start,
    sc: [0, 0],
    won: -1,
    seq: 0,
  };
}
function target(i, t) {
  return {
    x: Math.sin(i * 17.73 + 1) * 6 + Math.cos(t * 4) * 1.25,
    y: Math.cos(i * 13.7) * 3 + Math.sin(t * 5) * 1.4,
  };
}
function command(s, L, id, x, now) {
  let j = s.round.ids.indexOf(id),
    p = L.ps[j],
    g = s.round.game,
    t = (now - s.round.start) / 1000;
  if (!p || !x || now >= s.round.end) return;
  if (Number.isInteger(x.keys)) L.keys[j] = x.keys & 31;
  if (t < 0) return;
  if (
    g === 5 &&
    Number.isInteger(x.answer) &&
    x.index === Math.floor(t / 5) &&
    p.flag !== x.index &&
    L.won !== x.index
  ) {
    p.flag = x.index;
    let q = L.q[p.flag];
    if (q.opts[x.answer] === q.right) {
      p.points += 100;
      L.won = p.flag;
    }
  }
  if (
    g === 6 &&
    Number.isFinite(x.x) &&
    Number.isFinite(x.y) &&
    p.flag !== Math.floor(t) &&
    t - p.last > 0.15
  ) {
    let d = dist(target(Math.floor(t), t), x);
    p.last = t;
    if (d <= 1.05) {
      p.points += d < 0.48 ? 20 : 10;
      p.flag = Math.floor(t);
    } else p.points = Math.max(0, p.points - 3);
  }
}
function simulate(s, L, dt, t) {
  let r = s.round,
    g = r.game,
    b = L.ball,
    P = L.ps,
    rad = g === 1 ? 8 - t * 0.17 : 8;
  for (let [j, p] of P.entries()) {
    let k = L.keys[j],
      bot = s.ps[p.id].bot,
      rate = s.ps[p.id].rate / 100;
    if (bot) {
      let q =
        g === 2
          ? b
          : P.filter((m) => m.team !== p.team).sort(
              (a, b) => dist(p, a) - dist(p, b),
            )[0] || b;
      k = (q.x > p.x ? 8 : 2) | (q.y > p.y ? 4 : 1) | 16;
      if (g === 0 || g === 4)
        k =
          1 |
          (p.side > 0.3 ? 2 : p.side < -0.3 ? 8 : 0) |
          (g === 4 && p.prog % 9 > 5 ? 16 : 0);
      if (
        g === 5 &&
        t < 30 &&
        p.flag !== Math.floor(t / 5) &&
        t % 5 > 3 - rate * 2
      ) {
        let i = Math.floor(t / 5);
        p.flag = i;
        if (Math.random() < rate && L.won !== i) {
          L.won = i;
          p.points += 100;
        }
      }
      if (g === 6 && p.flag !== Math.floor(t) && t % 1 > 0.5) {
        p.flag = Math.floor(t);
        if (Math.random() < rate) p.points += Math.random() < rate ? 20 : 10;
      }
    }
    if (g === 5 || g === 6) continue;
    let dx = +!!(k & 8) - !!(k & 2),
      dy = +!!(k & 4) - !!(k & 1),
      m = Math.hypot(dx, dy) || 1;
    if (g === 0) {
      let curve =
        0.66 * Math.sin(p.prog * 0.091) + 0.48 * Math.sin(p.prog * 0.18);
      p.side = clamp(p.side + dt * (dx * 9 + curve * p.vel * 0.27), -5, 5);
      p.vel = clamp(
        p.vel +
          dt *
            ((k & 1 ? 13 : -6) -
              (k & 4 ? 28 : 0) -
              (Math.abs(p.side) > 4 ? 0.92 : 0) * p.vel),
        0,
        bot ? 13 + rate * 16 : 31,
      );
      p.prog += dt * p.vel;
      p.points = Math.floor(p.prog);
      continue;
    }
    if (g === 4) {
      if (k & 16 && t - p.last > 0.93) p.last = t;
      p.air = Math.max(0, 1.8 - 12 * (t - p.last - 0.39) ** 2);
      p.side = clamp(p.side + dt * dx * 6, -4, 4);
      let next = Math.max(0, p.prog - dt * dy * (bot ? 4 + rate * 3 : 7));
      if ((next % 9 > 7.2 && p.air < 0.22) || Math.abs(p.side) > 3.4) {
        next = Math.floor(next / 9) * 9;
        p.side = 0;
      }
      p.prog = next;
      p.points = Math.floor(next * 10);
      continue;
    }
    if (p.out > t) continue;
    let dash = k & 16 && t - p.last > 1.16;
    if (dash) p.last = t;
    let power = dash ? 10 : 0;
    p.vx = p.vx * 0.88 + (dx / m) * (0.63 + power);
    p.vy = p.vy * 0.88 + (dy / m) * (0.63 + power);
    p.x += dt * p.vx;
    p.y += dt * p.vy;
    if (g === 2) {
      p.x = clamp(p.x, -9.6, 9.6);
      p.y = clamp(p.y, -5.7, 5.7);
      if (dist(p, b) < 1.07) {
        let a = Math.atan2(b.y - p.y, b.x - p.x),
          v = dash ? 18 : 9;
        b.vx = Math.cos(a) * v;
        b.vy = Math.sin(a) * v;
      }
    } else if (g === 3) {
      p.x = clamp(p.x, -9, 9);
      p.y = clamp(p.y, -5.5, 5.5);
      let hit = Array.from({ length: 6 }, (_, n) => hazard(n, t)).some(
        (q) => dist(p, q) < 1.05,
      );
      if (hit && !(t < p.inv)) {
        p.inv = t + 1.15;
        p.hits = (p.hits || 0) + 1;
      }
      p.points = Math.max(0, Math.floor(t * 10) - (p.hits || 0) * 25);
    } else {
      for (let q of P) {
        if (q === p || q.out > t || dist(p, q) > 1.21) continue;
        let a = Math.atan2(q.y - p.y, q.x - p.x),
          v = t - p.last < 0.25 ? 11 : 1.55;
        q.vx += v * Math.cos(a);
        q.vy += v * Math.sin(a);
        if (g === 7 && v === 11 && p.team !== q.team && !(q.inv > t)) {
          p.points += 10;
          q.inv = t + 0.72;
        }
      }
      if (Math.hypot(p.x, p.y) > rad) {
        p.x = p.y = p.vx = p.vy = 0;
        p.out = t + 1.25;
        p.falls = (p.falls || 0) + 1;
        if (g === 7) p.points = Math.max(0, p.points - 5);
      }
      if (g === 1)
        p.points = Math.max(0, Math.floor(t * 10) - (p.falls || 0) * 40);
    }
  }
  if (g === 2) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vx *= 0.988;
    b.vy *= 0.988;
    if (Math.abs(b.y) > 5.92) {
      b.y = clamp(b.y, -5.92, 5.92);
      b.vy *= -1;
    }
    if (Math.abs(b.x) > 10) {
      if (Math.abs(b.y) < 2.33) {
        L.sc[b.x > 0 ? 0 : 1]++;
        b.x = b.y = b.vx = b.vy = 0;
      } else {
        b.x = clamp(b.x, -10, 10);
        b.vx *= -1;
      }
    }
    for (let p of P) p.points = L.sc[p.team];
  }
}
function hazard(n, t) {
  return {
    x: 9 * Math.sin(t * (0.67 + n * 0.11) + n * 7),
    y: 5 * Math.cos(t * (0.86 + n * 0.067) + n * 5),
  };
}
function frame(s, L, now) {
  let t = Math.max(0, (Math.min(now, s.round.end) - s.round.start) / 1000);
  while (L.elapsed + 0.02 <= t) {
    L.elapsed += 0.02;
    simulate(s, L, 0.02, L.elapsed);
  }
  let i = Math.min(5, Math.floor(t / 5)),
    q = L.q[i],
    g = s.round.game;
  return {
    seq: ++L.seq,
    t,
    ps: L.ps,
    ball: g === 2 ? L.ball : null,
    obs: g === 3 ? Array.from({ length: 6 }, (_, n) => hazard(n, t)) : null,
    quiz:
      g === 5
        ? {
            i,
            prompt: q.prompt,
            opts: q.opts,
            won: L.won === i,
            correct: L.won === i ? q.opts.indexOf(q.right) : null,
          }
        : null,
    target: g === 6 ? target(Math.floor(t), t) : null,
  };
}
function finish(s, L, now) {
  let scores = {};
  for (let p of L.ps) (scores[p.team] ??= []).push(p.points);
  let avg = Object.values(scores).map(
      (a) => a.reduce((r, n) => r + n, 0) / a.length,
    ),
    max = Math.max(...avg),
    tie = avg.filter((n) => n === max).length > 1;
  let label = L.ps.map((p) => {
    let u = s.ps[p.id],
      top = avg[p.team] === max,
      win = top && !tie;
    let str =
      s.round.game === 0
        ? Math.floor(p.points / 250) + " tours + " + (p.points % 250) + " m"
        : p.points;
    if (s.variant === 2) {
      u.pts = top ? 100 : 0;
    } else {
      return (
        (top ? "★ " : "") +
        str +
        " · " +
        reward(s, now, "duel", u, win, top && tie)
      );
    }
    return (top ? "★ " : "") + u.n + " · " + str;
  });
  s.log = label.join("\n");
  s.phase = "result";
  s.since = now;
  s.end += now - s.pause;
  s.pause = null;
  s.v++;
}
module.exports = { open, prepare, frame, finish, command };
