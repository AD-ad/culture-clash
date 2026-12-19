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
function gearShape19(n,add){
 if(n<13||n>=40)return accessory19(n,add);
 const a=Math.floor((n-13)/9),slot=(n-13)%9,col=[6,8,5][a],light=a===1?8:4,dark=a===1?2:1;
 const P=(j,x,y,z,w,h,d,m=col,r=0)=>add(j,x,y,z,w,h,d,m,r);
 const sides=[-1,1];
 switch(slot){
 case 0: // helmet: shell comb / lunar horns / sun crest. Open face.
  P(1,0,12,0,13,1.6,11,dark);
  for(const s of sides){
   P(1,s*6.8,9,0,1.6,5,8,col);
   if(a===0){P(1,s*5,13,0,2.8,5.5,2.5,light,-s*.43);P(1,s*7,12,0,2,3.8,2,col,-s*.55)}
   if(a===1){P(1,s*6,14,-1,2.3,6,2.2,dark,-s*.43);P(1,s*7.8,16,-1,1.7,3.1,1.7,col,s*.6)}
   if(a===2)for(let f=0;f<3;f++)P(1,s*(3.6+f*2),13-f*.65,0,2.4,5-f,2.5,f===0?light:col,-s*(f+.6)*.28);
  }break;
 case 1: // torso: lamellae / asymmetric obsidian / broad breastplate.
  if(a===0)for(let i=0;i<4;i++)P(0,0,2.1+i*1.35,5.2,9-i*.6,1.75,1.65,i%2?light:col);
  if(a===1){P(0,-2.3,4,5.2,4.4,7,2,dark,.31);P(0,2.7,4.7,5.2,4,6,2.4,col,-.68)}
  if(a===2){P(0,0,4.7,5.3,10,6,2.2,col);P(0,0,4.7,6.6,4,4,1,light,.785)}
  for(const s of sides)P(0,s*5.7,6.1,1,3.9,a===2?3.5:2,5,a===1?dark:light,s*.25);
  break;
 case 2: // cape: scalloped / split / stepped ceremonial mantle.
  for(let i=0;i<5;i++){
   if(a===1&&i===2)continue;
   P(10,(i-2)*1.95,-4.5-(a===1?2:0),-.4,2.15,a===0?5.8-Math.abs(i-2)*.7:a===1?8.8:7.7-Math.abs(i-2)*.85,.9,a===1?dark:col,(i-2)*.075);
   P(10,(i-2)*1.95,-6.8-(a===1?2:0),-1,1.9,1,.6,light);
  }P(10,0,-1,-1.1,3.2,1.8,.8,light);break;
 case 3: // boots: flippers / high ankle / segmented gold greaves.
  for(const j of [8,9]){
   P(j,0,-1.5,.85,a===0?5.4:5,a===1?4.7:3.1,a===0?7.5:5.6,col);
   P(j,0,-2.95,1.2,a===0?5.8:5.2,.95,a===0?7.8:6.0,dark);
   if(a===0)for(const x of [-1.4,1.4])P(j,x,-2,4.2,1.7,1.6,2.6,light);
   if(a===1)P(j,0,-.2,2.8,3,3.9,1.4,light);
   if(a===2)for(let f=0;f<3;f++)P(j,0,-.3-f,3,4.3,.8,1,light);
  }break;
 case 4: // shield: ribbed shell / crescent / sunburst.
  if(a===0){P(4,0,-1.6,4.2,7.8,8,1.35,light);for(let i=-2;i<=2;i++)P(4,i*1.45,-1.2,5.05,.75,6.5-Math.abs(i),.6,col,i*.17)}
  if(a===1){for(let i=0;i<6;i++)P(4,-2+1.6*Math.cos(i*.63-1.6),-1.2+4*Math.sin(i*.63-1.6),4.4,2.3,3,1.6,dark,i*.38);P(4,0,-1.2,5,2,7,1,col,.24)}
  if(a===2){P(4,0,-1.55,4.25,7,7,1.4,col,.785);for(let i=0;i<8;i++){const t=i*Math.PI/4;P(4,3.9*Math.sin(t),-1.55+3.9*Math.cos(t),4.2,1.55,3.3,1.05,light,-t)}}
  break;
 case 5: // manta fins / moth / solar vanes.
  for(const s of sides)for(let i=0;i<4;i++){
   P(10,s*(4.8+i*1.8),i*.9,-.9, a===0?3.8:2.2,a===0?5.5-i*.45:a===1?8-i*.8:8-i*.95,1.1,i%2?light:col,-s*(a===0?.8:a===1?.37:.55));
  }break;
 case 6: // fork sceptre / crescent / sun disc.
  P(5,1,-1,3,.8,10,.8,dark);P(5,1,3.8,3,2,2,1.8,col,.785);
  for(const s of sides){
   if(a===0)P(5,1+s*1.6,5.3,3,1.3,3.4,1.2,light,-s*.4);
   if(a===1)P(5,1+s*.9,5.5,3,1.15,3.7,1.4,col,-s*.5);
  }
  if(a===2)for(let i=0;i<8;i++){const t=i*Math.PI/4;P(5,1+2*Math.sin(t),5+2*Math.cos(t),3,1.15,2,1,light,-t)}
  break;
 case 7: // coral tiara / pointed diadem / sun rays.
  P(1,0,13,0,13,1.1,10,dark);
  for(let i=-3;i<=3;i++){
   if(a===1&&i%2)continue;
   P(1,i*1.9,14.4,4.1,1.5,a===0?2.3+(3-Math.abs(i))*.51:a===1?1.8+(3-Math.abs(i))*.9:3.7-Math.abs(i)*.45,1.4,i%2?col:light,-i*.17);
  }break;
 case 8: // orbit: bubbles / shards / rays, actual meshes.
  for(let i=0;i<(a===1?8:12);i++){
   const t=i*Math.PI*2/(a===1?8:12);
   P(0,8.5*Math.cos(t),-5.3+(a===2?.35:0),7.5*Math.sin(t),a===0?1.9:1.15,a===0?1.8:a===1?2.8:3.3,a===0?1.9:1.25,i%2?col:light,a===0?.1:i*.58);
  }break;
 }
 return true;
}

function artStyle19(k){
 if(k<13)return styles[k];
 if(k>=40)return ["Sceau corbeau","Sceau du néant"][k-40];
 return ["Récif · nacre et corail","Crépuscule · obsidienne","Soleil · or et ivoire"][bonus11(k)];
}

// Independent standard accessories; geometry is attached to existing rig joints.
function accessory19(n,add){
 const P=(j,x,y,z,w,h,d,m=5,r=0)=>add(j,x,y,z,w,h,d,m,r);
 switch(n){
 case 0: P(4,0,-1.7,4.2,8,8.5,1.8,6);P(4,0,-1.7,5.3,4.5,4.5,.9,4,.785);P(4,0,-5.7,4.4,4,3,1.3,6,.785);break;
 case 1: P(10,4,3.8,-1.5,3.2,4.5,3,8,.785);P(10,4,3.8,-1.5,1.5,6.1,1.5,4,.4);break;
 case 2: P(5,1,-1,3.1,2.1,9,1.8,7);for(let s of [-1,1])P(5,1+s*1.35,4.9,3.1,2,4.4,2.3,5,-s*.3);break;
 case 3: P(1,0,13.2,0,12,2.3,8,5);for(let i=-2;i<=2;i++)P(1,i*2.35,15.2,1.7,1.7,2.2,1.6,4);P(1,0,13.5,4.4,2.5,2,.8,7);break;
 case 4: P(2,-.8,1.4,0,4.8,5,4,5);P(2,-.8,1.4,2.15,2.5,3.2,.7,8,.28);P(2,-.8,1.4,2.65,.6,3,.65,4,-.23);break;
 case 5: for(let i=0;i<18;i++){const a=i*Math.PI/9;P(1,8.5*Math.cos(a),17,8.5*Math.sin(a),1.85,1.3,1.85,i<8?5:2)}break;
 case 6: P(1,0,5.7,6.8,13.3,2.7,.8,2);P(1,-3.3,5.7,7.3,5.4,2.3,.75,6);P(1,3.3,5.7,7.3,5.4,2.3,.75,7);break;
 case 7: P(0,0,3.7,6.9,3.5,.8,1,5);P(0,0,.7,6.9,3.5,.8,1,5);P(0,0,2.2,6.9,2,2.7,.85,4,.785);break;
 case 8: for(let s of [-1,1])for(let i=0;i<3;i++){P(10,s*(6+i*2.1),i*1.35,-1,2.4,6.4,1.25,5,-s*.65);P(10,s*(6+i*2.1),i*1.35,-1.7,.8,4.9,.55,6,-s*.65)}break;
 case 9: P(10,7,3,0,4.2,4.2,4.2,4,.18);for(let s of [-1,1]){P(10,7+s*.9,3+s*.8,2.17,.65,.65,.22,2)}P(10,7,3,2.17,.65,.65,.22,2);break;
 case 10: for(let j of [8,9]){P(j,0,-.8,1,5.4,4.7,6.4,6);P(j,0,-3,1.1,5.7,1.4,6.6,2);P(j,0,-.7,4.15,3.8,1.1,.55,4)}break;
 case 11: for(let s of [-1,1]){P(10,s*2.9,-4.8,0,5.2,8.9,1.1,7,s*.12);P(10,s*2.9,-5,-.75,2.3,2.3,.55,2,.785)}break;
 case 12: P(0,5.8,1.1,2.1,4.1,3.5,3.1,5);P(0,5.8,3,2.1,2.7,1.05,2.2,4);P(0,5.8,1.6,3.75,2,1.1,.6,2);break;
 case 40: P(1,0,12,-4,4.4,2.8,2.8,2);for(let s of [-1,1])P(1,s*3.1,12,-4,4.2,1.5,2.2,2,s*.46);P(1,0,12.5,-2,1.2,1,2.3,5);break;
 case 41: P(0,0,5,6.7,4,4,1,8,.785);P(0,0,5,7.4,2.1,2.1,.6,2,.785);break;
 default:return false;
 }
 return true;
}
