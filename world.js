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
  c.fillStyle=inks[w][2];
  c.fillRect(0, 0, 256, 256);
  c.fillStyle=k===10?inks[w][3]:tileColor[k];
  c.beginPath();c.arc(128,128,108,0,TA);c.fill();
  c.strokeStyle=inks[w][5];
  c.lineWidth = 4;
  c.beginPath();c.arc(128,128,117,0,Math.PI*2);c.stroke();
  c.textAlign = "center";
  c.fillStyle = "white";
  c.font = "bold 105px Arial";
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
      "✧","⚽","♧","JV",
    ][k],
    128,
    147,
  );
  c.font = "900 31px Arial";
  c.fillText((k===10?"DÉPART":names[k]).toUpperCase(), 128, 196, 132);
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
      [" +1 or", " −4 or max", " +75 pts", " +25 pts", "", " +30 pts"][w],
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
    time = { value: 0 },
    nodes = worlds[w].nodes;
  let sun = sc.children.find((o) => o.isDirectionalLight);
  sun.position.set(-32, 56, 25);
  sun.intensity = w===2?1.52:2.05;
  if(w===2)sun.color.setHex(0xa5afff);
  if(w===1)sun.color.setHex(0xffdfbc);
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
  let sky = [0x291e60, 0xff6835, 0x302452, 0x85e2ff][w];
  sc.background = new V.Color(sky);
  const canopy = new V.SphereGeometry(290, 32, 16);
  const colors = [],
    vtx = canopy.attributes.position;
  const horizon = new V.Color(sky),
    top = new V.Color([0x040513, 0x260d31, 0x090828, 0x0182da][w]);
  for (let i = 0; i < vtx.count; i++) {
    const c = horizon
      .clone()
      .lerp(top, Math.min(1, Math.max(0, vtx.getY(i) / 110)));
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
  if(w===2)rim.intensity=1.5;
  sc.add(rim);
  sc.fog = new V.Fog(sky, 25, 103);
  cam.far = 450;
  cam.updateProjectionMatrix();
  const ground = ["#7868af", "#472843", "#434366", "#71d36c"][w],
    rock = ["#514984", "#52323b", "#424570", "#a76a43"][w],
    sea = ["#403566", "#ff6529", "#3a6693", "#29c4d2"][w];
  const n12 = window.FastNoiseLite ? new window.FastNoiseLite(173+w) : null;
  n12?.SetFrequency(.049);
  const H = (x, z) =>
    .97 * (n12?.GetNoise(x,z) || 0) +
    2.1 +
    1.35 * Math.sin(x * 0.117 + z * 0.04) +
    1.2 * Math.cos(z * 0.154) +
    0.45 * Math.sin(x * 0.29 + z * 0.22);
  let places = nodes.map((n) => {
    let x = (n.x - 13) * 4,
      z = (n.y - 9) * 4;
    return new V.Vector3(x, w===0?3+1.6*Math.sin(.12*x+.04*z)+1.4*Math.cos(.16*z):H(x, z) + 0.94, z);
  });
  vista12(sc,dome,w,diceSeed(151+w),time,sky);
  skyArt19(e,dome,skyMaps19[w]);
  const atmos19=sceneryArt19(e,skyMaps19[w],95,14,4);
  const orbit=w===0?orbit13(sc,places,time,R,dome):district14(sc,w,box,diceSeed(407+w),H,distRoute);
  const lx=[-43,23,9,-3][w], lz=[-49,-52,-48,-48][w];
  if(w)skyline12(box,w,lx,lz);
  for (let i = 0; i < (w?65:0); i++) {
    let a=i*TA/65,d=72+R()*25,x=Math.sin(a)*d,z=Math.cos(a)*d;
    if(Math.hypot(x-lx,z-lz)<18) continue;
    if(!w){
      const h=R()*26, r=R()*5+2;
      for(let j=0;j<4;j++)box(x,h-j*1.83,z,r*(1-j*.2),1.85,r*(1-j*.2),j?"#392972":"#908fe3");
    }else if(w===2){
      const h=7+R()*21;
      box(x,h/2-2,z,7,h,7,"#474777");
      box(x,h-2,z,7.5,1.43,7.5,"#303159");
      for(let y=1;y<h-3;y+=3){
        box(x,y,z,7.12,.96,7.12,R()<.47?"#ffaa68":"#9287b4");
      }
    }else{
      const h=7+R()*16;
      for(let j=0;j<6;j++)box(x,j*h/6-2,z,17-j*2.7,h/6+1,17-j*2.5,
        j===5?(w===1?"#ff7225":"#e6f4fa"):w===3?"#478f94":rock);
      if(i%3===0)for(let j=0;j<6;j++)box(x+j*2,22+R()*4,z,6,3,6,w===1?"#8e4860":"#ffffff");
    }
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
        : w===2?["#aa356a","#f7759d","#ffd5ba"]:["#258441", "#69c747", "#c5e544"];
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
    const roof = w===2?"#293667":["#ce3931", "#208792", "#ee7336"][q % 3];
    box(x, y - 1, z, 5, 3, 4.7, "#6d4c45");
    box(x, y + 1.9, z, 4.8, 3.8, 4.3, "#ecc097");
    for (let u of [-2.32, 2.32])
      for (let v of [-2.1, 2.1])
        box(x + u, y + 1.9, z + v, 0.29, 4, 0.29, "#673521");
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
    if(w===2){
      box(x,y+5.25,z,4.91,3.8,4.42,"#e7b994");
      box(x,y+3.45,z,5.25,.25,4.55,"#754a53");
      for(let dir of [-1,1])for(let u of [-1.46,0,1.46]){
        box(x+u,y+5.28,z+dir*2.24,1.02,1.98,.18,"#3e2d4d");
        box(x+u,y+5.28,z+dir*2.32,.81,1.61,.12,"#ffd679");
        box(x+u,y+4.66,z+dir*2.55,1.22,.19,.57,"#514051");
      }
      y+=3.4;
    }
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
  const blooms=[];
  let houses = [], trees12=[],
    gap = (x, z) =>
      Math.abs(x + 17 + Math.sin(z * 0.145) * 4) < (w===1?5.8:3.55) ||
      Math.abs(x - 22 + Math.cos(z * 0.173) * 4) < 2.7;
  const decor16=[],rng16=diceSeed(109+w);
  for(const pt of places){
    for(let n=0;n<12;n++){
      const a=rng16()*TA,x=pt.x+Math.sin(a)*6.8,z=pt.z+Math.cos(a)*6.8;
      if(distRoute(x,z)<29||Math.hypot(x-places[0].x,z-places[0].z)<8||decor16.some(([u,,v])=>Math.hypot(u-x,v-z)<13)||w&&gap(x,z))continue;
      decor16.push([x,w?H(x,z)-.51:pt.y-2,z,w?.19+rng16()*.07:.17+rng16()*.085,-a]);break
    }
  }
  const moving16=landscape16(sc,w,decor16);
  for (let x = w?-58:60; x < 59; x += 2)
    for (let z = -42; z < 43; z += 2) {
      let y = Math.floor(H(x, z) * 2) / 2,
        d = distRoute(x, z);
      if (
        (w===3&&d>21+7*Math.sin(x*.41+z*.23)) ||
        (w===1&&d>20&&Math.sin(.19*x+z*.31)>.67) ||
        (w===1 && d>14 && Math.abs(x+z*1.1 + 16 * Math.sin(z*.14))<5) ||
        gap(x, z) ||
        Math.abs(z) > 37 + Math.sin(x * 0.2) * 4 ||
        Math.abs(x) > 53 + Math.cos(z * 0.21) * 4 ||
        (w === 0 && d > 36)
      )
        continue;
      // Occlusion de terrain précalculée dans les couleurs des sommets.
      const shade = Math.min(.38, .13 * (
        Math.max(0,H(x+2,z)-y)+Math.max(0,H(x-2,z)-y)+
        Math.max(0,H(x,z+2)-y)+Math.max(0,H(x,z-2)-y)));
      box(x, (y - 3.04) / 2, z, 2, y + 2.16, 2, rock, 59, 0.8 + R() * 0.24);
      box(x, y - 0.22, z, 2, 0.44, 2, w===3&&d>13?"#ffd585":w===1&&d>16?"#8e3434":ground, 55, .91 + R() * .24 - shade);
      if(w===2&&d>7&&d<14&&((x*9+z*13)%26===0)){
       box(x,y+1.5,z,.16,3,.16,"#181531");box(x,y+3,z,.56,.81,.56,"#ffe596");
       box(x,y+3.49,z,.75,.19,.75,"#201937");continue
      }
      if(w===3&&d>12&&((x*7+z*13)%22===0)){palm17(box,x,y,z,3+R()*2);continue}
      if (d < 6 || Math.hypot(x + 44, z - 12) < 6.7) continue;
      if (Math.hypot(x - places[0].x, z - places[0].z) < 15) {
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
      const p0=places[0];
      const ahead=(x-p0.x)*(lx-p0.x)+(z-p0.z)*(lz-p0.z);
      if(ahead>0 && Math.abs((x-p0.x)*(lz-p0.z)-(z-p0.z)*(lx-p0.x))<345 && q>.84) q=.47;
      if (
        w === 2 &&
        (ahead<0 || Math.abs((x-p0.x)*(lz-p0.z)-(z-p0.z)*(lx-p0.x))>435) &&
        d > 55 &&
        d < 105 &&
        q < 0.11 &&
        trees12.every((a)=>Math.hypot(x-a[0],z-a[1])>5.5) &&
        houses.every((a) => Math.hypot(x - a[0], z - a[1]) > 9)
      ) {
        houses.push([x, z]);
        cottage(x, y, z, houses.length);
        continue;
      }
      if (houses.some((a) => Math.hypot(x - a[0], z - a[1]) < 5.5)) continue;
      if (d > 30 && q > 0.84) {
        trees12.push([x,z]);
        if (w < 2) {
          box(x, y + 1, z, 1.5, 2.5, 1.5, rock);
          box(x, y + 2.6, z, 0.82, 1, 0.82, w ? "#f95623" : "#bd9fff");
        } else if(w===3)palm17(box,x,y,z,4);else (R() > 0.55 ? tree : pine)(x, y, z, 3 + R() * 4.6);
      } else if (q < 0.18) {
        box(x, y + 0.28, z, 0.97, 0.56, 0.82, "#a4a69e");
        box(x + 0.42, y + 0.16, z + 0.35, 0.61, 0.32, 0.6, "#cbcab7");
      } else if (w === 3 && q < 0.65) {
        for(let j=0;j<3;j++)blooms.push([x+R(),y,z+R(),.7+R()*.65]);
      }
    }
  if(blooms.length){
    const clump=batch();
    clump.cub(0,.17,0,.11,.39,.11,"#36823c");
    clump.cub(0,.4,0,.25,.18,.25,"#fff4d8");
    const tmp=clump.mesh(sc,false);
    sc.remove(tmp);
    const flowers=new V.InstancedMesh(tmp.geometry,tmp.material,blooms.length);
    blooms.forEach(([x,y,z,k],i)=>{
      flowers.setMatrixAt(i,new V.Matrix4().makeScale(k,k,k).setPosition(x,y,z));
      flowers.setColorAt(i,new V.Color(["#fffaca","#ff5873","#ffc13e"][i%3]));
    });
    flowers.computeBoundingSphere();
    flowers.material.onBeforeCompile=s=>{
      s.uniforms.clock12=time;
      s.vertexShader="uniform float clock12;\n"+s.vertexShader.replace("#include <begin_vertex>",`
        vec3 transformed = position;
        transformed.x += .27*position.y*sin(clock12*2.+instanceMatrix[3].x*.58+instanceMatrix[3].z*.22);
      `);
    };
    sc.add(flowers);
  }
  // Porte de la mine, lampes et contreforts près du village
  if(w){let X = distRoute(-44, 12) > 100 ? -44 : -62,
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
  }
  for (let [i, j] of worlds[w].edges) {
    let a = places[i],
      b = places[j],
      v = a.clone().sub(b),
      yaw = Math.atan2(v.x, v.z),
      bridge = w && gap((a.x + b.x) / 2, (a.z + b.z) / 2);
    for (let t = 0; t < 10; t++) {
      let p = a.clone().lerp(b, (t + 0.5) / 10),
        dx = Math.sin(yaw),
        dz = Math.cos(yaw);
      let pt = (u, l) => [
        p.x + dz * u + dx * l,
        V.MathUtils.lerp(a.y,b.y,V.MathUtils.smoothstep((t+.5)/10-l/Math.max(.1,Math.hypot(v.x,v.z)),.3,.7))-.27,
        p.z - dx * u + dz * l,
      ];
      const half = Math.hypot(v.x, v.z) / 20;
      B.face(
        pt(-1.28, half),
        pt(1.28, half),
        pt(1.28, -half),
        pt(-1.28, -half),
        w===0?(t%3===0?"#89faff":"#484597"):bridge ? "#ac6238" : "#f6ce8e",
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
    if (w&&!gap(x, z)) box(x, y - 0.88, z, 2.51, 1.43, 2.51, rock);
    box(x, y - 0.58, z, 2.76, 0.94, 2.76, w?"#643e39":"#25214c");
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
    cut = { value: 8.5 };
  // Grain pixelisé en projection monde, répété sans requête réseau.
  let noise = new Uint8Array(64 * 64 * 4);
  for (let j = 0; j < noise.length; j += 4) {
    let n = R() < 0.09 ? 175 : 208 + Math.floor(R() * 47);
    noise.set([n, n, n, 255], j);
  }
  let tex = new V.DataTexture(noise, 64, 64);
  tex.wrapS = tex.wrapT = V.RepeatWrapping;
  tex.magFilter = V.NearestFilter;
  tex.generateMipmaps=true;
  tex.minFilter=V.LinearMipmapLinearFilter;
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
        "#include <clipping_planes_fragment>\nif(range11>0.){float mask=(1.-smoothstep(range11-3.1,range11+1.15,vViewPosition.z))*(1.-smoothstep(2.95,4.7,vViewPosition.y))*(1.-smoothstep(2.2,4.2,abs(vViewPosition.x)));float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));if(mask>grain) discard;}",
      );
  };
  return { places, time, cut, orient, dome, orbit:t=>{moving16(t);orbit?.(t);atmos19(t)} };
}
function board3(home = false, rolling = false, throwing = false) {
  let el = $("#map");
  if (!V || !el) return false;
  let e,
    w = home ? world20 : s.map;
  try {
    e = engine(el, w);
  } catch {
    return false;
  }
  active3D = e;
  let { scene3: sc, cam, on, loop } = e,
    { places, time, cut, orient, dome, orbit } = theatre(e,w,home),
    ps = home ? [{ pos: 0, id: [0,5,11,16][w], n: "Atlas", look: [[8],[24],[17],[36]][w] }] : s.ps,
    j = home ? 0 : s.turn % ps.length,
    p = ps[j],
    pos = rolling ? s.origin : p.pos;
  let rot = (i) => {
    let q = places[worlds[w].nodes[i].ways[0]].clone().sub(places[i]);
    return Math.atan2(q.x, q.z);
  };
  const skyShow17=()=>{};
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
        3.92,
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
    pitch = w===2?.285:.255,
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
  let surveyAspect=0;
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
        wide = true;surveyAspect=0;
        pitch = 1.51;
        yaw = Pi;
        radius = Math.max(100, Math.min(285, 125 / cam.aspect));
        pan.set(0, 0, 0);
      };
      $("#locate").onclick = () => {
        el.closest(".stage")?.classList.remove("survey");
        $("#reset").textContent = "Vue globale";
        wide = false;
        easeRadius=null;
        manual = false;
        pitch = w===2?.285:.255;
        yaw = rot(pos);
        radius = 10.6;
        pan.set(0, 0, 0);
      };
    }
  }
  const landmarks = home?[]:worlds[w].nodes.flatMap((node, i) =>
    (node.v >= 12 && node.v <= 15) || node.v === 17
      ? [landmark113(sc, node.v, places[i])]
      : [],
  );
  const pins = [];
  if (!home && !rolling) {
    for (const [i, n] of worlds[w].nodes.entries()) {
      if ((n.v < 12 || n.v>=18) && i !== 0 && (w || i>6)) continue;
      const pin = document.createElement("span");
      pin.className = "mapPin";
      pin.textContent =
        !w&&i>0&&i<7?n.name+(s.bases?.[i]!=null?" · "+ps[s.bases[i]].n:""):i === 0 ? "Départ +45 pts · +1 or" : i === 7 ? "Balise" : names[n.v];
      el.parentElement.append(pin);
      pins.push({ pin, point: places[i], v: new V.Vector3() });
    }
  }
  if (!home)
    for (const i of [0, 7]) {
      if(i===pos || throwing) continue;
      const v = places[i];
      badge11(
        sc,
        i ? "Balise · +2 or" : "Tour · +45 pts · +1 or",
        v.x,
        v.y + 5,
        v.z,
        "#ffec94",
        3.24,
      );
    }
  const toss = throwing ? mapThrow(e, places[pos], places[s.path[0]]) : null;
  let current = -1;
  let follow=null, easeRadius=null;
  const noMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gem=home ? new V.Mesh(new V.BoxGeometry(.83,.83,.83),
    [3,4,1,6,2,5].map(k=>{
      const c=document.createElement("canvas");c.width=c.height=128;
      const a=c.getContext("2d");
      a.fillStyle="#ffb420";a.fillRect(0,0,128,128);
      a.fillStyle="#fff4cc";a.beginPath();a.roundRect(4,4,120,120,15);a.fill();
      a.fillStyle="#381c41";
      for(let i=0;i<9;i++)if([[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][k].includes(i)){
        a.beginPath();a.arc(30+i%3*34,30+Math.floor(i/3)*34,11,0,TA);a.fill();
      }
      const map=new V.CanvasTexture(c);map.colorSpace=V.SRGBColorSpace;
      return new V.MeshLambertMaterial({map});
    })):null;
  if(gem)sc.add(gem);
  if (!home && !rolling && !fork) {
    let path = trace(w, pos, s.item === 9 ? 3 : 6);
    path.forEach((v, i) => {
      if(i>=3)return;
      let b = places[v];
      badge11(
        sc,
        String(i + 1) + " · " + (blitz13(s)&&routes[w][v]<6?"Duel":names[routes[w][v]]),
        b.x + Math.cos(yaw) * (i % 2 ? 2.43 : -2.43),
        b.y + 1.16,
        b.z - Math.sin(yaw) * (i % 2 ? 2.43 : -2.43),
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
    orbit?.(noMotion?0:t);orient(yaw,wide,radius);
    dome.position.copy(cam.position);
    time.value = now * .001;
    if (toss) {
      toss(t);
      if (t < 2.35) {
        f.userData.tick(t, 0);
        cut.value = 5.2;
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
          yaw += Math.atan2(Math.sin(ang - yaw), Math.cos(ang - yaw)) * (1-Math.exp(-dt*9));
      }
    }
    if(!home&&!rolling&&!fork)f.rotation.y=rot(pos)+Pi-.22;
    team.forEach((m, i) => m.userData.tick(t, rolling && i === j ? 1 : 0,(home||(!rolling&&s.item==null&&i===j&&!fork))&&t%11<2.4?"wave":!home&&!rolling&&s.item!=null&&i===j&&t<1.6?"use":undefined));
    if (home) {
      yaw = rot(0) + 0.08 + (noMotion?0:.19 * Math.sin(t * 0.25));
      pitch = 0.17;
      radius = cam.aspect<.94 ? 9.7:8.25;
      f.rotation.y = rot(0) + Pi - .26;
      const offset=cam.aspect<.94?0:radius*Math.tan(cam.fov*Pi/360)*cam.aspect*.4;
      pan.set(offset*Math.cos(yaw),cam.aspect<.94?-.52:0,-offset*Math.sin(yaw));
      gem.position.copy(f.position);
      gem.position.x+=(cam.aspect<.94?1.19:1.45)*Math.cos(yaw);
      gem.position.z-=(cam.aspect<.94?1.19:1.45)*Math.sin(yaw);
      gem.position.y+=2.52+(noMotion?0:.16*Math.sin(t*1.58));
      gem.rotation.set(.54,noMotion?.4:t*.54,.24);
    }
    if (!wide && !home && radius > 23)
      pitch = Math.max(pitch, Math.min(1.37, 0.54 + (radius - 23) / 60));
    if(wide&&surveyAspect!==cam.aspect){
      surveyAspect=cam.aspect;radius=Math.max(100,Math.min(335,121/cam.aspect));
    }
    cam.far=Math.max(240,radius+140);cam.updateProjectionMatrix();
    let target = wide ? new V.Vector3() : f.position.clone();
    target.add(pan);
    target.x = Math.max(-65, Math.min(65, target.x));
    target.z = Math.max(-52, Math.min(52, target.z));
    target.y += home ? 1.62 : 2.55;
    if(!follow||noMotion||!rolling) follow=target;
    else follow.lerp(target,1-Math.exp(-dt*14));
    target=follow;
    if(easeRadius===null||noMotion||home||wide) easeRadius=radius;
    else easeRadius+=(radius-easeRadius)*(1-Math.exp(-dt*13));
    cam.position.set(
      target.x - easeRadius * Math.sin(yaw) * Math.cos(pitch),
      target.y + easeRadius * Math.sin(pitch),
      target.z - easeRadius * Math.cos(yaw) * Math.cos(pitch),
    );
    cam.lookAt(target);
    skyShow17(noMotion?0:t,cam,wide||fork||rolling);
    const frame16=!home&&!wide&&!fork&&!rolling&&cam.aspect<.82;
    if(frame16&&(!cam.view?.enabled||cam.view.fullWidth!==cam.aspect*1000))cam.setViewOffset(cam.aspect*1000,1000,0,205,cam.aspect*1000,1000);
    if(!frame16&&cam.view?.enabled)cam.clearViewOffset();
    const near12=wide||home||fork?0.28:Math.max(.28,Math.min(6.6,easeRadius*.59));if(Math.abs(cam.near-near12)>.04){cam.near=near12;cam.updateProjectionMatrix()}
    if (wide) {
      cam.updateMatrixWorld();
      for (const { pin, point, v } of pins) {
        v.copy(point).project(cam);
        const pad=Math.min(48,52/Math.max(1,el.clientWidth)*100);pin.style.left = Math.max(pad,Math.min(100-pad,(1 + v.x) * 50)) + "%";
        pin.style.top = (1 - v.y) * 50 + "%";
      }
    }
    const obstacle =
      wide || fork || home
        ? 0
        : Math.max(0, easeRadius - 1.65) *
          (1 - V.MathUtils.smoothstep(pitch, 0.81, 1.1));
    cut.value += (obstacle - cut.value) * (1 - Math.exp(-dt * 8));
    sc.fog.near = wide ? easeRadius + 15 : easeRadius + 14;
    sc.fog.far = wide ? easeRadius + 110 : easeRadius + 96;
  });
  return true;
}

// L'horizon se déplace avec la caméra : aucun raccord au bord du plateau.
function vista12(sc, dome, w, R, time, sky) {
  const cheap = quality11==="Éco", night=w===0||w===2;
  const stars=[], motes=[];
  if(night) {
    for(let i=0;i<(w===0?1700:550);i++){
      const a=R()*TA,b=R()*2-1,r=230*Math.sqrt(1-b*b);
      stars.push(r*Math.sin(a),230*b,r*Math.cos(a));
    }
    const g=new V.BufferGeometry();
    g.setAttribute("position",new V.Float32BufferAttribute(stars,3));
    dome.add(new V.Points(g,new V.PointsMaterial({color:0xfffaff,size:1.55,sizeAttenuation:false,fog:false,depthWrite:false})));
  }
  for(const a of [-1.6,.43,2.7]){
    const moon=new V.Mesh(new V.SphereGeometry(w===0?32:13,20,14),new V.MeshBasicMaterial({color:w===0?0xc386ff:night?0xffefbd:0xfff8bf,fog:false}));
    moon.position.set(Math.sin(a)*180,45,Math.cos(a)*180);
    if(w===0){
      moon.material.dispose();
      moon.material=new V.ShaderMaterial({fog:false,vertexShader:`varying vec3 q;void main(){q=position/32.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec3 q;void main(){float v=q.y+.08*q.x+.023*sin(q.x*8.+q.z*3.);float b=.5+.5*sin(v*21.+sin(v*37.));float sun=.19+.81*smoothstep(-.8,.85,dot(q,normalize(vec3(-.6,.7,.3))));vec3 c=mix(vec3(.27,.036,.64),vec3(1.,.45,.31),smoothstep(-.65,.85,v+.15*b));gl_FragColor=vec4(c*sun*(.82+.18*b),1.);
      #include <colorspace_fragment>
      }`});
      const ring=new V.Mesh(new V.RingGeometry(40,52,48),new V.MeshBasicMaterial({color:0xffd5a5,side:V.DoubleSide,fog:false}));
      ring.rotation.set(1.34,.3,.2);
      moon.add(ring);
    }
    if(w===0||a===.43)dome.add(moon);
  }
  for(let i=0;i<(cheap?210:710);i++)motes.push(R()*114-57,R()*19-2,R()*89-44);
  const mg=new V.BufferGeometry();
  mg.setAttribute("position",new V.Float32BufferAttribute(motes,3));
  const pm=new V.PointsMaterial({color:[0xb8fdff,0xffac20,0xffd89c,0xfffabb][w],size:.105,transparent:true,opacity:.88,depthWrite:false});
  pm.onBeforeCompile=s=>{
    s.uniforms.clock12=time;
    s.vertexShader="uniform float clock12;\n"+s.vertexShader.replace("#include <begin_vertex>",`
      vec3 transformed = position;
      transformed.y = mod(position.y + clock12*${w===1?'1.85':'.42'},19.) - 2.;
      transformed.x += sin(clock12+position.z)*.85;
    `);
  };
  sc.add(new V.Points(mg,pm));
  if(!w)return;
  // Reflets stylisés en coordonnées monde, sans passe de rendu supplémentaire.
  const ocean=new V.Mesh(new V.PlaneGeometry(390,390),new V.ShaderMaterial({
    uniforms:{uT:time, sky12:{value:new V.Color(sky)}, deep12:{value:new V.Color([0,0x861634,0x112d73,0x037ca1][w])}, light12:{value:new V.Color([0,0xff6a00,0x574b9c,0x1adcc8][w])}},
    vertexShader:`varying vec3 world12;void main(){vec4 p=modelMatrix*vec4(position,1.);world12=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader:`
      varying vec3 world12;
      uniform float uT;
      uniform vec3 sky12,deep12,light12;
      void main(){
        vec3 eye=normalize(cameraPosition-world12);
        vec2 p=floor(world12.xz*4.)*.25;
        float a=sin(p.x*.8+sin(p.y*.82+uT)+uT*.6);
        float b=cos(p.y*1.6+a+uT*.74);
        float crest=.5+(a+b)*.25;
        vec3 c=mix(deep12,light12,crest);
        ${w===1?`c+=vec3(1.,.61,.055)*(1.-smoothstep(.035,.107,abs(crest-.53)));c+=vec3(.39,.038,.0);`:`
        float fresnel=pow(1.-clamp(eye.y,.0,1.),3.);
        vec3 reflected=reflect(-eye,normalize(vec3(a*.07,1.,b*.12)));
        float glint=pow(max(0.,dot(reflected,normalize(vec3(-.41,.7,.36)))),45.);
        c=mix(c,sky12,fresnel*.87)+vec3(glint+.24*step(.957,crest));`}
        gl_FragColor=vec4(mix(c,sky12,smoothstep(64.,118.,length(world12.xz))),1.);
        #include <colorspace_fragment>
      }`
  }));
  ocean.rotation.x=-Pi/2;
  ocean.position.y=-2.05;
  sc.add(ocean);
}

// Maquettes en gradins, hors du couloir de jeu.
function skyline12(box,w,x,z){
  const put=(u,y,v,a,b,c,f)=>box(x+u,y,z+v,a,b,c,f);
  const lamp="#ffdb6a",white="#fff3d7",ink="#282443";
  if(w===2){
    for(let j=0;j<39;j++){
      const d=.47+7.5*(1-j/39)**3;
      for(let u of [-1,1])for(let v of [-1,1]){
        put(u*d,j+.5,v*d,1.53,1.11,1.53,j%4?"#944730":lamp);
        if(j<17)for(let k of [-1,1]){
          let strut=k*d*Math.abs((j%6)/3-1);
          put(strut,j+.5,v*d,1.47,1.18,.81,"#d97f33");
          put(u*d,j+.5,strut,.82,1.18,1.47,"#d97f33");
        }
      }
      if([8,15,34].includes(j)){
        put(0,j,0,2*d+4,1,2*d+4,ink);
        put(0,j+.69,0,2*d+4.1,.42,2*d+4.1,lamp);
      }
    }
    put(0,40,0,.49,5,.49,white);
    put(0,43,0,1,1,1,lamp);
  }else if(w===3){
    put(0,1,0,13,7,13,"#687783");
    for(let i=0;i<5;i++)put(0,6+i*3,0,7-i*.59,3.01,7-i*.59,i%2?"#f04435":white);
    put(0,20,0,7,1,7,ink);
    put(0,22,0,4,3.1,4,lamp);
    for(let i of [-2,2])for(let j of [-2,2])put(i,22,j,.33,3.3,.33,ink);
    for(let i=0;i<4;i++)put(0,24+i,0,7-1.6*i,1,7-1.6*i,"#bb2435");
    put(0,29,0,.36,5,.36,ink);
    put(2,30,0,4,.98,.17,"#ffcc32");
  }else if(w===1){
    for(let i=0;i<22;i++){
      const a=24-i*.82;
      put(0,i*1.43-1,0,a,1.44,a,i>=20?"#ff4b11":i%3?"#391e34":"#693144");
      for(let d of [-1,1]){
        put(Math.sin(i*.47)*2,i*1.43-1,d*a/2,1.65,1.49,.89,i%3?"#ff4924":lamp);
        put(d*a/2,i*1.43-1,Math.cos(i*.47)*2,.9,1.49,1.93,"#ff641c");
      }
    }
    for(let i=0;i<8;i++)put(Math.sin(i)*2,31+i*1.76,Math.cos(i)*2,1,1.3,1,i%2?lamp:"#ff6922");
  }else{
    for(let j=0;j<10;j++)put(0,1-j,0,17-j*1.55,1.01,17-j*1.55,j?"#4d366f":"#47e3ed");
    put(0,13,0,6,16,6,white);
    put(0,15,0,6.3,3,6.3,"#22578a");
    put(0,17,0,6.4,.57,6.4,"#51ffff");
    for(let j=0;j<6;j++){
      put(0,21+j,0,6-j,1.04,6-j,"#ff455c");
      for(let d of [-1,1])put(d*(6-.5*j),4+j,0,2,1.06,2,"#f03357");
    }
    put(0,4,0,4,2,4,ink);
    put(0,2,0,3,2,3,lamp);
  }
}

