const T = Math.PI * 2,
  cos = Math.cos,
  sin = Math.sin;
const tint = (c, k) =>
  "#" +
  c
    .slice(1)
    .match(/../g)
    .map((h) =>
      Math.min(255, Math.round(parseInt(h, 16) * k))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
function draw(
  el,
  id,
  ps = [],
  angle = 0,
  time = 0,
  active = 0,
  world = 0,
  zoom = 1,
  pitch = 0.72,
  panX = 0,
  panY = 0,
  choice = null,
) {
  if (id < 0)
    return landscape(
      el,
      ps,
      angle,
      time,
      active,
      world,
      zoom,
      pitch,
      panX,
      panY,
      choice,
    );
  let ctx = el.getContext("2d"),
    board = id < 0,
    W = el.width,
    H = el.height,
    U = (W / (board ? 19.9 : 4.7)) * zoom,
    tilt = board ? pitch : 0.29,
    all = [],
    layer = 0;
  function project([x, y, z]) {
    let X = x * cos(angle) - z * sin(angle),
      Z = x * sin(angle) + z * cos(angle),
      D = Z * cos(tilt) + y * sin(tilt),
      k = U / (1 - D / (board ? 43 : 16));
    return [
      W / 2 + X * k,
      H * (board ? 0.48 : 0.61) + (Z * sin(tilt) - y * cos(tilt)) * k,
      D,
    ];
  }
  function poly(v, c, offset = 0) {
    let a = v.map(project);
    all.push([
      a.reduce((s, p) => s + p[2], 0) / v.length + offset + layer,
      a,
      c,
    ]);
  }
  function solid(x, y, z, r, h, R, c, n = 8, rot = 0, sz = 1, dx = 0) {
    let ring = (y, r, x) =>
      Array.from({ length: n }, (_, i) => [
        x + sin(((i + 0.5) * T) / n + rot) * r,
        y,
        z + cos(((i + 0.5) * T) / n + rot) * r * sz,
      ]);
    let a = ring(y, r, x),
      b = ring(y + h, R, x + dx);
    for (let i = 0; i < n; i++) {
      let j = (i + 1) % n;
      poly(
        [a[i], a[j], b[j], b[i]],
        tint(c, 0.73 + 0.27 * cos(((i + 1) * T) / n + rot + angle + 0.8)),
      );
    }
    if (R) poly(b, tint(c, 1.14), 0.07);
  }
  function bot(x, y, z, i, k) {
    let c = colors[rank(i)],
      dark = "#282449",
      gold = ["#ffe69c", "#fafbff", "#ff9973", "#b2ffd2"][i % 4],
      type = rank(i);
    function part(a, b, d, r, h, R, f, n = 8, sz = 1, dx = 0) {
      solid(
        x + (a * cos(angle) + d * sin(angle)) * k,
        y + b * k,
        z + (d * cos(angle) - a * sin(angle)) * k,
        r * k,
        h * k,
        R * k,
        f,
        n,
        -angle,
        sz,
        dx * k,
      );
    }
    for (let j of [-1, 1]) {
      part(0.38 * j, -0.97, 0.04, 0.32, 0.4, 0.28, dark);
      part(0.85 * j, -0.44, 0, 0.33, 0.51, 0.38, c);
      part(0.88 * j, -0.63, 0.1, 0.23, 0.27, 0.25, gold);
    }
    part(0, -0.7, 0, 0.55, 0.72, 0.81, c);
    part(0, -0.45, 0.65, 0.19, 0.32, 0, gold, 4);
    part(0, 0, 0, 0.84, 0.82, 1, c, 10);
    part(0, 0.82, 0, 1, 0.42, 0.55, c, 10);
    part(0, 0.13, 0.61, 0.82, 0.59, 0.87, "#171830", 8, 0.46);
    for (let j of [-1, 1])
      part(0.32 * j, 0.3, 1, 0.075, 0.22, 0.09, "#e1ffff", 6);
    part(0, 0.75, 0.19, 1.01, 0.14, 1.02, gold, 10);
    if (type === 1) {
      part(0, 0.97, 0, 1.34, 0.14, 1.36, dark);
      part(0, 1.1, 0, 0.91, 0.94, 0.06, c, 8, 1, 0.46);
    }
    if (type === 0 || type === 3)
      for (let j of [-1, 1])
        part(
          j * 0.7,
          1,
          0,
          0.34,
          0.65 + (i % 4) * 0.12,
          0,
          type === 0 ? gold : c,
          4,
          1,
          j * (type === 0 ? 0.34 : 0.12),
        );
    if (type === 2)
      for (let j = -1; j < 2; j++)
        part(
          0.37 * j,
          1.03,
          0,
          0.32,
          0.87 - Math.abs(j) * 0.32,
          0.04,
          gold,
          5,
          1,
          0.2 * j,
        );
    if (type === 4)
      for (let j of [-1, 1]) {
        part(j * 0.98, 0.22, 0.05, 0.31, 0.74, 0.34, dark);
        part(j * 0.98, 0.43, 0.05, 0.36, 0.15, 0.36, gold);
      }
    for (let j = 0; j <= i % 4; j++)
      part((j - (i % 4) / 2) * 0.24, 0.92, 0.79, 0.135, 0.21, 0, gold, 4);
  }
  ctx.clearRect(0, 0, W, H);
  bot(0, -0.23 + 0.065 * sin(time * 2), 0, id, 1);
  all.sort((a, b) => a[0] - b[0]);
  for (let [, a, c, l] of all) {
    if (!c) {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#160f31";
      if (typeof l === "number") {
        ctx.beginPath();
        ctx.arc(a[0], a[1], U * 0.29, 0, T);
        ctx.fill();
        ctx.strokeStyle = l === active + 1 ? "#c4ff61" : "white";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "white";
      }
      ctx.font =
        "900 " + U * (typeof l === "number" ? 0.37 : 0.64) + "px Arial";
      ctx.fillText(l, a[0], a[1]);
      continue;
    }
    ctx.beginPath();
    a.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = c;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.fill();
  }
}
const terrainCache = new WeakMap();
const grounds = [
  [
    [3, 13, 3, 3],
    [6, 10, 2, 2],
    [4, 5, 3.8, 2.4],
    [9, 14, 1.8, 1.4],
    [13, 8, 3, 2.4],
    [13, 14, 2.5, 2.1],
    [12, 2.6, 2.3, 1.7],
    [18.7, 3.4, 3.3, 2.6],
    [21, 11, 3.3, 3.4],
    [24, 5.8, 2.1, 2.2],
  ],
  [
    [5, 13, 5.2, 4.2],
    [3, 7, 2.8, 3.6],
    [8, 4, 5.6, 3.7],
    [11, 9, 3.7, 2.4],
    [14, 14.4, 4.5, 2.9],
    [17, 5, 3.2, 2.8],
    [22, 4, 3.7, 3],
    [22, 12, 4, 4.6],
  ],
  [
    [6, 4.5, 6.6, 4.4],
    [12, 4.6, 5.1, 4.2],
    [19.7, 4.3, 6.6, 3.9],
    [4.4, 13.3, 5, 3.5],
    [10.5, 14.6, 5.1, 2.6],
    [17.7, 13.3, 6.5, 3.8],
    [23.6, 11.9, 3, 4],
  ],
  [
    [4.7, 13.3, 4.1, 3.9],
    [4.2, 6.2, 4.2, 3.1],
    [10.4, 3.2, 4.4, 2.7],
    [12.9, 10.9, 3.4, 3.1],
    [15.4, 15.2, 3.8, 2.25],
    [20.7, 4.1, 5.1, 3.8],
    [22.5, 11.8, 3.8, 3.7],
  ],
];
const tileColor = [
  "#8249d7",
  "#d82f78",
  "#d46c22",
  "#a56b26",
  "#078e6a",
  "#167ec7",
  "#b59c14",
  "#dc373d",
  "#7d35cb",
  "#b91f38",
  "#369b56",
  "#526c9c",
  "#008eb3",
  "#cf4217",
  "#c18d20",
  "#c69b24",
  "#80a626",
  "#984cdb",
];
const symbols = [
  "♫",
  "▶︎",
  "✎",
  "♜",
  "◎",
  "⚛︎",
  "★",
  "ϟ",
  "?",
  "!",
  "◆",
  "Y",
  "✦",
  "!",
  "A",
  "♦",
  "⚑",
  "✧",
];
function landscape(
  el,
  ps,
  angle,
  time,
  active,
  w,
  zoom,
  pitch,
  panX,
  panY,
  choice,
) {
  let W = el.width,
    H = el.height,
    ctx = el.getContext("2d"),
    U = (W / 27.7) * zoom,
    P = Math.sin(pitch) * 1.23,
    C = cos(angle),
    S = sin(angle),
    { nodes, edges } = worlds[w];
  const proj = (x, y, z = 0) => [
    W / 2 + ((x - 13.5) * C - (y - 9) * S + panX) * U,
    H * 0.5 + (((y - 9) * C + (x - 13.5) * S) * P + panY - z) * U,
  ];
  let key = [W, H, w, angle, zoom, pitch, panX, panY].join(","),
    cache = terrainCache.get(el);
  const poly = (pts, f, stroke, width = 1) => {
    ctx.beginPath();
    for (let [x, y] of pts) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = f;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  };
  const oval = (x, y, a, b, f) => {
    ctx.fillStyle = f;
    ctx.beginPath();
    ctx.ellipse(x, y, a, b, 0, 0, T);
    ctx.fill();
  };
  const line = (a, b, c, h) => {
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.strokeStyle = c;
    ctx.lineWidth = h;
    ctx.stroke();
  };
  const label = (txt, x, y, size, c = "#fff") => {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "900 " + size + "px Arial";
    ctx.fillStyle = c;
    ctx.fillText(txt, x, y);
  };
  let seed = 104 + w,
    random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  if (!cache || cache.key !== key) {
    let bg = document.createElement("canvas");
    bg.width = W;
    bg.height = H;
    ctx = bg.getContext("2d");
    let gradient = ctx.createLinearGradient(0, 0, W, H);
    let [sea, deep, cliff, coast, grass, glint] = [
      ["#30246d", "#100e27", "#352b5f", "#9f82ec", "#6554aa", "#c2acff"],
      ["#ffac34", "#922539", "#502439", "#ffa133", "#853c3a", "#fa7244"],
      ["#255386", "#131635", "#292344", "#9788be", "#554e80", "#b49aca"],
      ["#38d0e8", "#0063a2", "#227880", "#ffe19a", "#60c981", "#b5ed9b"],
    ][w];
    gradient.addColorStop(0, sea);
    gradient.addColorStop(1, deep);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 640; i++) {
      let x = random() * W,
        y = random() * H,
        r = (random() * W) / 510;
      oval(x, y, w ? r * 4 : r, r * 0.75, w === 1 ? "#ffdc6255" : "#ffffff48");
    }
    if (w === 0) {
      let [x, y] = proj(15, 5),
        r = U * 2.7;
      oval(x, y, r, r, "#a74df540");
      ctx.beginPath();
      ctx.ellipse(x, y, r * 1.6, r * 0.35, -0.3, 0, T);
      ctx.lineWidth = 0.2 * U;
      ctx.strokeStyle = "#e99aff60";
      ctx.stroke();
    }
    const islands = grounds[w].map(([x, y, a, b], idx) =>
      Array.from({ length: 48 }, (_, k) => {
        let t = (T * k) / 48,
          r =
            1 +
            0.048 * sin(t * 5 + idx) +
            0.046 * sin(t * 9 + idx) +
            random() * 0.045;
        return proj(x + a * r * cos(t), y + b * r * sin(t));
      }),
    );
    const strokeGround = (arr, c, d, l) =>
      arr.forEach((path) =>
        poly(
          path.map(([x, y]) => [x, y + d * U]),
          c,
          c,
          U * l,
        ),
      );
    strokeGround(islands, "#10152845", 0.81, 0.58);
    strokeGround(islands, tint(cliff, 0.68), 0.66, 0.25);
    strokeGround(islands, cliff, 0.42, 0.3);
    strokeGround(islands, tint(coast, 0.52), 0.31, 0.27);
    strokeGround(islands, tint(coast, 0.76), 0.18, 0.27);
    strokeGround(islands, coast, 0, 0.26);
    strokeGround(islands, grass, 0, 0.01);
    let shore = (x, y) =>
      grounds[w].some(
        ([a, b, r, h]) => ((x - a) / r) ** 2 + ((y - b) / h) ** 2 < 0.88,
      );
    let decor = [];
    for (let j = 0; j < 800; j++) {
      let x = random() * 26,
        y = 1 + random() * 16;
      if (!shore(x, y)) continue;
      let [X, Y] = proj(x, y);
      oval(
        X,
        Y,
        U * (0.04 + random() * 0.19),
        U * 0.065,
        j % 2 ? "#ffffff19" : "#05053117",
      );
      if (
        j < 325 &&
        !nodes.some((n) => Math.hypot(n.x - x, n.y - y) < 0.92) &&
        !decor.some((d) => Math.hypot(d.x - x, d.y - y) < 0.82)
      )
        decor.push({ x, y, X, Y });
    }
    function tree(x, y, u) {
      oval(x, y, u * 0.49, u * 0.16, "#123b4e55");
      line([x, y], [x - u * 0.09, y - u * 0.86], "#8c542d", u * 0.14);
      for (let k = 0; k < 7; k++) {
        let a = (k * T) / 7,
          r = cos(a) * u * 0.77,
          b = sin(a) * u * 0.45;
        poly(
          [
            [x - 0.09 * u, y - 0.84 * u],
            [x + r * 0.5, y - u + b * 0.5],
            [x + r, y - 0.69 * u + b],
            [x + r * 0.55, y - 0.78 * u + b * 0.5],
          ],
          ["#08735f", "#0f9963", "#86ea55"][k % 3],
        );
      }
    }
    function rock(x, y, u, c) {
      oval(x, y, u * 0.46, u * 0.13, "#0a032944");
      poly(
        [
          [x - u * 0.42, y],
          [x - u * 0.28, y - u * 0.68],
          [x + 0.03 * u, y - u],
          [x + u * 0.44, y - u * 0.15],
          [x + u * 0.28, y + u * 0.06],
        ],
        c,
      );
      poly(
        [
          [x + 0.03 * u, y - u],
          [x - u * 0.04, y - u * 0.23],
          [x + u * 0.28, y + u * 0.06],
          [x + u * 0.44, y - u * 0.15],
        ],
        tint(c, 0.6),
      );
      poly(
        [
          [x - u * 0.42, y],
          [x - u * 0.28, y - u * 0.68],
          [x + 0.03 * u, y - u],
          [x - u * 0.04, y - u * 0.23],
        ],
        tint(c, 1.34),
      );
    }
    function block(x, y, u, c) {
      let a = u * 0.43,
        b = u * 0.2;
      poly(
        [
          [x - a, y - b],
          [x + a, y - b],
          [x + a, y - u],
          [x - a, y - u],
        ],
        c,
      );
      poly(
        [
          [x - a, y - u],
          [x, y - u - b],
          [x + a, y - u],
          [x, y - u + b],
        ],
        tint(c, 1.32),
      );
      poly(
        [
          [x, y - b],
          [x + a, y - b],
          [x + a, y - u],
          [x, y - u + b],
        ],
        tint(c, 0.68),
      );
      for (let l = 0; l < 3; l++)
        for (let m = 0; m < 2; m++)
          ((ctx.fillStyle = random() > 0.34 ? "#ffdd83" : "#4c4272"),
            ctx.fillRect(
              x + (l - 1.3) * u * 0.22,
              y - u * (0.48 + m * 0.22),
              0.09 * u,
              0.12 * u,
            ));
    }
    decor
      .sort((a, b) => a.Y - b.Y)
      .forEach(({ X, Y }, j) => {
        let u = U * (0.56 + 0.61 * random());
        if (w === 3) tree(X, Y, u);
        else if (w === 2) block(X, Y, u, j % 3 ? "#a384a3" : "#767bb7");
        else
          rock(
            X,
            Y,
            u,
            w === 0
              ? j % 3
                ? "#8259dd"
                : "#4be1ff"
              : j % 3
                ? "#47223b"
                : "#f45931",
          );
      });
    for (let [i, j] of edges) {
      let a = nodes[i],
        b = nodes[j],
        x = proj(a.x, a.y),
        y = proj(b.x, b.y),
        bridge = !shore((a.x + b.x) / 2, (a.y + b.y) / 2);
      line(x, y, "#17173280", U * 0.33);
      line(x, y, bridge ? "#825453" : tint(coast, 1.14), U * 0.22);
      if (bridge) {
        let dx = y[0] - x[0],
          dy = y[1] - x[1];
        for (let t = 0.06; t < 1; t += 0.14) {
          let u = x[0] + t * dx,
            v = x[1] + t * dy;
          line(
            [u - dy * 0.14, v + dx * 0.14],
            [u + dy * 0.14, v - dx * 0.14],
            w === 0 ? "#84eaff" : "#ffc17d",
            0.111 * U,
          );
        }
      }
    }
    function boat(x, y, r) {
      const [X, Y] = proj(x, y);
      ctx.save();
      ctx.translate(X, Y);
      ctx.scale(U * r, U * r);
      oval(0, 0.15, 0.74, 0.15, "#d7faff88");
      poly(
        [
          [-0.76, -0.13],
          [0.74, -0.13],
          [0.39, 0.16],
          [-0.47, 0.16],
        ],
        "#8f472b",
      );
      line([0, 0], [0, -1.23], "#794630", 0.07);
      poly(
        [
          [0.06, -1.18],
          [0.06, -0.21],
          [0.63, -0.21],
        ],
        "#fffbe9",
      );
      poly(
        [
          [-0.07, -0.98],
          [-0.07, -0.2],
          [-0.56, -0.2],
        ],
        "#ff664a",
      );
      ctx.restore();
    }
    if (w === 3) {
      boat(8.7, 12.85, 0.78);
      boat(16.6, 8.35, 0.8);
      boat(2.5, 4, 0.72);
      let [x, y] = proj(10.3, 4.7);
      for (let i = 0; i < 5; i++) {
        let b = U * (1.12 - 0.165 * i);
        ctx.fillStyle = i % 2 ? "#9c7353" : "#db9952";
        ctx.fillRect(x - b, y - i * 0.23 * U, b * 2, U * 0.24);
        ctx.fillStyle = "#ffcf73";
        ctx.fillRect(x - b, y - i * 0.23 * U, b * 2, U * 0.056);
      }
      ctx.fillStyle = "#603745";
      ctx.fillRect(x - U * 0.13, y - U * 0.76, U * 0.26, U * 0.37);
      let [cx, cy] = proj(5.3, 8.23);
      for (let j = 0; j < 7; j++) {
        line(
          [cx + j * 0.1 * U, cy],
          [cx + (j - 0.9) * 0.14 * U, cy + U * 0.97],
          j % 2 ? "#cdffff" : "#55e4ff",
          0.147 * U,
        );
        oval(
          cx + (j - 1) * 0.14 * U,
          cy + U * 0.98,
          0.2 * U,
          0.12 * U,
          "#edffffcc",
        );
      }
    }
    if (w === 2) {
      let [x, y] = proj(16.6, 13);
      for (let j of [-1, 1]) block(x + j * U * 0.56, y, U * 0.97, "#e7ae65");
      ctx.fillStyle = "#fbc771";
      ctx.fillRect(x - U * 0.97, y - U * 1.41, U * 1.94, U * 0.48);
      line([x - U, y - U * 1.38], [x + U, y - U * 1.38], "#fff4bf", U * 0.12);
      let [a, b] = proj(15, 4.7);
      poly(
        [
          [a - U, b],
          [a, b - U * 1.44],
          [a + U, b],
          [a, b + U * 0.2],
        ],
        "#8ee9ff",
      );
      poly(
        [
          [a, b - U * 1.44],
          [a + U, b],
          [a, b + U * 0.2],
        ],
        "#538ebc",
      );
      boat(7.5, 9.5, 0.57);
    }
    if (w === 1) {
      for (let [x, y] of [
        [5, 10],
        [14.5, 6.6],
        [18.6, 12.5],
        [21, 4.5],
      ]) {
        let [a, b] = proj(x, y);
        for (let j = 0; j < 5; j++) {
          let v = a + U * 0.34 * (j - 2),
            t = b + sin(j) * 0.25 * U;
          rock(v, t, U * (0.8 + random() * 0.72), "#472536");
          oval(v, t, 0.16 * U, 0.065 * U, "#ffb637");
        }
      }
    }
    if (w === 0) {
      for (let [x, y] of [
        [4, 13.4],
        [14.6, 8.9],
        [20, 3.8],
      ]) {
        let [a, b] = proj(x, y);
        for (let j of [-1, 1]) {
          ctx.fillStyle = "#3f427e";
          ctx.fillRect(
            a + j * U * 0.78 - U * 0.38,
            b - U * 0.25,
            0.76 * U,
            0.45 * U,
          );
          for (let m = 0; m < 4; m++)
            line(
              [a + j * U * 0.78 + U * (m - 1.5) * 0.2, b - U * 0.25],
              [a + j * U * 0.78 + U * (m - 1.5) * 0.2, b + U * 0.2],
              "#80eeff",
              U * 0.035,
            );
        }
        oval(a, b, U * 0.43, U * 0.45, "#eee8ff");
        oval(a, b - U * 0.12, U * 0.37, U * 0.25, "#1cc8ff");
      }
    }

    let [lx, ly] = proj(
      ...[
        [9.8, 9.3],
        [8.6, 7.3],
        [9.1, 12.9],
        [10.5, 7.35],
      ][w],
    );
    ctx.save();
    ctx.translate(lx, ly);
    ctx.scale(U, U);
    if (w === 1) {
      oval(0, 0, 1.8, 0.61, "#ffb11b");
      poly(
        [
          [-1.7, 0],
          [-0.65, -2.16],
          [0.65, -2.16],
          [1.7, 0],
          [0.4, 0.51],
          [-0.74, 0.44],
        ],
        "#44223a",
      );
      for (let j = 0; j < 5; j++)
        line(
          [(j - 2) * 0.24, -2.11],
          [(j - 2) * 0.67, 0.35 - Math.abs(j - 2) * 0.19],
          j % 2 ? "#ff8321" : "#a94333",
          0.17,
        );
      oval(0, -2.13, 0.73, 0.32, "#ff5525");
      oval(0, -2.14, 0.55, 0.18, "#ffef64");
      for (let j = 0; j < 18; j++)
        oval(
          random() * 1.7 - 0.85,
          -2.4 - random() * 1.36,
          0.06,
          0.09,
          "#ffdc52",
        );
    } else if (w === 2) {
      oval(0, 0, 1.32, 0.37, "#131f4a88");
      for (let j of [-1, 1]) {
        poly(
          [
            [j * 1.05, 0],
            [j * 0.65, 0],
            [0, -3.3],
            [0, -4.6],
            [j * 0.46, -1.7],
          ],
          "#ed9846",
        );
        line([j * 0.95, 0], [j * 0.22, -2.5], "#ffd579", 0.089);
        for (let m = 0; m < 6; m++)
          line(
            [j * (0.82 - 0.1 * m), -0.13 - m * 0.39],
            [j * (0.49 - 0.08 * m), -0.19 - m * 0.39],
            "#ffe7a7",
            0.065,
          );
      }
      for (let [y, l] of [
        [-1, 0.85],
        [-1.87, 0.55],
        [-3.59, 0.18],
      ])
        line([-l, y], [l, y], "#ffd683", 0.15);
      line([0, -3.47], [0, -4.64], "#ffdc81", 0.13);
      oval(0, -4.65, 0.12, 0.12, "#fff");
    } else if (w === 3) {
      oval(0, 0, 1.75, 0.69, "#ffe395");
      oval(0.1, -0.11, 1.42, 0.49, "#92d55d");
      tree(-0.86, -0.15, 1.75);
      ctx.fillStyle = "#874826";
      ctx.fillRect(-0.37, -0.91, 1.4, 1);
      ctx.fillStyle = "#e78531";
      ctx.fillRect(-0.37, -0.91, 1.4, 0.42);
      line([-0.39, -0.45], [1, -0.45], "#ffe053", 0.12);
      line([0.32, -0.6], [0.32, -0.27], "#ffea70", 0.28);
    } else {
      oval(0, 0, 1.4, 0.4, "#463178");
      rock(0.12, 0, 2.5, "#74dcff");
      rock(-0.72, 0.1, 1.4, "#a477ff");
    }
    ctx.restore();
    for (let [i, n] of nodes.entries()) {
      let [x, y] = proj(n.x, n.y),
        r = U * (n.v === 11 || i === 0 || n.v > 11 ? 0.484 : 0.395),
        f = tileColor[n.v];
      oval(x, y + r * 0.24, r * 1.08, r * 0.97, "#161334aa");
      oval(x, y + r * 0.13, r, r * 0.94, tint(f, 0.58));
      oval(x, y, r, r * 0.93, i < 8 ? "#fff7c0" : f);
      if (i < 8)
        oval(
          x,
          y,
          r * 0.84,
          r * 0.79,
          i === 7 ? "#ffc039" : i ? "#322344" : "#adfa6f",
        );
      label(
        i === 0 ? "▶︎" : i === 7 ? "★" : n.v === 11 ? "Y" : symbols[n.v],
        x,
        y + r * 0.05,
        r * 1.18,
        i > 0 && i < 7 ? "#fff" : "#241b37",
      );
    }
    cache = { key, bg };
    terrainCache.set(el, cache);
    ctx = el.getContext("2d");
  }
  ctx.drawImage(cache.bg, 0, 0);
  function badge(x, y, text, color = "#fff") {
    let u = U / zoom,
      size = u * 0.38,
      b = (text.length * 0.115 + 0.31) * u;
    ctx.beginPath();
    ctx.roundRect(x - b, y - u * 0.31, b * 2, u * 0.61, u * 0.24);
    ctx.fillStyle = "#11132b";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = u * 0.035;
    ctx.stroke();
    label(text, x, y + 0.015 * u, size, color);
  }
  for (let i of [0, 7]) {
    let n = nodes[i],
      [x, y] = proj(n.x, n.y);
    badge(
      x,
      y + (i ? -0.92 : 0.93) * U,
      i ? "ARRIVÉE" : "DÉPART",
      i ? "#ffe872" : "#bcff72",
    );
  }
  if (choice)
    choice.forEach((v, j) => {
      let color = j ? "#fff29a" : "#87fcff",
        last = nodes[ps[active].pos];
      for (let k = v.v; ; k = nodes[k].ways[0]) {
        let a = nodes[k],
          p = proj(last.x, last.y),
          q = proj(a.x, a.y);
        line(p, q, color + "8c", U * 0.19);
        ctx.strokeStyle = color;
        ctx.lineWidth = U * 0.07;
        ctx.beginPath();
        ctx.arc(q[0], q[1], U * 0.467, 0, T);
        ctx.stroke();
        if (k === v.arrive) {
          badge(q[0], q[1] - U * 0.74, j ? "B" : "A", color);
          break;
        }
        last = a;
      }
    });
  ps.forEach((p, k) => {
    let n = p.travel || nodes[p.pos],
      group = ps.filter((t) => t.pos === p.pos),
      i = group.indexOf(p),
      [x, y] = proj(n.x, n.y);
    let r = W * 0.0145 * Math.min(2, Math.sqrt(zoom));
    x += ((i % 3) - (Math.min(group.length, 3) - 1) / 2) * r * 1.8;
    y -= r * (0.8 + Math.floor(i / 3) * 1.78);
    if (active === k) {
      oval(x, y, r * (1.46 + 0.15 * sin(time * 4)), r * 1.45, "#bcff7488");
      oval(x, y, r * 1.15, r * 1.15, "#c4ff61");
    }
    oval(x, y, r, r, "#11142e");
    oval(x, y, r * 0.82, r * 0.82, colors[rank(p.id)]);
    if (zoom > 1.3) {
      let key = p.id + "-" + p.look,
        icon = portraits.get(key);
      if (!icon) {
        icon = document.createElement("canvas");
        icon.width = 240;
        icon.height = 202;
        dress(icon, p);
        if (portraits.size > 120) portraits.clear();
        portraits.set(key, icon);
      }
      ctx.drawImage(icon, x - r * 2, y - r * 2.39, r * 4, r * 3.36);
      oval(x + r * 0.86, y + r * 0.57, r * 0.51, r * 0.51, "#171633");
      label(k + 1, x + r * 0.86, y + r * 0.58, r * 0.75, "white");
    } else label(k + 1, x, y + r * 0.05, r * 1.34, "#16122e");
  });
}
const portraits = new Map();
const styles = [
  "Bouclier azur",
  "Cristal violet",
  "Sceptre de feu",
  "Couronne dorée",
  "Écouteurs dorés",
  "Auréole solaire",
  "Visière bicolore",
  "Pendentif sablier",
  "Ailes électriques",
  "Dé satellite",
  "Bottes polaires",
  "Écharpe écarlate",
  "Ceinture en or",
];
function dress(el, p) {
  draw(el, p.id, [], 0.07);
  let a = p.look || [],
    c = el.getContext("2d");
  c.save();
  c.scale(el.width / 240, el.height / 202);
  c.lineJoin = "round";
  c.lineCap = "round";
  function line(f, w, ...v) {
    c.beginPath();
    for (let i = 0; i < v.length; i += 2) c.lineTo(v[i], v[i + 1]);
    c.strokeStyle = f;
    c.lineWidth = w;
    c.stroke();
  }
  function shape(f, ...v) {
    line("#191636", 2, ...v, ...v.slice(0, 2));
    c.fillStyle = f;
    c.fill();
  }
  function ring(x, y, r, b, f, w) {
    c.beginPath();
    c.ellipse(x, y, r, b, 0, 0, T);
    c.strokeStyle = f;
    c.lineWidth = w;
    c.stroke();
  }
  let gold = "#ffda54",
    ice = "#89faff",
    red = "#ff4468";
  if (a.length) {
    c.globalCompositeOperation = "destination-over";
    let g = c.createRadialGradient(120, 105, 24, 120, 105, 101);
    g.addColorStop(0, a.includes(5) ? gold : colors[rank(p.id)]);
    g.addColorStop(1, "#00000000");
    c.fillStyle = g;
    c.fillRect(0, 0, 240, 202);
    for (let j of [-1, 1]) {
      c.save();
      c.translate(120, 0);
      c.scale(j, 1);
      if (a.includes(8))
        shape(ice, 35, 135, 109, 66, 92, 109, 104, 104, 47, 158);
      if (a.includes(4))
        for (let i = 0; i < 5; i++)
          line(
            gold,
            5,
            72 + i * 7,
            104 - (i % 3) * 13,
            72 + i * 7,
            115 + (i % 3) * 13,
          );
      c.restore();
    }
    c.globalCompositeOperation = "source-over";
  }
  if (a.includes(10))
    for (let x of [98, 141]) {
      shape(ice, x - 15, 166, x + 14, 166, x + 17, 183, x - 18, 183);
      line("white", 4, x - 14, 168, x + 13, 168);
    }
  if (a.includes(11)) {
    shape(red, 155, 128, 203, 113, 224, 124, 201, 126, 171, 149);
    line(red, 11, 80, 124, 120, 132, 161, 124);
  }
  if (a.includes(12)) {
    line(gold, 9, 92, 154, 120, 158, 148, 154);
    shape("#fff", 120, 149, 130, 158, 120, 167, 110, 158);
  }
  if (a.includes(6)) {
    for (let j of [-1, 1])
      shape(
        j < 0 ? "#29dbff" : "#fa62ce",
        120 + j,
        91,
        120 + j * 43,
        87,
        120 + j * 35,
        105,
        120 + j * 8,
        108,
      );
    line("white", 3, 89, 99, 95, 93);
  }
  if (a.includes(7)) {
    line(gold, 2, 96, 125, 120, 139, 145, 125);
    shape("#ffefb5", 111, 135, 129, 135, 112, 153, 128, 153);
  }
  if (a.includes(0)) {
    shape("#509ffa", 44, 115, 70, 106, 94, 115, 88, 149, 69, 166, 48, 148);
    line(ice, 5, 55, 127, 69, 141, 83, 124);
  }
  if (a.includes(1)) {
    shape(ice, 41, 52, 59, 80, 41, 107, 23, 80);
    shape("#a484ff", 41, 52, 41, 107, 23, 80);
  }
  if (a.includes(2))
    for (let i = 0; i < 3; i++)
      shape("#ff7548", 157 + i * 10, 143, 166 + i * 10, 146, 176 + i * 10, 112);
  if (a.includes(3)) {
    shape(gold, 87, 37, 105, 50, 120, 27, 135, 50, 153, 37, 145, 66, 95, 66);
    ring(120, 54, 4, 5, red, 6);
  }
  if (a.includes(9)) {
    shape("#fff", 184, 46, 217, 54, 210, 85, 177, 77);
    for (let i = -1; i <= 1; i++)
      ring(197 + i * 8, 65 + i * 10, 2, 2, "#6337e9", 3);
  }
  if (a.includes(5)) {
    c.shadowColor = gold;
    c.shadowBlur = 14;
    ring(120, 24, 67, 13, gold, 7);
    ring(120, 24, 67, 13, "white", 2);
    for (let x of [29, 212])
      (line(gold, 4, x, 32, x, 48), line(gold, 4, x - 7, 40, x + 7, 40));
  }
  c.restore();
}

const $ = (q) => document.querySelector(q),
  main = $("main"),
  dlg = $("dialog"),
  esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
let solo = false,
  s = fresh(),
  code = new URLSearchParams(location.search).get("room") || "",
  token = "",
  me = 0,
  id = 0,
  nick = "",
  taken = [],
  mode = "",
  timer,
  toastTimer,
  delay = 0,
  busy = false,
  playing = false,
  muted = false,
  ac,
  frame,
  scene = 0,
  localOnly = location.protocol === "file:" || window.standalone,
  session = 0;
function beep(f = 550) {
  try {
    if (muted) return;
    ac ??= new AudioContext();
    ac.resume();
    let a = ac.createOscillator(),
      g = ac.createGain();
    a.frequency.value = f;
    a.connect(g);
    g.connect(ac.destination);
    if(!volume12())return;g.gain.value = 0.05*volume12();
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.19);
    a.start();
    a.stop(ac.currentTime + 0.2);
  } catch {}
}
function audioToggle() {
  muted = !muted;localStorage.setItem("cc-muted",muted?"yes":"no");
  $("#sound").textContent = muted ? "Son OFF" : "Son ON";
  beep();
}
function toast(t) {
  clearTimeout(toastTimer);
  $(".toast").textContent = t;
  toastTimer = setTimeout(() => ($(".toast").textContent = ""), 3700);
}
function page(h) {
  streamLife?.abort();
  clearInterval(timer);
  cancelAnimationFrame(frame);
  scene++;
  main.innerHTML = h;
  window.scrollTo(0, 0);
}
const btn = (t, js, c = "", dis = false) =>
    '<button class="' +
    c +
    '" onclick="' +
    js +
    '" ' +
    (dis ? "disabled" : "") +
    ">" +
    t +
    "</button>",
  go = (t, j, d) => btn(t, j, "primary", d),
  card = (h) => '<section class="card compact stack">' + h + "</section>",
  act = (t, a, x = null, c = "primary", d = false) =>
    btn(t, "send('" + a + "'," + x + ")", c, d),
  cap = (t) => '<div class="label">' + t + "</div>",
  art = (i, w = 230) =>
    '<canvas width="' +
    w +
    '" height="' +
    Math.round(w * 0.84) +
    '" data-hero="' +
    i +
    '"></canvas>',
  time = () => Date.now() + delay;
function faces() {
  document
    .querySelectorAll("[data-hero]")
    .forEach((e) => paintHero(e, { id: +e.dataset.hero }));
}
let camera = null;
function island(home = false) {
  let el = $("#map"),
    x = 0,
    y = 0,
    last = 0,
    drag = false;
  let w = home ? 0 : s.map,
    index = home ? 0 : actor(s),
    ps = home ? [] : s.ps,
    branches = !home && s.phase === "fork" ? lanes(s) : null;
  let reset = () => {
    camera = { angle: 0, zoom: 1, pitch: 0.84, panX: 0, panY: 0 };
  };
  function focus() {
    let pts = [
      ps[index].pos,
      ...(branches ? branches.map((b) => b.arrive) : []),
    ].map((i) => worlds[w].nodes[i]);
    let C = Math.cos(camera.angle),
      S = Math.sin(camera.angle),
      P = Math.sin(camera.pitch) * 1.23;
    let X = pts.map((n) => (13.5 - n.x) * C - (9 - n.y) * S),
      Y = pts.map((n) => ((9 - n.y) * C + (13.5 - n.x) * S) * P);
    let mid = (v) => (Math.min(...v) + Math.max(...v)) / 2,
      span = (v) => Math.max(...v) - Math.min(...v) + 3;
    camera.panX = mid(X);
    camera.panY = mid(Y);
    camera.zoom = Math.min(2.85, 26 / span(X), 19 / span(Y));
  }
  reset();
  if (!home) focus();
  const adjust = (v) =>
    (camera.zoom = Math.max(0.68, Math.min(4.5, camera.zoom + v)));
  const limit = (v) => Math.min(12, Math.max(-12, v));
  if (!home) {
    el.onpointerdown = (e) => {
      drag = true;
      x = e.clientX;
      y = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (drag) {
        let u = (el.clientWidth / 27.7) * camera.zoom;
        if (e.shiftKey) {
          camera.angle += (e.clientX - x) * 0.01;
          camera.pitch = Math.max(
            0.55,
            Math.min(1.05, camera.pitch + (e.clientY - y) * 0.005),
          );
        } else {
          camera.panX = limit(camera.panX + (e.clientX - x) / u);
          camera.panY = limit(camera.panY + (e.clientY - y) / u);
        }
        x = e.clientX;
        y = e.clientY;
      }
    };
    el.onpointerup = el.onpointercancel = () => (drag = false);
    el.onwheel = (e) => {
      e.preventDefault();
      adjust(-Math.sign(e.deltaY) * 0.18);
    };
    $("#zin").onclick = () => adjust(0.26);
    $("#zout").onclick = () => adjust(-0.26);
    $("#reset").onclick = reset;
    $("#pivot").onclick = () => {
      camera.angle += Math.PI / 2;
      focus();
    };
    $("#locate").onclick = () => {
      reset();
      focus();
    };
  }
  function tick(t) {
    if (!el.isConnected) return;
    if (t - last > (drag ? 25 : 80)) {
      draw(
        el,
        -1,
        ps,
        camera.angle,
        t / 1000,
        index,
        w,
        camera.zoom,
        camera.pitch,
        camera.panX,
        camera.panY,
        branches,
      );
      last = t;
    }
    frame = requestAnimationFrame(tick);
  }
  tick(80);
}
const map =
  '<canvas id="map" width="1440" height="1062" aria-label="Carte interactive"></canvas>';
function sceneMap() {
  return (
    '<div class="stage"><div class="row">' +
    cap(maps[s.map][0]) +
    '<div class="bar"><button class="small" id="zout">−</button><button class="small" id="zin">+</button><button class="small" id="locate">Mon pion</button><button class="small" id="pivot">Tourner</button><button class="small" id="reset">Vue globale</button></div></div>' +
    map +
    '<small>Glisse pour tourner · Clic droit pour explorer · Molette ou pincement pour zoomer</small><p class="center">' +
    maps[s.map][1]+(s.variant===0?" • Manches paires · "+festivals17[s.map][0]+" · "+festivals17[s.map][3]:"") +
    "</p></div>"
  );
}
function home() {
  training = false;
  solo = false;
  mode = "";
  const icon = path => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
  const soloIcon = icon("M12 2v4 M5 7h14v12H5z M2 11v4 M22 11v4 M9 11v2 M15 11v2 M10 16h4");
  const brand = `<div class="brand"><h1>Culture<br><em>Clash</em>
  <svg aria-hidden="true" class="brandDie" viewBox="0 0 56 56">
  <g stroke="#0a112c" stroke-width="3" stroke-linejoin="round">
    <path d="M3 15L28 3 53 15 28 27Z" fill="#fff"/>
    <path d="M3 15V40L28 53V27Z" fill="#ffda40"/>
    <path d="M53 15V40L28 53V27Z" fill="#f58928"/>
  </g><g fill="#131937">
    <ellipse cx="28" cy="15" rx="5" ry="3"/>
    <ellipse cx="10" cy="26" rx="2.7" ry="3.3"/>
    <ellipse cx="21" cy="41" rx="2.7" ry="3.3"/>
    <g transform="translate(40 34) skewY(-26)">
      <circle r="2.6"/><circle cx="-6" cy="-6" r="2.6"/><circle cx="6" cy="6" r="2.6"/><circle cx="-6" cy="6" r="2.6"/><circle cx="6" cy="-6" r="2.6"/>
    </g>
  </g></svg></h1><div>QUIZ <i>◆</i> MINI-JEUX <i>◆</i> STRATÉGIE</div></div>`;
  const online = go(icon("M17 11h6 M20 8v6 M4 21a7 7 0 0114 0 M15 7a4 4 0 11-8 0 4 4 0 018 0") + "Créer un salon <span>→</span>", "intro('create')") +
    '<form class="joinFast" onsubmit="event.preventDefault();enterRoom()"><input placeholder="Code du salon" aria-label="Code du salon" required autocomplete="off" autocapitalize="characters" maxlength="10" id="code" value="' + esc(code) + '"><button>Rejoindre →</button></form>';
  page('<section class="hero launch"><div>' + brand + '<div class="actions">' +
    (localOnly ? go(soloIcon+"Solo avec bots <span>→</span>", "intro('solo')") : online) +
    '<div class="quick">' +
    (localOnly ? "" : btn(soloIcon+"Solo avec bots","intro('solo')")) +
    btn(icon("M2 5h20v13H2z M12 18v4 M8 22h8 M6 11h4 M8 9v4 M15 12h.2 M18 10h.2")+"Même écran","intro('local')") +
    btn(icon("M2 17h20v5H2z M6 17v-3h12v3 M12 14V8 M15 5a3 3 0 11-6 0 3 3 0 016 0 M18 11h3")+"Arcade","arcadeMenu()") +
    '</div><div class="more15">'+btn("Orbite express","quickOrbit()","express")+btn("Héros 3D","gallery15()","express")+"</div>"+'<small>1 À 6 JOUEURS <i>◆</i> 10 À 40 MIN <i>◆</i> XVIII · GRAND PRIX</small></div></div>' + map + '</section>');
  island(true);
}
const book = [
  [
    "Visez la première place",
    "Choisissez chacun un champion. Son pouvoir fonctionne automatiquement. La personne avec le plus de points gagne. En cas d’égalité, la victoire est partagée.",
    "01 / Objectif",
  ],
  [
    "Dé et chemins",
    "Lance le dé pour avancer. À chaque Y, choisis une route pour tes pas restants. Si le dé s’arrête pile au carrefour, tu gagnes un pas. Les repères A et B montrent où tu arriveras. Passe la balise pour gagner 3 or, puis suis le chemin de retour. Franchir le départ rapporte 45 points et 2 or même en plein lancer.",
    "02 / Déplacement",
  ],
  [
    "Lis, puis joue",
    "Le chrono est en pause pendant les consignes. Quand tu es prêt, révèle ta question et réponds dans le délai annoncé. Pour un défi, lis la consigne puis lance les 30 secondes. Le groupe valide ensuite ta performance.",
    "03 / Épreuves",
  ],
  [
    "Affronte un rival",
    "Choisis un adversaire. Chacun confirme qu’il a compris la règle. En salon, vous jouez en simultané. Sur un même écran, vous jouez à tour de rôle. Appuie sur Démarrer et attends le signal après 3, 2, 1. Sur un seul écran, passe l’appareil au joueur affiché.",
    "04 / Duels",
  ],
  [
    "Enchaîne les victoires",
    "Une victoire vaut 100 points et 3 or. Dès la deuxième victoire de suite, gagne 20 points supplémentaires, puis 40, puis 60 maximum. Un échec rapporte 1 or et coupe la série. Un duel nul donne 50 points et 2 or au joueur actif. Hors de ton tour, une victoire en duel rapporte 50 points et 1 or, un nul 25 points et ta série reste intacte.",
    "05 / Séries",
  ],
  [
    "Surveille les cases",
    "? donne une surprise et un thème au choix. ! retire jusqu’à 3 or ou casse ta série. ◆ te laisse choisir ton thème. Chaque carte a trois cases spéciales avec des repères flottants. Les ponts relient les différentes zones.",
    "06 / Événements",
  ],
  [
    "Équipe ton champion",
    "Tu commences avec 6 or. Les collections se débloquent à 100, 200 et 300 points. Les points restent acquis pour les déblocages. Seul l’or est dépensé. Avant chaque lancer, achète au maximum un objet pour ce tour. Forge une amélioration pour 2 or en consommant sa pièce de base. Une pièce de collection de ta classe équipée donne 1 or de plus par défaite. L’objet légendaire Éclipse se débloque au seuil affiché et coûte 10 or ou 5 or avec les deux composants indiqués. Tu peux l’utiliser une fois par partie.",
    "07 / Boutique",
  ],
  [
    "Dernière manche",
    "Choisissez une durée de jeu actif. La lecture des consignes et les choix de chemins prolongent la soirée. Quand le temps est écoulé, finissez la manche pour que chacun ait le même nombre de tours.",
    "08 / Fin de partie",
  ],
];
function guide(j = 0, popup = false) {
  let [title, msg, tag] = book[j],
    link = (v) => "guide(" + v + "," + popup + ")";
  let h =
    '<div class="row">' +
    cap(tag) +
    btn(
      popup ? "Fermer" : "Passer les règles →",
      popup ? "closeBox()" : "selectHero()",
      "small",
    ) +
    '</div><div class="dots">' +
    book
      .map((_, k) => '<i class="' + (k <= j ? "lit" : "") + '"></i>')
      .join("") +
    "</div><h2>" +
    title +
    '</h2><p style="font-size:18px">' +
    msg +
    '</p><div class="row">' +
    btn(
      j ? "← Précédent" : "Retour",
      j ? link(j - 1) : popup ? "closeBox()" : "home()",
    ) +
    go(
      j < 7 ? "Suivant →" : popup ? "Compris" : "Choisir mon champion →",
      j < 7 ? link(j + 1) : popup ? "closeBox()" : "selectHero()",
    ) +
    "</div>";
  if (popup) {
    dlg.innerHTML = h;
    if (!dlg.open) dlg.showModal();
  } else page(card(h));
}
function rules() {
  if (playing || ["quiz", "task"].includes(s.phase))
    return toast("Épreuve en cours • règles disponibles juste après.");
  guide(0, true);
}
function closeBox() {
  dlg.close();
}
function intro(m) {
  solo = m === "solo";
  mode = solo ? "local" : m;
  guide();
}
function atlas() {
  return (
    '<div class="atlas"><h3>Choix de la carte</h3><div class="maplist">' +
    maps
      .map(([n, d, c], j) =>
        btn(
          '<canvas width="380" height="278" data-world="' +
            j +
            '"></canvas><b>' +
            n +
            "</b>",
          "send('map'," + j + ")",
          j === s.map ? "picked" : "",
          me !== 0,
        ),
      )
      .join("") +
    '</div><p style="color:' +
    maps[s.map][2] +
    '">' +
    maps[s.map][1]+(s.variant===0?" • Manches paires · "+festivals17[s.map][0]+" · "+festivals17[s.map][3]:"") +
    "</p></div>"
  );
}
function thumbnails() {
  document
    .querySelectorAll("[data-world]")
    .forEach((el) => draw(el, -1, [], 0, 1, 0, +el.dataset.world, 1, 0.84));
}
function joinPage() {
  page(
    card(
      '<h2>Rejoindre</h2><input placeholder="Code du salon" maxlength="10" id="code" value="' +
        esc(code) +
        '">' +
        go("Rejoindre →", "enterRoom()") +
        btn("Retour", "home()"),
    ),
  );
}
async function enterRoom() {
  code = ($("#code")?.value || code).trim().toUpperCase();
  try {
    token = localStorage.getItem("cc2-" + code) || "";
  } catch {}
  try {
    if (token) {
      mode = "join";
      try {
        await request("poll");
        return;
      } catch {
        token = "";
      }
    }
    let r = await api("peek");
    if (r.closed || r.roster.length >= 6)
      throw Error("Partie commencée ou salon complet.");
    taken = r.roster;
    intro("join");
  } catch (e) {
    toast(e.message);
    joinPage();
  }
}
function selectHero() {
  taken =
    mode === "local" ? s.ps.map((a) => a.id) : mode === "create" ? [] : taken;
  id = heroes.findIndex((_, j) => !taken.includes(j));
  page(
    '<div class="split"><div>' +
      cap("20 champions • 5 classes") +
      '<h2>Choisis ton <em>main</em></h2><div class="roster">' +
      heroes
        .map(
          (h, j) =>
            (j % 4 === 0
              ? '<div class="roleName" style="color:' +
                colors[rank(j)] +
                '">' +
                classes[rank(j)] +
                "</div>"
              : "") +
            btn(
              art(j) + h,
              "focusHero(" + j + ")",
              "portrait",
              taken.includes(j),
            ),
        )
        .join("") +
      '</div></div><div class="card stack"><div id="focus"></div><input maxlength="14" aria-label="Ton pseudo" placeholder="Ton pseudo" value="' +
      esc(nick) +
      '" id="nick">' +
      go("Verrouiller →", "lock()") +
      btn("Retour", mode === "local" && s.ps.length ? "lobby()" : "home()") +
      "</div></div>",
  );
  focusHero(id);
}
function focusHero(j) {
  id = j;
  let k = rank(j);
  document.querySelectorAll(".portrait").forEach((el, i) => {
    el.classList.toggle("chosen", i === id);
    el.style.setProperty("--h", colors[rank(i)] + "66");
  });
  $("#focus").innerHTML =
    art(id, 420) +
    '<div class="label" style="color:' +
    colors[k] +
    '">' +
    classes[k] +
    "</div><h2>" +
    heroes[j] +
    "</h2><p>" +
    passive[j] +
    "</p><small>" +
    items[k][0] +
    " · " + costs[k] + " or</small><p>" +
    items[k][1] +
    "</p>";
  faces();
}
async function lock() {
  nick = $("#nick").value;
  let x = { n: nick, id };
  if (mode === "local") {
    try {
      join(s, x);
      nick = "";
      lobby();
      if (solo && s.ps.length === 1) botMenu();
    } catch (e) {
      toast(e.message);
    }
  } else await send(mode, x);
}
function botMenu() {
  dlg.innerHTML =
    '<div class="stack">' +
    cap("Adversaire automatique") +
    "<h2>Niveau du bot</h2><p>Probabilité de bonne réponse par quiz, fixée pour la partie. Les résultats peuvent varier.</p>" +
    levels
      .map((l, j) =>
        act(
          l + " · " + rates[j][0] + (j === 3 ? "" : "–" + rates[j][1]) + " %",
          "botAdd",
          j,
          "",
        ),
      )
      .join("") +
    btn("Retour", "closeBox()") +
    "</div>";
  dlg.showModal();
}
function lobby() {
  let host = me === 0;
  page(
    '<div class="lobby"><div class="card">' +
      atlas() +
      configs(host) +
      '</div><section class="card stack">' +
      cap(mode === "local" ? "Mode local" : "Salon • " + code) +
      "<h2>Équipe <em>" +
      s.ps.length +
      "/6</em></h2>" +
      (mode === "local" ? "" : btn("Copier le lien d’invitation", "invite()")) +
      s.ps
        .map(
          (u, j) =>
            '<div class="row">' +
            art(u.id, 112) +
            '<div><b style="color:' +
            colors[rank(u.id)] +
            '">' +
            esc(u.n) +
            "</b> · " +
            heroes[u.id] +
            (j === 0
              ? " ♛"
              : u.bot
                ? "<br><small>" + levels[u.l] + " · " + u.rate + " %</small>"
                : "") +
            "</div>" +
            (host && j > 0 ? act("Retirer", "kick", j, "small") : "") +
            "</div>",
        )
        .join("") +
      (mode === "local" && s.ps.length < 6
        ? btn("+ Ajouter un joueur", "selectHero()")
        : "") +
      (host && s.ps.length < 6
        ? btn("+ Ajouter un bot", "botMenu()", "primary")
        : "") +
      (host
        ? '<h3>Durée visée</h3><div class="bar">' +
          [10, 20, 30, 40]
            .map((m) =>
              btn(m + " min", "duration(" + m + ")", m === s.min ? "sel" : ""),
            )
            .join("") +
          "</div><small>Éclipse • " +
          (s.ps.length < 2
            ? "seuil calculé dès 2 joueurs"
            : threshold(s) + " pts + 10 or") +
          "</small>" +
          go(
            "Lancer la partie →",
            "send('start'," + s.min + ")",
            s.ps.length < 2,
          )
        : "<p>En attente du lancement par l’hôte…</p>") +
      btn("Quitter", "leave()") +
      "</section></div>",
  );
  thumbnails();
  faces();
}
function duration(m) {
  s.min = m;
  lobby();
}
function leave() {
  session++;
  token = "";
  code = "";
  s = fresh();
  me = 0;
  nick = "";
  playing = false;
  if (!localOnly) history.replaceState(null, "", location.pathname);
  home();
}
async function invite() {
  let url = location.origin + location.pathname + "?room=" + code;
  try {
    await navigator.clipboard.writeText(url);
    toast("Lien copié !");
  } catch {
    prompt("Copie ce lien", url);
  }
}
let netInFlight=null, netOutage=false, netMissing="", lastPing=0;
async function api(a, x) {
  let r = await fetch("/api/room", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ a, x, token, code, v: s.v, compact:a==="poll" && !!s.ps.length }),
    signal: AbortSignal.timeout(10000),
  });
  if (!r.headers.get("content-type")?.includes("json"))
    throw Error("Serveur de salons indisponible.");
  let data = await r.json();
  if (data.error) throw Error(data.error);
  return data;
}
async function request(a, x) {
  const n=session,started=Date.now(),r=await api(a,x);
  if(n!==session)return;
  const now=Date.now();
  if(a==="join"||a==="create"||!s.ps.length){
    delay=r.now-(started+now)/2;
    netMissing="";netOutage=false;
  }else if(started>=lastPing&&now-started<1500){
    const sample=r.now-(started+now)/2;
    delay=Math.abs(sample-delay)>1200?sample:.8*delay+.2*sample;
  }
  if(started>=lastPing){
    lastPing=started;
    const missing=(r.away||[]).map(i=>(r.s||s).ps[i]?.n).filter(Boolean).join(", ");
    if(missing!==netMissing){
      toast(missing?"Connexion interrompue · "+missing:"Tout le monde est de retour");
      netMissing=missing;
    }else if(netOutage)toast("Connexion rétablie");
    netOutage=false;
  }
  if(r.unchanged)return;
  if (
    (a==="poll" && (busy||animation11)) ||
    (r.s.v < (s.v || 0) && token && a !== "join" && a !== "create") ||
    (a === "poll" && (playing || (r.s.v <= (s.v || 0) && s.ps.length)))
  )
    return;
  let old = s;
  if(r.stale&&a!=="auto")toast("Le salon a changé · état actualisé");
  if(dlg.open&&old.turn!==r.s.turn)dlg.close();
  s = r.s;
  me = r.i;
  code = r.code;
  token = r.token;
  if (a === "create" || a === "join") {
    history.replaceState(null, "", "?room=" + code);
    try {
      localStorage.setItem("cc2-" + code, token);
    } catch {}
  }
  if (
    !["create", "join"].includes(a) &&
    old.phase === "lobby" &&
    s.phase === "lobby" &&
    me === 0
  )
    s.min = old.min;
  playing = false;
  if (
    !r.stale && s.path?.length && (a === "roll" ||
    a === "lane" ||
    (["auto", "poll"].includes(a) &&
      ["board", "fork"].includes(old.phase) &&
      old.turn === s.turn &&
      s.phase !== "board" &&
      s.phase !== "end" &&
      frozen(s)))
  )
    rollAnim(old.phase === "fork");
  else render();
}
async function refreshRoom12(){
  if(!token||busy||playing||s.phase==="end"||animation11||netInFlight===session)return;
  const n=session;
  netInFlight=n;
  try{
    await request("poll");
  }catch(e){
    if(n!==session)return;
    if(/perdu|expiré/.test(e.message)){
      leave();toast("Salon expiré · rejoins une nouvelle partie.");
    }else if(!netOutage){
      netOutage=true;toast("Connexion interrompue · reconnexion automatique…");
    }
  }finally{if(netInFlight===n)netInFlight=null;}
}
setInterval(refreshRoom12,720);
window.addEventListener("online",refreshRoom12);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshRoom12()});
async function send(a, x) {
  if (busy) return;
  busy = true;
  dlg.close();
  beep();
  try {
    if (mode === "local") {
      delay=0;
      if(a==="next" && s.phase==="result" && s.round?.demo){s=fresh();return arcadeMenu()}
      if(s.phase==="lineup" && a==="checkin"){
        s.round.ready=s.round.ids.slice();localArena14=arena14.open(s,Date.now());render();return;
      }
      let f = s.phase;
      step(
        s,
        a === "secret"
          ? s.bar.picks.indexOf(null)
          : ["end", "skip", "backBoard", "closeBar"].includes(a)
            ? 0
            : actor(s),
        a,
        x,
      );
      playing = false;
      if (
        a === "roll" ||
        a === "lane" ||
        (a === "auto" && ["board", "fork"].includes(f) && s.phase !== "board" && s.phase!==f)
      )
        rollAnim(f === "fork");
      else render();
    } else await request(a, x);
    if (a === "launch" && s.phase === "duel") countIn();
  } catch (e) {
    toast(e.message);
    if (playing) {
      playing = false;
      render();
    }
    if (a === "join") enterRoom();
  } finally {
    busy = false;
  }
}
function rollAnim(route = false) {
  let face = [
    [0, 0],
    [0, -90],
    [-90, 0],
    [90, 0],
    [0, 90],
    [0, 180],
  ][s.d - 1];
  let die =
    '<div class="toss"><div class="dice" style="--dx:' +
    face[0] +
    "deg;--dy:" +
    face[1] +
    'deg">' +
    ["5", "19", "159", "1379", "13579", "134679"]
      .map(
        (dots, i) =>
          '<div style="transform:' +
          [
            "rotateY(0deg)",
            "rotateY(90deg)",
            "rotateX(90deg)",
            "rotateX(-90deg)",
            "rotateY(-90deg)",
            "rotateY(180deg)",
          ][i] +
          ' translateZ(52px)">' +
          [...dots]
            .map(
              (d) =>
                '<i style="grid-area:' +
                Math.ceil(d / 3) +
                "/" +
                (((d - 1) % 3) + 1) +
                '"></i>',
            )
            .join("") +
          "</div>",
      )
      .join("") +
    "</div></div>";
  page(
    '<div class="rollview">' +
      map +
      '<div class="rollinfo">' +
      card(
        '<div class="center">' +
          cap(route ? "Route choisie" : "Lancer du dé") +
          (route ? "" : die) +
          '<b id="rolltext"></b></div>',
      ) +
      "</div></div>",
  );
  let n = scene,
    begin = performance.now(),
    j = s.turn % s.ps.length,
    el = $("#map"),
    nodes = worlds[s.map].nodes,
    last = -1,
    shown = false;
  function animate(t) {
    if (n !== scene) return;
    let a = Math.max(0, (t - begin - (route ? 100 : 1220)) / 255),
      k = Math.min(s.path.length, Math.floor(a)),
      pos = k ? s.path[k - 1] : s.origin;
    if (!shown && (route || t - begin > 950)) {
      shown = true;
      $("#rolltext").textContent = s.event;
      beep(260);
    }
    if (k !== last) {
      last = k;
      if (k) beep(360 + k * 70);
    }
    let u = nodes[pos],
      v = nodes[s.path[k]] || u,
      m = (1 - cosine(a - k)) / 2,
      x = u.x + (v.x - u.x) * m,
      y = u.y + (v.y - u.y) * m;
    draw(
      el,
      -1,
      s.ps.map((p, h) =>
        j === h
          ? {
              ...p,
              pos,
              travel: {
                x,
                y: y - (u === v ? 0 : 0.32 * Math.sin((a - k) * Math.PI)),
              },
            }
          : p,
      ),
      0,
      t / 1000,
      j,
      s.map,
      2.85,
      0.84,
      13.5 - x,
      (9 - y) * 0.916,
    );
    if (a > s.path.length + 1.6) render();
    else frame = requestAnimationFrame(animate);
  }
  function cosine(z) {
    return Math.cos(z * Math.PI);
  }
  animate(begin);
}
const score = () =>
  '<div class="scores">' +
  s.ps
    .map(
      (p, j) =>
        '<div class="stat ' +
        (actor(s) === j ? "current" : "") +
        '">' +
        '<span style="color:' +
        colors[rank(p.id)] +
        '">' +
        (j + 1) +
        " ◆</span> " +
        esc(p.n) +
        "<b>" +
        p.pts +
        " pts</b><small>" +
        p.g +
        " or · série " +
        p.st +
        "</small></div>",
    )
    .join("") +
  "</div>";
function tier114(k) {
  return k === 5 ? 3 : k >= 40 ? k - 39 : k < 13 ? 0 : bonus11(k) + 1;
}
function sigil114(k) {
  const slot =
    k >= 40
      ? k - 31
      : k < 13
        ? [4, 8, 6, 7, 11, 12, 13, 14, 5, 15, 3, 2, 16][k]
        : (k - 13) % 9;
  const paths = [
    "M8 41V24Q10 7 32 6Q54 7 56 24V41L42 56V33L51 25L34 29V53H30V29L13 25L22 33V56Z",
    "M4 13L20 6L32 18L44 6L60 13L52 28L46 25L48 49L32 58L16 49L18 25L12 28Z",
    "M21 7L42 7L56 52L34 46L9 58L18 30L15 27Z",
    "M15 7H45L37 33L56 45L53 54H12L18 30ZM12 14H46V20H12Z",
    "M32 5L56 14L52 38L42 52L32 59L22 52L12 38L8 14ZM32 16L20 22L32 44L44 22Z",
    "M3 9L25 20L32 39L39 20L61 9L55 28L45 31L53 32L43 44L36 45L32 56L28 45L21 44L11 32L19 31L9 28Z",
    "M6 54L34 26L30 12L43 17L54 5L60 22L50 34L40 32L11 59Z",
    "M5 15L22 30L32 7L42 30L59 15L51 45H13ZM14 48H50V54H14Z",
    "M32 4L54 25L32 60L10 25ZM32 14L24 25L32 48L40 25Z",
    "M4 34L15 12L45 8L60 28L43 24L33 40L9 56L22 36ZM23 19H31V24H23Z",
    "M32 3L40 21L60 32L40 43L32 61L24 43L4 32L24 21ZM32 19L22 32L32 45L42 32Z",
    "M6 46V30C6 0 58 0 58 30V46H53V28C53 7 11 7 11 28V46ZM13 30H22V54H13ZM42 30H51V54H42Z",
    "M48 9A26 26 0 1 0 55 42A23 23 0 0 1 48 9ZM40 16L44 26L55 30L44 34L40 44L36 34L25 30L36 26Z",
    "M4 17H60L54 43L40 47L32 34L24 47L10 43ZM12 24H52L32 29Z",
    "M11 7H53L49 22L37 32L49 42L53 57H11L15 42L27 32L15 22ZM20 16L32 28L44 16Z",
    "M32 4L57 18V46L32 60L7 46V18ZM14 20L32 30L50 20L32 25ZM30 34V54H34V34Z",
    "M18 6H46L39 18Q71 57 32 57Q-7 57 25 18ZM31 26L23 38L31 48L40 38Z",
  ];
  return `<svg class="sigil" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gem${k}" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="currentColor"/><stop offset=".5" stop-color="#486194"/><stop offset="1" stop-color="currentColor"/></linearGradient></defs><path d="${paths[slot]}" stroke="#fff5c3" stroke-width="1.25" fill-rule="evenodd" fill="url(#gem${k})"/><path d="M47 4l1 5 5 1-5 1-1 5-1-5-5-1 5-1z" fill="#fff"/></svg>`;
}
function need12(o) {
  return [o.points && o.points+" pts",o.gold && o.gold+" or"].filter(Boolean).join(" et ");
}
window.inspect114 = function(k, pg, filter){
 const p=s.ps[actor(s)], o=offer(s,p,k), craft=offer(s,p,k,true), look=outfit(p.look,k), role=affinity12(k),
   recipe=o.recipe, tier=tier114(k), missing=need12(o), lost=(p.look||[]).find(id=>!look.includes(id));
 const active= k<5&&rank(p.id)!==k?"Réservé · "+classes[k]:o.used?"Déjà utilisée":missing?"Manque "+missing:"Cible sans ressources";
 const setBonus=k>=13&&k<40&&look.some(i=>i!==k&&i>=13&&i<40&&bonus11(i)===bonus11(k));
 const parts=(recipe?.parts||[]).map(id=>btn(
   sigil114(id)+'<span>'+items[id][0]+'<small>'+(craft.missing.includes(id)?"Voir le composant":"✓ Équipé")+'</small></span>',
   "inspect114("+id+","+pg+","+filter+")","ingredient tier"+tier114(id))).join("");
 const passive=attuned12(p,look),dual=craft.allowed&&k===5;
 dlg.innerHTML=`<div class="stack forge tier${tier}"><div class="row">${cap(rare[tier]+" · "+p.g+" or")}${btn("‹ Boutique","return16("+pg+","+filter+")","small")}</div>
 <div class="forgeTop">${sigil114(k)}<div><h2>${items[k][0]}</h2>${styles[k]} · ${o.goal?o.goal+" pts":"Sans seuil"}</div></div>
 <div class="forgeShow"><canvas width="340" height="286"></canvas><div><small>${dual?"Aperçu de la forge":"Ce tour"}</small><b>${items[k][1]}</b>
 ${k>=40?"<p>Cible · "+esc(rival(s,p).n)+"</p>":k>=13?`<p class="${setBonus?"setOn":""}">${setBonus?"✓ Duo actif":"Duo"} · +5 pts si victoire avec deux pièces de cette collection.</p>`:""}</div></div>
 ${k>=13&&k<40?`<p class="perk12 ${passive?"setOn":""}">Affinité ${classes[role]} · +1 or par défaite avec une pièce de ta classe équipée. Non cumulable.</p>`:""}
 <small>${lost!=null?"Remplace "+items[lost][0]+" · ":""}Style conservé</small>
 ${recipe&&!o.used?`<div class="recipe12"><small>Forge · Composants consommés</small><div>${parts}</div>
 ${btn(craft.allowed?"Forger · "+craft.price+" or":craft.missing.length?"Forge · "+craft.price+" or · Pièce manquante":"Forge · Manque "+need12(craft),"send('forge',"+k+")","smelt",!craft.allowed)}</div>`:""}
 ${act(o.allowed?"Acheter · "+o.price+" or":active,"buy",k,"primary",!o.allowed)}</div>`;
 paintHero(dlg.querySelector("canvas"),{...p,look:dual?look.filter(id=>!recipe.parts.includes(id)):look});
 dlg.scrollTop=0;
};
function dock17(p,own){
 if(s.variant!==0)return "";
 const [name,verb,price,hint]=festivals17[s.map];
 if(!surge17(s))return '<div class="soon17">Prochaine manche · '+name+'</div>';
 if(s.item!=null)return '<div class="soon17">'+name+' · Objet choisi</div>';
 const ok=canSurge17(s,p);
 return '<div class="choice17 world'+s.map+'"><strong>'+name+'</strong><span>'+hint+'</span>'+
 (own?act((ok?verb+" + lancer":"Or insuffisant")+" · "+(price?price+" or":"gratuit"),"roll","'surge17'","eventRoll17",!ok):"")+'</div>'
}
function picks16(p){
 const role=rank(p.id),all=items.map((_,k)=>k),ready=all.filter(k=>offer(s,p,k).allowed||offer(s,p,k,true).allowed);
 const choice=ready.filter(k=>k!==role).sort((a,b)=>Number(offer(s,p,b,true).allowed)-Number(offer(s,p,a,true).allowed)||Number(affinity12(b)===role)-Number(affinity12(a)===role)||costs[b]-costs[a]);
 const n=Math.floor(s.turn/s.ps.length),ids=[role,choice[n%choice.length]].filter(k=>k!=null);
 return '<div class="picks16">'+btn("Boutique · "+ready.length+" disponibles →","shop()","all16")+
 ids.map(k=>btn(sigil114(k)+'<span><b>'+items[k][0]+' · '+(offer(s,p,k,true).allowed?"Forge "+offer(s,p,k,true).price:costs[k])+' or</b><small>'+items[k][1]+'</small></span>',"preview16("+k+")","pick16 tier"+tier114(k))).join("")+'</div>'
}
let offset16=0;
window.preview16=k=>{offset16=0;inspect114(k,0,-1);if(!dlg.open)dlg.showModal()};
window.return16=(pg,f)=>{shop(pg,f);dlg.querySelector(".wares").scrollTop=offset16};
window.go16=(k,pg,f)=>{offset16=dlg.querySelector(".wares").scrollTop;inspect114(k,pg,f)};
function shop(pg=0,filter=-1){
 const p=s.ps[actor(s)],role=rank(p.id),group=affinity12;
 const available=k=>offer(s,p,k).allowed||offer(s,p,k,true).allowed;
 const visible=items.map((_,k)=>k)
  .filter(k=>filter===-1||group(k)===filter||(filter===8&&offer(s,p,k,true).allowed)||(filter===9&&available(k)))
  .sort((a,b)=>Number(available(b))-Number(available(a))||Number(group(b)===role)-Number(group(a)===role)||costs[a]-costs[b]||a-b);
 const size=items.length;
 const category=["Tout",...classes,"Universel","Éclipse","Entraves","À forger","Abordables"];
 dlg.innerHTML='<div class="stack market"><div class="row">'+cap("Boutique · "+p.pts+" pts · "+p.g+" or")+btn("Retour","closeBox()","small")+
 '</div><div class="quick16">'+[[-1,"Tout"],[9,"Abordables"],[role,"Ma classe"],[8,"Forge"]].map(([i,n])=>btn(n,"shop(0,"+i+")",filter===i?"lit16":"")).join("")+
 '</div><div class="find16"><input type="search" placeholder="Nom ou effet…" aria-label="Rechercher un objet"><select aria-label="Catégorie" onchange="shop(0,+this.value)">'+category.map((n,i)=>'<option value="'+(i-1)+'" '+(filter===i-1?"selected":"")+'>'+n+'</option>').join("")+'</select></div>'+
 '<small><b id="count16">'+visible.length+'</b> objets · 1 achat par tour · Remplace l’événement éventuel</small><div class="wares">'+
    visible
      .slice(pg * size, (pg + 1) * size)
      .map((k) => {
        const {
          price: cost,
          goal,
          points,
          gold,
          used,
          allowed,
        } = offer(s, p, k);
        const forge=offer(s,p,k,true);
        const reason = k<5&&role!==k?"Réservé · "+classes[k]:forge.allowed?"◆ Forge · "+forge.price+" or":
          k >= 40 && !points && !gold && !allowed
            ? "Cible sans ressources"
            : used
              ? "Déjà utilisée"
              : allowed
                ? goal
                  ? "Débloqué · " + goal + " pts"
                  : "Disponible"
                : "Manque " +
                  [points && points + " pts", gold && gold + " or"]
                    .filter(Boolean)
                    .join(" et ");
        const hint=items[k][0]+" · "+items[k][1]+(forge.recipe?" Forge avec "+forge.recipe.parts.map(id=>items[id][0]).join(" + ")+" et "+forge.price+" or.":"");
        return btn(
          sigil114(k) +
            "<strong>" +
            items[k][0] +
            " • " +
            cost +
            " or</strong><br><small>" +
            (k >= 40
              ? "Entrave"
              : classes[group(k)] || (k === 5 ? "Éclipse" : "Universel")) +
            " · " +
            styles[k] +
            " · " +
            rare[tier114(k)] +
            "</small><p>" +
            items[k][1] +
            "</p>" +
            '<span class="marketStatus">' +
            reason +
            "</span>",
          "go16(" + k + "," + pg + "," + filter + ")",
          "tier" + tier114(k) + (forge.allowed?" craftReady":allowed?"":" locked"),
        ).replace("<button ", '<button title="'+esc(hint)+'" ');
      })
      .join("") +
    "</div></div>";
  const input=dlg.querySelector(".find16 input"),grid=dlg.querySelector(".wares"),empty=document.createElement("p");
  grid.append(empty);
  const normalize=x=>x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  (input.oninput=()=>{
    let n=0;
    grid.querySelectorAll("button").forEach((el,i)=>{el.hidden=!normalize(items[visible[i]].join(" ")).includes(normalize(input.value.trim()));if(!el.hidden)n++});
    empty.hidden=n>0;empty.textContent=filter===8&&!input.value?"Aucune forge disponible. Réunis les composants indiqués dans la fiche d’un objet.":"Aucun résultat. Essaie un autre filtre.";
    dlg.querySelector("#count16").textContent=n;grid.scrollTop=0
  })();
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
const duels = ["Chrono invisible", "Tap frénétique", "Mémoire flash"],
  tips = [
    "Au signal TOP, compte 5 secondes dans ta tête puis appuie sur STOP. Le temps reste caché. Le plus petit écart gagne.",
    "Au signal TOP, touche le bouton le plus de fois possible en 5 secondes. Le meilleur total gagne.",
    "Observe les 8 chiffres pendant 4 secondes puis reproduis-les dans l’ordre. La première erreur arrête ta série. La plus longue série gagne.",
  ];
function render() {
  if (s.hold)
    return page(
      card(
        "<h2>Pause</h2>" +
          (me === 0 ? act("Reprendre", "pause") : "En attente de l’hôte"),
      ),
    );
  if (["bar", "reveal"].includes(s.phase)) return nightBar();
  if (s.phase === "lineup") return lineup();
  if (s.phase === "live") return realtime();
  if (s.phase === "lobby") return lobby();
  if (s.phase === "end") {
    const sorted = [...s.ps].sort((a,b) => b.pts-a.pts);
    const winners = sorted.filter(p=>p.pts===sorted[0].pts);
    const confetti = Array.from({length:42},(_,j)=>`<i style="left:${j*37%100}%;background:${["#ffbd42","#4cfac6","#fb718e"][j%3]};animation-delay:-${j*191%2800}ms"></i>`).join("");
    page(`<section class="ceremony">
      <div aria-hidden="true" class="streamers">${confetti}</div>
      ${cap("Fin de partie · "+maps[s.map][0])}
      <h2>${winners.length>1 ? "Victoire partagée" : "Victoire de"} <em>${winners.map(p=>esc(p.n)).join(" & ")}</em></h2>
      ${sorted.map((p,j)=>{
        const place=sorted.findIndex(a=>a.pts===p.pts)+1;
        return `<div class="standing ${place===1?"gold":""}" style="animation-delay:${j*90}ms">
          <strong>${place===1?"★":"#"+place}</strong>
          <canvas width="190" height="160" data-place="${j}"></canvas>
          <div>${esc(p.n)}<small>${heroes[p.id]} · ${classes[rank(p.id)]}</small></div><b>${p.pts} pts</b></div>`;
      }).join("")}
      ${s.variant===4 ? nightRank() : ""}
      ${go("Nouvelle partie","leave()")}
    </section>`);
    main.querySelectorAll("[data-place]").forEach((el,j)=>paintHero(el,sorted[j],j<winners.length?"victory":"defeat"));
    return;
  }
  let i = actor(s),
    p = s.ps[i],
    own = !p.bot && (mode === "local" || me === i),
    f = s.phase,
    k = s.kind,
    h =
      '<div class="row">' +
      cap("Manche " + (1 + Math.floor(s.turn / s.ps.length))) +
      '<b id="time"></b>' +
      (me === 0 ? btn("Finir", "endBox()", "small") : "") +
      (s.variant === 4 && f !== "board"
        ? btn("Scores", "showNight()", "small rankBtn")
        : "") +
      "</div><br>" +
      score(),
    head = cap(
      (p.bot
        ? levels[p.l] + " · " + p.rate + " % • "
        : own
          ? "À toi • "
          : "Au tour de ") + esc(p.n),
    ),
    b = "",
    event = '<div class="event">' + esc(s.event || "") + "</div>";
  if (f === "board") {
    b =
      '<div class="split">' +
      sceneMap() +
      '<div class="card stack">' +
      (s.variant === 4 ? clubDock(i, own, head) : "") +
      head +
      (blitz13(s)?'<div class="fleet">Tempête · quiz de couleur → duel ce tour</div>':'')+
      (s.hexNote ? "<b>" + esc(s.hexNote) + "</b>" : "") +
      '<div class="outfit"><canvas width="300" height="252" id="avatar"></canvas><div><h2>' +
      heroes[p.id] +
      "</h2><small>" +
      ((p.look || []).map((i) => items[i][0]).join(" · ") ||
        "Style de départ") +
      "</small></div></div><div>" +
      passive[p.id] +
      "</div><small>" +
      p.g +
      " or · Éclipse à " +
      threshold(s) +
      " pts · " + costs[5] + " or</small>" +
      btn("Inventaire · "+(p.look||[]).length+" objets", "bag(" + (mode === "local" ? i : me) + ")", "small") +
      dock17(p,own)+
      (own
        ? (s.item == null
            ? picks16(p)
            : cap(items[s.item][0] + " activé")) + act("Lancer le dé", "roll")
        : "<p>En attente du lancer…</p>") +
      (!s.map?'<div class="fleet">'+s.ps.map((u,j)=>esc(u.n)+' ◆ '+Object.values(s.bases||{}).filter(v=>v===j).length+(u.empire?' ★':'')).join('　')+'</div>':'')+
      (!s.map&&own&&s.item==null?'<details class="odds"><summary>Choisir mon dé · 3 or</summary><div class="bar">'+Array.from({length:6},(_,j)=>act(String(j+1),'roll',j+1,'small',p.g<3)).join('')+'</div></details>':'')+
      '<details class="odds"><summary>Destinations du dé</summary><div class="bar">' +
      Array.from(
        { length: s.item === 9 ? 3 : 6 },
        (_, j) =>
          '<span class="chip">' +
          (j + 1) +
          " · " +
          (blitz13(s)&&routes[s.map][trace(s.map,p.pos,j+1).at(-1)]<6?"Duel":names[routes[s.map][trace(s.map,p.pos,j+1).at(-1)]]) +
          "</span>",
      ).join("") +
      "</div></details><p>" +
      esc(s.log) +
      "</p></div></div>";
  } else if (f === "fork") {
    let choices = lanes(s);
    b =
      '<div class="split">' +
      sceneMap() +
      '<div class="card stack routeBox">' +
      head +
      event +
      (!s.map?'<div class="fleet">'+(s.bases?.[p.pos]==null?'Station libre':'Station de '+esc(s.ps[s.bases[p.pos]].n))+
      (own&&s.bases?.[p.pos]!==i?act("Capturer · 2 or","capture",null,"small",p.g<2):'')+'</div>':'')+
      "<h2>Ta route</h2>"+(!s.map?"<small>Péage de 2 or par rival. Détiens 3 stations pour +120 pts, une fois.</small>":"")+"<p>" +
      s.left +
      " pas à jouer. Les repères A et B indiquent ton épreuve. Chaque itinéraire mène ensuite vers la zone indiquée.</p>" +
      choices
        .map(({ title, len, arrive }, k) =>
          act(
            (k ? "B" : "A") +
              " · " +
              title + (!s.map && s.bases?.[worlds[0].nodes.findIndex(n=>n.name===title)]!=null?' ◆ '+esc(s.ps[s.bases[worlds[0].nodes.findIndex(n=>n.name===title)]].n):'') +
              "<h3>" +
              (blitz13(s)&&routes[s.map][arrive]<6?"Duel":names[routes[s.map][arrive]]) +
              "</h3><small>" +
              len +
              " cases jusqu’à " +
              title +
              "</small>",
            "lane",
            k,
            "lane",
            !own,
          ),
        )
        .join("") +
      "</div></div>";
  } else {
    if (f === "brief") {
      let task = s.test === "task",
        seconds = task
          ? 30
          : secondsFor(s) +
            (s.item >= 13 && (s.item - 13) % 9 === 3
              ? (effect11(s.item)[0] * 1000) / 1000
              : 0) +
            (p.id === 4 ? 6 : 0) +
            (s.item === 7 ? 8 : 0) +
            (p.fizz ? 6 : 0);
      b =
        cap("Consigne • " + seconds + " secondes") +
        "<h2>" +
        (task ? "Défi du groupe" : themeList[s.cat]) +
        '</h2><p style="font-size:20px">' +
        (task
          ? esc(s.task)
          : "Trouve la bonne réponse parmi les propositions. La question apparaît quand tu es prêt.") +
        "</p>" +
        (task
          ? "<p>Seul le joueur actif lit la consigne en ligne. Sur un même écran, les autres détournent le regard.</p>"
          : "") +
        (own
          ? act(
              "Je suis prêt · " + (task ? "Démarrer" : "Révéler la question"),
              "ready",
            )
          : "En attente de " + esc(p.n)) +
        (task && own ? act("Passer sans malus", "pass", null, "") : "");
    }
    if (f === "choose")
      b =
        '<h2>Ton thème</h2><div class="pair">' +
        themeList.map((n, j) => act(n, "theme", j, "", !own)).join("") +
        "</div>";
    if (f === "quiz")
      b =
        "<h3>" +
        themeList[s.cat] +
        ' · <em id="sec"></em></h3><div style="font-size:22px">' +
        s.quiz.q +
        '</div><div class="pair">' +
        s.quiz.opts.map((v, j) => act(v, "answer", j, "", !own)).join("") +
        "</div>";
    if (f === "pick")
      b =
        "<h2>" +
        (token ? gameList : duels)[k] +
        "</h2><p>" +
        (token ? liveTips : tips)[k] +
        "</p>Choisis un rival" +
        s.ps
          .map((u, j) => (i === j ? "" : act(esc(u.n), "pick", j, "", !own)))
          .join("");
    if (f === "consent" || f === "launch" || f === "duel") {
      let vs = [s.turn % s.ps.length, s.r];
      b =
        "<h2>" +
        duels[k] +
        '</h2><p style="font-size:19px">' +
        tips[k] +
        "</p>" +
        vs
          .map(
            (j, index) =>
              '<div class="row chip">' +
              esc(s.ps[j].n) +
              "<b>" +
              (s.confirmed[index]
                ? "✓ Prêt"
                : j === i
                  ? "À confirmer"
                  : "En attente") +
              "</b></div>",
          )
          .join("");
      if (f === "consent")
        b += own
          ? act(esc(p.n) + " · Je suis prêt", "ready")
          : "En attente de " + esc(p.n);
      else
        b +=
          "<p>" +
          (mode === "local" && !p.bot ? "Passez l’écran à " : "Au tour de ") +
          esc(p.n) +
          ". Départ après 3, 2, 1.</p>" +
          (own
            ? f === "launch"
              ? act("Démarrer mon essai", "launch")
              : go("Reprendre mon essai", "countIn()")
            : "En attente de la performance…");
    }
    if (f === "voting")
      b =
        "<h2>Vote du groupe</h2><p>" +
        esc(s.task) +
        "</p>" +
        Object.keys(s.votes).length +
        " vote(s) · 18 secondes" +
        (me === i || s.votes[me] != null
          ? "En attente des autres…"
          : act("Réussi", "ballot", 1) + act("Raté", "ballot", 0, ""));
    if (f === "task" && token)
      b =
        '<h3>Défi · <em id="sec"></em></h3>' +
        esc(s.task) +
        (own ? act("Ouvrir le vote", "propose") : "En attente du vote…");
    if (f === "task" && !token)
      b =
        '<h3>Défi · <em id="sec"></em></h3>' +
        s.task +
        "<p>Valide le défi avec le groupe. En solo, auto-évalue ta performance. Les bots simulent le défi.</p>" +
        (own
          ? '<div class="pair">' +
            act("Raté", "vote", 0, "") +
            act("Réussi", "vote", 1) +
            "</div>"
          : "");
    if (f === "result")
      b =
        (s.verdict
          ? `<div class="verdict ${s.verdict.ok ? "won" : ""}" role="status"><small>${esc(p.n)} · ${themeList[s.cat]}</small><h2>${s.verdict.ok ? "✓ Bonne réponse !" : s.verdict.late ? "Temps écoulé" : "✕ Mauvaise réponse"}</h2><p>${esc(s.quiz.q)}</p><small>Bonne réponse</small><strong>${esc(s.verdict.correct)}</strong>${!s.verdict.ok && s.verdict.choice ? "Réponse donnée · " + esc(s.verdict.choice) : ""}</div><p>` +
            esc(s.log.split("\n").slice(1).join(" "))
          : (s.round?.festival?"<h3>Classement · "+(s.round.game===0?tracks18[s.round.track]:gameList[s.round.game])+"</h3>":"<h3>Résultat</h3>") + '<p style="white-space:pre-line">' + esc(s.log)) +
        "</p>" +
        (s.round?.demo&&s.round.game===0?'<div class="pair">'+
          btn("Revanche","demo14(0,"+s.round.track+","+s.ps.filter(u=>!u.bot).length+")")+
          btn("Circuit suivant","demo14(0,"+((s.round.track+1)%3)+","+s.ps.filter(u=>!u.bot).length+")")+'</div>':"")+
        act(
          "Continuer →",
          "next",
          null,
          "primary",
          s.variant === 2 ? me !== 0 : !own && me !== 0,
        );
    b = card((s.round?.festival?"":head + event) + b);
  }
  page(h + b + '<div id="skip"></div>');
  if (f === "board" || f === "fork") island();
  if ($("#avatar")) paintHero($("#avatar"), p, s.item==null ? undefined : "use");
  let tick = () => {
    if (pauseAt) return;
    let left = Math.ceil((s.end - time()) / 1000);
    $("#time").textContent = frozen(s)
      ? "Chrono en pause"
      : left <= 0
        ? "Dernière manche"
        : Math.floor(left / 60) + " min " + String(left % 60).padStart(2, "0");
    if ($("#sec")) {
      let t = Math.max(0, Math.ceil((s.until - time()) / 1000));
      $("#sec").textContent = t + " s";
      if (!t && f === "task") $("#sec").textContent = "Temps écoulé · votez !";
      if (!t && own && f === "quiz" && !busy) send("answer", -1);
    }
    if (
      !(s.variant === 2 && f === "result") &&
      p.bot &&
      (mode === "local" || me === 0) &&
      !busy &&
      !dlg.open &&
      time() - s.since >= botDelay(s)
    ) {
      send("auto");
      return;
    }
    if (time() - s.since > 65000 && me === 0 && !$("#skip").innerHTML)
      $("#skip").innerHTML = act(
        "Passer ce tour inactif",
        "skip",
        null,
        "small",
      );
  };
  timer = setInterval(tick, 250);
  tick();
}
function endBox() {
  dlg.innerHTML =
    '<p>Terminer maintenant et afficher le podium ?</p><div class="bar">' +
    btn("Retour", "closeBox()") +
    act("Terminer", "end") +
    "</div>";
  dlg.showModal();
}
let stamp, count, seq;
function countIn() {
  playing = true;
  page(
    card(
      '<div class="center">' +
        cap(duels[s.kind]) +
        '<h1 id="count">3</h1><p>Attends le signal TOP</p></div>',
    ),
  );
  let n = scene,
    k = 3;
  beep(400);
  timer = setInterval(() => {
    if (n !== scene) return;
    if (--k) {
      $("#count").textContent = k;
      beep(450);
    } else {
      beep(950);
      play();
    }
  }, 1000);
}
function trainingResult12(value) {
  clearInterval(timer);
  if (!training) return send("score",value);
  playing=false;
  const text = s.kind===0 ? "Écart de "+value+" ms" :
    s.kind===1 ? value+" frappes" : value+" / 8";
  page(card(cap(duels[s.kind])+"<h2>"+text+"</h2>"+
    go("Rejouer","countIn()")+btn("Autre défi","arcadeMenu()")+btn("Accueil","home()")));
}
function play() {
  playing = true;
  count = 0;
  stamp = performance.now();
  let k = s.kind;
  if (k >= 3) return arcade(k);
  if (k === 0) {
    page(
      card(cap("TOP • 5 secondes") + btn("STOP", "stopTime()", "big primary")),
    );
    timer=setTimeout(stopTime,15000);
  } else if (k === 1) {
    page(
      card(
        '<h2>TOP · <span id="left">5 s</span></h2><button class="big primary" onpointerdown="tap(this)">0</button>',
      ),
    );
    timer = setInterval(() => {
      let r = 5000 - performance.now() + stamp;
      $("#left").textContent = Math.max(0, r / 1000).toFixed(1) + " s";
      if (r <= 0) {
        clearInterval(timer);
        trainingResult12(count);
      }
    }, 40);
  } else {
    seq = Array.from({ length: 8 }, () => 1 + Math.floor(Math.random() * 4));
    page(card("<h2>TOP · Retiens</h2><h3>" + seq.join(" · ") + "</h3>"));
    let n = scene;
    setTimeout(() => {
      if (n === scene)
        page(
          card(
            '<h2 id="seq">0 / 8</h2><div class="pair">' +
              [1, 2, 3, 4].map((v) => btn(v, "recall(" + v + ")")).join("") +
              "</div>",
          ),
        );
      if ($("#seq")) timer=setTimeout(()=>trainingResult12(count),18000);
    }, 4000);
  }
}
function stopTime() {
  trainingResult12(
    Math.min(99999, Math.abs(5000 - Math.round(performance.now() - stamp))),
  );
}
function tap(el) {
  if (performance.now() - stamp < 5000 && count < 150) el.textContent = ++count;
}
function recall(v) {
  if (v !== seq[count] || ++count === 8) return trainingResult12(count);
  $("#seq").textContent = count + " / 8";
}
Object.assign(window, {
  quickOrbit(){
    mode="local";solo=true;me=0;training=false;s=fresh();
    join(s,{id:0,n:"Joueur 1"});step(s,0,"botAdd",1);step(s,0,"botAdd",2);
    step(s,0,"start",10);render();
  },
  guide,
  countIn,
  botMenu,
  audioToggle,
  rules,
  closeBox,
  home,
  joinPage,
  enterRoom,
  intro,
  selectHero,
  focusHero,
  lock,
  lobby,
  duration,
  leave,
  invite,
  send,
  shop,
  play,
  tap,
  recall,
  endBox,
  stopTime,
});

duels.push("Contre-la-montre classique", "Cibles néon", "Pulse");
tips.push(
  "30 secondes sur un circuit fermé en 3D. ZQSD ou flèches pour conduire. Fais le maximum de tours. Si WebGL est indisponible, la course classique prend le relais.",
  "18 disques mobiles, une seconde chacun. Tous les 6 tirs, ils accélèrent et rétrécissent. Touche ou clique au centre pour 20 pts, dans le cercle pour 10. Un clic à côté coûte 3 pts. Le meilleur score gagne.",
  "12 vagues. Quand le cercle blanc rejoint le vert en ouverture ou en fermeture, touche l’écran ou appuie sur Espace. Une tentative par vague. Plus tu es précis, plus tu te rapproches des 20 pts. Le meilleur total gagne.",
);
let training = false;
function arcadeMenu() {
  training = true;
  page(
    card(
      cap("Arcade • Défis rapides") +
        raceMenu18()+"<h2>Festival 3D</h2>" +
        '<div class="grid15">'+cycle15.filter(Boolean).map(g=>btn(gameList[g],"demo14("+g+")","game15 g"+g)).join("")+'</div><details><summary>Autres défis</summary>' +
        duels
          .map((t, i) => btn(t + " →", "train(" + i + ")"))
          .join("") + "</details>"+
        btn("Accueil", "home()"),
    ),
  );
}
function train(i) {
  s.kind = i;
  s.seed = Math.floor(Math.random() * 1e6);
  page(
    card(
      cap("Entraînement • Sans chrono de lecture") +
        "<h2>" +
        duels[i] +
        "</h2><p>" +
        tips[i] +
        "</p>" +
        go("Prêt · Lancer", "countIn()") +
        btn("Retour", "arcadeMenu()"),
    ),
  );
}
Object.assign(window, { train, arcadeMenu, demo14(g,track=0,seats=1){
  mode="local";me=0;training=false;solo=true;s=fresh();
  s.circuit=track;
  for(let i=0;i<seats;i++)join(s,{id:[14,15,2][i],n:"Joueur "+(i+1)});
  for(let n=seats;n<4;n++)step(s,0,"botAdd",n-1);
  step(s,0,"start",10);
  arena14.prepare(s,[0,1,2,3],g,0,Date.now());
  s.round.festival=true;s.round.demo=true;render();
}});
function arcade(k) {
  const race = k === 3,
    aim = k === 4,
    W = 960,
    H = 540;
  page(
    '<section class="machine"><canvas width="960" height="540" aria-label="' +
      duels[k] +
      '"></canvas><div class="pads">' +
      (race
        ? "<button>◀ &nbsp; Gauche</button><button>Droite &nbsp; ▶</button>"
        : aim
          ? ""
          : "<button>Pulse · Espace</button>") +
      "</div></section>",
  );
  let el = $(".machine canvas"),
    c = el.getContext("2d"),
    life = new AbortController(),
    on = (o, a, f) => o.addEventListener(a, f, { signal: life.signal });
  const random = (i) => {
    let v = Math.sin(i * 632.7 + s.seed * 3.514) * 18738;
    return v - Math.floor(v);
  };
  const box = (x, y, w, h, f) => {
      c.fillStyle = f;
      c.fillRect(x, y, w, h);
    },
    disc = (x, y, r, f, b = 0) => {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      if (b) {
        c.lineWidth = b;
        c.strokeStyle = f;
        c.stroke();
      } else {
        c.fillStyle = f;
        c.fill();
      }
    },
    poly = (f, ...v) => {
      c.fillStyle = f;
      c.beginPath();
      for (let i = 0; i < v.length; i += 2) c.lineTo(v[i], v[i + 1]);
      c.fill();
    },
    txt = (v, x, y, z, f = "white", al = "center") => {
      c.font = "900 " + z + "px system-ui";
      c.fillStyle = f;
      c.textAlign = al;
      c.fillText(v, x, y);
    },
    grad = (a, b, ...cs) => {
      let g = c.createLinearGradient(0, a, 0, b);
      cs.forEach((v, i) => g.addColorStop(i / (cs.length - 1), v));
      return g;
    };
  let cyan = "#56ffed",
    pink = "#ff4d87",
    lime = "#bcff60",
    dark = "#0a0922",
    start = performance.now(),
    t = 0,
    prev = 0,
    pos = 0,
    steer = 0,
    total = 0,
    last = -1,
    hit = -1,
    streak13 = 0,
    feedback = "",
    flash = -1,
    X,
    Y,
    R,
    delta,
    idx = 0,
    duration = aim || race ? 18 : 16.8,
    held = new Set(),
    n = scene;
  let points = () => (race ? Math.max(0, Math.round(t * 45 + total)) : total);
  function add(v) {
    total = race ? total + v : Math.max(0, total + v);
    feedback = (v > 0 ? "+" : "") + v + (race ? " m" : "");
    flash = t;
    beep(v > 0 ? 670 + v * 6 : 160);
  }
  function strike(e) {
    if (
      idx === hit ||
      t >= duration ||
      (aim ? !Number.isFinite(X) : !Number.isFinite(delta))
    )
      return;
    if (aim) {
      let b = el.getBoundingClientRect(),
        d = Math.hypot(
          ((e.clientX - b.left) * W) / b.width - X,
          ((e.clientY - b.top) * H) / b.height - Y,
        );
      if(d>R){streak13=0;return add(-3)}
      streak13=d<R*.45?(hit===idx-1?streak13+1:1):0;
      add(streak13?20:10);
    } else add(Math.max(0, 20 - Math.round(Math.abs(delta) * 0.35)));
    hit = idx;
  }
  on(el, "pointerdown", (e) => {
    if (!race) strike(e);
  });
  document.querySelectorAll(".pads button").forEach((b, i) => {
    on(b, "pointerdown", (e) => {
      b.setPointerCapture(e.pointerId);
      if (race) held.add(i);
      else strike(e);
    });
    for (let ev of ["pointerup", "pointercancel", "lostpointercapture"])
      on(b, ev, () => held.delete(i));
  });
  on(window, "blur", () => held.clear());
  for (let ev of ["keydown", "keyup"])
    on(window, ev, (e) => {
      if (e.code === "Space" && k === 5) {
        e.preventDefault();
        if (!e.repeat && ev === "keydown") strike(e);
      }
      if (race && ["arrowleft","arrowright","a","q","d"].includes(e.key.toLowerCase())) {
        e.preventDefault();
        held[ev === "keydown" ? "add" : "delete"](+["d","arrowright"].includes(e.key.toLowerCase()));
      }
    });
  function drive(dt) {
    let dir = +held.has(1) - held.has(0);
    steer += (dir - steer) * Math.min(1, dt * 12);
    pos = Math.max(-1.25, Math.min(1.25, pos + dir * dt * 2.85));
    let bend = 150 * Math.sin(t * 0.72 + s.seed),
      sky = grad(0, 210, "#30157e", "#c8379d", "#ff9375", "#ffdc88");
    box(0, 0, W, 230, sky);
    let sun = 507 + bend * 0.48;
    c.save();
    c.shadowColor = "#ff9161";
    c.shadowBlur = 42;
    disc(sun, 157, 86, grad(72, 235, "#fffdb4", "#ff934b", "#ff3879"));
    c.restore();
    for (let i = 0; i < 8; i++)
      box(sun - 89, 128 + 11 * i, 179, 1 + i * 0.7, sky);
    for (let i = -1; i < 20; i++) {
      let x = i * 68 + bend * 0.22,
        h = 107 + random(i) * 93;
      poly("#77358b", x - 100, 215, x, h, x + 135, 215);
      poly("#a74a9d", x, h, x + 135, 215, x + 71, 200);
    }
    for (let i = -2; i < 39; i++) {
      let x = i * 30 + bend * 0.37,
        h = 200 - random(130 + i) * Math.min(115, Math.abs(x - sun) * 0.34);
      box(x, h, 31, 220 - h, "#291c59");
      for (let j = h + 5; j < 210; j += 11)
        box(x + 6, j, 14, 3, i % 3 ? "#7445ae" : "#ff829a");
    }
    box(0, 210, W, 330, grad(210, 460, "#62318d", "#190e49"));
    let cx = (z) => 480 + bend * (1 - z) ** 2 - pos * 237 * z,
      road = (u, v, a, b, f) =>
        poly(
          f,
          cx(u) + a * u,
          210 + 211 * u,
          cx(u) + b * u,
          210 + 211 * u,
          cx(v) + b * v,
          210 + 211 * v,
          cx(v) + a * v,
          210 + 211 * v,
        );
    road(0, 1.22, -400, 400, "#292145");
    for (let i = 0; i < 120; i++) {
      let u = i / 100,
        v = u + 0.016,
        b = Math.floor(3 / (u + 0.018) + t * 15);
      road(u, v, -413, 413, b % 2 ? "#ff3e86" : "#fff");
      road(u, v, -378, 378, b % 2 ? "#292145" : "#2e254e");
      if (b % 4 < 2)
        for (let j of [-1, 1]) road(u, v, j * 119 - 5, j * 119 + 5, "#fff9de");
    }
    for (let i = 11; i >= 0; i--) {
      let z = 1 / (0.64 + (i + 1 - ((t * 3) % 1)) * 0.68);
      for (let j of [-1, 1]) {
        let x = cx(z) + j * 475 * z,
          y = 210 + 211 * z;
        box(x - 5 * z, y - 345 * z, 10 * z, 345 * z, "#181332");
        box(x - 2 * z, y - 315 * z, 4 * z, 307 * z, pink);
        poly(
          "#171335",
          x - 6 * z,
          y - 342 * z,
          x + 6 * z,
          y - 342 * z,
          x - j * 77 * z,
          y - 399 * z,
          x - j * 138 * z,
          y - 399 * z,
          x - j * 138 * z,
          y - 386 * z,
          x - j * 76 * z,
          y - 386 * z,
        );
        box(x - (j > 0 ? 136 : -77) * z, y - 387 * z, 59 * z, 9 * z, cyan);
      }
    }
    for (let i = 17; i >= 1; i--) {
      let d = i + 0.35 - t,
        lane = Math.floor(random(i + 70) * 3) - 1,
        boost = i % 3 !== 0;
      if (d <= 0 && i > last && d > -0.99) {
        last = i;
        if (Math.abs(pos - lane) < 0.53) add(boost ? 24 : -20);
      }
      if (d < 0 || d > 4.5) continue;
      let z = 1 / (1 + 2.7 * d),
        x = cx(z) + lane * 237 * z,
        y = 210 + 211 * z;
      c.save();
      c.translate(x, y);
      c.scale(z, z);
      c.shadowBlur = 18 * z;
      c.shadowColor = boost ? cyan : "#ff5825";
      if (boost) {
        box(-106, -191, 13, 191, cyan);
        box(93, -191, 13, 191, cyan);
        box(-106, -199, 212, 16, cyan);
        for (let j of [-110, -70])
          poly(
            cyan,
            -62,
            j,
            0,
            j - 32,
            62,
            j,
            62,
            j + 16,
            0,
            j - 15,
            -62,
            j + 16,
          );
      } else {
        box(-62, -14, 124, 14, "#ff632b");
        poly("#ff531d", -47, -14, -8, -132, 8, -132, 47, -14);
        poly("white", -32, -56, -22, -83, 22, -83, 32, -56);
      }
      c.restore();
    }
    poly("#100f2a", 0, 0, 36, 0, 170, 415, 0, 465);
    poly("#100f2a", 960, 0, 924, 0, 790, 415, 960, 465);
    poly("#393251", 0, 375, 235, 412, 725, 412, 960, 375, 960, 540, 0, 540);
    poly("#0e0e21", 0, 390, 264, 431, 700, 431, 960, 390, 960, 540, 0, 540);
    for (let j of [-1, 1]) {
      let x = 480 + j * 352;
      box(x - 79, 465, 158, 4, j === 1 ? cyan : pink);
      for (let i = 0; i < 4; i++) box(x - 73, 477 + i * 8, 146, 3, "#36314a");
    }
    disc(480, 538, 154, "#17162f");
    disc(480, 538, 140, "#05071a");
    txt(points() + " m", 480, 469, 38, cyan);
    for (let i = 0; i < 21; i++)
      box(386 + i * 9, 484, 6, 12, i < 14 ? cyan : pink);
    c.save();
    c.translate(480, 557);
    c.rotate(steer * 0.68);
    disc(0, 0, 185, "#43395b", 39);
    disc(0, 0, 185, "#100e21", 31);
    box(-10, -201, 20, 33, lime);
    for (let j of [-1, 1]) {
      disc(167 * j, -77, 36, "#693dee");
      disc(154 * j, -67, 19, "#af96ff");
    }
    c.restore();
  }
  function rhythm() {
    idx = Math.floor(t / (aim ? 1 : 1.4));
    let u = t / (aim ? 1 : 1.4) - idx;
    box(0, 0, W, H, grad(0, H, "#15133b", "#402276", "#120f30"));
    for (let i = 0; i < 90; i++)
      disc(random(i) * 960, random(i + 207) * 540, 1 + (i % 3), "#b19bff60");
    if (aim) {
      R = 68-Math.floor(idx/6)*10;
      txt("PHASE "+(1+Math.floor(idx/6))+"   •   CENTRES ×"+(hit<idx-1?0:streak13),480,99,21,cyan);
      X = 153 + random(idx) * 654 + 66 * Math.sin(u * (4+Math.floor(idx/6)) + idx);
      Y = 200 + random(52 + idx) * 180 + 50 * Math.cos(u * 5 + idx);
      if (hit !== idx) {
        c.shadowColor = cyan;
        c.shadowBlur = 24;
        disc(X, Y, R, "#1c1c50");
        disc(X, Y, R, cyan, 6);
        disc(X, Y, R * 0.45, pink);
        disc(X, Y, 7, "white");
        c.shadowBlur = 0;
        disc(X, Y, R * 0.71, "#ffffff55", 2);
      }
    } else {
      const reverse=idx>=4 && idx%2===1;
      delta = (reverse?-1:1)*(175+Math.floor(idx/4)*34) * (0.52 + random(idx) * 0.3 - u);
      txt(reverse?"OUVERTURE":"FERMETURE",480,104,23,reverse?pink:cyan);
      disc(480, 277, 94, "#bcff6022");
      disc(480, 277, 94, lime, 14);
      if (hit !== idx) disc(480, 277, Math.max(2, 94 + delta), "white", 5);
      txt(idx + 1 + " / 12", 480, 288, 29);
    }
    box(0, 528, W * (1 - u), 12, cyan);
  }
  function loop(now) {
    if (scene !== n) {
      life.abort();
      return;
    }
    t = Math.max(0, Math.min(duration, (now - start) / 1000));
    let dt = Math.min(0.08, t - prev);
    prev = t;
    if (race) drive(dt);
    else rhythm();
    box(0, 0, W, 65, "#090927bf");
    txt(duels[k].toUpperCase(), 24, 43, 29, "white", "left");
    txt((duration - t).toFixed(1) + " s", 905, 43, 30, lime, "right");
    txt(points() + (race ? " m" : " pts"), 480, 43, 32, cyan);
    if (t - flash < 0.48)
      txt(
        feedback,
        480,
        137 - (t - flash) * 48,
        43,
        feedback.startsWith("-") ? pink : lime,
      );
    if (t < duration) {
      frame = requestAnimationFrame(loop);
      return;
    }
    life.abort();
    beep(820);
    if (training) {
      playing = false;
      page(
        card(
          cap(duels[k]) +
            "<h2>" +
            points() +
            (race ? " mètres" : " points") +
            "</h2>" +
            go("Rejouer", "countIn()") +
            btn("Autre défi", "arcadeMenu()") +
            btn("Accueil", "home()"),
        ),
      );
    } else send("score", race ? Math.round(points() * 0.35) : points());
  }
  loop(start);
}
// Culture Clash 7 — WebGL scene, modular equipment and time trial.
let active3D = null;
const THREE7 = window.THREE;
function dispose3D() {
  if (!active3D) return;
  active3D.destroy();
  active3D = null;
}
let animation11 = false;
const oldPage = page;
page = function (h) {
  animation11 = h.includes("rollview") || h.includes("diecinema");
  dispose3D();
  document.body.classList.toggle("partyOn", s?.variant === 4 && !!mode);
  oldPage(h);
};
function engine(el, world) {
  const arena=el.closest(".realtime")!=null, economy=(arena||el.id==="map")&&profile12==="Automatique";
  const T = THREE7,
    renderer = new T.WebGLRenderer({
      powerPreference: quality11 === "Éco" ? "low-power" : "default",
      canvas: el,
      antialias: quality11 !== "Éco" && !economy,
    });
  renderer.setPixelRatio(
    Math.min(
      devicePixelRatio,economy?(arena?.82:.94):2,
      quality11 === "Éco" ? 0.65 : quality11 === "Ultra" ? 1.8 : quality11==="Élevé"?1.25:1,
    ),
  );
  renderer.shadowMap.enabled = quality11 !== "Éco" && !economy;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.NoToneMapping;
  renderer.toneMappingExposure = 1;
  const scene3 = new T.Scene(),
    sky = [0x192344, 0x542a37, 0x18263f, 0x287fa2][world] ?? 0x8bcbd9;
  scene3.background = new T.Color(sky);
  scene3.fog = new T.FogExp2(sky, 0.008);
  const cam = new T.PerspectiveCamera(51, 1, 0.28, 240),
    ambient = new T.HemisphereLight(0xe4eeff, 0x35274b, 0.68);
  scene3.add(ambient);
  const sun = new T.DirectionalLight(0xffedcd, 1.65);
  sun.position.set(-12, 30, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(
    quality11 === "Ultra" ? 2048 : 1024,
    quality11 === "Ultra" ? 2048 : 1024,
  );
  Object.assign(sun.shadow.camera, {
    left: -36,
    right: 36,
    top: 36,
    bottom: -36,
    far: 90,
  });
  sun.shadow.bias = -0.0005;
  scene3.add(sun);
  const mats = new Map(),
    geos = new Map();
  const mat = (color, metal = 0) => {
    let key = color + ":" + metal;
    if (!mats.has(key))
      mats.set(
        key,
        new T.MeshStandardMaterial({
          color,
          roughness: 0.65,
          metalness: metal,
        }),
      );
    return mats.get(key);
  };
  const geo = (type, dim) => {
    let k = type + dim.join(",");
    if (!geos.has(k))
      geos.set(
        k,
        type === "sphere"
          ? new T.SphereGeometry(...dim)
          : type === "cyl"
            ? new T.CylinderGeometry(...dim)
            : type === "cone"
              ? new T.ConeGeometry(...dim)
              : type === "torus"
                ? new T.TorusGeometry(...dim)
                : new T.BoxGeometry(...dim),
      );
    return geos.get(k);
  };
  function mesh(parent, type, dim, color, x = 0, y = 0, z = 0, metal = 0) {
    let m = new T.Mesh(geo(type, dim), mat(color, metal));
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function group(parent, x = 0, y = 0, z = 0) {
    let g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function resize() {
    const w = Math.max(300, el.clientWidth),
      h = Math.max(220, el.clientHeight);
    if (
      el.width !== Math.floor(w * renderer.getPixelRatio()) ||
      el.height !== Math.floor(h * renderer.getPixelRatio())
    ) {
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }
  }
  const life = new AbortController(),
    on = (o, a, f, opts = {}) =>
      o.addEventListener(a, f, { ...opts, signal: life.signal });
  let stopped = false,
    raf = 0;
  function loop(fn) {
    let before = performance.now(),
      slow = 0;
    const auto = profile12==="Automatique";
    let lastSample=performance.now(),frames=0;
    const stats=document.createElement("output");stats.className="meter12";
    el.parentElement.append(stats);life.signal.addEventListener("abort",()=>stats.remove());
    function tick(now) {
      if (stopped || !el.isConnected) return;
      if (
        (quality11 === "Éco" && now - before < 31) ||
        document.hidden ||
        (el.id === "map" && dlg.open)
      ) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const gap = now - before;
      if (auto && gap > 0 && gap < 3000) {
        slow = Math.max(0, slow + (gap > 140 ? 5 : gap > 34 ? 1 : -1));
        if (slow >= (economy?5:9)) {
          slow = 0;
          const ratio = renderer.getPixelRatio();
          if (ratio > 0.55)
            renderer.setPixelRatio(Math.max(0.55, ratio * (economy?.72:.82)));
          else renderer.shadowMap.enabled = false;
        }
      }
      let dt = Math.min(0.12, gap / 1000);
      before = now;
      resize();
      fn(now, dt);
      if (stopped || !el.isConnected) return;
      if(renderer.shadowMap.enabled && frames%(el.id==="map"?5:3)===0)renderer.shadowMap.needsUpdate=true;
      renderer.render(scene3, cam);
      frames++;
      if(now-lastSample>=1000){
        stats.hidden=localStorage.getItem("cc-meter")!=="on";
        stats.textContent=Math.round(1000*frames/(now-lastSample))+" FPS · "+renderer.info.render.calls+" appels · "+renderer.getPixelRatio().toFixed(2)+"×";
        frames=0;lastSample=now;
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
  }
  return {
    T,
    scene3,
    cam,
    mesh,
    group,
    loop,
    on,
    destroy() {
      stopped = true;
      cancelAnimationFrame(raf);
      life.abort();
      scene3.traverse((o) => {
        for(const mat of [o.material].flat()){mat?.map?.dispose();mat?.dispose?.()}
        if (o.isInstancedMesh) o.dispose();
        o.geometry?.dispose();
      });
      for (const g of geos.values()) g.dispose();
      for (const m of mats.values()) m.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
const oldIsland = island;
island = function (home = false) {
  if (!board3(home)) oldIsland(home);
};
const oldRoll = rollAnim;
rollAnim = function (route = false) {
  if (!THREE7) return oldRoll(route);
  page(
    '<div class="rollview">' +
      map +
      '<div class="rollinfo"><div class="mapDie" id="dieresult" aria-live="polite">' +
      (route ? "Route choisie" : "") +
      "</div></div></div>",
  );
  if (!board3(false, true, !route)) oldRoll(route);
};
function mapThrow(e, a, b) {
  const { T, scene3, cam, mesh: m, group: g } = e;
  const die = g(scene3),
    shape = new T.Shape();
  shape.moveTo(-0.53, -0.53);
  shape.lineTo(0.53, -0.53);
  shape.lineTo(0.53, 0.53);
  shape.lineTo(-0.53, 0.53);
  shape.closePath();
  const geom = new T.ExtrudeGeometry(shape, {
    depth: 1.06,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.14,
    bevelSegments: 6,
    steps: 1,
  });
  geom.translate(0, 0, -0.53);
  geom.computeVertexNormals();
  const body = new T.Mesh(
    geom,
    new T.MeshStandardMaterial({
      color: 0xf8f2df,
      roughness: 0.27,
      metalness: 0.08,
    }),
  );
  body.castShadow = true;
  body.receiveShadow = true;
  die.add(body);
  const faces = [
    [0, 1, 0],
    [1, 0, 0],
    [0, 0, 1],
    [0, 0, -1],
    [-1, 0, 0],
    [0, -1, 0],
  ];
  const patterns = [
    [[0, 0]],
    [
      [-1, -1],
      [1, 1],
    ],
    [
      [-1, -1],
      [0, 0],
      [1, 1],
    ],
    [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ],
    [
      [-1, -1],
      [-1, 1],
      [0, 0],
      [1, -1],
      [1, 1],
    ],
    [
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [1, -1],
      [1, 0],
      [1, 1],
    ],
  ];
  const up = new T.Vector3(0, 0, 1);
  faces.forEach((v, i) => {
    let normal = new T.Vector3(...v),
      face = g(die);
    face.quaternion.setFromUnitVectors(up, normal);
    face.position.copy(normal.multiplyScalar(0.671));
    for (let [x, y] of patterns[i]) {
      let pip = m(
        face,
        "cyl",
        [0.083, 0.083, 0.012, 28],
        i === 0 ? 0xc22b52 : 0x171c35,
        x * 0.31,
        y * 0.31,
        0,
      );
      pip.rotation.x = Math.PI / 2;
    }
  });
  const value = Math.max(1, Math.min(6, Number(s.d) || 1)),
    final = new T.Quaternion().setFromUnitVectors(
      new T.Vector3(...faces[value - 1]),
      new T.Vector3(0, 1, 0),
    );
  final.premultiply(
    new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), 0.35),
  );
  const motion=window.CCDynamics?dieMotion12(T,die,value,s.v+value):null;
  let impact = 0,
    revealed = false,
    alt = 1.6,
    speedY = 3.6,
    physics = 0;
  const target = b.clone(),
    out = b.clone().sub(a);
  out.y = 0;
  out.normalize();
  const marker = new T.Mesh(
    new T.CircleGeometry(0.84, 24),
    new T.MeshBasicMaterial({
      color: 0x100c27,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    }),
  );
  marker.rotation.x = -Math.PI / 2;
  scene3.add(marker);
  return (t) => {
    if (t >= 2.35) {
      die.visible = marker.visible = false;
      return;
    }
    const u = Math.min(1, t / 1.45),
      ease = 1 - (1 - u) ** 2;
    if(motion)alt=motion(t,a,b);else {die.position.lerpVectors(a, b, 0.12 + 0.88 * ease);
    while (physics < Math.min(t, 1.8)) {
      let h = Math.min(1 / 120, t - physics);
      physics += h;
      let spin = new T.Quaternion().setFromEuler(
        new T.Euler(physics * 7.7, physics * 5.8, physics * 4.6),
      );
      die.quaternion
        .copy(spin)
        .slerp(final, Math.max(0, Math.min(1, (physics - 0.87) / 0.62)));
      let axis = new T.Vector3(0, 1, 0).applyQuaternion(
        die.quaternion.clone().invert(),
      );
      let floor =
        0.14 + 0.53 * (Math.abs(axis.x) + Math.abs(axis.y) + Math.abs(axis.z));
      speedY -= 15 * h;
      alt += speedY * h;
      if (alt < floor) {
        alt = floor;
        if (speedY < -0.8 && impact < 3) {
          beep([155, 115, 85][impact]);
          impact++;
        }
        speedY = Math.max(0, -speedY * 0.42);
      }
    }
    die.position.y += alt + 0.035;}
    marker.position.copy(die.position);
    marker.position.y -= alt;
    marker.scale.setScalar(Math.max(0.45, 1.14 - alt * 0.21));
    if (t >= 1.55 && !revealed) {
      revealed = true;
      $("#dieresult").textContent =
        s.rollNote?.replace(/ • $/, "") || "Dé " + value;
      beep(680);
    }
    const side = out.clone().cross(new T.Vector3(0, 1, 0));
    target.copy(die.position);
    target.y -= alt * 0.4;
    cam.position
      .copy(target)
      .addScaledVector(out, -2.5)
      .addScaledVector(side, 1.4);
    cam.position.y += cam.aspect < 0.8 ? 7.2 : 5.5;
    cam.lookAt(target);
  };
}
const oldArcade = arcade;
arcade = function (k) {
  if (k !== 3 || !THREE7) return oldArcade(k);
  page(
    '<section class="machine"><div class="racehud"><b>GRAND PRIX</b><span id="lap">0 tour</span><span id="raceclock">30.0 s</span><span id="speed">0 km/h</span></div><canvas width="960" height="540" style="height:min(68vh,620px)"></canvas><div class="pads"><button data-key="q">◀ Q</button><button data-key="z">▲ Z</button><button data-key="s">▼ S</button><button data-key="d">D ▶</button></div><small>ZQSD / WASD / flèches · termine un maximum de tours · S pour freiner</small></section>',
  );
  let e;
  try {
    e = engine($(".machine canvas"), 3);
  } catch {
    return oldArcade(k);
  }
  active3D = e;
  let { T, mesh: m, group: g, scene3, cam, on } = e;
  const rx = 12,
    rz = 8,
    width = 2.3;
  m(scene3, "box", [100, 0.4, 100], 0x62a16c, 0, -0.24);
  const track = (a, r) =>
    new T.Vector3(Math.cos(a) * (rx + r), 0, Math.sin(a) * (rz + r));
  for (let i = 0; i < 150; i++) {
    let a = (i / 150) * Math.PI * 2,
      b = ((i + 1) / 150) * Math.PI * 2,
      A = track(a, 0),
      B = track(b, 0),
      mid = A.clone().add(B).multiplyScalar(0.5),
      seg = m(
        scene3,
        "box",
        [width * 2, 0.09, A.distanceTo(B) + 0.06],
        0x343e49,
        mid.x,
        0.04,
        mid.z,
      );
    seg.rotation.y = Math.atan2(B.x - A.x, B.z - A.z);
    for (let side of [-1, 1]) {
      let C = track(a, side * width),
        D = track(b, side * width),
        P = C.clone().add(D).multiplyScalar(0.5),
        curb = m(
          scene3,
          "box",
          [0.24, 0.15, C.distanceTo(D) + 0.03],
          i % 4 < 2 ? 0xf9e6d3 : 0xe74654,
          P.x,
          0.11,
          P.z,
        );
      curb.rotation.y = Math.atan2(D.x - C.x, D.z - C.z);
    }
  }
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 2; j++)
      m(
        scene3,
        "box",
        [0.54, 0.02, 0.4],
        (i + j) % 2 ? 0xffffff : 0x151b20,
        rx - width + 0.27 + i * 0.54,
        0.105,
        j * 0.4 - 0.2,
      );
  for (let i = 0; i < 48; i++) {
    let a = i * 2.39,
      r = 17 + 4 * Math.sin(i * 5);
    let x = Math.cos(a) * r,
      z = Math.sin(a) * r;
    m(scene3, "cyl", [0.12, 0.2, 1.7, 7], 0x865b39, x, 0.85, z);
    m(scene3, "sphere", [0.83, 8, 6], 0x287d55, x, 2.1, z);
  }
  let car = g(scene3, rx, 0.15, 0);
  m(car, "box", [0.95, 0.35, 1.55], 0xff6645, 0, 0.32);
  m(car, "box", [0.74, 0.35, 0.72], 0x32475b, 0, 0.62, 0.12);
  m(car, "box", [0.85, 0.13, 0.24], 0xf6c84a, 0, 0.53, 0.72);
  for (let x of [-0.51, 0.51])
    for (let z of [-0.52, 0.52])
      m(car, "cyl", [0.25, 0.25, 0.19, 16], 0x1b2028, x, 0.24, z).rotation.z =
        Math.PI / 2;
  let keys = new Set(),
    alias = {
      arrowup: "z",
      w: "z",
      arrowleft: "q",
      a: "q",
      arrowdown: "s",
      arrowright: "d",
    };
  for (let ev of ["keydown", "keyup"])
    on(window, ev, (k) => {
      let v = alias[k.key.toLowerCase()] || k.key.toLowerCase();
      if (v.length === 1 && "zqsd".includes(v)) {
        k.preventDefault();
        keys[ev === "keydown" ? "add" : "delete"](v);
      }
    });
  on(window, "blur", () => keys.clear());
  document.querySelectorAll("[data-key]").forEach((b) => {
    on(b, "pointerdown", (ev) => {
      b.setPointerCapture(ev.pointerId);
      keys.add(b.dataset.key);
    });
    for (let x of ["pointerup", "pointercancel", "lostpointercapture"])
      on(b, x, () => keys.delete(b.dataset.key));
  });
  let angle = Math.PI,
    speed = 0,
    progress = 0,
    prevAngle = 0,
    begin = performance.now(),
    finished = false;
  car.rotation.y = angle;
  e.loop((now, dt) => {
    if (finished) return;
    let elapsed = (now - begin) / 1000,
      steps = Math.max(1, Math.ceil(dt * 100));
    dt /= steps;
    for (let sub = 0; sub < steps; sub++) {
      const throttle = +keys.has("z") - +keys.has("s");
      speed = Math.max(-4, Math.min(17, speed + throttle * 14 * dt));
      speed *= Math.pow(throttle ? 0.98 : 0.32, dt);
      let steer = +keys.has("q") - +keys.has("d");
      angle +=
        steer *
        2.45 *
        dt *
        Math.min(1, Math.abs(speed) / 3) *
        Math.sign(speed || 1);
      car.rotation.y = angle;
      car.position.x += Math.sin(angle) * speed * dt;
      car.position.z += Math.cos(angle) * speed * dt;
      let a = Math.atan2(car.position.z / rz, car.position.x / rx),
        center = track(a, 0);
      let off = Math.hypot(
        car.position.x - center.x,
        car.position.z - center.z,
      );
      if (off > width) {
        speed *= Math.pow(0.08, dt);
        if (off > width + 1.4) {
          car.position.x =
            center.x + ((car.position.x - center.x) * (width + 1.4)) / off;
          car.position.z =
            center.z + ((car.position.z - center.z) * (width + 1.4)) / off;
        }
      }
      let diff = a - prevAngle;
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      progress -= diff;
      prevAngle = a;
    }
    let laps = Math.max(0, progress / (Math.PI * 2));
    $("#lap").textContent =
      Math.floor(laps) + " tour(s) · " + Math.floor((laps % 1) * 100) + "%";
    $("#speed").textContent = Math.round(Math.abs(speed) * 7) + " km/h";
    $("#raceclock").textContent = Math.max(0, 30 - elapsed).toFixed(1) + " s";
    let dest = new T.Vector3(
      car.position.x - Math.sin(angle) * 6,
      4.6,
      car.position.z - Math.cos(angle) * 6,
    );
    if (elapsed < 0.08) cam.position.copy(dest);
    else cam.position.lerp(dest, 1 - Math.exp(-dt * steps * 8));
    cam.lookAt(
      car.position.x + Math.sin(angle) * 3,
      0.7,
      car.position.z + Math.cos(angle) * 3,
    );
    if (elapsed >= 30) {
      finished = true;
      let points = Math.min(1098, Math.max(0, Math.round(laps * 300)));
      if (training) {
        playing = false;
        page(
          card(
            cap("Grand Prix") +
              "<h2>" +
              laps.toFixed(2) +
              " tours</h2><p>" +
              points +
              " points de course</p>" +
              go("Rejouer", "countIn()") +
              btn("Autre défi", "arcadeMenu()") +
              btn("Accueil", "home()"),
          ),
        );
      } else send("score", points);
    }
  });
};

duels.push("Réflexe · Feu vert", "Code couleur", "Duel de calcul");
tips.push(
  "Attends le vert puis clique le plus vite possible. 5 manches, faux départ = zéro.",
  "Choisis la couleur de l’encre, pas le mot. 10 manches.",
  "Résous 10 calculs rapides. Précision et vitesse comptent.",
);
const arcade9 = arcade;
arcade = function (k) {
  if (k < 6) return arcade9(k);
  let round = 0,
    total = 0,
    begin = 0,
    ready = false,
    locked = false,
    seed = s.seed || 123;
  const rand9 = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  let limit = k === 6 ? 5 : 10;
  const finish = () => {
    if (training) {
      playing = false;
      page(
        card(
          cap(duels[k]) +
            "<h2>" +
            total +
            " / 200</h2>" +
            go("Rejouer", "countIn()") +
            btn("Autre défi", "arcadeMenu()"),
        ),
      );
    } else send("score", total);
  };
  function next() {
    if (round >= limit) return finish();
    ready = false;
    locked = false;
    let max = k === 6 ? 40 : 20,
      correct = 0,
      content = "";
    if (k === 6) {
      page(
        card(
          cap(
            "MANCHE " + (round + 1) + " / " + limit + " · " + total + " pts",
          ) +
            '<button id="react9" class="big" style="background:#b91c38;width:100%;height:220px">ATTENDS</button>',
        ),
      );
      let el = $("#react9");
      el.onpointerdown = () => answer(ready);
      el.onclick = e => { if (!e.detail) answer(ready); };
      let n = scene;
      setTimeout(
        () => {
          if (n !== scene || locked) return;
          ready = true;
          begin = performance.now();
          el.style.background = "#087b48";
          el.textContent = "TOP !";
          setTimeout(() => {
            if (n === scene && !locked) answer(false);
          }, 1800);
        },
        900 + rand9() * 2300,
      );
      return;
    }
    if (k === 7) {
      let words = ["ROUGE", "BLEU", "VERT", "JAUNE"],
        colors = ["#ff4161", "#45a7ff", "#45d785", "#ffda43"];
      correct = Math.floor(rand9() * 4);
      content =
        '<h1 style="color:' +
        colors[correct] +
        ';transform:none;text-shadow:none">' +
        words[Math.floor(rand9() * 4)] +
        '</h1><p>Quelle est la couleur de l’encre ?</p><div class="pair">' +
        words
          .map((w, i) => '<button data-ans9="' + i + '">' + w + "</button>")
          .join("") +
        "</div>";
    } else {
      let a = 3 + Math.floor(rand9() * 18),
        b = 2 + Math.floor(rand9() * 12),
        mult = rand9() > 0.5,
        v = mult ? a * b : a + b;
      correct = Math.floor(rand9() * 4);
      content =
        "<h2>" +
        a +
        (mult ? " × " : " + ") +
        b +
        ' = ?</h2><div class="pair">' +
        [0, 1, 2, 3]
          .map(
            (i) =>
              '<button data-ans9="' +
              i +
              '">' +
              (i === correct ? v : v + (i - correct) * 3) +
              "</button>",
          )
          .join("") +
        "</div>";
    }
    page(
      card(
        cap("MANCHE " + (round + 1) + " / " + limit + " · " + total + " pts") +
          content,
      ),
    );
    begin = performance.now();
    ready = true;
    document
      .querySelectorAll("[data-ans9]")
      .forEach(
        (el) => (el.onclick = () => answer(+el.dataset.ans9 === correct)),
      );
    let n = scene;
    setTimeout(() => {
      if (n === scene && !locked) answer(false);
    }, 4500);
    function answer(ok) {
      if (locked) return;
      locked = true;
      let elapsed = performance.now() - begin;
      const solution=document.querySelector('[data-ans9="'+correct+'"]')?.textContent;
      total += ok
        ? Math.max(
            1,
            Math.min(
              max,
              Math.round(max * (1 - elapsed / (k === 6 ? 1400 : 4500))),
            ),
          )
        : 0;
      round++;
      page(
        card(
          cap("SCORE · " + total) +
            "<h2>" +
            (ok ? "Bien joué !" : solution ? "Réponse · "+solution : ready ? "Trop tard !" : "Trop tôt !") +
            "</h2>",
        ),
      );
      let n = scene;
      setTimeout(() => {
        if (n === scene) next();
      }, 550);
    }
  }
  next();
};
