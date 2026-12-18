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
      camera = new V.OrthographicCamera(-2.15, 2.15, 1.81, -1.81, 0.1, 80);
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
