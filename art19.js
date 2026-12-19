// Culture Clash XIX — painted Higgsfield horizons + native low-poly geometry.
// The image is a local WebP background, never a playable 3D model.
const skyMaps19=["orbite","caldeira","paris","corail"];
const skyTracks19=["sakura","canyon","station"];
const arenaTheme19=g=>g===1||g===2||g===7?"arena-sport":g>=16?"arena-festival":"arena-neon";
function skyArt19(e,dome,key){
 if(!key)return;
 dome.renderOrder=-2;dome.frustumCulled=false;
 const loader=new V.TextureLoader();
 loader.load("assets/art19-"+key+".webp",tex=>{
  if(e.signal.aborted){tex.dispose();return}
  tex.colorSpace=V.SRGBColorSpace;
  tex.anisotropy=1;
  const old=dome.material;
  const mat=new V.MeshBasicMaterial({map:tex,side:V.BackSide,depthWrite:false,fog:false,toneMapped:false});
  // The generated panoramic images are approximations, not true HDRI captures.
  // Feather both edges to prevent a hard seam, without duplicating landmarks.
  mat.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>",`
    #ifdef USE_MAP
    vec4 c19=texture2D(map,vMapUv);
    float seam19=1.0-smoothstep(0.0,0.055,min(vMapUv.x,1.0-vMapUv.x));
    vec4 edge19=texture2D(map,vec2(1.0-vMapUv.x,vMapUv.y));
    diffuseColor*=mix(c19,0.5*(c19+edge19),seam19);
    #endif
   `);
  };
  dome.material=mat;old.dispose();
 },undefined,()=>{}); // Keep the existing sky if fetch/decoding fails.
}
// Decorative silhouette mesh library. Multiple primitives are baked into
// a single BufferGeometry per theme, then instanced at the horizon.
function floatingProp19(key){
 const pieces=[];
 function part(geo,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z);
  const a=geo.index?geo.toNonIndexed():geo;pieces.push(...a.attributes.position.array);
  if(a!==geo)a.dispose();geo.dispose();
 }
 const box=(w,h,d,x=0,y=0,z=0,rz=0)=>part(new V.BoxGeometry(w,h,d),x,y,z,0,0,rz);
 if(key==="orbite"||key==="station"){ // satellite/holographic transporter
  box(.9,.6,.7);for(const s of [-1,1]){box(.8,.12,.15,s*.69,0,0);box(.78,.12,1.08,s*1.25,0,0)}box(.14,.66,.14,0,.5,0);
 }else if(key==="paris"||key==="arena-festival"){ // glowing lantern silhouette
  part(new V.CylinderGeometry(.63,.48,1.04,6));part(new V.CylinderGeometry(.68,.68,.13,6),0,.57);part(new V.CylinderGeometry(.54,.65,.14,6),0,-.56);box(.14,.34,.14,0,.82);
 }else if(key==="corail"){ // low-poly gliding seabird/manta
  box(.5,.2,1.05);for(const s of [-1,1])box(1.05,.11,.5,s*.66,.07,-.12,-s*.15);box(.15,.09,.63,0,0,-.66);
 }else if(key==="sakura"){ // a stepped petal sculpture
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5;part(new V.OctahedronGeometry(.4),Math.sin(a)*.35,0,Math.cos(a)*.35)}
 }else if(key==="canyon"||key==="arena-sport"){ // distant aerial festival balloon
  part(new V.IcosahedronGeometry(.66,0),0,.35);box(.3,.27,.3,0,-.45);box(.075,.5,.075,0,-.2,0);
 }else if(key==="caldeira"){ // irregular glowing volcanic shard
  part(new V.DodecahedronGeometry(.6,0),0,0,0,.42,.3,.2);part(new V.OctahedronGeometry(.27),0,.57,0);
 }else{ // neon marker only visible far outside the playing field
  part(new V.OctahedronGeometry(.72),0,.2);box(.8,.08,.8,0,-.32);
 }
 const mesh=new V.BufferGeometry();mesh.setAttribute("position",new V.Float32BufferAttribute(pieces,3));mesh.computeVertexNormals();return mesh;
}
function sceneryArt19(e,key,radius,baseY,spread){
 const eco=quality11==="Éco"||profile12==="Automatique";
 const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 const amount=eco?7:19;
 const palettes={
  orbite:[0xaca5ff,0xd3c2ff],caldeira:[0xff6026,0xffcf78],
  paris:[0xffce97,0xffedb5],corail:[0xfdf6d9,0x9dece1],
  sakura:[0xff97c1,0xffecdf],canyon:[0xffb977,0xffdc8c],station:[0x9fecff,0x957bff],
  "arena-neon":[0x7ef6ff,0xd99aff],"arena-sport":[0x8ddcf0,0xffe18a],"arena-festival":[0xffb0e1,0xffdc85]
 };
 let colors=palettes[key]||[0xffe9cb,0xe5faff];
 const long=key==="orbite"||key==="station";
 const geo=floatingProp19(key);
 const m=new V.InstancedMesh(geo,new V.MeshBasicMaterial({color:0xffffff,fog:false}),amount);
 m.name="art19-atmosphere-"+key;m.frustumCulled=false;e.scene3.add(m);
 const o=new V.Object3D(),c=new V.Color();
 for(let i=0;i<amount;i++)m.setColorAt(i,c.set(colors[i%2]));
 function update(t){
  t=reduced?0:t;
  for(let i=0;i<amount;i++){
   const a=i/amount*Math.PI*2+t*(long?.012:.006),s=.45+(i%4)*.16;
   const d=radius+(i%5)*2.7;
   o.position.set(Math.cos(a)*d,baseY+(i%5)*spread+.5*Math.sin(t*.6+i),Math.sin(a)*d);
   o.rotation.set(.24*Math.sin(i+t*.15),-a,t*.22+i);
   o.scale.set(s*(long?2:1),s*(key==="caldeira"?1.5:1),s);
   o.updateMatrix();m.setMatrixAt(i,o.matrix);
  }
  m.instanceMatrix.needsUpdate=true;
 }
 update(0);return update;
}
function arenaArt19(e,g){
 const key=arenaTheme19(g),sc=e.scene3;
 const dome=new V.Mesh(new V.SphereGeometry(118,28,16),new V.MeshBasicMaterial({side:V.BackSide,color:0x172b52,depthWrite:false,fog:false}));
 dome.visible=false;sc.add(dome);
 // The arena keeps its original background until the local image is loaded.
 skyArt19(e,dome,key);
 const original=dome.material;
 const extra=g===4?()=>{}:sceneryArt19(e,key,37,8,2.1);
 return t=>{dome.position.copy(e.cam.position);dome.visible=dome.material!==original;extra(t)};
}
// 27 alternate collection geometries. Existing rig joints / merged meshes retained.
