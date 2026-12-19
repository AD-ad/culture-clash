styles.push(
  ...items.slice(13, 40).map((_, j) => slots11[j % 9]),
  "Plumes de jade",
  "Cornes du néant",
);
const liveTips = [
  "3 tours • 45 s max. Z ou ↑ pour accélérer, Q/D ou ←/→ pour tourner, S ou ↓ pour freiner. Sur tactile, touche une direction pour démarrer. Vise les boîtes dorées et les turbos turquoise. Espace ou Objet pour utiliser ton bonus. Freine en tournant pendant 0,45 s puis relâche pour un mini-turbo.",
  "ZQSD ou flèches pour bouger, Espace pour charger. Sors tes rivaux du cercle avant sa fermeture. Une sortie élimine pour la manche. Deux victoires pour gagner. À 1–1, seuls les gagnants jouent la finale. À la limite des 14 s, le plus proche du centre gagne.",
  "40 s • ZQSD pour courir et pousser le ballon, Espace pour sprinter. Les bleus marquent à droite et les rouges à gauche.",
  "25 s • ZQSD pour esquiver les six orbes rouges. Frôle puis éloigne-toi pour +5 pts. Impact −25 pts. Espace donne 0,21 s de protection. Accélération après 8 s.",
  "25 s • Maintiens Z pour courir. Espace pour sauter au bord jaune. Q et D pour ajuster ta trajectoire. Tu repars du dernier bloc après une chute.",
  "6 manches • 6 s pour répondre + 2 s de correction. Chacun a un essai privé. Bonne réponse : 100 points + 30/20/10 selon la rapidité. Six formats : QCM, vrai/faux, indices, ordre, intrus et associations.",
  "20 s • Clique sur les cibles mobiles. Centre +20, cercle +10, raté −3. Une cible par seconde.",
  "25 s • ZQSD pour te déplacer et Espace pour charger. Touche un rival pendant ta charge pour gagner 10 points. Une chute coûte 5 points.",
];
liveTips.push(...themeList.slice(0,8).map(()=>liveTips[5]));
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
    (s.variant!==2||!s.game?sel("circuit","Circuit de kart",tracks18):"")+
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
    <p>Les pièces restent visibles. Le bonus acheté agit sur le tour courant.</p>
    <div class="bagGrid">${look.slice().reverse().map(k=>`<div class="tier${tier114(k)}">${sigil114(k)}<div><b>${items[k][0]}</b><small>${active===k?"Actif ce tour":"Apparence"} · ${gearStyle19(k)}</small>${active===k?items[k][1]:""}</div></div>`).join("")||"Aucun accessoire équipé."}</div></div>`;
  paintHero(dlg.querySelector("canvas"), p);
  dlg.showModal();
}
let localArena14;
const controls14=["ZQSD + Espace","Flèches + Entrée","IJKL + U","Manette 1","Manette 2","Manette 3"];
liveTips.push("24 s · Ramasse les cristaux avant les autres. Turquoise +10, doré +25. Nouvelle vague toutes les 3 secondes. ZQSD ou flèches et Espace pour charger.","24 s · Rejoins le disque turquoise. Quand le sol devient rouge, chaque instant dans le disque rapporte des points. Charge avec Espace pour éjecter les autres.");
liveTips.push(...games15.map(row=>row[1]));
liveTips.push(liveTips[5]);
function lineup() {
  let r = s.round;
  const shared=mode==="local", humans=r.ids.filter(i=>!s.ps[i].bot);
  page(
    card(
      cap(
        (r.demo?"Festival 3D":r.festival?"Finale de manche "+(1+Math.floor(s.turn/s.ps.length)):(formats[r.format] || "Deux équipes")) +
          " • " +
          (r.format > 1 ? "Moyenne par équipe" : "Individuel"),
      ) +
        "<h2>" +
        gameList[r.category===8?26:r.category>=0?8+r.category:r.game] +(worlds18[r.game]?" · "+worlds18[r.game][1]:"")+
        "</h2><p>" +
        (r.game===0?"<b>"+tracks18[r.track||0]+"</b> · "+["Prends les tremplins roses.","Évite les rochers rayés.","Vise les arches d’hypervitesse."][r.track||0]+"<br>":"")+liveTips[r.game]+
        (!r.game?"<br><small>Turbo · Bulle de protection · Onde sur le prochain rival · Mine derrière toi. Après la première arrivée, il reste au maximum 8 s.</small>":"")+
        "</p>" +
        r.ids
          .map(
            (i, j) =>
              '<div class="row chip"><b>' +
              (r.format >= 2 ? "Équipe " + (r.teams[j] + 1) + " · " : "") +
              esc(s.ps[i].n) +
              "</b>" +
              (r.ready.includes(i) ? "✓ Prêt" : shared?controls14[humans.indexOf(i)]:"En attente") +
              "</div>",
          )
          .join("") +
        (r.ids.includes(me) && !r.ready.includes(me)
          ? act(shared?"Tout le monde est prêt":"Je suis prêt", "checkin")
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
    '<div class="realtime stage18-'+g+'"><canvas width="1100" height="660"></canvas><div class="livebar"><b>' +
      gameList[r.category===8?26:r.category>=0?8+r.category:g] +
      '</b><strong id="clock"></strong><span id="results"></span><div id="hint12" style="color:#76ffe0;font-size:14px"></div></div><div id="ready11"></div><div id="buzzer"></div></div>',
  );
  streamLife = ctrl;
  let el = $(".realtime canvas"),
    ctx = g === 6 ? el.getContext("2d") : null;
  const local=mode==="local", hum=r.ids.filter(i=>!s.ps[i].bot), masks=[0,0,0,0,0,0];
  function post(obj = {}) {
    if(local){masks[0]=keys;return}
    if (
      id < 0 ||
      signal.aborted ||
      ((g === 5 || g === 6) && obj.answer == null && obj.x == null)
    )
      return;
    api("input", { ...obj, keys, start: r.start, seq: ++seq }).catch(() => {});
  }
  async function submitCultural(answer, index) {
    if (local) return { accepted: arena14.command(s, localArena14, me, {answer, index}, Date.now()) === true };
    return api("input", { answer, index, start: r.start, seq: ++seq });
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
        const key=e.key.toLowerCase();
        if(local&&hum.length>1){
          const seat=["arrowup","arrowleft","arrowdown","arrowright","enter"].includes(key)?1:2;
          const ix=(seat===1?["arrowup","arrowleft","arrowdown","arrowright","enter"]:["i","j","k","l","u"]).indexOf(key);
          if(ix>=0 && hum[seat]!=null){e.preventDefault();masks[seat]=ev==="keydown"?masks[seat]|(1<<ix):masks[seat]&~(1<<ix);return}
        }
        let bit = codes[key];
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
      masks.fill(0);keys = keyboard = touch = 0;
      post();
    },
    { signal },
  );
  let drive18=false;
  if (id >= 0 && g !== 5 && g !== 6)
    thumbPad(g, el, (mask) => {
      if(!g&&(mask&15))drive18=true;
      touch = !g&&drive18&&!(mask&4)?mask|1:mask;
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
    smoothed.sumo=data.sumo;smoothed.gems=data.gems;smoothed.fx=data.fx;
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
    if(g===0){left=Math.min(left,(d.fx.deadline??45)-d.t);hud18(d,r,id)}
    $("#ready11").textContent =
      d.ms < 0 ? Math.ceil(-d.ms / 1000) : d.ms < 450 && g!==5 && g!==6 ? "GO" : "";
    $("#clock").textContent =
      Math.max(0, Math.min(left, (r.end - r.start) / 1000)).toFixed(1) + " s";
    if(d.sumo){
      const m=d.sumo;
      $("#clock").textContent="M"+m.round+"/3 · "+m.left.toFixed(1)+" s";
      if(m.pauseUntil>d.t)$("#ready11").textContent="+"+1+" "+s.ps[m.winner].n;
      else if(m.round>1&&d.t-m.start<.42)$("#ready11").textContent="GO";
    }
    const scoreHTML = d.ps
      .map(
        (p, j) =>
          '<span style="color:' +
          (p.id === me ? "#ffde5c" : "#fff") +
          '">' +
          (p.id===me?"◆ ":"")+esc(s.ps[p.id].n) +
          " " +
          (g === 0
            ? racerLabel18(p)+" "+(powers18[p.power]||"")
            : g===1?p.points+"/2":p.points) +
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
      const hint=g===1?(d.sumo?.pauseUntil>d.t?"Manche suivante dans "+Math.ceil(d.sumo.pauseUntil-d.t)+" s":player.out>d.t?(d.sumo?.round===3?"Finale · spectateur":"Éliminé · attends la prochaine manche"):remaining>0?"Charge dans "+remaining.toFixed(1)+" s":"Charge prête · 2 manches gagnantes"):g===0 ? tracks18[r.track]+" · "+(player.finish?"Arrivée en "+racerLabel18(player):Math.round(player.vel*3.6)+" km/h · "+ (player.air>.35?"ENVOL":player.drift>.42?"RELÂCHE LE FREIN !":player.spin>d.t?"IMPACT":player.boost>d.t?"TURBO":player.shield>d.t?"BULLE":Math.abs(player.side)>4.15?"Hors piste":"Tour "+(1+Math.floor(player.prog/250))+"/3")) :
        g===3 ? "Frôlements "+(player.grazes||0)+" · "+(remaining>0?remaining.toFixed(1)+" s":"Esquive prête") : player.out>d.t?"Retour…" :
        remaining>0 ? "Recharge · "+remaining.toFixed(1)+" s" :
        g===4 ? (player.prog%9>5 && player.prog%9<7.2?"SAUTE !":"Saut prêt") :
        g===2 ? "Sprint prêt · "+(player.team?"←":"→") : "Charge prête";
      $("#hint12").textContent=g>=18?hint15(g,d,id):(g===16?"Nouvelle vague dans "+(3-d.t%3).toFixed(1)+" s · ":g===17?(lava14(d.t).hot?"MARQUE !":"Zone dans "+(2.2-d.t%3).toFixed(1)+" s")+" · ":"")+hint;
    }
    if (d.ms < 0) return;
    if (g === 5 && d.quiz) {
      const q = d.quiz, revealed = q.correct !== null;
      if (idx !== q.i || !$("#duelTime")) {
        idx = q.i;
        pending13 = null;
        $("#buzzer").innerHTML = card(
          '<div class="duelHead">' + cap(esc(q.type) + " · " + esc(q.theme) + " · " + (idx + 1) + " / 6") +
          '<b id="duelRemain"></b></div><progress id="duelTime" max="' + q.duration + '" aria-label="Temps restant"></progress>' +
          '<h3>' + esc(q.prompt) + '</h3><div class="pair">' +
          q.opts.map((v, i) => '<button><small>' + String.fromCharCode(65 + i) + '</small>' + esc(v) + '</button>').join("") +
          '</div><div role="status" id="duelStatus" aria-live="polite"></div>'
        );
        $("#buzzer").querySelectorAll("button").forEach((el, k) => el.onclick = async () => {
          if (id < 0 || signal.aborted || pending13 !== null || !data?.quiz ||
              data.quiz.correct !== null || data.quiz.mine !== null || data.quiz.i !== q.i ||
              data.quiz.left <= 0) return;
          pending13 = k;
          $("#buzzer").querySelectorAll("button").forEach(b => b.disabled = true);
          el.classList.add("duelMarked");
          $("#duelStatus").textContent = "Envoi de ton choix…";
          try {
            const result = await submitCultural(k, q.i);
            if (!signal.aborted && idx === q.i && !result.accepted && data.quiz.mine === null) pending13 = null;
          } catch {
            if (!signal.aborted && idx === q.i && data.quiz.mine === null) pending13 = null;
          }
        });
      }
      const marked = q.mine ?? pending13;
      $("#duelTime").value = q.left;
      $("#duelRemain").textContent = revealed ? "Correction" : Math.ceil(q.left) + " s";
      $("#buzzer").querySelectorAll("button").forEach((el, k) => {
        el.disabled = id < 0 || revealed || marked !== null;
        el.classList.toggle("duelMarked", marked === k && !revealed);
        el.classList.toggle("duelWrong", revealed && q.mine === k && k !== q.correct);
        el.classList.toggle("solution", revealed && k === q.correct);
      });
      const msg = revealed
        ? (id < 0 ? "Solution" : q.mine === null ? "Temps écoulé · 0 pt" :
            q.mine === q.correct ? "✓ +" + q.earned + " pts (100 + " + q.bonus + " rapidité)" : "Raté · 0 pt") +
            " · " + q.solution
        : id < 0 ? "Spectateur · réponses privées" :
          q.mine !== null ? "✓ Réponse enregistrée · correction après le chrono" :
          pending13 !== null ? "Envoi de ton choix…" : "Un seul essai · +30 / +20 / +10 de rapidité";
      if ($("#duelStatus").textContent !== msg) $("#duelStatus").textContent = msg;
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
    } catch (e) {
      console.warn("WebGL",e);dispose3D();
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
        if(g===16)for(const v of d.gems)if(v.value)circle(v.x,v.y,.53,v.value>10?"gold":"cyan");
        if(g===17){const v=lava14(d.t);circle(v.x,v.y,v.r,"teal")}
        const focus = d.ps[Math.max(id, 0)];
        if (g === 1 || g === 7)
          circle(0, 0, g === 1 ? d.sumo?.radius??8 : 8, "#48396b");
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
          c.globalAlpha=atlasMine(v.id,r)?1:.63;
          circle(x, y, 0.58 + v.air * 0.12, v.team % 2 ? "#ff7575" : "#53baff");
          c.globalAlpha=1;
          c.textAlign = "center";
          c.font = "bold .7px sans-serif";
          c.fillStyle = v.id === me ? "#ffdd60" : "white";
          c.fillText(s.ps[v.id].n, x, y - 0.9);
        }
      }
      draw();
    }
  }
  if(local){
    const L=localArena14;
    timer=setInterval(()=>{
      if(signal.aborted||s.phase!=="live")return;
      const pads=navigator.getGamepads?.()||[];
      for(let j=3;j<hum.length;j++){
        const pad=pads[j-3],x=pad?.axes[0]||0,y=pad?.axes[1]||0;
        masks[j]=(x>.25?8:x<-.25?2:0)|(y>.25?4:y<-.25?1:0)|(pad?.buttons[0]?.pressed?16:0);
      }
      hum.forEach((seat,j)=>L.keys[r.ids.indexOf(seat)]=masks[j]|(j<3&&hum.length<=3&&!document.hidden&&g!==5&&g!==6?padMask20(pads[j],g===0):0));
      const now=Date.now();
      if(now>=r.end||L.done18){arena14.finish(s,L,now);localArena14=null;if(tour20&&r.demo&&g===0)podium20(L);else render();return}
      const d=arena14.forSeat(arena14.frame(s,L,now),L,me);
      update({...d,ps:d.ps.map(p=>({...p}))});
    },33);
    return;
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
function atlasMine(seat,r){
 return mode==="local"?!s.ps[seat].bot:seat===me;
}
function atlasIdentify(root,model,i,r,kart){
 if(mode!=="local"&&!r.ids.includes(me))return;
 const mine=atlasMine(r.ids[i],r);
 if(!mine){
  const seen=new Set();
  model.traverse(o=>{
   if(!o.isMesh)return;
   for(const mat of [].concat(o.material)){
    if(seen.has(mat))continue;
    seen.add(mat);mat.transparent=true;mat.opacity*=.61;mat.depthWrite=false;
   }
  });
  return;
 }
 const color=mode==="local"&&r.ids.filter(j=>!s.ps[j].bot).length>1?colors15[i]:0xffdf55;
 const ring=new V.Mesh(new V.RingGeometry(kart?1.24:.68,kart?1.38:.79,40),new V.MeshBasicMaterial({color,side:V.DoubleSide,transparent:true,opacity:.99,depthWrite:false,depthTest:false}));
 ring.rotation.x=-Pi/2;ring.position.y=kart?.14:.12;ring.renderOrder=10;root.add(ring);
 const tip=new V.Mesh(new V.ConeGeometry(.19,.34,4),new V.MeshBasicMaterial({color,depthTest:false,transparent:true}));
 tip.rotation.z=Pi;tip.position.y=kart?2.99:2.65;tip.renderOrder=11;root.add(tip);
}
function arenaScene(el, r, focus, get) {
  let e = (active3D = engine(el, 3)),
    { scene3: sc, cam, mesh, loop } = e,
    g = r.game,
    B = batch(),
    cub = B.cub,
    R = diceSeed(121);
  const lean=quality11==="Éco"||profile12==="Automatique";
  sc.background = new V.Color(g>=16?0x171331:0x8ddafb);
  sc.fog = new V.Fog(0x9fe5fc, 32, 115);
  sc.children[0].intensity = 2.15;
  if(g===0)return kart18(e,r,focus,get,lean);
  let team = r.ids.map((i, j) => {
    let obj = holder(sc),
      a = figure(obj, {...s.ps[i],lod17:lean});
    a.scale.setScalar(g === 0 ? 0.52 : 0.54);
    let color = g>=18?colors15[j]:r.format<2?["#ffbd38","#49f4fc","#fc5894","#72fe82","#ad83f8","#ffa46b"][j]:r.teams[j] % 2 ? "#ff6461" : "#388dff";
    mesh(obj, "cyl", [0.61, 0.61, 0.09, 18], color, 0, 0.045);
    badge11(
      obj,
      s.ps[i].n,
      0,
      g === 0 ? 2.72 : 2.08,
      0,
      i === me ? "#ffdb56" : "white",
      2.55,
    );
    let pulse;
    if(g!==0&&g!==4&&quality11!=="Éco"){
     pulse=new V.Mesh(new V.RingGeometry(.8,.87,24),new V.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false,side:V.DoubleSide}));
     pulse.rotation.x=-Pi/2;pulse.position.y=.12;pulse.visible=false;obj.add(pulse)
    }
    atlasIdentify(obj,a,i,r,false);
    return { obj, a,pulse,pts:null,at:-1 };
  });
  let fx14;
  let ring,
    ball,
    obs = [];
  if(g===4)cub(0,-5,0,201,1,600,"#528ccc");
  if(g>=18) fx14=arena15(sc,g,cub,team,mesh,R);
  else if (g === 4) {
    for (let n = 0; n < 30; n++) {
      cub(0, -0.52, -n * 9 - 3.6, 7, 1, 7.2, n % 2 ? "#4c68ab" : "#6577ce");
      cub(0, 0, -n * 9 - 6.89, 7, 0.13, 0.61, "#ffdc62");
      for (let j of [-4, 4]) cub(j, 0.44, -n * 9, 1, 1.9, 1, "#ff8549");
    }
  } else {
    if(g!==1&&g!==7)cub(0,-.8,0,20.55,1.1,12.6,"#15182d");
    if(g===16||g===17){
      fx14=festivalScene14(sc,g,cub);
    }else if (g === 1 || g === 7) {
      ring = mesh(sc, "cyl", [8, 8, 0.68, 48], g===1?0xac2542:0xeb7333, 0, -0.35);
      mesh(ring, "cyl", [7.66, 7.66, 0.08, 48], 0xffc971, 0, 0.34);
      mesh(ring, "cyl", [7.44, 7.44, 0.08, 48], g===1?0x64314d:0x9c503a, 0, 0.36);
    } else {
      for (let i = -10; i < 10; i++)
        cub(i + 0.5, -0.4, 0, 1, 0.8, 12, g===3?(i%2?"#116680":"#186687"):i % 2 ? "#309c75" : "#32ac78");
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
  const glow16=universe18(sc,g,B);
  const stadium17=stage17(sc,g,team,B,lean);
  const art19=arenaArt19(e,g),clockAtlas=atlasStage(sc,g);
  const stands=B.mesh(sc, false);
  if(lean){light17(stands,g);stands.material.dispose();stands.material=new V.MeshBasicMaterial({vertexColors:true})}
  cam.position.set(0, 19, 14);
  cam.lookAt(0, 0, 0);
  let camSide=0;
  loop((now, dt) => {
    let d = get();
    if (!d) return;
    if (g !== 0 && g !== 4) {
      const z = g===18?Math.max(.79, .95 / cam.aspect):g>=18?Math.max(.91,1.22 / cam.aspect):Math.max(1, 1.22 / cam.aspect);
      cam.position.set(0, 19 * z, 14 * z);
      cam.lookAt(0, 0, g>=18?-.55:0);
    }
    let time = d.t;fx14?.(d);glow16?.(time);stadium17(d);
    d.ps.forEach((p, i) => {
      let { obj, a } = team[i];
      obj.visible = !(time < p.out);
      const m=team[i];
      if(m.pulse){
       if(m.pts!=null&&m.pts<p.points&&time-m.at>.4)m.at=time;
       m.pts=p.points;
       const t=(time-m.at)/.38;
       m.pulse.visible=t>=0&&t<1;
       if(m.pulse.visible){m.pulse.scale.setScalar(.85+t*.73);m.pulse.material.opacity=1-t}
      }
      a.userData.tick(
        time,
        g===22?0:Math.min(1, Math.hypot(p.vx, p.vy) / 3 + Number(g === 4)),
        time-p.hit<.46?"hit":p.air>.12?"jump":time-p.last<.34&&![4,18,23].includes(g)?"dash":undefined,
        time-p.hit<.46?time-p.hit:time-p.last,
      );
      if (g === 4) {
        obj.position.set(p.side, p.air, -p.prog);
        obj.rotation.y = Pi;
      } else {
        obj.position.set(p.x,p.air||0,p.y);
        if(g===22||g===23)obj.rotation.y=Pi;
        else if(Math.hypot(p.vx,p.vy)>.12){
          const angle=Math.atan2(p.vx,p.vy)-obj.rotation.y;
          obj.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*(1-Math.exp(-dt*20));
        }
      }
    });
    if (ring && g === 1) ring.scale.x = ring.scale.z = (d.sumo?.radius??8)/8;
    if (ball) ball.position.set(d.ball.x, 0.46, d.ball.y);
    obs.forEach((a,i)=>{
      a.position.set(d.obs[i].x,.56,d.obs[i].y);
      a.material.emissive?.setHex(time>8?0xee2406:0x9a1020);
      if(!a.children.length){
        const band=new V.Mesh(new V.TorusGeometry(.74,.045,5,20),new V.MeshBasicMaterial({color:0xffbd70}));
        a.add(band);
      }
      a.children[0].rotation.set(1.2,time*2+i,0);
    });
    let p = d.ps[focus];
    if (g === 4) {
      cam.position.set(0, 7, 8 - p.prog);
      cam.lookAt(0, 0, -p.prog - 4);
    }
    art19(time);clockAtlas(time);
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
      ? btn("Boutique", "shop()", "", s.item != null) +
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
    ([0, 1, 2, 3, 4, 7, 16, 17,18,19,20,21,23,25].includes(g)
      ? '<button data-mask="16">' +
        (g===0?"Objet":g===23?"Tir":g === 4 || g===18 ? "Saut" : g === 2 ? "Sprint" : "Charge") +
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

function festivalScene14(sc,g,cub){
 const heat=g===17,main=heat?0xff532a:0x42fadc;
 const deck=new V.InstancedMesh(new V.BoxGeometry(.97,.45,.97),new V.MeshStandardMaterial({roughness:.5}),240);
 sc.add(deck);
 const col=new V.Color(),mat=new V.Matrix4();
 for(let i=0;i<240;i++){
  const x=i%20,z=Math.floor(i/20);
  deck.setMatrixAt(i,mat.makeTranslation(x-9.5,-.21,z-5.5));
  deck.setColorAt(i,col.set((x+z)%2?0x243363:0x343b7d));
 }
 for(const s of [-1,1]){
  cub(0,0,6.1*s,20.4,.28,.22,main);
  cub(10.1*s,0,0,.2,.3,12,main);
  for(let i=0;i<11;i++)cub(i*1.9-9.5,.1,6.45*s,.68,.32,.24,"#fff4cd");
 }
 let gems=[];
 for(let i=0;!heat&&i<7;i++){
  const geo=new V.OctahedronGeometry(i?.55:.78);
  const c=i?0x45fffa:0xffc33e;
  const m=new V.Mesh(geo,new V.MeshStandardMaterial({color:c,emissive:i?0x007e89:0xce5102,flatShading:true}));
  sc.add(m);m.scale.y=1.36;
  const base=new V.Mesh(new V.RingGeometry(.53,.67,24),new V.MeshBasicMaterial({color:c}));
  base.rotation.x=-Pi/2;sc.add(base);gems.push([m,base]);
 }
 let zone,last="";
 if(heat){
  zone=new V.Mesh(new V.RingGeometry(.92,1,48),new V.MeshBasicMaterial({color:0xffffff}));
  zone.rotation.x=-Pi/2;sc.add(zone);
 }
 return d=>{
  if(heat){
   const z=lava14(d.t),state=z.x+" "+z.hot;
   if(last!==state){
    last=state;zone.position.set(z.x,.09,z.y);zone.scale.setScalar(z.r);
    for(let i=0;i<240;i++){
     const x=i%20-9.5,y=Math.floor(i/20)-5.5;
     deck.setColorAt(i,col.set(Math.hypot(x-z.x,y-z.y)<z.r?0x15dfce:z.hot?(i%2?0xe13b17:0xff6506):i%2?0x413464:0x35336c));
    }
    deck.instanceColor.needsUpdate=true;
   }
  }else d.gems?.forEach((v,i)=>{
   const [m,base]=gems[i];m.visible=base.visible=!!v.value;
   m.position.set(v.x,.98+.14*Math.sin(d.t*4+i),v.y);m.rotation.y=d.t*2;
   base.position.set(v.x,.054,v.y);
  })
 }
}
