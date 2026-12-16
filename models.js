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
  // Fusion des bandes de voxels contiguës, par face et par matériau.
  const steps = [1, -1, 128, -128, 16384, -16384];
  for (const [key, cell] of map) {
    let mask = 0;
    for (let i = 0; i < 6; i++) if (!map.has(key + steps[i])) mask |= 1 << i;
    cell.push(mask);
  }
  for (const [key, [a, b, c, color, mask]] of map) {
    for (let i = 0; i < 6; i++) {
      const bit = 1 << i;
      if (!(mask & bit)) continue;
      const alongY = i < 2,
        stride = alongY ? 128 : 1;
      let n = 1;
      for (; ; n++) {
        const next = map.get(key + n * stride);
        if (!next || next[3] !== color || !(next[4] & bit)) break;
        next[4] &= ~bit;
      }
      const w = alongY ? 1 : n,
        h = alongY ? n : 1;
      B.cub(
        a + w / 2,
        b + h / 2,
        c + 0.5,
        w,
        h,
        1,
        color,
        bit,
        0.94 + 0.08 * ((Math.abs(a * 3 + b * 13 + c * 7) % 7) / 6),
      );
    }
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
  const accent = [
    "#9affff",
    "#ffc370",
    "#fff1ac",
    "#ffaaff",
    "#93eeff",
    "#ffddd4",
    "#f1a3ff",
    "#dfffee",
    "#ffca47",
    "#9ffff4",
    "#c7ffff",
    "#ffe4ee",
    "#fff5bc",
    "#bbecff",
    "#ffeda3",
    "#d4fffc",
    "#afffff",
    "#ffec92",
    "#b6ffff",
    "#ff808d",
  ][id];
  const shade = new V.Color(b).multiplyScalar(0.34),
    shadow = "#141932";
  part11(head, 0, 0, 0, (F, P) => {
    const pair = (x, y, z, w, h, d, c) => {
      F(x, y, z, w, h, d, c);
      F(-x - w, y, z, w, h, d, c);
    };
    const row = (y, z, w, h, d, c) => F(-w, y, z, w * 2, h, d, c);
    row(0, -3, 4, 9, 8, skin);
    row(1, -4, 5, 8, 9, skin);
    row(1, -6, 5, 9, 5, hair);
    row(3, -5, 6, 7, 8, hair);
    pair(4, 3, 3, 1, 5, 2, hair);
    pair(5, 2, 1, 1, 3, 2, skin);
    row(7, 3, 5, 3, 3, hair);
    for (let i = 0; i < 4; i++)
      F(-4 + i * 2, 6 - ((i + id) % 3 === 0), 5, 1, 2, 1, hair);
    pair(2, 3, 5, 2, 3, 1, "#131632");
    pair(2, 3, 5, 1, 1, 1, shade);
    pair(3, 5, 5, 1, 1, 1, "#ffffff");
    pair(
      3,
      2,
      5,
      2,
      1,
      1,
      ["#fa856b", "#a34946", "#ef776b", "#733736", "#de6758"][id % 5],
    );
    row(1, 5, 1, 1, 1, "#78433e");
    if (v === 2 || v === 3) pair(5, -1, -5, 2, 8, 4, hair);
    if (k === 0) {
      row(7, -6, 7, 4, 11, b);
      row(11, -5, 5, 1, 9, b);
      row(7, 5, 6, 1, 1, gold);
      pair(5, 2, -3, 2, 6, 7, shade);
      pair(5, 2, 4, 2, 4, 1, gold);
      row(7, 6, 2, 3, 1, gold);
      row(8, 7, 1, 2, 1, accent);
      switch (v) {
        case 0:
          for (let n = 0; n < 4; n++) {
            pair(6 + n, 6 + 2 * n, -1, 2, 4, 3, n === 0 ? gold : ice);
            pair(7 + n, 5 + 2 * n, 0, 1, 2, 1, accent);
          }
          row(10, -6, 1, 3, 12, gold);
          break;
        case 1:
          row(10, -6, 7, 2, 12, shade);
          pair(4, 12, -6, 3, 3, 12, b);
          row(12, -6, 2, 3, 12, b);
          pair(1, 0, 5, 3, 2, 1, hair);
          row(-2, 4, 2, 3, 2, hair);
          pair(2, 1, 6, 1, 1, 1, accent);
          break;
        case 2:
          pair(3, 10, -4, 4, 4, 4, shade);
          pair(4, 11, 0, 2, 2, 1, accent);
          row(0, 5, 3, 3, 2, ice);
          row(2, 7, 1, 1, 1, dark);
          pair(2, 9, 5, 1, 1, 1, dark);
          row(6, 5, 2, 3, 2, ice);
          row(7, 7, 1, 1, 1, dark);
          break;
        case 3:
          for (let n = 0; n < 4; n++)
            pair(1 + n * 2, 11 - n, -2, 2, 5, 3, n % 2 ? accent : b);
          row(11, -4, 1, 6, 6, accent);
          row(9, 5, 1, 5, 1, ice);
          break;
      }
    } else if (k === 1) {
      pair(5, 4, -1, 4, 1, 2, skin);
      pair(6, 5, -1, 3, 1, 2, skin);
      pair(6, 3, 0, 1, 1, 1, gold);
      row(8, -6, 6, 3, 12, b);
      if (v === 0 || v === 2) {
        row(8, -7, 9, 1, 14, shade);
        row(9, -6, 7, 1, 12, gold);
        for (let i = 0; i < 6; i++)
          F(
            -6 + i + (v === 0 ? i : -i),
            10 + i,
            -6 + i,
            12 - i * 2,
            1,
            12 - i * 2,
            i === 2 ? shade : b,
          );
        if (v === 0) {
          F(5, 14, -1, 2, 2, 2, gold);
          P(7, 14, 0, ice);
          P(6, 16, 0, ice);
        } else {
          F(-7, 12, -1, 2, 3, 3, accent);
          row(0, 5, 4, 3, 1, dark);
          pair(1, 1, 6, 1, 1, 1, accent);
          pair(5, -3, -5, 2, 3, 3, gold);
        }
      } else if (v === 1) {
        for (let n = 0; n < 5; n++)
          row(10 + n, -5 + n, 6 - n, 1, 10 - n * 2, n === 2 ? accent : b);
        row(7, 6, 2, 2, 1, gold);
        row(8, 7, 1, 2, 1, ice);
        row(15, -1, 1, 2, 2, accent);
        pair(5, 0, -1, 1, 4, 1, gold);
      } else {
        row(7, -6, 6, 2, 12, ice);
        row(9, -5, 5, 2, 10, ice);
        pair(5, 1, 2, 2, 8, 3, ice);
        pair(5, -2, 1, 2, 3, 2, shade);
        for (let n = 0; n < 5; n++) pair(1 + n, 10 + n, 0, 2, 2, 2, gold);
        row(7, 6, 1, 4, 1, b);
        row(12, 1, 1, 2, 2, accent);
      }
    } else if (k === 2) {
      row(0, 5, 4, 3, 1, shadow);
      row(1, 6, 2, 1, 1, b);
      row(7, -6, 6, 2, 12, b);
      row(7, 6, 2, 1, 1, ice);
      if (v === 0) {
        row(9, -6, 6, 2, 10, dark);
        for (let i = 0; i < 5; i++) {
          row(10 + i, -5 - i, 2, 1, 9 - i, b);
          row(10 + i, 4 - i * 2, 1, 1, 1, accent);
        }
        pair(5, 7, 1, 2, 4, 3, gold);
      } else if (v === 1) {
        for (let i = 0; i < 5; i++)
          F(-5 + i, 8 + i, -5 - i, 10 - i, 2, 10 - i, i % 2 ? b : accent);
        pair(5, 5, -4, 3, 2, 7, gold);
        pair(7, 6, -6, 2, 2, 6, ice);
      } else if (v === 2) {
        row(8, -6, 6, 4, 11, shade);
        row(12, -5, 5, 1, 8, b);
        pair(5, 3, -4, 2, 7, 7, b);
        pair(6, 5, -2, 2, 3, 4, accent);
        row(6, 6, 5, 1, 1, accent);
        row(7, 6, 1, 4, 1, ice);
      } else {
        row(8, -5, 6, 3, 10, hair);
        pair(3, 10, -6, 5, 4, 5, b);
        pair(4, 11, -7, 3, 2, 7, accent);
        pair(6, 5, -4, 1, 4, 4, ice);
        pair(4, 0, 5, 1, 3, 1, accent);
      }
    } else if (k === 3) {
      row(7, -6, 6, 4, 12, b);
      row(11, -5, 5, 1, 10, b);
      pair(5, 1, -5, 2, 7, 8, b);
      row(1, 5, 2, 2, 1, ice);
      row(2, 6, 1, 1, 1, dark);
      if (v === 0) {
        row(4, 6, 1, 4, 3, gold);
        pair(2, 8, 6, 2, 1, 1, dark);
        row(10, -5, 1, 4, 4, accent);
      }
      if (v === 1 || v === 2) {
        for (let i = 0; i < 4; i++) {
          pair(2 + i, 10 + i, -3, 5 - i, 2, 5, b);
          pair(3 + i, 11 + i, 2, 3 - i, 1, 1, accent);
        }
        if (v === 1) {
          row(7, 6, 2, 2, 1, gold);
          pair(5, 0, 5, 1, 3, 1, b);
        } else {
          pair(4, 1, 5, 3, 2, 1, ice);
          pair(4, 8, 6, 2, 1, 1, shade);
          row(7, 6, 1, 3, 1, ice);
        }
      }
      if (v === 3) {
        for (let i = 0; i < 5; i++) row(11 + i, -6, 1, 1, 9 - 2 * i, shade);
        pair(2, 8, 6, 2, 1, 1, dark);
        row(6, 6, 5, 1, 1, ice);
        for (let x = -4; x < 5; x += 2) P(x, 5, 6, ice);
      }
    } else {
      row(9, -1, 6, 2, 3, dark);
      pair(5, 2, -2, 3, 6, 5, dark);
      pair(6, 3, -2, 3, 4, 4, b);
      pair(8, 4, -1, 1, 2, 2, accent);
      if (v === 0 || v === 3) {
        row(8, -5, 6, 4, 10, v === 0 ? b : dark);
        row(8, 5, 6, 1, 4, shade);
        if (v === 0) row(9, 5, 2, 2, 1, ice);
        else {
          for (const x of [-4, -2, 0, 2, 4])
            F(x, 9, 5, 1, (Math.abs(x) % 3) + 1, 1, accent);
          row(4, 6, 5, 2, 1, dark);
          pair(1, 5, 7, 3, 1, 1, b);
        }
      }
      if (v === 1) {
        pair(4, 8, -5, 3, 6, 6, b);
        pair(5, 11, 1, 1, 2, 1, gold);
        pair(2, 10, -5, 2, 2, 6, ice);
        row(8, 5, 4, 1, 1, gold);
        row(8, 6, 1, 2, 1, accent);
      }
      if (v === 2) {
        row(8, -7, 8, 1, 14, shade);
        row(9, -6, 5, 4, 11, b);
        row(9, -6, 6, 1, 12, gold);
        for (let n = 0; n < 5; n++)
          F(-6 - Math.floor(n / 2), 10 + n, 2, 2, 2, accent);
        pair(1, 3, 6, 4, 3, 1, dark);
        pair(1, 5, 7, 3, 1, 1, b);
      }
    }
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
    F(-1, 4, 4, 2, 2, 1, accent);
    for (let j of [-1, 1]) {
      const x = j < 0 ? -4 : 3;
      F(x, 3, 3, 1, 3, 1, shade);
      F(x, 2, -5, 1, 4, 2, shade);
      if (k === 0) {
        F(x, 0, 3, 1, 5, 1, gold);
        F(x, 1, -6, 1, 5, 1, gold);
      }
      if (k === 1) {
        F(j < 0 ? -5 : 2, -3, -5, 3, 5, 2, b);
        F(j < 0 ? -5 : 2, -3, -6, 3, 1, 3, gold);
      }
      if (k === 2) {
        F(x, 3, 4, 1, 3, 1, accent);
        if (!cloak && j === 1)
          for (let y = 0; y < 6; y++)
            F(1 + y, 6 - y, -6 - Math.floor(y / 2), 3, 2, 1, b);
      }
      if (k === 3 && !cloak && j === 1) {
        for (let y = 0; y < 7; y++)
          F(
            1 + Math.floor(y / 2),
            -1 + Math.floor((y * y) / 10),
            -6 - y,
            3,
            3,
            2,
            y > 4 ? accent : b,
          );
      }
      if (k === 4) {
        F(x, -1, 3, 1, 6, 1, ice);
        F(j < 0 ? -4 : 1, 3, -6, 3, 3, 2, dark);
        F(j < 0 ? -3 : 2, 4, -7, 1, 1, 1, accent);
      }
    }
    if (has(7)) {
      F(-1, 3, 5, 2, 4, 1, gold);
      F(-1, 4, 6, 2, 2, 1, ice);
    }
    if (has(1)) {
      F(-1, 3, 5, 2, 4, 2, "#d387ff");
      F(-2, 4, 5, 4, 2, 1, "#a149df");
    }
    if (has(12)) F(-2, 1, 5, 4, 2, 2, gold);
    if (has(4)) F(-4, 6, 4, 8, 1, 1, gold);
    if (has(11)) F(-5, 6, 4, 10, 2, 1, "#f6334e");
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
      part11(m, j * 2.45, 6, 0, (F) => {
        F(-2, -5, -2, 4, 5, 4, dark);
        F(-2, -6, -2, 4, 3, 5, boot || hair);
        F(-2, -6, -2, 4, 1, 6, boot ? ice : b);
        F(-2, -5, 3, 4, 1, 1, boot || dark);
        F(-1, -4, 3, 2, 1, 1, boot ? gold : accent);
      }),
    );
    arms.push(
      part11(body, j * 6, 6, 0, (F, P) => {
        F(-2, -5, -2, 4, 6, 4, plate || b);
        F(-2, -7, -2, 4, 3, 4, dark);
        F(-2, -5, -2, 4, 1, 4, gold);
        F(-2, -6, 2, 4, 2, 1, shade);
        F(-1, -5, 3, 2, 1, 1, accent);
        F(-2, 0, -2, 4, 2, 5, plate || shade);
        if (k === 0) {
          F(-3, 0, -3, 6, 2, 6, plate || shade);
          F(-2, 2, -2, 4, 1, 4, gold);
        }
        if (k === 4) F(-2, -3, 2, 4, 1, 1, accent);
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
  obj.userData.tick = (t, walk = 0, pose = "idle") => {
    const lost = pose === "defeat",
      victory = pose === "victory",
      equip = pose === "use";
    const phase = t * (8 + 5 * walk),
      bob = Math.sin(phase),
      breath = Math.sin(t * 2.7 + id);
    const cheer = victory ? Math.max(0, Math.sin(t * 5.2)) : 0;
    const cast = equip ? Math.sin(Pi * Math.min(1, t / 1.6)) : 0;
    m.position.y = cheer * 0.16;
    m.rotation.y = cast * TA;
    body.position.y =
      6 + breath * 0.2 + walk * Math.abs(bob) * 0.86 - (lost ? 1 : 0);
    body.rotation.set(
      lost ? 0.18 : walk * 0.12,
      bob * walk * 0.12,
      cheer * 0.1 + walk * 0.055 * Math.cos(phase),
    );
    head.rotation.set(
      lost ? 0.36 : cast * -0.12 - walk * 0.09,
      0.11 * Math.sin(t * 1.7 + id),
      breath * 0.038,
    );
    halo.rotation.y = t;
    halo.position.y = 32 + Math.sin(t * 3);
    legs.forEach((l, i) => {
      const sign = i ? 1 : -1;
      l.rotation.x = sign * walk * bob * 0.75;
      l.position.y = 6 + Math.max(0, sign * Math.cos(phase)) * walk * 0.65;
      arms[i].rotation.x = -l.rotation.x + 0.08 * breath - cast * 1.3;
      arms[i].rotation.z =
        sign *
        (victory
          ? 2.16 + 0.38 * cheer
          : lost
            ? 0.01
            : 0.08 + 0.035 * breath + cast * 0.9);
    });
  };
  return obj;
}
let portraitRenderer,
  faceCache = new Map();
function paintHero(el, p, pose) {
  pose ??= el.hasAttribute("data-place")
    ? el.dataset.place === "0"
      ? "victory"
      : "defeat"
    : "";
  if (!V) return dress(el, p);
  let key = p.id + "/" + p.look + "/" + el.width + "/" + el.height;
  if (!pose && faceCache.has(key)) {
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
    const begin = performance.now(),
      context = el.getContext("2d");
    const animate =
      pose && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = () =>
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
    function renderFrame() {
      if (!el.isConnected && animate) {
        stop();
        return;
      }
      const t = (performance.now() - begin) / 1000;
      f.userData.tick(t, 0, pose);
      if (el.width !== r.domElement.width || el.height !== r.domElement.height)
        r.setSize(el.width, el.height, false);
      r.render(scene, camera);
      context.clearRect(0, 0, el.width, el.height);
      context.drawImage(r.domElement, 0, 0);
      if (animate && t < (pose === "use" ? 1.6 : 3))
        setTimeout(renderFrame, 70);
      else stop();
    }
    renderFrame();
    if (!pose) {
      if (faceCache.size >= 64) faceCache.delete(faceCache.keys().next().value);
      const saved = el.cloneNode(false);
      saved.getContext("2d").drawImage(el, 0, 0);
      faceCache.set(key, saved);
    }
  } catch {
    dress(el, p);
  }
}
