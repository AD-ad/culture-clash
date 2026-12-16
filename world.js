let quality11 =
  localStorage.getItem("cc-quality") ||
  (navigator.hardwareConcurrency <= 4 ||
  navigator.deviceMemory <= 4 ||
  innerWidth < 760
    ? "Éco"
    : "Normal");
function badge11(parent, text, x, y, z, f = "#ffffff", width = 3) {
  let cn = document.createElement("canvas");
  cn.width = 512;
  cn.height = 108;
  let c = cn.getContext("2d");
  c.fillStyle = "#111831ed";
  c.beginPath();
  c.roundRect(2, 2, 508, 104, 28);
  c.fill();
  c.strokeStyle = f;
  c.lineWidth = 5;
  c.stroke();
  c.font = "900 58px sans-serif";
  c.textAlign = "center";
  c.fillStyle = f;
  c.fillText(text, 256, 75, 461);
  let tex = new V.CanvasTexture(cn);
  tex.colorSpace = V.SRGBColorSpace;
  let sp = new V.Sprite(
    new V.SpriteMaterial({ map: tex, depthTest: false, depthWrite: false }),
  );
  sp.renderOrder = 10;
  sp.position.set(x, y, z);
  sp.scale.set(width, width * 0.211, 1);
  parent.add(sp);
  return sp;
}
function tile11(w, k) {
  let a = document.createElement("canvas");
  a.width = a.height = 256;
  let c = a.getContext("2d");
  c.fillStyle = tileColor[k];
  c.fillRect(0, 0, 256, 256);
  c.strokeStyle = "#ffffff74";
  c.lineWidth = 8;
  c.strokeRect(10, 10, 236, 236);
  c.textAlign = "center";
  c.fillStyle = "white";
  c.font = "bold 119px Arial";
  c.fillText(
    [
      "♫",
      "▶",
      "✎",
      "♜",
      "◎",
      "⚛",
      "★",
      "⚡",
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
    ][k],
    128,
    147,
  );
  c.font = "900 31px Arial";
  c.fillText(names[k].toUpperCase(), 128, 214, 208);
  let map = new V.CanvasTexture(a);
  map.colorSpace = V.SRGBColorSpace;
  map.anisotropy = 4;
  return new V.MeshBasicMaterial({ map });
}
// One voxel landmark for each map. Keep it above the path and hide it during throws.
function landmark113(sc, k, base) {
  const w = k - 12;
  const mesh = part11(sc, 0, 0, 0, (fill, put) => {
    const gold = "#ffbc36",
      white = "#fffac4",
      hot = "#ff5535";
    if (w === 5) {
      for (let y = -10; y <= 10; y++) {
        const a = Math.round(7 * (1 - Math.abs(y) / 11));
        for (let x = -a; x <= a; x++)
          fill(
            x,
            y,
            -a + Math.abs(x),
            1,
            1,
            1 + 2 * (a - Math.abs(x)),
            x === 0 ? white : x > 0 ? "#ae52ff" : "#69faff",
          );
      }
    } else if (w === 0) {
      for (let x = -5; x <= 5; x++)
        for (let y = -5; y <= 5; y++)
          for (let z = -5; z <= 5; z++)
            if (x * x + y * y + z * z < 27)
              put(x, y, z, y === 1 || y === -3 ? "#b5faff" : "#7367fd");
      for (let n = 0; n < 100; n++)
        put(
          Math.round(9 * Math.cos((n * TA) / 100)),
          Math.round(2 * Math.cos((n * TA) / 100)),
          Math.round(8 * Math.sin((n * TA) / 100)),
          gold,
        );
    } else if (w === 1) {
      for (let y = 0; y < 13; y++) {
        const r = Math.floor((13 - y) * 0.39);
        fill(-r, y - 5, -r, 2 * r + 1, 1, 2 * r + 1, y > 9 ? gold : hot);
      }
      fill(-2, -4, -5, 5, 6, 6, gold);
      fill(-1, -4, -6, 3, 4, 4, white);
      fill(4, 4, 0, 2, 4, 2, hot);
      fill(-5, 2, 0, 2, 3, 2, gold);
    } else if (w === 2) {
      for (let y = 0; y < 19; y++) {
        const r = Math.max(0, Math.round(6 * (1 - y / 18) ** 2));
        for (const x of [-r, r])
          for (const z of [-r, r])
            fill(x, y - 8, z, 2, 1, 2, y % 3 ? gold : white);
        if (y === 4 || y === 9 || y === 15)
          fill(-r - 1, y - 8, -r - 1, 2 * r + 4, 1, 2 * r + 4, white);
      }
      fill(0, 10, 0, 1, 4, 1, gold);
    } else {
      fill(-7, -5, -5, 14, 9, 10, "#964327");
      fill(-6, 4, -4, 12, 2, 8, "#dd7042");
      for (const x of [-6, 4]) fill(x, -5, -6, 2, 11, 12, gold);
      fill(-7, 0, -6, 14, 1, 12, gold);
      fill(-2, -2, -7, 4, 4, 14, white);
      fill(-1, -1, -8, 2, 2, 16, "#503230");
    }
  });
  mesh.scale.setScalar(w === 2 ? 0.14 : 0.12);
  const label = badge11(
    sc,
    names[k] +
      [" +2 or", " −4 or max", " +75 pts", " +25 pts", "", " +30 pts"][w],
    base.x,
    base.y + 6.6,
    base.z,
    "#ffdf77",
    4.4,
  );
  return (t, wide, hidden) => {
    mesh.visible = !hidden;
    label.visible = !hidden && !wide;
    mesh.position.copy(base);
    mesh.position.y += 4.65 + 0.19 * Math.sin(t * 2);
    mesh.rotation.y = t * 0.74;
    label.scale.setScalar(wide ? 16 : 4.4);
    label.scale.y *= 0.211;
  };
}

function valley(e, w) {
  const { scene3: sc, cam } = e,
    R = diceSeed(443 + w),
    B = batch(),
    box = B.cub,
    water = batch(),
    nodes = worlds[w].nodes;
  let sun = sc.children.find((o) => o.isDirectionalLight);
  sun.position.set(-32, 56, 25);
  sun.intensity = 2.05;
  sun.shadow.normalBias = 0.055;
  Object.assign(sun.shadow.camera, {
    left: -68,
    right: 68,
    top: 65,
    bottom: -65,
    far: 170,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sc.children.find((o) => o.isHemisphereLight).intensity = 1.86;
  let sky = [0x55468a, 0xffac79, 0x6f75b4, 0x96ddff][w];
  sc.background = new V.Color(sky);
  const canopy = new V.SphereGeometry(290, 32, 16);
  const colors = [],
    vtx = canopy.attributes.position;
  const horizon = new V.Color(sky),
    top = new V.Color([0x170e45, 0xaa3057, 0x151d59, 0x3098f6][w]);
  for (let i = 0; i < vtx.count; i++) {
    const c = horizon
      .clone()
      .lerp(top, Math.min(1, Math.max(0, vtx.getY(i) / 152)));
    colors.push(c.r, c.g, c.b);
  }
  canopy.setAttribute("color", new V.Float32BufferAttribute(colors, 3));
  const dome = new V.Mesh(
    canopy,
    new V.MeshBasicMaterial({
      side: V.BackSide,
      vertexColors: true,
      depthWrite: false,
      fog: false,
    }),
  );
  dome.renderOrder = -2;
  sc.add(dome);
  const rim = new V.DirectionalLight(
    [0x99ddff, 0xff8844, 0xffacda, 0xffeba1][w],
    0.65,
  );
  rim.position.set(45, 21, -45);
  sc.add(rim);
  sc.fog = new V.Fog(sky, 25, 103);
  cam.far = 450;
  cam.updateProjectionMatrix();
  const ground = ["#7868af", "#784347", "#647998", "#81c850"][w],
    rock = ["#514984", "#52323b", "#424570", "#a76a43"][w],
    sea = ["#403566", "#ff6529", "#3a6693", "#29c4d2"][w];
  const H = (x, z) =>
    2.1 +
    1.35 * Math.sin(x * 0.117 + z * 0.04) +
    1.2 * Math.cos(z * 0.154) +
    0.45 * Math.sin(x * 0.29 + z * 0.22);
  let places = nodes.map((n) => {
    let x = (n.x - 13) * 4,
      z = (n.y - 9) * 4;
    return new V.Vector3(x, H(x, z) + 0.94, z);
  });
  box(0, -2.2, 0, 330, 0.3, 330, sea, 4);
  for (let i = 0; i < 1650; i++)
    water.cub(
      R() * 158 - 79,
      -2,
      R() * 142 - 71,
      0.3 + R() * 2,
      0.04,
      0.16,
      w === 1 ? "#ffcd56" : "#99f6ed",
      4,
    );
  let foam = water.mesh(sc, false);
  for (let i = 0; i < 65; i++) {
    let t = (i * TA) / 65,
      d = 63 + R() * 33,
      x = Math.sin(t) * d,
      z = Math.cos(t) * d,
      y = 5 + R() * 20;
    for (let l = 0; l < 6; l++)
      box(
        x,
        (l * y) / 6 - 2,
        z,
        19 - l * 2.7,
        y / 6 + 1,
        19 - l * 2.5,
        l === 5 ? "#e6f4fa" : w === 3 ? "#478f94" : rock,
      );
    if (i % 3 === 0)
      for (let l = 0; l < 6; l++)
        box(x + l * 2, 22 + R() * 4, z, 6, 3, 6, "#ffffff");
  }
  function pine(x, y, z, h) {
    box(x, y + h * 0.32, z, h * 0.125, h * 0.69, h * 0.12, "#713c30");
    for (let j = 0; j < 4; j++) {
      let r = h * (0.59 - j * 0.114);
      box(
        x,
        y + h * (0.43 + 0.164 * j),
        z,
        r,
        h * 0.2,
        r,
        ["#11615a", "#13846a", "#2ca967", "#83ce51"][j],
      );
    }
  }
  function tree(x, y, z, h) {
    box(x, y + h * 0.3, z, 0.52, h * 0.6, 0.54, "#854628");
    let col =
      R() < 0.24
        ? ["#de4932", "#ff8138", "#ffb737"]
        : ["#318e43", "#5ab73d", "#a1d739"];
    for (let j = 0; j < 10; j++) {
      let u = j * 2.3,
        d = j < 7 ? h * 0.226 : h * 0.08;
      box(
        x + Math.sin(u) * d,
        y + h * (0.55 + j * 0.046),
        z + Math.cos(u) * d,
        h * 0.413,
        h * 0.31,
        h * 0.398,
        col[Math.floor(j / 4)],
      );
    }
  }
  function cottage(x, y, z, q) {
    const roof = ["#ce3931", "#208792", "#ee7336"][q % 3];
    box(x, y - 1, z, 5, 3, 4.7, "#6d4c45");
    box(x, y + 1.9, z, 4.8, 3.8, 4.3, "#ffdea0");
    for (let u of [-2.32, 2.32])
      for (let v of [-2.1, 2.1])
        box(x + u, y + 1.9, z + v, 0.29, 4, 0.29, "#673521");
    for (let j = 0; j < 6; j++) {
      box(
        x,
        y + 3.75 + 0.43 * j,
        z,
        5.96 - 0.92 * j,
        0.5,
        5.32,
        roof,
        63,
        0.83 + j * 0.06,
      );
      box(x, y + 3.51 + 0.43 * j, z, 5.98 - 0.92 * j, 0.14, 5.33, "#963d2a");
    }
    box(x + 1.35, y + 5.45, z - 0.9, 0.74, 2.6, 0.7, "#875045");
    box(x + 1.35, y + 6.78, z - 0.9, 1, 0.26, 1, "#ffcd82");
    for (let dir of [-1, 1]) {
      box(x, y + 1.32, z + dir * 2.19, 1.15, 2.6, 0.2, "#763c28");
      for (let a of [-1.46, 1.46]) {
        box(x + a, y + 2, z + dir * 2.21, 0.99, 1.31, 0.23, "#4e4442");
        box(x + a, y + 2, z + dir * 2.27, 0.68, 0.99, 0.25, "#ffcb42");
        box(x + a, y + 1.34, z + dir * 2.38, 1.24, 0.15, 0.55, "#93501e");
      }
      box(x + dir * 2.44, y + 2, z, 0.2, 1.25, 1.4, "#586875");
      box(x + dir * 2.53, y + 2, z, 0.24, 0.99, 1.1, "#ffdc62");
    }
  }
  function distRoute(x, z) {
    let d = Infinity;
    for (const [i, j] of worlds[w].edges) {
      const a = places[i],
        b = places[j],
        dx = b.x - a.x,
        dz = b.z - a.z;
      const t = Math.max(
        0,
        Math.min(
          1,
          ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1),
        ),
      );
      d = Math.min(d, (x - a.x - t * dx) ** 2 + (z - a.z - t * dz) ** 2);
    }
    return d;
  }
  let houses = [],
    gap = (x, z) =>
      Math.abs(x + 17 + Math.sin(z * 0.145) * 4) < 3.15 ||
      Math.abs(x - 22 + Math.cos(z * 0.173) * 4) < 2.7;
  for (let x = -58; x < 59; x += 2)
    for (let z = -42; z < 43; z += 2) {
      let y = Math.floor(H(x, z) * 2) / 2,
        d = distRoute(x, z);
      if (
        gap(x, z) ||
        Math.abs(z) > 37 + Math.sin(x * 0.2) * 4 ||
        Math.abs(x) > 53 + Math.cos(z * 0.21) * 4 ||
        (w === 0 && d > 36)
      )
        continue;
      box(x, (y - 3.04) / 2, z, 2, y + 2.16, 2, rock, 59, 0.8 + R() * 0.24);
      box(x, y - 0.22, z, 2, 0.44, 2, ground, 55, 0.8 + R() * 0.35);
      if (d < 6 || Math.hypot(x + 44, z - 12) < 6.7) continue;
      if (Math.hypot(x - places[0].x, z - places[0].z) < 10) {
        if (w === 3)
          for (let l = 0; l < 4; l++) {
            let u = x + R() * 1.8 - 0.9,
              v = z + R() * 1.8 - 0.9;
            box(u, y + 0.12, v, 0.12, 0.3, 0.11, "#459637");
            if (R() < 0.46)
              box(
                u,
                y + 0.32,
                v,
                0.18,
                0.18,
                0.18,
                ["#ffdb4c", "#fff4cc", "#fd5569"][l % 3],
              );
          }
        continue;
      }
      let q = R();
      if (
        w >= 2 &&
        d > 55 &&
        d < 105 &&
        q < 0.11 &&
        houses.every((a) => Math.hypot(x - a[0], z - a[1]) > 9)
      ) {
        houses.push([x, z]);
        cottage(x, y, z, houses.length);
        continue;
      }
      if (houses.some((a) => Math.hypot(x - a[0], z - a[1]) < 4.2)) continue;
      if (d > 25 && q > 0.84) {
        if (w < 2) {
          box(x, y + 1, z, 1.5, 2.5, 1.5, rock);
          box(x, y + 2.6, z, 0.82, 1, 0.82, w ? "#f95623" : "#bd9fff");
        } else (R() > 0.55 ? tree : pine)(x, y, z, 3 + R() * 4.6);
      } else if (q < 0.18) {
        box(x, y + 0.28, z, 0.97, 0.56, 0.82, "#a4a69e");
        box(x + 0.42, y + 0.16, z + 0.35, 0.61, 0.32, 0.6, "#cbcab7");
      } else if (w === 3 && q < 0.65)
        for (let j = 0; j < 3; j++) {
          let u = x + R(),
            v = z + R();
          box(u, y + 0.19, v, 0.12, 0.43, 0.12, "#418d38");
          box(
            u,
            y + 0.44,
            v,
            0.26,
            0.23,
            0.26,
            ["#fffaca", "#ff5873", "#ffc13e"][j],
          );
        }
    }
  // Porte de la mine, lampes et contreforts près du village
  let X = distRoute(-44, 12) > 100 ? -44 : -62,
    Z = 12,
    Y = H(X, Z);
  for (let l = 0; l < 7; l++) {
    for (let j of [-1, 1])
      box(X + j * (4 - l * 0.31), Y + l, Z, 4, 1.15, 6, "#615468");
    box(X, Y + l, Z + 3, 4.3, 1, 0.25, "#1b1933");
  }
  for (let i = 0; i < 6; i++)
    for (let j of [-1, 1])
      box(
        X + j * (2.62 + Math.sin(i * 2) * 0.34),
        Y + i,
        Z + 3.16,
        1.08,
        0.88,
        0.62,
        i % 2 ? "#65546a" : "#746780",
      );
  for (let a of [-2.25, 2.25]) {
    box(X + a, Y + 2, Z + 3.25, 0.67, 6, 0.63, "#753e28");
    box(X + a, Y + 3, Z + 3.69, 0.55, 0.72, 0.44, "#ffd44a");
  }
  box(X, Y + 5, Z + 3.3, 6.3, 0.89, 0.86, "#ab6232");
  box(X, Y + 6, Z + 3.29, 5, 1.33, 0.75, ground);
  for (let [i, j] of worlds[w].edges) {
    let a = places[i],
      b = places[j],
      v = a.clone().sub(b),
      yaw = Math.atan2(v.x, v.z),
      bridge = gap((a.x + b.x) / 2, (a.z + b.z) / 2);
    for (let t = 0; t < 10; t++) {
      let p = a.clone().lerp(b, (t + 0.5) / 10),
        dx = Math.sin(yaw),
        dz = Math.cos(yaw);
      let pt = (u, l) => [
        p.x + dz * u + dx * l,
        p.y - 0.33 - (l * (b.y - a.y)) / Math.max(0.1, Math.hypot(v.x, v.z)),
        p.z - dx * u + dz * l,
      ];
      const half = Math.hypot(v.x, v.z) / 20;
      B.face(
        pt(-1.28, half),
        pt(1.28, half),
        pt(1.28, -half),
        pt(-1.28, -half),
        bridge ? "#ac6238" : "#f6ce8e",
        0.82 + R() * 0.19,
      );
      if (bridge)
        for (let h of [-1.32, 1.32]) {
          let [x, y, z] = pt(h, 0);
          box(x, y + 0.68, z, 0.58, 0.21, 0.58, "#e29343");
          if (t % 5 === 0) box(x, y - 1.6, z, 0.34, 5.1, 0.34, "#7c4228");
        }
    }
  }
  let mats = names.map((n, i) => tile11(w, i)),
    geo = new V.PlaneGeometry(2.42, 2.42);
  geo.rotateX(-Pi / 2);
  const tiles = names.map(() => []);
  places.forEach((p, i) => {
    let { x, y, z } = p,
      k = nodes[i].v;
    if (!gap(x, z)) box(x, y - 0.88, z, 2.51, 1.43, 2.51, rock);
    box(x, y - 0.58, z, 2.76, 0.94, 2.76, "#643e39");
    box(x, y - 0.38, z, 2.88, 0.5, 2.88, tileColor[k]);
    box(x, y - 0.096, z, 2.75, 0.18, 2.75, "#fff0c4");
    tiles[k].push(new V.Matrix4().makeTranslation(x, y + 0.028, z));
  });
  tiles.forEach((transforms, k) => {
    if (!transforms.length) {
      mats[k].map.dispose();
      mats[k].dispose();
      return;
    }
    const group = new V.InstancedMesh(geo, mats[k], transforms.length);
    transforms.forEach((m, i) => group.setMatrixAt(i, m));
    group.computeBoundingSphere();
    sc.add(group);
  });
  let orientation = null;
  function orient(yaw) {
    const quadrant = Math.round(yaw / (Pi / 2));
    if (orientation === quadrant) return;
    orientation = quadrant;
    for (const mat of mats) {
      mat.map.center.set(0.5, 0.5);
      mat.map.rotation = Pi + (quadrant * Pi) / 2;
    }
  }
  let terrain = B.mesh(sc),
    cut = { value: 0 };
  // Grain pixelisé en projection monde, répété sans requête réseau.
  let noise = new Uint8Array(64 * 64 * 4);
  for (let j = 0; j < noise.length; j += 4) {
    let n = R() < 0.09 ? 175 : 208 + Math.floor(R() * 47);
    noise.set([n, n, n, 255], j);
  }
  let tex = new V.DataTexture(noise, 64, 64);
  tex.wrapS = tex.wrapT = V.RepeatWrapping;
  tex.magFilter = V.NearestFilter;
  tex.needsUpdate = true;
  let pos = terrain.geometry.attributes.position,
    uv = [];
  for (let i = 0; i < pos.count; i++)
    uv.push(
      (pos.getX(i) + pos.getY(i)) * 0.12,
      (pos.getZ(i) + pos.getY(i)) * 0.12,
    );
  terrain.geometry.setAttribute("uv", new V.Float32BufferAttribute(uv, 2));
  terrain.material.map = tex;

  terrain.material.onBeforeCompile = (shader) => {
    shader.uniforms.range11 = cut;
    shader.fragmentShader =
      "uniform float range11;\n" +
      shader.fragmentShader.replace(
        "#include <clipping_planes_fragment>",
        "#include <clipping_planes_fragment>\nif(range11>0.){float mask=(1.-smoothstep(range11-2.1,range11+0.65,vViewPosition.z))*(1.-smoothstep(1.3,2.4,vViewPosition.y));float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));if(mask>grain) discard;}",
      );
  };
  return { places, foam, cut, orient, dome };
}
function board3(home = false, rolling = false, throwing = false) {
  let el = $("#map");
  if (!V || !el) return false;
  let e,
    w = home ? 3 : s.map;
  try {
    e = engine(el, w);
  } catch {
    return false;
  }
  active3D = e;
  let { scene3: sc, cam, on, loop } = e,
    { places, foam, cut, orient, dome } = valley(e, w),
    ps = home ? [{ pos: 0, id: 0, n: "Atlas", look: [8] }] : s.ps,
    j = home ? 0 : s.turn % ps.length,
    p = ps[j],
    pos = rolling ? s.origin : p.pos;
  let rot = (i) => {
    let q = places[worlds[w].nodes[i].ways[0]].clone().sub(places[i]);
    return Math.atan2(q.x, q.z);
  };
  let team = ps.map((u, i) => {
    let f = figure(sc, u);
    f.position.copy(places[i === j ? pos : u.pos]);
    f.rotation.y = rot(i === j ? pos : u.pos);
    if (i !== j) {
      let siblings = ps.filter((r, k) => k !== j && r.pos === u.pos),
        n = siblings.indexOf(u);
      if (u.pos === pos || siblings.length > 1) {
        const angle =
          rot(u.pos) + (Math.PI * 2 * n) / siblings.length + Math.PI / 2;
        f.scale.setScalar(siblings.length > 2 ? 0.46 : 0.58);
        f.position.x += Math.sin(angle) * 1.24;
        f.position.z += Math.cos(angle) * 1.24;
      }
    }
    if (!home)
      badge11(
        f,
        u.n,
        0,
        3.68,
        0,
        i === j ? "#ffda63" : "#ffffff",
        Math.max(1.95, u.n.length * 0.23),
      );
    return f;
  });
  if (throwing) team.forEach((m) => (m.visible = false));
  const effects = [];
  if (!home && s.variant === 4) {
    function addPixel(k, v, h) {
      const icon = part11(sc, 0, 0, 0, (_, put) =>
        pixelArt(k, (x, y, c) => put(x - 4, 4 - y, 0, c)),
      );
      icon.scale.setScalar(0.125);
      effects.push({ icon, v, h });
    }
    ps.forEach((u, i) => {
      if (u.trap != null) addPixel(2, places[u.trap], 1.2);
      if (u.mirror || u.fizz) addPixel(u.mirror ? 4 : 5, team[i].position, 4.7);
    });
    if (s.shot && s.shot.k !== 4 && s.shot.k !== 5)
      addPixel(s.shot.k, team[j].position, 2.4);
  }
  let f = team[j],
    yaw = rot(pos),
    pitch = 0.44,
    radius = 10.6,
    wide = false,
    drag = false,
    px,
    py,
    pan = new V.Vector3(),
    start = null,
    manual = false;
  let fork = !home && !rolling && s.phase === "fork";
  if (fork) {
    let dirs = lanes(s);
    dirs.forEach((l, i) => {
      let a = places[l.arrive];
      badge11(
        sc,
        (i ? "B" : "A") + "  " + names[routes[w][l.arrive]],
        a.x,
        a.y + 2,
        a.z,
        i ? "#ffe177" : "#6dffcd",
        5,
      );
    });
    pitch = 1.01;
    radius = 23;
    let z = places[dirs[0].arrive]
      .clone()
      .add(places[dirs[1].arrive])
      .multiplyScalar(0.5)
      .sub(f.position);
    yaw = Math.atan2(z.x, z.z);
    pan.copy(z).multiplyScalar(0.42);
  }
  let zoom = (d) => {
    radius = Math.min(285, Math.max(5, radius * Math.exp(d * 0.16)));
  };
  if (!home) {
    on(el, "contextmenu", (ev) => ev.preventDefault());
    const touches = new Map();
    const span = () => {
      const [a, b] = [...touches.values()];
      return Math.max(5, Math.hypot(a[0] - b[0], a[1] - b[1]));
    };
    on(el, "pointerdown", (ev) => {
      touches.set(ev.pointerId, [ev.clientX, ev.clientY]);
      drag = true;
      px = ev.clientX;
      py = ev.clientY;
      el.setPointerCapture(ev.pointerId);
    });
    on(el, "pointermove", (ev) => {
      if (!drag || !touches.has(ev.pointerId)) return;
      const prev = touches.size === 2 ? span() : 0;
      touches.set(ev.pointerId, [ev.clientX, ev.clientY]);
      if (prev) {
        zoom(Math.log(prev / span()) / 0.16);
        return;
      }
      let dx = ev.clientX - px,
        dy = ev.clientY - py;
      manual = true;
      if (ev.buttons === 2 || ev.shiftKey || wide) {
        let k = radius / el.clientHeight;
        pan.x += (dx * Math.cos(yaw) - dy * Math.sin(yaw)) * k;
        pan.z -= (dx * Math.sin(yaw) + dy * Math.cos(yaw)) * k;
      } else {
        yaw -= dx * 0.008;
        pitch = Math.max(0.08, Math.min(1.54, pitch + dy * 0.006));
      }
      px = ev.clientX;
      py = ev.clientY;
    });
    for (let a of ["pointerup", "pointercancel"])
      on(el, a, (ev) => {
        touches.delete(ev.pointerId);
        drag = touches.size > 0;
        if (drag) [px, py] = touches.values().next().value;
      });
    on(
      el,
      "wheel",
      (ev) => {
        ev.preventDefault();
        zoom(Math.sign(ev.deltaY));
      },
      { passive: false },
    );
    if ($("#zin")) {
      $("#zin").onclick = () => zoom(-1);
      $("#zout").onclick = () => zoom(1);
      $("#pivot").onclick = () => (yaw += Pi / 2);
      $("#reset").onclick = () => {
        if (wide) return $("#locate").click();
        el.closest(".stage")?.classList.add("survey");
        $("#reset").textContent = "Retour";
        wide = true;
        pitch = 1.51;
        yaw = Pi;
        radius = Math.max(100, Math.min(285, 125 / cam.aspect));
        pan.set(0, 0, 0);
      };
      $("#locate").onclick = () => {
        el.closest(".stage")?.classList.remove("survey");
        $("#reset").textContent = "Vue globale";
        wide = false;
        manual = false;
        pitch = 0.44;
        yaw = rot(pos);
        radius = 10.6;
        pan.set(0, 0, 0);
      };
    }
  }
  const landmarks = worlds[w].nodes.flatMap((node, i) =>
    (node.v >= 12 && node.v <= 15) || node.v === 17
      ? [landmark113(sc, node.v, places[i])]
      : [],
  );
  const pins = [];
  if (!home && !rolling) {
    for (const [i, n] of worlds[w].nodes.entries()) {
      if (n.v < 12 && i !== 0) continue;
      const pin = document.createElement("span");
      pin.className = "mapPin";
      pin.textContent =
        i === 0 ? "Départ +45" : i === 7 ? "Balise" : names[n.v];
      el.parentElement.append(pin);
      pins.push({ pin, point: places[i], v: new V.Vector3() });
    }
  }
  if (!home)
    for (const i of [0, 7]) {
      const v = places[i];
      badge11(
        sc,
        i ? "Balise · +3 or" : "Départ · +45 pts / tour",
        v.x,
        v.y + 5,
        v.z,
        "#ffec94",
        4.8,
      );
    }
  const toss = throwing ? mapThrow(e, places[pos], places[s.path[0]]) : null;
  let current = -1;
  if (!home && !rolling && !fork) {
    let path = trace(w, pos, s.item === 9 ? 3 : 6);
    path.forEach((v, i) => {
      let b = places[v];
      badge11(
        sc,
        String(i + 1) + " · " + names[routes[w][v]],
        b.x + Math.cos(yaw) * (i % 2 ? 1.9 : -1.9),
        b.y + 1.16,
        b.z - Math.sin(yaw) * (i % 2 ? 1.9 : -1.9),
        "#ffec94",
        2.92,
      );
    });
  }
  loop((now, dt) => {
    start ??= now;
    let t = (now - start) * 0.001;
    for (const { icon, v, h } of effects) {
      icon.position.copy(v);
      icon.position.y += h + 0.15 * Math.sin(t * 4);
      if (h === 2.4) {
        icon.position.x += 1.36 * Math.cos(yaw);
        icon.position.z -= 1.36 * Math.sin(yaw);
      }
      icon.quaternion.copy(cam.quaternion);
      icon.rotateZ(0.18 * Math.sin(t * 5));
    }
    for (const mark of landmarks) mark(t, wide, throwing && t < 2.35);
    orient(yaw);
    dome.position.copy(cam.position);
    foam.position.x = Math.sin(t) * 0.45;
    if (toss) {
      toss(t);
      if (t < 2.35) {
        f.userData.tick(t, 0);
        cut.value = 3.1;
        return;
      }
      if (!f.visible) team.forEach((m) => (m.visible = true));
      t -= 2.35;
    }
    if (rolling) {
      let step = t / 0.44,
        n = Math.floor(step),
        u = step - n;
      if (n >= s.path.length) {
        if (step > s.path.length + 0.36) {
          render();
          return;
        }
        f.position.copy(places[s.path.at(-1)]);
      } else {
        let a = places[n ? s.path[n - 1] : pos],
          b = places[s.path[n]],
          ang = Math.atan2(b.x - a.x, b.z - a.z);
        if (n !== current) {
          current = n;
          beep(400 + n * 44);
        }
        f.position.lerpVectors(a, b, u);
        f.position.y += Math.sin(u * Pi) * 0.59;
        f.rotation.y = ang;
        if (!manual)
          yaw += Math.atan2(Math.sin(ang - yaw), Math.cos(ang - yaw)) * 0.18;
      }
    }
    team.forEach((m, i) => m.userData.tick(t, rolling && i === j ? 1 : 0));
    if (home) {
      yaw = rot(0) + Pi + 0.4 + 0.23 * Math.sin(t * 0.25);
      pitch = 0.24;
      radius = 6.45;
      f.rotation.y = rot(0) + 0.1;
      pan.set(2.06 * Math.cos(yaw), 0, -2.06 * Math.sin(yaw));
    }
    if (!wide && !home && radius > 23)
      pitch = Math.max(pitch, Math.min(1.37, 0.54 + (radius - 23) / 60));
    let target = wide ? new V.Vector3() : f.position.clone();
    target.add(pan);
    target.x = Math.max(-65, Math.min(65, target.x));
    target.z = Math.max(-52, Math.min(52, target.z));
    target.y += home ? 1.62 : 2.55;
    cam.position.set(
      target.x - radius * Math.sin(yaw) * Math.cos(pitch),
      target.y + radius * Math.sin(pitch),
      target.z - radius * Math.cos(yaw) * Math.cos(pitch),
    );
    cam.lookAt(target);
    if (wide) {
      cam.updateMatrixWorld();
      for (const { pin, point, v } of pins) {
        v.copy(point).project(cam);
        pin.style.left = (1 + v.x) * 50 + "%";
        pin.style.top = (1 - v.y) * 50 + "%";
      }
    }
    const obstacle =
      wide || fork || home
        ? 0
        : Math.max(0, radius - 2.85) *
          (1 - V.MathUtils.smoothstep(pitch, 0.81, 1.1));
    cut.value += (obstacle - cut.value) * (1 - Math.exp(-dt * 8));
    sc.fog.near = wide ? radius + 15 : radius + 18;
    sc.fog.far = wide ? radius + 110 : radius + 85;
  });
  return true;
}
