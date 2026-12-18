// Dégradés précalculés et tribunes animées en un seul lot.
function stage17(sc,g,team,B,lean){
 const hue=({1:"#fbc75a",3:"#a2ff53",7:"#ff557e",16:"#46ffce",17:"#ff7631",18:"#18f4ff",19:"#ff5eb9",20:"#ffad4c",21:"#ff505f",22:"#8dfbff",23:"#a592ff",24:"#60ff97",25:"#f2be66"})[g]||"#7fcfff";
 const eco=quality11==="Éco",R=diceSeed(421+g),active=g!==0&&g!==4;
 if(!active){
  const show=float17(sc,g===0?0:3);
  show.root.scale.setScalar(.85);
  return d=>{
    show.animate(d.t);
    const p=d.ps[0];
    if(!g){
     const a=TA*(p.prog+35)/250;
     show.root.position.set(Math.cos(a)*49,7+Math.sin(d.t),Math.sin(a)*49);
     show.root.rotation.y=-a-Pi/2
    }else show.root.position.set(-8,5+Math.sin(d.t),-p.prog-18);
  }
 }
 const crowd=batch();
 if(!eco&&[2,19,24].includes(g)){
  for(const s of [-1,1])for(let row=0;row<2;row++){
   const z=s*(g===18?8.6:8.1)+s*row*1.14,y=-1.24+row*.83;
   B.cub(0,y-.78,z,22,1.3,1.22,"#1d2242");B.cub(0,y-.16,z-s*.62,22,.14,.12,hue);
   for(let j=0;j<20;j++){
    const x=(j-9.5)*1.07,h=y+R()*.22;
    crowd.cub(x,h+.37,z,.69,.78,.62,colors15[Math.floor(R()*6)]);
    crowd.cub(x,h+.57,z+.31,.58,.35,.08,"#171629");
    for(const dir of [-1,1])crowd.cub(x+dir*.14,h+.61,z+.37,.09,.13,.04,"#fffbea",16)
   }
  }
 }
 const clock={value:0};
 if(!eco&&[2,19,24].includes(g)){
  const fans=crowd.mesh(sc,false);fans.material.dispose();
  fans.material=new V.MeshBasicMaterial({vertexColors:true});
  fans.material.onBeforeCompile=shader=>{
   shader.uniforms.u17=clock;
   shader.vertexShader="uniform float u17;\n"+shader.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;transformed.y+=max(0.,sin(u17*5.+floor(position.x+11.)*0.62+position.z*.24))*.42;")
  }
 }
 if(g===18){
  for(let i=0;i<48;i++){
   const a=TA*i/48,F=(r,o)=>[Math.sin(a+o)*r,.042,Math.cos(a+o)*r];
   B.face(F(5.42,-.01),F(5.42,.01),F(5.81,.01),F(5.81,-.01),i%4?"#95aeff":"#fff699");
  }
 }
 // Ombres de contact sans seconde passe d’éclairage.
 const shadows=new V.InstancedMesh(new V.CircleGeometry(1,14),new V.MeshBasicMaterial({color:0x100b37,opacity:.35,transparent:true,depthWrite:false}),team.length);
 shadows.frustumCulled=false;sc.add(shadows);
 const proxy=new V.Object3D();proxy.rotation.x=-Pi/2;
 const wash=new V.Mesh(new V.PlaneGeometry(20,12),new V.ShaderMaterial({
  uniforms:{u17:clock,accent:{value:new V.Color(hue)}},
  transparent:true,depthWrite:false,blending:V.AdditiveBlending,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;uniform float u17;uniform vec3 accent;
  void main(){vec2 p=abs(v*2.-1.);
   float e=${g===18?'length(p*vec2(1.6667,1.))':'max(p.x,p.y)'};
   if(e>1.) discard;
   float strip=fract(v.x*0.78+v.y*.24-u17*.19);
   float glint=max(0.,1.-abs(strip-.45)*10.);
   float f=.04+.19*smoothstep(.72,1.,e)+.08*glint;
   gl_FragColor=vec4(accent,f);}`
 }));
 wash.rotation.x=-Pi/2;wash.position.y=.054;
 if(!eco&&g>=18&&g!==19)sc.add(wash);else{wash.geometry.dispose();wash.material.dispose()}
 return d=>{
  clock.value=d.t;
  d.ps.forEach((p,i)=>{
    const r=d.t<p.out?0:Math.max(.35,.76-(p.air||0)*.18);
    proxy.position.set(p.x+.16,.065,p.y+.13);proxy.scale.set(r*1.25,r,1);proxy.updateMatrix();shadows.setMatrixAt(i,proxy.matrix)
  });shadows.instanceMatrix.needsUpdate=true
 }
}
function light17(stands,g){
 const p=stands.geometry.attributes.position,c=stands.geometry.attributes.color,n=stands.geometry.attributes.normal;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),y=p.getY(i);
  const a=(.76+.25*n.getY(i)+.14*n.getX(i)+.08*n.getZ(i))*(g>=18?(.93+.15*Math.sin(x*.31-z*.25)+.12*Math.min(1,y*.34)):1);
  c.setXYZ(i,c.getX(i)*a,c.getY(i)*a,c.getZ(i)*a)
 }
}
