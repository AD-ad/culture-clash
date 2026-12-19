function raceMenu18(){
 return '<section class="cup18"><div><strong>Grand Prix</strong><select id="drivers18" aria-label="Pilotes humains"><option value="1">Solo + 3 IA</option><option value="2">2 joueurs + 2 IA</option><option value="3">3 joueurs + 1 IA</option></select></div><div>'+tracks18.map((n,j)=>'<button onclick="demo14(0,'+j+',+document.getElementById(\'drivers18\').value)"><svg viewBox="-58 -55 116 110"><polygon points="'+tracksData18[j].filter((_,i)=>!(i%5)).map(p=>p.x+','+p.z).join(' ')+'"/></svg>'+n+"</button>").join("")+'</div></section>'
}
function hud18(d,r,id){
 const el=$(".realtime");
 if(!el||d.t>0&&el.nextHUD>performance.now())return;el.nextHUD=performance.now()+70;
 const p=d.ps[Math.max(id,0)],k=r.track;
 if(!$("#panel18")){
  el.classList.add("race18");
  el.insertAdjacentHTML("beforeend",'<div id="panel18"><div id="place18"></div><div id="power18"></div><svg id="mini18" viewBox="-60 -54 120 108"><polygon points="'+tracksData18[k].filter((_,i)=>!(i%5)).map(p=>p.x+','+p.z).join(' ')+'"/>'+d.ps.map((_,j)=>'<circle fill="'+colors15[j]+'" r="'+(j===id?5:3.5)+'"/>').join("")+'</svg></div>')
 }
 $("#place18").textContent=(1+d.ps.filter(u=>u.points>p.points).length)+" / "+d.ps.length;
 $("#power18").textContent=p.finish?"Arrivée":powers18[p.power]||"Sans objet";
 const btn=$(".thumbs>button");if(btn)btn.textContent=powers18[p.power]||"Objet";
 $("#mini18").querySelectorAll('circle').forEach((el,j)=>{const a=tracksData18[k][Math.floor(d.ps[j].prog*2)%500];el.setAttribute('cx',a.x);el.setAttribute('cy',a.z)})
}
function kart18(e,r,focus,get,lean){
 const {scene3:sc,cam,loop,mesh}=e,k=r.track||0,R=diceSeed(480+k),B=batch(),box=B.cub;
 const path=(p,x=0,h=0)=>lane18(k,p,x,h),shared=mode==="local"&&r.ids.filter(i=>!s.ps[i].bot).length>1;
 const sky=["#ffbfa2","#ffd792","#393b89"][k],ice=["#fa628f","#ff982d","#1cf7ff"][k];
 sc.background=new V.Color(sky);sc.fog=new V.Fog(sky,shared?155:31,shared?310:116);
 cam.far=350;cam.fov=shared?52:63;cam.updateProjectionMatrix();
 const dome=new V.Mesh(new V.SphereGeometry(195,28,18),new V.ShaderMaterial({
  uniforms:{top:{value:new V.Color(["#4365cc","#098be9","#050329"][k])},bottom:{value:new V.Color(sky)}},
  side:V.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;uniform vec3 top,bottom;void main(){float h=smoothstep(-.04,.52,normalize(v).y);gl_FragColor=vec4(mix(bottom,top,h),1.);
  #include <colorspace_fragment>
  }`
 }));sc.add(dome);
 skyArt19(e,dome,skyTracks19[k]);
 const art19=sceneryArt19(e,skyTracks19[k],93,10,3.1);
 const sun=mesh(sc,"sphere",[13,24,16],0xffffff,-52,25,78);
 sun.material=new V.MeshBasicMaterial({color:k===2?0xb07aff:0xfff3bc,fog:false});
 if(k===2){
  const ring=new V.Mesh(new V.RingGeometry(15,21,48),new V.MeshBasicMaterial({color:0xff9ed5,side:V.DoubleSide,fog:false}));ring.rotation.x=1.35;sun.add(ring)
 }
 const shade=["#421f38","#623042","#191036"][k],marks=["#ff355e","#ff842a","#1ab8ff"][k];
 for(let i=0;i<250;i++){
  function band(a,b,col,h=0){B.face(path(i,a,h),path(i,b,h),path(i+1,b,h),path(i+1,a,h),col)}
  band(-5.4,5.4,i%10<5?shade:["#49233e","#6e3540","#221549"][k]);
  for(const s of [-1,1]){
   const x=s*5.25;
   band(x-.62,x+.62,i%4<2?marks:"#ffdc8d",.03);
   band(s*4.44-.06,s*4.44+.06,"#fff5ba",.03);
   const v=s*5.77;
   B.face(path(i,v,-1),path(i+1,v,-1),path(i+1,v,.7),path(i,v,.7),i%4<2?ice:"#231b48");
   band(v-.2,v+.2,ice,.7);
   if(i%9===0){const [x,y,z]=path(i,s*6.28);box(x,y+.9,z,.32,2.1,.32,"#241f4a");box(x,y+2,z,.49,.59,.49,"#fffaa2")}
  }
  if(i%5<2)band(-.07,.07,"#fff1c4",.032);
  if(i%50>=25&&i%50<29){
   const mid=[2.4,-2.4,0,2.4,-2.4][Math.floor(i/50)];
   band(mid-1.15,mid+1.15,"#10e4b7",.06);
   for(const u of [-1,1])B.face(path(i,mid+u,.09),path(i+.55,mid,.09),path(i+.94,mid,.09),path(i+.37,mid+u,.09),"#fffdb3")
  }
  if(i%50===39){
   const f=feature18(k,Math.floor(i/50));
   if(k===0){
    for(let n=0;n<3;n++)B.face(path(i-3+n,f-1.6,.06+n*.17),path(i-3+n,f+1.6,.06+n*.17),path(i-2+n,f+1.6,.22+n*.17),path(i-2+n,f-1.6,.22+n*.17),n===1?"#ff347e":"#fff7b4")
   }else if(k===1){
    const [x,y,z]=path(i+1,f);
    box(x,y+.67,z,1.97,1.39,1.8,"#782b20");box(x,y+1.51,z,1.38,.58,1.2,"#f35c25");box(x,y+.69,z,2.1,.22,1.92,"#ffca44")
   }else{
    for(let m=0;m<3;m++){
      const u=i+m*2;
      for(let j=0;j<12;j++){
       const a=j*Pi/12,b=(j+1)*Pi/12;
       B.face(path(u,2.15*Math.cos(a),3.7*Math.sin(a)),path(u,2.15*Math.cos(b),3.7*Math.sin(b)),path(u,2.39*Math.cos(b),4*Math.sin(b)),path(u,2.39*Math.cos(a),4*Math.sin(a)),m===1?"#ff53eb":"#38fdff")
      }
    }
   }
  }
  if(i<2)for(let q=-5;q<5;q++)band(q,q+1,(i+q)%2?"#fff":"#121225",.07)
 }
 const road=B.mesh(sc,false);road.material.side=V.DoubleSide;
 raceAtlas(sc,path,k);const trackBase=batch(),cub=trackBase.cub;
 cub(0,-6,0,205,1,205,["#4685ae","#b95a31","#141539"][k]);
 for(let i=0;i<72;i++){
   const a=TA*i/72,x=Math.cos(a)*76,z=Math.sin(a)*76,h=5+R()*28;
   for(let j=0;j<3;j++){
    cub(x,h*(j+.5)/3-6,z,13-2.8*j,h/3+.1,12-2*j,[["#504477","#986496","#f7c1d3"],["#8b3833","#cc643e","#ffad5c"],["#191344","#322463","#7e53cc"]][k][j]);
    if(k===2)cub(x,h*(j+1)/3-6,z,13.3-2.8*j,.45,12.2-2*j,"#43faff")
   }
 }
 const props=[];
 for(let i=0;i<250;i+=3){
  for(const s of [-1,1]){
   let [x,y,z]=path(i,s*(9+R()*7));if(tracksData18[k].some((v,j)=>j%5===0&&(v.x-x)**2+(v.z-z)**2<53))continue;
   const h=3+R()*4;
   if(i%18===0){props.push([x,y-1,z,.64+R()*.65,R()*2]);cub(x,y-4,z,6,6,6,k===0?"#38715a":k===1?"#c96639":"#252747");continue}
   if(k===0){
    cub(x,y-2,z,7,3,7,"#428267");cub(x,y+h*.32,z,.86,h,.86,"#60334a");
    for(let n=0;n<3;n++)cub(x+n*.58-1,y+h*.71+n*.85,z,5-n,1.9,5-n,["#dc4880","#ff8db1","#ffccda"][n])
   }else if(k===1){
    for(let n=0;n<4;n++)cub(x,y-3+h*n*.35,z,6-.82*n,h*.43,5-.56*n,["#ae4633","#f8813f","#d96339","#ffb469"][n])
   }else{
    cub(x,y-2,z,3,h+6,3,"#242153");for(let j=0;j<3;j++)cub(x,y+h*.38-j*.66,z,3.04,.22,3.04,j===0?ice:"#8845c7")
   }
  }
 }
 const land=trackBase.mesh(sc,false);
 if(lean)for(const model of [land,road]){model.material.dispose();light17(model,0);model.material=new V.MeshBasicMaterial({vertexColors:true,side:V.DoubleSide})}
 decorate18(sc,15+k,props);
 const gate=holder(sc);gate.position.set(...path(0));gate.lookAt(...path(1));gate.rotation.x=0;gate.rotation.z=0;
 for(let j of [-1,1])mesh(gate,"box",[.6,6,.6],ice,j*5.5,2.85,0);
 mesh(gate,"box",[11.5,.36,.64],0xffca71,0,5.87,0);const arch=badge11(gate,"✦  ATLAS  ✦",0,5.58,-.35,"#fffcc4",6.4);
 const crates=[];
 for(let i=0;i<5;i++)for(const sx of boxes18(k,i)){
  const p=holder(sc);p.position.set(...path(i*50+12,sx,1.1));
  const crate=mesh(p,"box",[1.31,1.31,1.31],0xffac20);crate.material.emissive.setHex(0x9b4800);crate.rotation.z=.29;
  const label=badge11(p,"?",0,1.32,0,"#ffdf31",2.4);label.material.depthTest=true;crates.push([p,crate,p.position.y,i])
 }
 const team=r.ids.map((id,j)=>{
  const o=holder(sc),pilot=figure(o,{...s.ps[id],lod17:lean}),color=colors15[j],car=batch();
  pilot.scale.setScalar(.61);pilot.position.y=.56;
  car.cub(0,.52,0,1.7,.54,2.62,color);car.cub(0,.84,1,1.56,.36,.83,color);
  car.cub(0,.5,-1.34,1.9,.26,.25,"#15152b");car.cub(0,1.24,-1.31,2.16,.16,.48,color);
  for(const side of [-1,1]){
   car.cub(side*.62,.98,-1.32,.12,.58,.16,"#202139");
   car.cub(side*.57,.76,-1.35,.42,.18,.13,"#ff253e");
   car.cub(side*.59,.7,1.37,.35,.17,.1,"#ffffbd");
   for(const z of [-.9,.83])mesh(o,"cyl",[.46,.46,.39,10],0x15132a,side*.88,.46,z).rotation.z=Pi/2
  }
  car.cub(0,.63,-1.47,.85,.39,.18,"#16162a");
  for(let j of [-1,1])car.cub(j*.93,.64,0,.24,.31,1.14,"#18172a");
  car.mesh(o,false);
  pilot.userData.tick(0);
  // Carrosserie et pilote sont rigides en course. Une seule soumission par kart.
  if(lean)fuse18(o);
  atlasIdentify(o,o,j,r,true);
  const marker=new V.Mesh(new V.CircleGeometry(1,14),new V.MeshBasicMaterial({color:shared?color:0x15122b,transparent:true,opacity:shared?.93:.42,depthWrite:false,side:V.DoubleSide}));
  marker.rotation.x=-Pi/2;marker.position.y=.12;marker.scale.set(shared?2.45:1.28,shared?2.45:1.7,1);o.add(marker);

  const jet=mesh(o,"cone",[.27,1.2,8],0x4effff,0,.61,-1.97);jet.rotation.x=-Pi/2;jet.material.emissive.setHex(0x16b9ff);
  const shield=new V.Mesh(new V.SphereGeometry(1.77,12,10),new V.MeshBasicMaterial({color:0x55ffff,wireframe:true,transparent:true,opacity:.38}));shield.position.y=1.18;o.add(shield);
  const tag=shared||j!==focus?badge11(o,s.ps[id].n,0,2.92,0,color,shared?10:2.48):null;
  return {o,jet,shield,pilot,tag}
 });
 const traps=new V.InstancedMesh(new V.OctahedronGeometry(.78),new V.MeshBasicMaterial({color:0xff245c}),48);sc.add(traps);traps.frustumCulled=false;
 const proxy=new V.Object3D(),target=new V.Vector3();
 let side=0,lastPower,lastSpin,lastBoost;
 loop((now,dt)=>{
  const d=get();if(!d)return;
  const p=d.ps[focus];arch.visible=!shared&&p.prog%250>207;
  if(p.power&&!lastPower)beep(836);
  if(p.spin>d.t&&lastSpin!==p.spin)beep(113);
  if(p.boost>d.t&&lastBoost!==p.boost)beep(541);
  lastPower=p.power;lastSpin=p.spin;lastBoost=p.boost;
  d.ps.forEach((v,i)=>{
   const {o,jet,shield,pilot,tag}=team[i],z=v.prog;
   o.position.set(...path(z,v.side,v.air));o.lookAt(...path(z+1,v.side,v.air));o.rotateY((v.drift?-.027*v.vx:0)+(v.spin>d.t?(v.spin-d.t)*TA/.64:0)-v.vx*.028);
   if(v.air>.1)o.rotateX(-.14*Math.sin((d.t-v.fly)*8));
   if(!lean){pilot.rotation.z=-v.vx*.017;pilot.userData.tick(d.t,0,v.finish?"victory":v.spin>d.t?"hit":"",.24)}
   jet.visible=v.boost>d.t||v.drift>.42;shield.visible=v.shield>d.t;const gap=((v.prog-p.prog+1125)%250)-125;
   o.visible=(!v.finish||i===focus)&&(shared||gap>=-1.42||gap< -15);
   if(tag&&!shared){tag.visible=gap>-.62&&gap<48;tag.scale.setScalar(1);const width=Math.max(1.7,Math.min(4.5,1.9+gap*.08));tag.scale.set(width,width*.211,1)}
  });
  crates.forEach(([o,b,y,j])=>{o.position.y=y+.22*Math.sin(d.t*4+j);b.rotation.y=d.t*2;o.visible=shared||((j*50+12-p.prog+1000)%250<242&&p.box!==Math.floor(p.prog/250)*5+j)});
  let count=0;
  for(const m of d.fx.mines){proxy.position.set(...path(m.p,m.x,.61));proxy.rotation.y=d.t*3;proxy.updateMatrix();traps.setMatrixAt(count++,proxy.matrix)}
  for(const m of d.fx.waves){const a=d.ps[m.from],b=d.ps[m.to],q=(m.end-d.t)/.7;proxy.position.set(...path(a.prog*q+b.prog*(1-q),a.side*q+b.side*(1-q),1));proxy.updateMatrix();traps.setMatrixAt(count++,proxy.matrix)}
  traps.count=count;traps.instanceMatrix.needsUpdate=true;
  if(shared){cam.far=Math.max(350,165/cam.aspect+90);cam.updateProjectionMatrix();sc.fog.far=cam.far+30;sc.fog.near=cam.far-70;cam.position.set(0,Math.max(121,132/cam.aspect),20);cam.lookAt(0,0,0)}
  else{
   side+=(p.side-side)*(1-Math.exp(-dt*12));
   const a=path(p.prog,side*.72),b=path(p.prog+3,side*.72),extra=Math.max(0,1-cam.aspect);
   target.set(...path(p.prog+5,side*.42,1.05));
   cam.position.set(a[0]-(b[0]-a[0])*2.28,a[1]+4.16+extra*3+p.air*.38,a[2]-(b[2]-a[2])*2.28);
   cam.lookAt(target)
  }
  dome.position.copy(cam.position);art19(d.t)
 })
}
function fuse18(o){
 o.updateMatrixWorld(true);
 const vertices=[],rgb=[],idx=[],v=new V.Vector3();
 o.traverse(m=>{
  if(!m.geometry)return;
  const g=m.geometry,{position:p,color:c}=g.attributes,n=vertices.length/3,ink=m.material.color;
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);
   vertices.push(v.x,v.y,v.z);
   if(c)rgb.push(c.getX(i),c.getY(i),c.getZ(i));else rgb.push(ink.r,ink.g,ink.b)
  }
  if(g.index)for(const x of g.index.array)idx.push(x+n);else for(let i=0;i<p.count;i++)idx.push(i+n)
 });
 o.clear();
 const geo=new V.BufferGeometry();
 geo.setAttribute("position",new V.Float32BufferAttribute(vertices,3));
 geo.setAttribute("color",new V.Float32BufferAttribute(rgb,3));geo.setIndex(idx);geo.computeVertexNormals();
 o.add(new V.Mesh(geo,new V.MeshLambertMaterial({vertexColors:true})))
}
