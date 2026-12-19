const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),crypto=require("node:crypto");
const sandbox={console,matchMedia:()=>({matches:false}),window:{matchMedia:()=>({matches:false})},quality11:"Éco",profile12:"Automatique"};
vm.createContext(sandbox);
for(const f of ["assets/three.js","models.js","art19.js","champions.js"])vm.runInContext(fs.readFileSync(f,"utf8"),sandbox,{filename:f});
const root=new sandbox.window.THREE.Group();
sandbox.root=root;sandbox.assert=assert;sandbox.crypto=crypto;
vm.runInContext(`
const heads=new Set(),sizes=[];
function measure(id,look){
 const o=figure(root,{id,look,lod17:true});o.userData.tick(.65,1,"wave",.2);o.updateMatrixWorld(true);
 let triangles=0,parts=0;
 const hash=crypto.createHash("sha256");
 o.traverse(m=>{if(!m.isMesh)return;parts++;const g=m.geometry;
  assert(g.index.count%3===0);triangles+=g.index.count/3;
  for(const x of g.attributes.position.array)assert(Number.isFinite(x));
  for(const i of g.index.array)assert(i<g.attributes.position.count);
  hash.update(g.attributes.position.array.toString());
 });
 assert(parts===11);assert(triangles<18000);
 root.remove(o);o.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});
 return [hash.digest("hex"),triangles];
}
for(let id=0;id<20;id++){const [h,n]=measure(id,[]);heads.add(h);sizes.push(n)}
assert.equal(heads.size,20);
const variations=new Set();
for(let k=0;k<42;k++){const [h,n]=measure(0,[k]);variations.add(h);sizes.push(n)}
assert.equal(variations.size,42);
console.log("20 héros et 42 équipements: géométries distinctes, indices et positions valides. Triangles LOD:",Math.min(...sizes),Math.max(...sizes));
for(const key of [...skyMaps19,...skyTracks19,"arena-neon","arena-sport","arena-festival"]){
 const geo=floatingProp19(key);assert(geo.attributes.position.count>0);
 assert(Array.from(geo.attributes.position.array).every(Number.isFinite));geo.dispose();
}
const e={scene3:root},art=sceneryArt19(e,"orbite",95,14,4);
art(2);const mesh=root.children[0];assert(mesh.isInstancedMesh);assert.equal(mesh.count,7);assert(Array.from(mesh.instanceMatrix.array).every(Number.isFinite));
console.log("Décor instancié Éco: 7 instances, une géométrie.");
`,sandbox);
