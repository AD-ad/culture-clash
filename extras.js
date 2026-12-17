styles.push(
  ...items.slice(13, 40).map((_, j) => slots11[j % 9]),
  "Plumes de jade",
  "Cornes du néant",
);
const liveTips = [
  "30 s • Maintiens Z pour accélérer, Q et D pour compenser les virages, S pour freiner. Le kart suit la piste. Évite les bandes rouges et vise les chevrons turquoise pour un turbo. Un tour fait 250 m.",
  "24 s • ZQSD pour bouger, Espace pour charger. Pousse tes rivaux hors du cercle qui rétrécit. Chaque chute coûte 40 points.",
  "40 s • ZQSD pour courir et pousser le ballon, Espace pour sprinter. Les bleus marquent à droite et les rouges à gauche.",
  "25 s • ZQSD pour esquiver les six orbes rouges. Chaque impact coûte 25 points.",
  "25 s • Maintiens Z pour courir. Espace pour sauter au bord jaune. Q et D pour ajuster ta trajectoire. Tu repars du dernier bloc après une chute.",
  "6 questions · Chacun a 6 secondes et un essai privé. Toute bonne réponse vaut 100 points. La solution apparaît ensuite pendant 2 secondes.",
  "20 s • Clique sur les cibles mobiles. Centre +20, cercle +10, raté −3. Une cible par seconde.",
  "25 s • ZQSD pour te déplacer et Espace pour charger. Touche un rival pendant ta charge pour gagner 10 points. Une chute coûte 5 points.",
];
liveTips.push(...themeList.map(()=>liveTips[5]));
function configs(host) {
  function sel(k, title, values) {
    return (
      "<label>" +
      title +
      "<select " +
      (host ? "" : "disabled") +
      " onchange=\"send('config',{k:'" +
      k +
      "',v:+this.value})\">" +
      values
        .map(
          (n, j) =>
            '<option value="' +
            j +
            '" ' +
            (s[k] === j ? "selected" : "") +
            ">" +
            n +
            "</option>",
        )
        .join("") +
      "</select></label>"
    );
  }
  return (
    '<div class="config">' +
    sel(
      "variant",
      "Mode",
      mode === "local" ? modes11.map((n, i) => (i === 2 ? "" : n)) : modes11,
    ) +
    (s.variant === 2
      ? sel("game", "Épreuve", gameList) + sel("format", "Format", formats)
      : s.variant === 3
        ? sel("level", "Quiz", difficulty)
        : "<small>" + difficulty[s.level] + "</small>") +
    "</div>" +
    (s.variant === 4
      ? "<p>18+ · Quiz et votes secrets. Avant le dé, ouvre Le Zinc pour distribuer des gorgées virtuelles. Deux classements. Toasts libres, soft ou passe.</p>"
      : "")
  );
}
let pauseAt = 0;
function settings() {
  $(".menu8").open = false;
  let can = token && me === 0 && !["lobby", "live", "end"].includes(s.phase);
  if (
    mode === "local" &&
    !playing &&
    !animation11 &&
    !["lobby", "end"].includes(s.phase)
  )
    pauseAt = Date.now();
  dlg.innerHTML =
    '<div class="stack">' +
    cap("Culture Clash XII") +
    "<h2>Paramètres</h2>" +
    presets12
      .map((x) =>
        btn(x, "qualityPick('" + x + "')", profile12 === x ? "sel" : ""),
      )
      .join("") +
    audioPanel12()+"<small>Qualité au prochain changement de scène</small>" +
    btn(
      muted ? "Réactiver le son" : "Couper le son",
      "audioToggle();settings()",
    ) +
    (can
      ? act("Pause pour tout le salon", "pause")
      : pauseAt
        ? cap("Jeu en pause")
        : cap("La partie continue")) +
    btn("Retour", "closeBox()") +
    "</div>";
  if (!dlg.open) dlg.showModal();
}
dlg.addEventListener("close", () => {
  if (pauseAt) {
    let d = Date.now() - pauseAt;
    for (let key of ["end", "since", "until", "pause"]) if (s[key]) s[key] += d;
    pauseAt = 0;
  }
});
function qualityPick(x) {
  profile12=x;applyProfile12();
  localStorage.setItem("cc-quality", x);
  settings();
}
function bag(j) {
  const p=s.ps[j],look=p.look||[], active=actor(s)===j ? s.item : null;
  dlg.innerHTML=`<div class="stack bag12"><div class="row">${cap(esc(p.n)+" · "+classes[rank(p.id)])}${btn("Fermer","closeBox()","small")}</div>
    <div class="forgeShow"><canvas width="340" height="286"></canvas>
    <div><h2>Inventaire</h2><b>${p.g} or · ${p.pts} pts</b><p>${passive[p.id]}</p></div></div>
    <div class="perk12 ${attuned12(p)?"setOn":""}">${attuned12(p)?"✓ Affinité active":"Affinité inactive"} · +1 or par défaite avec au moins une pièce de collection de ta classe.</div>
    <div class="bagGrid">${look.slice().reverse().map(k=>`<div class="tier${tier114(k)}">${sigil114(k)}<div><b>${items[k][0]}</b><small>${active===k?"Actif ce tour":"Apparence"} · ${styles[k]}</small>${active===k?items[k][1]:""}${k>=13&&k<31?"<small>Forge → "+items[k+9][0]+" · 2 or</small>":""}</div></div>`).join("")||"Aucun accessoire équipé."}</div></div>`;
  paintHero(dlg.querySelector("canvas"), p);
  dlg.showModal();
}
function lineup() {
  let r = s.round;
  page(
    card(
      cap(
        (formats[r.format] || "Deux équipes") +
          " • " +
          (r.format > 1 ? "Moyenne par équipe" : "Individuel"),
      ) +
        "<h2>" +
        gameList[r.category>=0?8+r.category:r.game] +
        "</h2><p>" +
        liveTips[r.game] +
        "</p>" +
        r.ids
          .map(
            (i, j) =>
              '<div class="row chip"><b>' +
              (r.format >= 2 ? "Équipe " + (r.teams[j] + 1) + " · " : "") +
              esc(s.ps[i].n) +
              "</b>" +
              (r.ready.includes(i) ? "✓ Prêt" : "En attente") +
              "</div>",
          )
          .join("") +
        (r.ids.includes(me) && !r.ready.includes(me)
          ? act("Je suis prêt", "checkin")
          : "Attente des joueurs…") +
        (me === 0 ? btn("Finir", "endBox()", "small") : ""),
    ),
  );
}
let streamLife;
function realtime() {
  streamLife?.abort();
  let r = s.round,
    g = r.game,
    id = r.ids.indexOf(me),
    ctrl = new AbortController(),
    signal = ctrl.signal,
    keys = 0, keyboard = 0, touch = 0,
    seq = Date.now(),
    data,
    previous,
    received = 0,
    lastScore = "",
    smoothed = null,
    pending13=null, idx = -1;
  page(
    '<div class="realtime"><canvas width="1100" height="660"></canvas><div class="livebar"><b>' +
      gameList[r.category>=0?8+r.category:g] +
      '</b><strong id="clock"></strong><span id="results"></span><div id="hint12" style="color:#76ffe0;font-size:14px"></div></div><div id="ready11"></div><div id="buzzer"></div></div>',
  );
  streamLife = ctrl;
  let el = $(".realtime canvas"),
    ctx = g === 6 ? el.getContext("2d") : null;
  function post(obj = {}) {
    if (
      id < 0 ||
      signal.aborted ||
      ((g === 5 || g === 6) && obj.answer == null && obj.x == null)
    )
      return;
    api("input", { ...obj, keys, start: r.start, seq: ++seq }).catch(() => {});
  }
  const codes = {
    z: 1,
    w: 1,
    arrowup: 1,
    q: 2,
    a: 2,
    arrowleft: 2,
    s: 4,
    arrowdown: 4,
    d: 8,
    arrowright: 8,
    " ": 16,
  };
  for (let ev of ["keydown", "keyup"])
    window.addEventListener(
      ev,
      (e) => {
        let bit = codes[e.key.toLowerCase()];
        if (g !== 5 && g !== 6 && bit && !e.repeat) {
          e.preventDefault();
          keyboard = ev === "keydown" ? keyboard | bit : keyboard & ~bit;
          keys = keyboard | touch;
          post();
        }
      },
      { signal },
    );
  window.addEventListener(
    "blur",
    () => {
      keys = keyboard = touch = 0;
      post();
    },
    { signal },
  );
  if (id >= 0 && g !== 5 && g !== 6)
    thumbPad(g, el, (mask) => {
      touch = mask;
      keys = keyboard | touch;
      post();
    });
  if (g === 6)
    el.onpointerdown = (e) => {
      let b = el.getBoundingClientRect();
      post({
        at: data?.t,
        x: ((e.clientX - b.left) / b.width) * 20 - 10,
        y: ((e.clientY - b.top) / b.height) * 12 - 6,
      });
    };
  // Render between two authoritative snapshots. Never interpolate a fall or goal.
  function sample() {
    if (!previous || data.t - previous.t > 0.16 || data.t <= previous.t)
      return data;
    const alpha = Math.min(
      1,
      (performance.now() - received) / (1000 * (data.t - previous.t)),
    );
    const blend = (a, b) => a + (b - a) * alpha;
    smoothed ??= {
      ps: data.ps.map(() => ({})),
      obs: data.obs?.map(() => ({})),
      ball: {},
    };
    smoothed.t = blend(previous.t, data.t);
    function xy(out, a, b) {
      const warp = Math.abs(a.x - b.x) + Math.abs(a.y - b.y) > 3;
      out.x = warp ? b.x : blend(a.x, b.x);
      out.y = warp ? b.y : blend(a.y, b.y);
    }
    data.ps.forEach((v, i) => {
      const u = previous.ps[i],
        out = smoothed.ps[i];
      Object.assign(out, v);
      if (v.prog < u.prog || v.out !== u.out) return;
      xy(out, u, v);
      for (const field of ["prog", "side", "air"])
        out[field] = blend(u[field], v[field]);
    });
    if (data.ball) xy(smoothed.ball, previous.ball, data.ball);
    data.obs?.forEach((v, i) => xy(smoothed.obs[i], previous.obs[i], v));
    return smoothed;
  }
  function update(d) {
    if (data && d.seq <= data.seq) return;
    previous = data;
    received = performance.now();
    data = d;
    let left = (r.end - r.start - d.ms) / 1000;
    $("#ready11").textContent =
      d.ms < 0 ? Math.ceil(-d.ms / 1000) : d.ms < 450 && g!==5 && g!==6 ? "GO" : "";
    $("#clock").textContent =
      Math.max(0, Math.min(left, (r.end - r.start) / 1000)).toFixed(1) + " s";
    const scoreHTML = d.ps
      .map(
        (p, j) =>
          '<span style="color:' +
          (p.id === me ? "#ffde5c" : "#fff") +
          '">' +
          esc(s.ps[p.id].n) +
          " " +
          (g === 0
            ? Math.floor(p.points / 250) + " T · " + (p.points % 250) + " m"
            : p.points) +
          "</span>",
      )
      .join("　");
    if (scoreHTML !== lastScore) {
      $("#results").innerHTML = scoreHTML;
      lastScore = scoreHTML;
    }
    let player = d.ps[id];
    if (player && g!==5 && g!==6) {
      const remaining = player.last + (g===4?.93:1.16) - d.t;
      const hint=g===0 ? (Math.round(player.vel*3.6)+" km/h · "+ (player.boost>d.t?"TURBO !":Math.abs(player.side)>4?"Hors piste":"Vise le turquoise")) :
        g===3 ? (player.hits||0)+" impact(s)" : player.out>d.t?"Retour…" :
        remaining>0 ? "Recharge · "+remaining.toFixed(1)+" s" :
        g===4 ? (player.prog%9>5 && player.prog%9<7.2?"SAUTE !":"Saut prêt") :
        g===2 ? "Sprint prêt · "+(player.team?"←":"→") : "Charge prête";
      $("#hint12").textContent=hint;
    }
    if (d.ms < 0) return;
    if(g===5) {
      const q=d.quiz, reveal=q.correct!==null;
      if(idx!==q.i) {
        idx=q.i;
        pending13=null;
        $("#buzzer").innerHTML=card(
          '<div class="top13">'+cap((q.opts[0]==="Vrai"?"Vrai ou faux":q.opts.length===2?"Pile ou face":"Choix multiple")+" · "+(idx+1)+" / 6")+'<b id="remain13"></b></div>'+
          '<progress id="quizTime" max="6"></progress><h3>'+esc(q.prompt)+'</h3><div class="pair">'+
          q.opts.map((v,i)=>'<button><small>'+String.fromCharCode(65+i)+'</small>'+esc(v)+'</button>').join("")+
          '</div><div role="status" id="status13"></div>');
        $("#buzzer").querySelectorAll("button").forEach((el,k)=>el.onclick=()=>{
          if(id<0||pending13!==null||data.quiz.correct!==null||data.quiz.mine!==null||idx!==q.i)return;
          pending13=k;
          el.classList.add("marked13");
          $("#status13").textContent="Envoi…";
          api("input",{answer:k,index:idx,start:r.start,seq:++seq}).catch(()=>{
            if(!signal.aborted&&idx===q.i)pending13=null;
          });
        });
      }
      const marked=q.mine??pending13;
      $("#quizTime").value=q.left;
      $("#remain13").textContent=reveal?"Correction":Math.ceil(q.left)+" s";
      $("#buzzer").querySelectorAll("button").forEach((el,k)=>{
        el.disabled=id<0||reveal||marked!==null;
        el.classList.toggle("marked13",marked===k&&!reveal);
        el.classList.toggle("wrong13",reveal&&q.mine===k&&k!==q.correct);
        el.classList.toggle("solution",reveal&&k===q.correct);
      });
      const msg=reveal ? ((id<0?"Solution":q.mine===null?"Temps écoulé":q.mine===q.correct?"✓ Bien joué · +100 pts":"Raté")+" · "+q.opts[q.correct]) :
        id<0?"Spectateur · réponses privées":q.mine!==null?"✓ Réponse enregistrée · choix privé":pending13!==null?"Envoi…":"À toi de jouer · chacun a un essai";
      if($("#status13").textContent!==msg)$("#status13").textContent=msg;
    }
    if (g === 6) {
      if(player?.flag===Math.floor(d.t)){ctx.clearRect(0,0,1100,660);return;}
      let X = 550 + d.target.x * 55,
        Y = 330 + d.target.y * 55;
      ctx.clearRect(0, 0, 1100, 660);
      for (let [b, f] of [
        [58, "#6cfce3"],
        [45, "#181f45"],
        [26, "#ffb94b"],
        [7, "white"],
      ]) {
        ctx.beginPath();
        ctx.arc(X, Y, b, 0, TA);
        ctx.fillStyle = f;
        ctx.fill();
      }
    }
  }
  if (g !== 5 && g !== 6) {
    try {
      arenaScene(el, r, Math.max(0, id), sample);
    } catch {
      dispose3D();
      const flat = el.cloneNode(false);
      el.replaceWith(flat);
      const c = flat.getContext("2d");
      function draw() {
        if (signal.aborted || !flat.isConnected) return;
        requestAnimationFrame(draw);
        const d = sample();
        if (!d) return;
        if (flat.width !== flat.clientWidth) flat.width = flat.clientWidth;
        if (flat.height !== flat.clientHeight) flat.height = flat.clientHeight;
        c.resetTransform();
        c.clearRect(0, 0, flat.width, flat.height);
        c.translate(flat.width / 2, flat.height / 2);
        const scale = Math.min(flat.width / 24, flat.height / 21);
        c.scale(scale, scale);
        c.fillStyle = "#223c62";
        function circle(x, y, size, color) {
          c.beginPath();
          c.arc(x, y, size, 0, Math.PI * 2);
          c.fillStyle = color;
          c.fill();
        }
        const focus = d.ps[Math.max(id, 0)];
        if (g === 1 || g === 7)
          circle(0, 0, g === 1 ? 8 - 0.17 * d.t : 8, "#48396b");
        else if (g === 4) {
          for (let j = 0; j < 30; j++)
            c.fillRect(-3.5, focus.prog - j * 9 - 3.2, 7, 7.2);
        } else if (g === 0) {
          c.fillRect(-5, -12, 10, 24);
          c.fillStyle = "#ff8569";
          for (const x of [-5, 4]) c.fillRect(x, -12, 1, 24);
          c.fillStyle="#37ffdc";
          const stripe = Math.floor((focus.prog+29)/50);
          c.fillRect([2.4,-2.4,0,2.4,-2.4][stripe%5]-1.15,focus.prog-25-stripe*50,2.3,4);
          c.fillStyle = "white";
          for (let j = -5; j < 6; j++)
            c.fillRect(0, j * 3 + (focus.prog % 3), 0.12, 1);
        } else c.fillRect(-10, -6, 20, 12);
        if (g === 2) {
          c.fillStyle = "#1b705b";
          c.fillRect(-10, -6, 20, 12);
          c.strokeStyle = "#cafce2";
          c.lineWidth = 0.07;
          c.strokeRect(-10, -6, 20, 12);
          c.fillStyle = "#cafce2";
          c.fillRect(0, -6, 0.06, 12);
          c.beginPath();
          c.arc(0, 0, 1.94, 0, Math.PI * 2);
          c.stroke();
          c.fillStyle = "#53baff";
          c.fillRect(-10.5, -2.33, 0.5, 4.66);
          c.fillStyle = "#ff7575";
          c.fillRect(10, -2.33, 0.5, 4.66);
        }
        d.obs?.forEach((v) => circle(v.x, v.y, 0.55, "#ff573f"));
        if (d.ball) circle(d.ball.x, d.ball.y, 0.43, "white");
        for (const v of d.ps) {
          if (v.out > d.t) continue;
          const x = g === 0 || g === 4 ? v.side : v.x,
            y = g === 0 || g === 4 ? 4 + focus.prog - v.prog : v.y;
          circle(x, y, 0.58 + v.air * 0.12, v.team % 2 ? "#ff7575" : "#53baff");
          c.textAlign = "center";
          c.font = "bold .7px sans-serif";
          c.fillStyle = v.id === me ? "#ffdd60" : "white";
          c.fillText(s.ps[v.id].n, x, y - 0.9);
        }
      }
      draw();
    }
  }
  timer = setInterval(() => {
    if (keys && g !== 5 && g !== 6) post();
    if (time() > r.end + 1000) request("poll").catch(() => {});
  }, 190);
  async function connect() {
    try {
      let res = await fetch("/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, token }),
        signal,
      });
      if (!res.ok) throw Error();
      let reader = res.body.pipeThrough(new TextDecoderStream()).getReader(),
        buffer = "";
      while (!signal.aborted) {
        let x = await reader.read();
        if (x.done) break;
        buffer += x.value;
        let lines = buffer.split("\n");
        buffer = lines.pop();
        if (lines.length) {
          let d = JSON.parse(lines.at(-1));
          if (d.done) {
            await request("poll");
            return;
          }
          if (!signal.aborted) update(d);
        }
      }
    } catch {}
    if (!signal.aborted)
      setTimeout(() => {
        if (!signal.aborted) connect();
      }, 500);
  }
  connect();
}
Object.assign(window, { bag, settings, qualityPick });
function arenaScene(el, r, focus, get) {
  let e = (active3D = engine(el, 3)),
    { scene3: sc, cam, mesh, loop } = e,
    g = r.game,
    B = batch(),
    cub = B.cub,
    R = diceSeed(121);
  sc.background = new V.Color("#8ddafb");
  sc.fog = new V.Fog(0x9fe5fc, 32, 115);
  sc.children[0].intensity = 2.15;
  let team = r.ids.map((i, j) => {
    let obj = holder(sc),
      a = figure(obj, s.ps[i]);
    a.scale.setScalar(g === 0 ? 0.52 : 0.54);
    let color = r.teams[j] % 2 ? "#ff6461" : "#388dff";
    if (g === 0) {
      a.position.y = 0.6;
      for (let x of [-0.8, 0.8])
        for (let z of [-0.82, 0.82])
          mesh(
            obj,
            "cyl",
            [0.42, 0.42, 0.3, 12],
            0x151632,
            x,
            0.43,
            z,
          ).rotation.z = Pi / 2;
      mesh(obj, "box", [1.61, 0.62, 2.38], dyes[s.ps[i].id], 0, 0.62, 0);
      mesh(obj, "box", [1.87, 0.17, 0.51], 0x1a2442, 0, 1.04, -1.05);
      for (let x of [-0.61, 0.61])
        mesh(obj, "box", [0.31, 0.17, 0.16], 0xff4933, x, 0.75, -1.16);
    } else mesh(obj, "cyl", [0.61, 0.61, 0.09, 18], color, 0, 0.045);
    badge11(
      obj,
      s.ps[i].n,
      0,
      g === 0 ? 2.72 : 2.08,
      0,
      i === me ? "#ffdb56" : "white",
      2.55,
    );
    return { obj, a };
  });
  let ring,
    ball,
    obs = [];
  function path11(t, side, y = 0) {
    let a = (t * TA) / 250,
      d = 39 + 5 * Math.sin(3 * a) + side;
    return [d * Math.cos(a), y, d * Math.sin(a)];
  }
  cub(0, -1.35, 0, 201, 1, 201, "#1da5ac");
  if (g === 0) {
    for (let i = 0; i < 250; i++) {
      let band = (a, b, f, h = 0) =>
        B.face(
          path11(i, b, h),
          path11(i, a, h),
          path11(i + 1, a, h),
          path11(i + 1, b, h),
          f,
        );
      band(-6, 6, "#45495c");
      if(i%50>=25 && i%50<=28) {
        const mid=-[2.4,-2.4,0,2.4,-2.4][Math.floor(i/50)];
        band(mid-1.15,mid+1.15,"#10d9ba",.03);
        for(let sign of [-1,1]) {
          const edge=mid+sign;
          B.face(path11(i,edge,.045),path11(i+.6,mid,.045),
            path11(i+.95,mid,.045),path11(i+.35,edge,.045),"#edffb3");
        }
      }
      if (i % 5 < 3) band(-0.1, 0.1, "#ffec9c", 0.015);
      for (let side of [-1, 1]) {
        band(
          side === 1 ? 4 : -5.5,
          side === 1 ? 5.5 : -4,
          i % 4 < 2 ? "#ff4141" : "#ffffff",
          0.02,
        );
        let [x, y, z] = path11(i, 6 * side);
        cub(x, 0.25, z, 1.6, 0.59, 1.6, i % 6 < 3 ? "#1e2b50" : "#ffb239");
      }
      if (!i) {
        for (let j = -5; j < 5; j++)
          band(j, j + 1, j % 2 ? "#ffffff" : "#111637", 0.04);
        cub(39, 5, 0, 14, 1.6, 0.65, "#212a47");
        for (let j of [-6, 6]) cub(39 + j, 2.4, 0, 0.44, 5, 0.44, "#ffd344");
        badge11(sc, "SUNSET GP", 39, 5, -0.4, "#ffffaa", 6);
      }
    }
    for (let i = 0; i < 80; i++) {
      let a = (i * TA) / 80,
        x = Math.cos(a) * 76,
        z = Math.sin(a) * 76,
        h = 9 + R() * 23;
      for (let k = 0; k < 5; k++)
        cub(
          x,
          (h * k) / 5,
          z,
          16 - 2.6 * k,
          h / 5 + 1,
          17 - 2.6 * k,
          k === 4 ? "#fff5cd" : k % 2 ? "#438482" : "#378875",
        );
      if (i % 4 === 0) cub(x, 22 + R() * 10, z, 14, 2, 7, "#fffde6");
    }
    for (let a = 0; a < 248; a += 8) {
      let [x, y, z] = path11(a, 7.6),
        [u, v, l] = path11(a + 4, 7.6);
      cub(x, 2.1, z, 0.28, 4.6, 0.28, "#192445");
      cub(x, 4.2, z, 1.85, 0.29, 1.85, "#ffcf50");
      if (a % 16 === 0) {
        cub(u, 1.8, l, 0.38, 4.9, 0.38, "#0e584c");
        cub(u, 4.5, l, 2.2, 1.25, 1.85, "#ef4c62");
      }
    }
    for (let i = 0; i < 320; i++) {
      let [x, y, z] = path11(R() * 250, (R() < 0.5 ? 1 : -1) * (10 + R() * 20)),
        h = 2 + 7 * R();
      cub(x, -0.64, z, 7, 0.96, 7, "#76bb55");
      cub(x, h * 0.3, z, 0.67, h, 0.67, "#9b5736");
      for (let j = 0; j < 3; j++)
        cub(
          x,
          h * 0.65 + j * 1.35,
          z,
          4 - j,
          1.7,
          4 - j,
          ["#1f8158", "#48b754", "#98d54e"][j],
        );
    }
  } else if (g === 4) {
    for (let n = 0; n < 30; n++) {
      cub(0, -0.52, -n * 9 - 3.6, 7, 1, 7.2, n % 2 ? "#4c68ab" : "#6577ce");
      cub(0, 0, -n * 9 - 6.89, 7, 0.13, 0.61, "#ffdc62");
      for (let j of [-4, 4]) cub(j, 0.44, -n * 9, 1, 1.9, 1, "#ff8549");
    }
  } else {
    cub(0, -0.81, 0, 45, 1.1, 38, "#262655");
    for (let j of [-1, 1]) {
      for (let l = -16; l <= 16; l++) {
        cub(l, 0.06, j * 8.46, 1, 0.71, 0.45, l % 5 ? "#392c6c" : "#41cccf");
        for (let i = 0; i < 6; i++) {
          let h = i * 0.43,
            z = j * (9 + i),
            f = ["#696cac", "#e55560", "#ffca43", "#40b6a4"][
              Math.floor(R() * 4)
            ];
          cub(l, h - 0.61, z, 1, 1.43, 1, "#343862");
          let dy = 0.53 + R() * 0.38;
          cub(l, h + dy, z, 0.65, 0.79, 0.59, f);
          cub(
            l,
            h + dy + 0.59,
            z,
            0.51,
            0.51,
            0.51,
            R() < 0.5 ? "#ffc093" : "#935436",
          );
          cub(l, h + dy + 0.83, z, 0.6, 0.18, 0.6, f);
        }
      }
      for (let u of [-1, 1]) {
        cub(12.5 * j, 1.6, u * 7.4, 0.22, 4, 0.22, "#acafcd");
        for (let k = 0; k < 4; k++)
          cub(
            j * (12.67 + k * 0.42),
            3.2 + 0.22 * Math.sin(k),
            u * 7.4,
            0.45,
            1,
            0.12,
            j < 0 ? "#498afc" : "#e65663",
          );
      }
      for (let a = -7; a <= 7; a++) {
        cub(15 * j, 0.3, a, 3, 1.3, 1, "#54547f");
        cub(j * 13.4, 0.11, a, 0.24, 0.47, 1, a % 4 ? "#7350d4" : "#ffb234");
      }
    }

    if (g === 1 || g === 7) {
      ring = mesh(sc, "cyl", [8, 8, 0.68, 48], 0xb65357, 0, -0.35);
      mesh(ring, "cyl", [7.66, 7.66, 0.08, 48], 0xffc971, 0, 0.34);
      mesh(ring, "cyl", [7.44, 7.44, 0.08, 48], 0x3e528a, 0, 0.36);
    } else {
      for (let i = -10; i < 10; i++)
        cub(i + 0.5, -0.4, 0, 1, 0.8, 12, i % 2 ? "#309c75" : "#32ac78");
      cub(0, 0.01, 0, 0.09, 0.04, 12, "#fcfff5");
      if (g === 2) {
        for (let side of [-1, 1]) {
          cub(0, 0.021, side * 5.87, 20, 0.035, 0.086, 0xffffff);
          cub(9.91 * side, 0.021, 0, 0.088, 0.035, 11.8, 0xffffff);
          cub(6.7 * side, 0.021, 0, 0.08, 0.04, 7.19, 0xffffff);
          for (let z of [-3.56, 3.56])
            cub(8.32 * side, 0.021, z, 3.3, 0.04, 0.08, 0xffffff);
          for (let n = -5; n <= 5; n++)
            cub(11 * side, 1, n * 0.44, 0.027, 2, 0.028, 0xd1d9e3);
          for (let n = 0; n < 6; n++)
            cub(11 * side, n * 0.4, 0, 0.028, 0.03, 4.52, 0xd1d9e3);
        }
        mesh(sc, "torus", [1.94, 0.058, 4, 48], 0xffffff, 0, 0.036).rotation.x =
          Pi / 2;
        ball = mesh(sc, "sphere", [0.43, 18, 14], 0xfffce9, 0, 0.45);
        for (let j of [-10, 10]) {
          let f = j < 0 ? "#388dff" : "#ff6461";
          for (let k of [-2.33, 2.33]) cub(j, 1, k, 0.24, 2.5, 0.24, f);
          cub(j, 2.26, 0, 0.24, 0.22, 4.92, f);
        }
      } else
        for (let j = 0; j < 6; j++)
          obs.push(mesh(sc, "sphere", [0.55, 12, 10], 0xff3333, 0, 0.58));
    }
  }
  B.mesh(sc, false);
  cam.position.set(0, 19, 14);
  cam.lookAt(0, 0, 0);
  let camSide=0;
  loop((now, dt) => {
    let d = get();
    if (!d) return;
    if (g !== 0 && g !== 4) {
      const z = Math.max(1, 1.22 / cam.aspect);
      cam.position.set(0, 19 * z, 14 * z);
      cam.lookAt(0, 0, 0);
    }
    let time = d.t;
    d.ps.forEach((p, i) => {
      let { obj, a } = team[i];
      obj.visible = !(time < p.out);
      a.userData.tick(
        time,
        Math.min(1, Math.hypot(p.vx, p.vy) / 3 + Number(g === 4)),
      );
      if (g === 0) {
        let [x, y, z] = path11(p.prog, -p.side);
        obj.position.set(x, y, z);
        obj.lookAt(...path11(p.prog + 1, -p.side));
      } else if (g === 4) {
        obj.position.set(p.side, p.air, -p.prog);
        obj.rotation.y = Pi;
      } else {
        obj.position.set(p.x, 0, p.y);
        if (p.vx || p.vy) obj.rotation.y = Math.atan2(p.vx, p.vy);
      }
    });
    if (ring && g === 1) ring.scale.x = ring.scale.z = 1 - (time * 0.17) / 8;
    if (ball) ball.position.set(d.ball.x, 0.46, d.ball.y);
    obs.forEach((a, i) => a.position.set(d.obs[i].x, 0.5, d.obs[i].y));
    let p = d.ps[focus];
    if (g === 0) {
      camSide+=(p.side-camSide)*(1-Math.exp(-dt*12));
      const extra=Math.max(0,1-cam.aspect)*4;
      cam.position.set(...path11(p.prog - 7 - extra, -camSide * 0.7, 4.88+extra));
      cam.lookAt(...path11(p.prog + 6, -camSide * 0.54, 1.25));
    }
    if (g === 4) {
      cam.position.set(0, 7, 8 - p.prog);
      cam.lookAt(0, 0, -p.prog - 4);
    }
  });
}

function nightBar() {
  const r = s.bar,
    local = mode === "local";
  const i = local ? r.picks.indexOf(null) : me;
  const title = ["Même délire", "Chifoumi royal", "Dernier mot"][r.kind];
  const rule = [
    "Devine le choix de la majorité. À deux, essayez de choisir la même réponse.",
    "Affronte tout le monde avec un signe. Gagne plus de duels que tu n’en perds. Pierre bat ciseaux, ciseaux bat feuille, feuille bat pierre.",
    "Tout le monde répond à la même question en secret. Chaque bonne réponse gagne.",
  ][r.kind];
  let h =
    cap("DRINKING PARTY 18+  /  TRACK " + String(r.n + 1).padStart(2, "0")) +
    "<h2>" +
    title +
    "</h2>";
  if (r.rows) {
    h += r.cancel
      ? "<b>Manche annulée · Moins de deux participants. Aucun débit.</b>"
      : "<b>" +
        esc(r.q) +
        "</b>" +
        (r.right ? "<strong>Réponse · " + esc(r.right) + "</strong>" : "");
    h += r.rows
      .map((row, j) => {
        const { k, b } = r.picks[j];
        return (
          '<div class="nightRow"><div><b>' +
          esc(s.ps[j].n) +
          "</b><br><small>" +
          (row.skip
            ? "Hors jeu"
            : esc(r.opts[k]) + (b ? " · " + barItems[b][0] : "")) +
          "</small></div><div>" +
          (row.skip
            ? ""
            : (row.win ? "★ " : row.tie ? "= " : "") +
              "+" +
              row.pts +
              " pts" +
              (row.gold ? " · +" + row.gold + " or" : "")) +
          "<br><small>◆ " +
          s.ps[j].drops +
          "</small></div></div>"
        );
      })
      .join("");
    if (!r.cancel)
      h +=
        '<div class="toastNight"><b>Toast libre</b> · ' +
        [
          "Porte un toast à la pire opinion de la table.",
          "Invente une devise pour le champion du soir.",
          "Fais une dédicace au meilleur bluff.",
        ][r.kind] +
        "<br>Une gorgée si tu veux, eau ou soft bienvenus, ou passe. Aucun effet sur le jeu.</div>";
    h +=
      me === 0 || local
        ? act("Retour au plateau →", "backBoard")
        : "<small>L’hôte relance le plateau.</small>";
  } else {
    h +=
      "<div>" +
      rule +
      "</div><small>Victoire +25 pts et 2 ◆ · Égalité +10 pts et 1 ◆ · Défaite +1 ◆</small>";
    if (i >= 0 && !r.picks[i]) {
      const p = s.ps[i];
      let old = $("#mixItem"),
        selected = old?.dataset.key === r.n + "-" + i ? +old.value : 0;
      h +=
        '<div class="nightRow"><b>' +
        esc(p.n) +
        "</b><strong>◆ " +
        p.drops +
        " jetons du Comptoir</strong></div>" +
        '<details class="mixShop" ' +
        (old?.closest("details").open && old.dataset.key === r.n + "-" + i
          ? "open"
          : "") +
        "><summary>Comptoir · " +
        barItems[selected][0] +
        "</summary>" +
        '<select aria-label="Objet de soirée" id="mixItem" data-key="' +
        r.n +
        "-" +
        i +
        '" onchange="this.previousElementSibling.textContent=\'Comptoir · \'+this.selectedOptions[0].textContent">' +
        barItems
          .map(
            ([name, cost], j) =>
              '<option value="' +
              j +
              '" ' +
              (j === selected ? "selected " : "") +
              (cost > p.drops ? "disabled" : "") +
              ">" +
              name +
              " · " +
              cost +
              " ◆</option>",
          )
          .join("") +
        "</select>" +
        barItems
          .slice(1)
          .map(
            ([name, cost, desc]) =>
              "<small>" + name + " · " + cost + " ◆ — " + desc + "</small>",
          )
          .join("") +
        "<small>Achat validé avec ta réponse, pour cette manche uniquement.</small></details>" +
        "<h3>" +
        esc(r.q) +
        '</h3><div class="nightChoices">' +
        r.opts
          .map((v, k) =>
            btn(
              esc(v),
              "send('secret',{n:" +
                r.n +
                ",k:" +
                k +
                ",b:+document.getElementById('mixItem').value})",
            ),
          )
          .join("") +
        "</div>" +
        btn(
          "Passer sans frais",
          "send('secret',{n:" + r.n + ",k:-1,b:0})",
          "small",
        );
    } else h += "<h3>Choix verrouillé</h3>";
    h +=
      cap(
        r.picks.filter(Boolean).length +
          " / " +
          r.picks.length +
          " prêts · Chrono en pause",
      ) + '<div id="barWait"></div>';
  }
  const prevY =
    $("#mixItem")?.dataset.key === r.n + "-" + i ? window.scrollY : 0;
  page('<section class="night card compact stack">' + h + "</section>");
  if (prevY) window.scrollTo(0, prevY);
  if (!r.rows && me === 0) {
    const showClose = () => {
      if (
        time() - s.since >= 45000 &&
        $("#barWait") &&
        !$("#barWait").innerHTML
      )
        $("#barWait").innerHTML = act(
          "Révéler sans les absents",
          "closeBar",
          null,
          "small",
        );
    };
    timer = setInterval(showClose, 1000);
    showClose();
  }
}

const glowArt = [
  [
    "#ff6898",
    "..w...w../.wwwwwww./.wcccccw./..wcccw../...wcw.../....w..c./....w..c./..wwwww..",
  ],
  [
    "#ffae43",
    "......cc./.....cwwc/....cwcc./...cwcc../...ccc.../..wc...../.ww....../cc......./.c.......",
  ],
  [
    "#46efbe",
    "..c...c../..wc.cw../.cwcccwc./.cwcccwc./.cwwwwwc./.cwcwcwc./.cwwwwwc./.cwccccc./..ccccc..",
  ],
  [
    "#fa7455",
    "...www.../...ccc.../..ccccc../.cwccccc./.cwwwwwc./.cwcccwc./.cwwwwwc./.cwccccc./.ccccccc.",
  ],
  [
    "#79aaff",
    "....w..../...www.../..cwwwc../..cwcwc../..ccccc../..cwcwc../.wwwwwww./....c..../...ccc...",
  ],
  [
    "#e6ef49",
    ".....cc../....cc.../...cc..w./..ccccc../.cccccc../....cc.../...cc..w./..cc...../.c.......",
  ],
];
function pixelArt(k, put) {
  const [c, pattern] = glowArt[k];
  pattern.split("/").forEach((row, y) =>
    [...row].forEach((v, x) => {
      if (v !== ".") put(x, y, v === "w" ? "#fff7dd" : c);
    }),
  );
}
function zincIcon(k) {
  let h = '<svg aria-hidden="true" viewBox="0 0 9 9">';
  pixelArt(
    k,
    (x, y, c) =>
      (h +=
        '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="1" height="1" fill="' +
        c +
        '"/>'),
  );
  return h + "</svg>";
}
function nightRank() {
  const ps = [...s.ps].sort((a, b) => (b.sent || 0) - (a.sent || 0));
  return (
    '<div class="nightRank"><h3>Gorgées virtuelles</h3><div><b>Joueur</b><b>Envois</b><b>Reçues</b></div>' +
    ps
      .map(
        (p) =>
          "<div><span>#" +
          (1 + ps.findIndex((u) => (u.sent || 0) === (p.sent || 0))) +
          " " +
          esc(p.n) +
          "</span><strong>" +
          (p.sent || 0) +
          "</strong><b>" +
          (p.taken || 0) +
          "</b></div>",
      )
      .join("") +
    "<small>Compteurs de jeu uniquement. Aucune gorgée à rattraper.</small></div>"
  );
}
function showNight() {
  dlg.innerHTML =
    '<div class="stack">' +
    cap("Points · Or · Série") +
    score().replace('class="scores"', 'class="zscore"') +
    nightRank() +
    btn("Fermer", "closeBox()") +
    "</div>";
  dlg.showModal();
}
function zincMenu(k = -1) {
  const i = actor(s),
    p = s.ps[i],
    ds = nearby(s, i);
  const lock = [
    false,
    false,
    p.trap != null || s.ps.some((u) => u.trap === p.pos),
    false,
    p.mirror,
    p.fizz,
  ];
  let h =
    '<div class="row"><h2>Le Zinc</h2>' +
    btn("Fermer", "closeBox()", "small") +
    "</div>" +
    cap(p.g + " or · 1 action avant le dé");
  if (k < 0) {
    h +=
      '<div class="zgrid">' +
      zinc
        .map(([name, cost], n) =>
          btn(
            zincIcon(n) +
              "<b>" +
              name +
              "</b><small>" +
              (lock[n] ? "Déjà actif" : cost ? cost + " or" : "Gratuit") +
              "</small>",
            "zincMenu(" + n + ")",
            "zpick",
            !!lock[n] || p.g < cost,
          ),
        )
        .join("") +
      "</div><small>Choisis un objet pour lire son effet avant de valider. Les gorgées sont virtuelles.</small>";
  } else {
    const [name, cost, desc] = zinc[k];
    h +=
      '<div class="zdesc">' +
      zincIcon(k) +
      "<h3>" +
      name +
      " · " +
      cost +
      " or</h3>" +
      desc +
      "</div>";
    const use = (title, j) =>
      btn(title, "send('zinc',{k:" + k + ",j:" + j + "})", "primary");
    h += [0, 1, 5].includes(k)
      ? cap("Sélectionne ta cible") +
        ds
          .filter((x) => k !== 1 || x.d === ds[0].d)
          .map(({ j, d }) =>
            use(
              esc(s.ps[j].n) +
                " · " +
                d +
                " case(s)" +
                (s.ps[j].mirror ? " · Renvoi !" : ""),
              j,
            ),
          )
          .join("")
      : use("Activer →", i);
    h += btn("← Objets", "zincMenu()");
  }
  dlg.innerHTML = '<div class="stack zinc">' + h + "</div>";
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
Object.assign(window, { zincMenu, showNight });
function clubDock(i, own, head) {
  const p = s.ps[i];
  return (
    '<div class="clubDock">' +
    head +
    "<b>" +
    p.g +
    " or · " +
    p.pts +
    " pts" +
    (s.item != null ? " · " + items[s.item][0] : "") +
    (p.mirror ? " · Renvoi" : "") +
    (p.fizz ? " · +6 s" : "") +
    "</b>" +
    (s.lastShot ? '<div class="zfx">' + esc(s.lastShot) + "</div>" : "") +
    "<div>" +
    btn("Scores", "showNight()") +
    btn("Sac", "bag(" + (mode === "local" ? i : me) + ")") +
    (own
      ? btn("Shop", "shop()", "", s.item != null) +
        btn(s.shot ? "Utilisé" : "Le Zinc", "zincMenu()", "zbtn", !!s.shot)
      : "") +
    "</div>" +
    (own ? act("Lancer le dé", "roll") : "") +
    "</div>"
  );
}
function thumbPad(g, el, change) {
  const pad = document.createElement("div");
  pad.className = "thumbs";
  pad.innerHTML =
    "<div>" +
    [
      ["↑", 1],
      ["←", 2],
      ["↓", 4],
      ["→", 8],
    ]
      .map(([t, k]) => '<button data-mask="' + k + '">' + t + "</button>")
      .join("") +
    "</div>" +
    ([1, 2, 4, 7].includes(g)
      ? '<button data-mask="16">' +
        (g === 4 ? "Saut" : g === 2 ? "Sprint" : "Charge") +
        "</button>"
      : "");
  el.parentNode.append(pad);
  let held = new Map();
  function update() {
    change([...held.values()].reduce((a, b) => a | b, 0));
  }
  pad.onpointerdown = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    held.set(e.pointerId, +b.dataset.mask);
    update();
  };
  pad.onpointermove = (e) => {
    if (!held.has(e.pointerId) || held.get(e.pointerId)===16) return;
    const b = document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-mask]");
    if (!b || !pad.contains(b) || +b.dataset.mask===16 || held.get(e.pointerId)===+b.dataset.mask) return;
    held.set(e.pointerId,+b.dataset.mask);
    update();
  };
  pad.onlostpointercapture =
    pad.onpointercancel =
    pad.onpointerup =
      (e) => {
        if (held.delete(e.pointerId)) update();
      };
  window.addEventListener("blur", () => held.clear(), {
    signal: streamLife.signal,
  });
}
if (location.protocol === "https:" && "serviceWorker" in navigator)
  navigator.serviceWorker.register("/sw.js").catch(() => {});
