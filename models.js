// Atelier voxel. Faces externes uniquement, normales plates et variations de palette.
const V = window.THREE,
  Pi = Math.PI,
  TA = 2 * Pi;
function diceSeed(n) {
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function holder(parent, x = 0, y = 0, z = 0) {
  let a = new V.Group();
  a.position.set(x, y, z);
  parent.add(a);
  return a;
}
const normals = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];
function batch() {
  let xyz = [],
    rgb = [],
    idx = [],
    cache = new Map();
  function face(a, b, d, e, color, m = 1) {
    let C = cache.get(color);
    if (!C) {
      C = new V.Color(color);
      cache.set(color, C);
    }
    let n = xyz.length / 3;
    xyz.push(...a, ...b, ...d, ...e);
    for (let i = 0; i < 4; i++) rgb.push(C.r * m, C.g * m, C.b * m);
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  function cub(x, y, z, w, h, d, f, mask = 63, l = 1) {
    let a = x - w / 2,
      b = x + w / 2,
      i = y - h / 2,
      j = y + h / 2,
      u = z - d / 2,
      v = z + d / 2;
    if (mask & 1) face([b, i, v], [b, i, u], [b, j, u], [b, j, v], f, l);
    if (mask & 2) face([a, i, u], [a, i, v], [a, j, v], [a, j, u], f, l);
    if (mask & 4) face([a, j, v], [b, j, v], [b, j, u], [a, j, u], f, l * 1.08);
    if (mask & 8) face([a, i, u], [b, i, u], [b, i, v], [a, i, v], f, l * 0.72);
    if (mask & 16) face([a, i, v], [b, i, v], [b, j, v], [a, j, v], f, l);
    if (mask & 32) face([b, i, u], [a, i, u], [a, j, u], [b, j, u], f, l);
  }
  function mesh(parent, shadow = true) {
    let g = new V.BufferGeometry();
    g.setAttribute("position", new V.Float32BufferAttribute(xyz, 3));
    g.setAttribute("color", new V.Float32BufferAttribute(rgb, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    let a = new V.Mesh(g, new V.MeshLambertMaterial({ vertexColors: true }));
    a.receiveShadow = true;
    a.castShadow = shadow;
    parent.add(a);
    return a;
  }
  return { cub, mesh, face };
}
const hair11 = [
  "#233654",
  "#b84534",
  "#473254",
  "#39233e",
  "#193564",
  "#ffbd5a",
  "#a14659",
  "#4a4482",
  "#401d28",
  "#402858",
  "#243152",
  "#142c44",
  "#97472a",
  "#36345e",
  "#ee7836",
  "#482851",
  "#212443",
  "#583579",
  "#583734",
  "#172238",
];
const dyes = [
  "#27c3da",
  "#eb6948",
  "#7ebe57",
  "#9870ff",
  "#7a86f7",
  "#ec557d",
  "#a048ed",
  "#36c8c0",
  "#f04456",
  "#ff942a",
  "#00aae1",
  "#f54886",
  "#6ce48c",
  "#bd6aff",
  "#ff7840",
  "#19c5a6",
  "#f29e23",
  "#e36db2",
  "#68aad2",
  "#7c58cb",
];
const gold11 = "#ffc346",
  dark11 = "#222139",
  snow11 = "#fff5d5";
function part11(root, x, y, z, fn) {
  const map = new Map(),
    id = (a, b, c) => a + b * 128 + c * 16384,
    put = (a, b, c, f) => map.set(id(a, b, c), [a, b, c, f]);
  function fill(a, b, c, w, h, d, f) {
    for (let i = 0; i < w; i++)
      for (let j = 0; j < h; j++)
        for (let k = 0; k < d; k++) put(a + i, b + j, c + k, f);
  }
  fn(fill, put);
  let B = batch();
  for (let [key, [a, b, c, f]] of map) {
    let bits = 0;
    for (let i = 0; i < 6; i++)
      if (!map.has(key + [1, -1, 128, -128, 16384, -16384][i])) bits |= 1 << i;
    if (bits)
      B.cub(
        a + 0.5,
        b + 0.5,
        c + 0.5,
        1,
        1,
        1,
        f,
        bits,
        0.9 + 0.14 * ((Math.abs(a * 3 + b * 13 + c * 7) % 7) / 6),
      );
  }
  let obj = B.mesh(root);
  obj.position.set(x, y, z);
  return obj;
}
function figure(root, p) {
  let obj = holder(root),
    m = holder(obj),
    id = p.id,
    k = rank(id),
    v = id % 4,
    b = dyes[id],
    hair = hair11[id],
    gold = gold11,
    dark = dark11,
    ice = snow11,
    skin = ["#fca874", "#b96548", "#f6bf8c", "#834435", "#df875e"][id % 5];
  m.scale.setScalar(0.095);
  let bits = p.look || [],
    has = (n) => bits.includes(n),
    equipped = (n) =>
      bits.filter((x) => x >= 13 && x < 40 && (x - 13) % 9 === n).at(-1);
  function eq(n) {
    let a = equipped(n);
    return a == null
      ? null
      : ["#79ead3", "#bf8cff", "#ffbe38"][Math.floor((a - 13) / 9)];
  }
  let hat = eq(0),
    plate = eq(1),
    cloak = eq(2) || (has(11) ? "#f23c54" : null),
    boot = eq(3) || (has(10) ? "#89f3ff" : null),
    shield = eq(4) || (has(0) ? "#32bbff" : null),
    wings = eq(5) || (has(8) ? "#8bfaff" : null),
    wand = eq(6) || (has(2) ? "#ff6040" : null),
    crown = eq(7) || (has(3) ? gold : null);
  let body = holder(m, 0, 6, 0);
  let head = holder(body, 0, 8, 0);
  part11(head, 0, 0, 0, (F, P) => {
    F(-5, 0, -4, 10, 9, 8, skin);
    F(-6, 2, -5, 12, 8, 8, hair);
    F(-5, 1, -6, 10, 8, 2, hair);
    F(-5, 3, 3, 10, 5, 2, skin);
    F(-5, 7, 3, 10, 3, 2, hair);
    for (let j of [-1, 1]) {
      let a = j < 0 ? -4 : 2;
      F(a, 3, 5, 2, 3, 1, dark);
      P(a, 5, 5, "#ffffff");
      F(a, 2, 5, 2, 1, 1, "#e47966");
      F(j < 0 ? -6 : 4, 4, 3, 2, 5, 2, hair);
      F(j < 0 ? -7 : 5, 3, -2, 2, 4, 4, dark);
      F(j < 0 ? -7 : 5, 4, 0, 2, 2, 2, gold);
      if (v === 2) F(j < 0 ? -6 : 4, 0, -4, 2, 6, 3, b);
    }
    for (let a = -4; a < 4; a++)
      F(a, 7 - ((a + id + 8) % 3), 5, 1, 1 + ((a + id + 8) % 3), 1, hair);
    F(-6, 8, -5, 12, 3, 10, b);
    F(-5, 11, -4, 10, 1, 8, b);
    F(-6, 8, 5, 12, 1, 1, gold);
    if (k === 0) {
      for (let j of [-1, 1])
        for (let i = 0; i < 5; i++)
          F(
            (j < 0 ? -8 : 5) + j * Math.min(i, 2),
            8 + i,
            -2,
            3,
            1,
            3,
            i > 2 ? ice : gold,
          );
      F(-1, 8, 6, 2, 4, 1, ice);
      F(-1, 11, -4, 2, v + 2, 9, b);
    }
    if (k === 1) {
      F(-8, 9, -7, 16, 1, 14, dark);
      F(-7, 10, -6, 14, 1, 12, gold);
      for (let i = 0; i < 6; i++)
        F(
          -6 + i + Math.floor(i * 0.65),
          11 + i,
          -6 + i,
          12 - i * 2,
          1,
          12 - i * 2,
          b,
        );
      P(4, 17, 0, gold);
    }
    if (k === 2) {
      F(-5, 1, 4, 10, 2, 2, dark);
      for (let i = 0; i < 6; i++) F(-2, 11 + i, -4 - i, 4, 1, 8 - i, b);
      F(-3, 10, -5, 6, 2, 10, ice);
    }
    if (k === 3) {
      for (let a of [-6, 2]) {
        F(a, 10, -2, 4, 3, 4, b);
        F(a + 1, 12, -2, 2, 3, 4, b);
        F(a + 1, 11, 2, 2, 3, 1, "#ffb184");
      }
      F(-2, 2, 5, 4, 2, 1, ice);
      F(-1, 3, 6, 2, 1, 1, dark);
    }
    if (k === 4) {
      F(-6, 9, 4, 12, 1, 5, dark);
      for (let a of [-8, 5]) {
        F(a, 3, -2, 3, 6, 5, b);
        F(a, 4, -1, 3, 4, 3, ice);
      }
    }
    for (let i = 0; i <= v; i++) F(-v + 2 * i, 9, -6, 1, 2, 1, ice);
    for (const dir of [-1, 1]) {
      if (has(40))
        for (let j = 0; j < 5; j++)
          F(
            dir * (7 + j),
            5 + 2 * j,
            -1,
            1,
            5,
            3,
            j % 2 ? "#40ebd4" : "#138e91",
          );
      if (has(41))
        for (let j = 0; j < 4; j++)
          F(
            dir * (6 + j) - 1,
            7 + 2 * j,
            2,
            3,
            3,
            3,
            j === 3 ? "#ffd6ff" : "#b44afb",
          );
    }
    if (hat) {
      F(-7, 7, -5, 14, 4, 11, hat);
      F(-5, 11, -4, 10, 2, 9, hat);
      F(-2, 6, 6, 4, 4, 1, gold);
    }
    if (has(6)) {
      F(-5, 4, 6, 10, 2, 1, "#29eaff");
      F(0, 4, 6, 5, 2, 1, "#ff47a6");
      F(-6, 5, -6, 12, 1, 1, "#29eaff");
    }
    if (crown) {
      F(-7, 11, -6, 14, 2, 13, crown);
      for (let i of [-7, -1, 5]) F(i, 13, -6, 2, 2, 13, crown);
      F(-1, 12, 7, 2, 2, 1, "#fc476b");
    }
  });
  part11(body, 0, 0, 0, (F, P) => {
    F(-4, 0, -3, 8, 8, 6, plate || b);
    F(-4, 1, -4, 8, 2, 8, has(12) ? gold : dark);
    F(-1, 1, 4, 2, 2, 1, gold);
    F(-5, 6, -4, 10, 2, 8, has(11) ? "#fd455c" : ice);
    F(-2, 4, 3, 4, 2, 1, has(7) ? gold : dark);
    F(-3, 3, -5, 6, 4, 2, hair);
    F(-2, 4, -6, 4, 2, 1, plate || gold);
    if (has(7)) F(-1, 3, -7, 2, 4, 1, gold);
    if (has(4)) for (let j of [-7, 6]) F(j, 8, -4, 1, 5, 2, gold);
    if (has(1)) F(3, 3, -5, 2, 4, 2, "#bb88ff");
    if (cloak)
      for (let i = 0; i < 11; i++)
        F(-5, 6 - i, -6 - Math.floor(i / 3), 10, 1, 1, i === 10 ? gold : cloak);
    if (wings)
      for (let j of [-1, 1])
        for (let i = 0; i < 10; i++)
          F(
            j === 1 ? 3 + i : -4 - i,
            2 + Math.floor(i * 0.72),
            -7,
            1,
            4 + (i % 3),
            2,
            i % 3 ? wings : ice,
          );
  });
  let arms = [],
    legs = [];
  for (let j of [-1, 1]) {
    legs.push(
      part11(m, j * 2, 6, 0, (F) => {
        F(-2, -5, -2, 4, 5, 4, dark);
        F(-2, -6, -2, 4, 3, 5, boot || hair);
        F(-2, -6, -2, 4, 1, 5, boot ? ice : b);
      }),
    );
    arms.push(
      part11(body, j * 6, 6, 0, (F, P) => {
        F(-2, -5, -2, 4, 6, 4, plate || b);
        F(-2, -7, -2, 4, 3, 4, dark);
        F(-2, -5, -2, 4, 1, 4, gold);
        if (j === -1 && shield) {
          F(-3, -8, 2, 6, 9, 2, shield);
          F(-2, -9, 2, 4, 1, 2, shield);
          F(-1, -8, 4, 2, 8, 1, gold);
          F(-3, -5, 4, 6, 2, 1, ice);
        }
        if (j === 1 && wand) {
          F(1, -9, 3, 1, 14, 1, gold);
          F(0, 4, 2, 3, 4, 3, wand);
          F(1, 8, 3, 1, 1, 1, ice);
        }
      }),
    );
  }
  let halo = holder(m, 0, 32, 0);
  if (has(5) || eq(8) || has(9))
    part11(halo, 0, 0, 0, (F) => {
      if (has(5) || eq(8))
        for (let i = 0; i < 48; i++)
          F(
            Math.round(9 * Math.cos((i * TA) / 48)),
            0,
            Math.round(9 * Math.sin((i * TA) / 48)),
            1,
            1,
            1,
            eq(8) || gold,
          );
      if (has(9)) {
        F(10, -10, -2, 4, 4, 4, ice);
        F(11, -9, 2, 2, 2, 1, dark);
      }
    });
  obj.userData.tick = (t, walk = 0) => {
    body.position.y =
      6 + Math.sin(t * 2.7 + id) * 0.23 + walk * Math.abs(Math.sin(t * 11));
    head.rotation.y = 0.095 * Math.sin(t * 1.7 + id);
    halo.rotation.y = t;
    halo.position.y = 32 + Math.sin(t * 3);
    legs.forEach((l, i) => {
      l.rotation.x = (i ? 1 : -1) * walk * Math.sin(t * 11) * 0.69;
      arms[i].rotation.x = -l.rotation.x + 0.08 * Math.sin(t * 2);
    });
  };
  return obj;
}
let portraitRenderer,
  faceCache = new Map();
function paintHero(el, p) {
  if (!V) return dress(el, p);
  let key = p.id + "/" + p.look;
  if (faceCache.has(key)) {
    el.getContext("2d").drawImage(
      faceCache.get(key),
      0,
      0,
      el.width,
      el.height,
    );
    return;
  }
  try {
    let r = (portraitRenderer ??= new V.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    }));
    let scene = new V.Scene(),
      camera = new V.OrthographicCamera(-2, 2, 1.68, -1.68, 0.1, 80);
    camera.position.set(3, 3.8, 9);
    camera.lookAt(0, 1.43, 0);
    let light = new V.DirectionalLight(0xffeed9, 2.1);
    light.position.set(-5, 8, 6);
    scene.add(light, new V.HemisphereLight(0xfffaff, 0xdabaf8, 1.95));
    let f = figure(scene, p);
    f.rotation.y = -0.14;
    r.setSize(el.width, el.height, false);
    r.render(scene, camera);
    el.getContext("2d").drawImage(r.domElement, 0, 0);
    if (faceCache.size > 100) faceCache.clear();
    faceCache.set(key, el);
    scene.traverse((m) => {
      m.geometry?.dispose();
      m.material?.dispose();
    });
  } catch {
    dress(el, p);
  }
}
