const {creditGold19, gems14,lava14,deck, underground, mix, reward, question12 } = require("./rules.cjs"), culturalDuel = require("./duel.cjs");
const {race18,racerLabel18}=require("./race18.cjs");const {init15,simulate15}=require("./mechanics15.cjs");
const clamp = (x, a, b) => Math.max(a, Math.min(x, b)),
  dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const timers = [45, 47, 40, 25, 25, culturalDuel.ROUND_MS * culturalDuel.ROUNDS / 1000, 20, 25];
for(let i=18;i<=25;i++)timers[i]=24;
timers[16]=timers[17]=24;
function prepare(s, ids, game, format, now) {
  if ((format === 1 && ids.length !== 2) || (format === 2 && ids.length !== 4))
    throw Error("Effectif incompatible avec le format choisi.");
  if (game === 2 && format === 0) format = ids.length === 2 ? 1 : 4;
  const category=game===26?8:game>=8 && game<16 ? game-8 : -1;
  if(category>=0) game=5;
  s.phase = "lineup";
  s.since = now;
  s.pause ??= now;
  s.round = {
    game, category,track:s.circuit||0,
    ids,
    format,
    ready: ids.filter((i) => s.ps[i].bot),
    teams: ids.map((i, j) =>
      format === 3 ? +(j > 0) : format >= 2 ? j % 2 : j,
    ),
  };
}
function spawnY(r,j){
  let peers = r.teams.filter(x => x === r.teams[j]).length,
    rank = r.teams.slice(0,j).filter(x => x === r.teams[j]).length;
  return (rank - (peers - 1)/2) * Math.min(2.4,10/peers);
}
function spawnLane(r, j) {
  const count = r.ids.length;
  return (j - (count - 1) / 2) * Math.min(2.6, 5.2 / Math.max(1,count-1));
}
function padAt(n) {
  return [2.4,-2.4,0,2.4,-2.4][n%5];
}
function open(s, now) {
  let r = s.round;
  s.phase = "live";
  s.since = now;
  if(r.game===0)r.track??=s.circuit||0;
  r.start = now + 3000;
  r.end = r.start + timers[r.game] * 1000;
  const q = r.game === 5 ? culturalDuel.build(s, r, {deck, underground, mix, question12}) : [];
  let ps = r.ids.map((i, j) => {
    let a = (j * 6.283) / r.ids.length,
      team = r.teams[j];
    return {
      id: i,
      team,
      x: r.game === 2 ? (team === 0 ? -5 : 5) : Math.cos(a) * 3,
      y: r.game === 2 ? spawnY(r,j) : Math.sin(a) * 3,
      vx: 0,
      vy: 0,
      points: 0,
      prog: 0,
      side: r.game===0?(j-(r.ids.length-1)/2)*Math.min(2.28,9.3/(r.ids.length-1)):spawnLane(r,j),
      vel: 0,
      last: -3000,
      air: 0,
      flag: -1,
    };
  });
  return {
    ps,
    sumo:r.game===1?{round:1,start:0,radius:8,left:14,pauseUntil:0,winner:null}:undefined,
    fx:r.game===0?{waves:[],mines:[]}:r.game>=18?init15(ps,r.game):undefined,
    q,
    keys: ps.map(() => 0),
    ball: { x: 0, y: 0, vx: 0, vy: 0 },
    elapsed: 0,
    clock: r.start,
    sc: [0, 0],
    answers: ps.map(()=>[]),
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
  advance(s,L,now);
  if (Number.isInteger(x.keys)) L.keys[j] = x.keys & 31;
  if (t < 0) return;
  if (g === 5) {
    return culturalDuel.submit(L, j, x.index, x.answer, now - s.round.start);
  }
  if (
    g === 6 &&
    Number.isFinite(x.x) &&
    Number.isFinite(x.y) &&
    p.flag !== Math.floor(t) &&
    t - p.last > 0.15
  ) {
    let aimed = Number.isFinite(x.at) ? clamp(x.at, Math.max(0,t-0.16), t) : t;
    if (p.flag === Math.floor(aimed)) return;
    let d = dist(target(Math.floor(aimed), aimed), x);
    p.last = t;
    if (d <= 1.05) {
      p.points += d < 0.48 ? 20 : 10;
      p.flag = Math.floor(aimed);
    } else p.points = Math.max(0, p.points - 3);
  }
}
function sumoReset(L,t){
 const m=L.sumo;
 m.round++;m.start=t;m.pauseUntil=0;m.radius=8;m.left=14;m.winner=null;
 const finalists=L.ps.filter(p=>m.round<3||p.points===1);
 for(const p of L.ps){
  const j=finalists.indexOf(p),angle=TA_SUMO*(j/finalists.length+(m.round-1)/6);
  Object.assign(p,{out:j<0?999:0,x:3*Math.cos(angle),y:3*Math.sin(angle),vx:0,vy:0,inv:0,last:-10});
 }
 L.keys.fill(0);
}
const TA_SUMO=Math.PI*2;
function sumoTick(L,t){
 const m=L.sumo;
 if(m.pauseUntil){
  if(t<m.pauseUntil)return false;
  sumoReset(L,t);
 }
 const age=t-m.start;
 m.left=Math.max(0,14-age);
 m.radius=Math.max(.35,8-7.65*Math.pow(Math.max(0,(age-1)/13),1.18));
 return true;
}
function sumoResolve(L,t){
 const m=L.sumo,active=L.ps.filter(p=>!p.out);
 const distances=active.map(p=>Math.hypot(p.x,p.y));
 const safe=new Set();
 active.forEach((p,i)=>{
  if(distances[i]>m.radius){p.out=999;p.falls=(p.falls||0)+1;p.vx=p.vy=0}
  else safe.add(p.team);
 });
 if(safe.size>1&&m.left>0)return;
 // Sorties simultanées : le plus proche du centre l'emporte. Égalité exacte départagée par le serveur.
 const best=Math.min(...distances),closest=active.filter((p,i)=>distances[i]-best<1e-7);
 const winner=closest[Math.floor(Math.random()*closest.length)];
 m.winner=winner.id;winner.out=0;
 for(const p of L.ps)if(p.team===winner.team)p.points++;
 if(winner.points>=2){L.done18=true;return}
 m.pauseUntil=t+2;
}

function simulate(s, L, dt, t) {
  let r = s.round,
    g = r.game,
    b = L.ball,
    P = L.ps,
    rad = 8;
  if(g===1){if(!sumoTick(L,t))return;rad=L.sumo.radius}
  if(!g)return race18(s,L,dt,t);
  if(g>=18)return simulate15(L,s,t,dt);
  if(g===16 && L.wave!==Math.floor(t/3)){
    L.wave=Math.floor(t/3);L.gems=gems14(t);
  }
  const zone=g===17?lava14(t):null;
  const orbs = g === 3 ? Array.from({ length: 6 }, (_, n) => hazard(n,t)) : [];
  for (let [j, p] of P.entries()) {
    let k = L.keys[j],
      bot = s.ps[p.id].bot,
      rate = s.ps[p.id].rate / 100;
    if (bot) {
      let q =
        g === 2
          ? b
          : P.filter((m) => m.team !== p.team && !(m.out>t)).sort(
              (a, b) => dist(p, a) - dist(p, b),
            )[0] || b;
      let ex = q.x - p.x, ey = q.y - p.y, action = false;
      if(g===16||g===17){
        const aim=zone||L.gems.filter(v=>v.value).sort((a,b)=>dist(p,a)-dist(p,b))[0]||{x:0,y:0};
        ex=aim.x-p.x;ey=aim.y-p.y;
        action=Math.hypot(ex,ey)>3.5 && rate>.55;
        if(zone&&t%3<.45+1.15*(1-rate))ex=ey=0;
      }else if (g === 2) {
        const dir = p.team ? -1 : 1;
        if (dir*ex < -0.3) ey += (p.y > 0 ? 1 : -1)*1.6;
        else ey += b.y*0.16;
        action = dist(p,b)<2.1;
      } else if (g===3) {
        ex = -p.x*.15;
        ey = -p.y*.15;
        for(let i=0;i<6;i++) {
          const h=hazard(i,t+rate*.19), d=dist(h,p);
          if(d < 1.5+rate*1.6) {
            ex += (p.x-h.x)*3/(.12+d*d);
            ey += (p.y-h.y)*3/(.12+d*d);
          }
        }
      } else {
        action = Math.hypot(ex,ey)<1.9+rate;
        if (Math.hypot(p.x,p.y)>rad-1.6 && !action) {
          ex=-p.x;ey=-p.y;
        }
      }
      k=(ex>.1?8:ex<-.1?2:0)|(ey>.1?4:ey<-.1?1:0)|(action?16:0);
      if (g===4) {
        const goal=g===4 ? spawnLane(r,j) : rate>.55 ? padAt(Math.floor((p.prog+25)/50)) : 0;
        k=1|(p.side>goal+.25?2:p.side<goal-.25?8:0)|
          (g===4 && p.prog%9>5.5 && p.prog%9<7.1 ?16:0);
      }
      if(g!==5 && g!==6 && (t+j*.37)%1.9 < (1-rate)*.46) k=0;
      if (g === 5) culturalDuel.bot(L, j, t, rate);
      if (g === 6 && p.flag !== Math.floor(t) && t % 1 > 0.5) {
        p.flag = Math.floor(t);
        if (Math.random() < rate) p.points += Math.random() < rate ? 20 : 10;
      }
    }
    if (g === 5 || g === 6) continue;
    let dx = +!!(k & 8) - !!(k & 2),
      dy = +!!(k & 4) - !!(k & 1),
      m = Math.hypot(dx, dy) || 1;
    if (g === 4) {
      if (k & 16 && t - p.last > 0.93) p.last = t;
      p.air = Math.max(0, 1.8 - 12 * (t - p.last - 0.39) ** 2);
      p.side = clamp(p.side + dt * dx * 6, -4, 4);
      let next = Math.max(0, p.prog - dt * dy * (bot ? 4 + rate * 3 : 7));
      if ((next % 9 > 7.2 && p.air < 0.22) || Math.abs(p.side) > 3.4) {
        next = Math.floor(next / 9) * 9;
        p.side = spawnLane(r,j);
      }
      p.prog = next;
      p.points = Math.floor(next * 10);
      continue;
    }
    if (p.out > t) continue;
    let dash = k & 16 && t - p.last > 1.16;
    if (dash) {
      p.last=t;
      if(g===3)p.inv=Math.max(p.inv||0,t+.21);
    }
    let power = dash ? 10 : 0;
    p.vx = p.vx * 0.88 + (dx / m) * (0.63 + power);
    p.vy = p.vy * 0.88 + (dy / m) * (0.63 + power);
    p.x += dt * p.vx;
    p.y += dt * p.vy;
    if(g===16||g===17){
      p.x=clamp(p.x,-9.6,9.6);p.y=clamp(p.y,-5.6,5.6);
      if(zone){
        if(zone.hot && dist(p,zone)<=zone.r)p.points++;
      }else for(const gem of L.gems){
        if(gem.value && dist(p,gem)<.94){p.points+=gem.value;gem.value=0}
      }
    }else if (g === 2) {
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
      if(!p.near)p.near=Array(6).fill(false);
      orbs.forEach((q,j)=>{
        const d=dist(p,q);
        if(d<1.16)p.near[j]=false;
        else if(d<1.65 && !(t<p.inv))p.near[j]=true;
        else if(d>2 && p.near[j]){
          p.near[j]=false;
          if(!(t<p.inv))p.grazes=(p.grazes||0)+1;
        }
      });
      let hit = orbs.some(
        (q) => dist(p, q) < 1.16,
      );
      if (hit && !(t < p.inv)) {
        p.inv = t + 1.15;
        p.hits = (p.hits || 0) + 1;
      }
      p.points = Math.max(0, Math.floor(t * 10) + (p.grazes||0)*5 - (p.hits || 0) * 25);
    } else {
      if (g!==1 && Math.hypot(p.x, p.y) > rad) {
        p.x = p.y = p.vx = p.vy = 0;
        p.out = t + 1.25;
        p.falls = (p.falls || 0) + 1;
        if (g === 7) p.points = Math.max(0, p.points - 5);
      }

    }
  }
  if(g===1 || g===7 || g===17) {
    // Impulsions symétriques, une résolution par paire.
    for(let i=0;i<P.length;i++) for(let j=i+1;j<P.length;j++){
      const p=P[i], q=P[j], d=dist(p,q);
      if (p.out>t || q.out>t || d>=1.22) continue;
      const nx=d?(q.x-p.x)/d:1, ny=d?(q.y-p.y)/d:0, pen=(1.22-d)/2;
      p.x-=nx*pen;p.y-=ny*pen;q.x+=nx*pen;q.y+=ny*pen;
      let impulse=Math.max(0, ((p.vx-q.vx)*nx+(p.vy-q.vy)*ny)*.55);
      function shove(a,b,dir){
        if(t-a.last>=.25 || b.inv>t || a.team===b.team)return;
        b.vx+=dir*nx*13; b.vy+=dir*ny*13;
        b.inv=t+.62;
        if(g===7)a.points+=10;
      }
      shove(p,q,1);shove(q,p,-1);
      p.vx-=impulse*nx;p.vy-=impulse*ny;
      q.vx+=impulse*nx;q.vy+=impulse*ny;
    }
  }
  if(g===1)sumoResolve(L,t);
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
      if (Math.abs(b.y) < 2.33 - .43) {
        L.sc[b.x > 0 ? 0 : 1]++;
        b.x = b.y = b.vx = b.vy = 0;
        P.forEach((v,j)=>{
          v.x=v.team?5:-5;v.y=spawnY(r,j);v.vx=v.vy=0;
        });
      } else {
        b.x = clamp(b.x, -10, 10);
        b.vx *= -1;
      }
    }
    for (let p of P) p.points = L.sc[p.team];
  }
}
function hazard(n, t) {
  t+=.022*Math.max(0,t-8)**2;
  return {
    x: 9 * Math.sin(t * (0.67 + n * 0.11) + n * 7),
    y: 5 * Math.cos(t * (0.86 + n * 0.067) + n * 5),
  };
}
function advance(s,L,now){
  const ms = Math.max(0, Math.min(now,s.round.end)-s.round.start);
  const targetTick = Math.floor(ms/20);
  L.tick ??= 0;
  while (!L.done18 && L.tick < targetTick) {
    L.elapsed = ++L.tick/50;
    simulate(s,L,.02,L.elapsed);
  }
  return ms/1000;
}
function frame(s,L,now){
  const t=advance(s,L,now);
  const g = s.round.game;
  const ms = Math.min(now, s.round.end) - s.round.start;
  const quizState = g === 5 ? culturalDuel.publicState(L, ms) : null;
  return {
    sumo:L.sumo?{...L.sumo}:undefined,
    fx:L.fx,
    gems:g===16?(L.gems||gems14(0)):undefined,
    seq: ++L.seq,
    ms: now - s.round.start,
    t,
    ps: quizState?.ps ?? L.ps,
    ball: g === 2 ? L.ball : null,
    obs: g === 3 ? Array.from({ length: 6 }, (_, n) => hazard(n, t)) : null,
    quiz: quizState?.quiz ?? null,
    target: g === 6 ? target(Math.floor(t), t) : null,
  };
}
const forSeat = culturalDuel.forSeat;
function finish(s, L, now) {
  advance(s,L,now);
  if(L.sumo)s.round.sumoScores=L.ps.map(p=>p.points);
  if(s.round.festival){
    const ranked=L.ps.slice().sort((a,b)=>b.points-a.points);
    s.log=ranked.map(p=>{
      const place=ranked.findIndex(u=>u.points===p.points);
      const pts=[90,55,30][place]||15,gold=[2,1][place]||0;
      const u=s.ps[p.id];u.pts+=pts;const paid=creditGold19(u,gold);u.bestScore=Math.max(u.bestScore||0,u.pts);
      return (place+1)+". "+u.n+" · "+(s.round.game===0?racerLabel18(p):L.sumo?p.points+" / 2 manches":p.points)+" → +"+pts+" pts · +"+paid+" or";
    }).join("\n");
    s.phase="result";s.end+=now-s.pause;s.pause=null;s.since=now;s.v=(s.v||0)+1;return;
  }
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
        ? racerLabel18(p)
        : L.sumo?p.points+" / 2 manches":p.points;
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
  s.log = (tie ? "Égalité en tête\n" : "") + label.join("\n");
  s.phase = "result";
  s.since = now;
  s.end += now - s.pause;
  s.pause = null;
  s.v++;
}
module.exports = { forSeat, open, prepare, frame, finish, command };
