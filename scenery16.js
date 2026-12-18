// Les quatre sculptures Higgsfield sont instanciées hors du parcours.
function landscape16(sc,w,points,arena=false,g=0){
 const R=diceSeed(743+w+g),acc=["#82efff","#ff651c","#ffd484","#7affce"][w],
 ink=["#926aff","#421731","#204a61","#ff507e"][w];
 const palette=[ink,"#211639","#0d0e25",acc,"#fff5cf","#ffbc49","#4cdfff"];
 const shapes=bestiary16.pieces[20+w].slice();
 if(w===2){
  for(let n=0;n<12;n++){
    const a=TA*n/12;
    shapes.push([1,4.35*Math.sin(a),12.8,4.35*Math.cos(a),1.2,1.2,1.2,3,0,0]);
  }
  shapes.push([1,0,15,0,9,1,9,5,0,3]);
 }
 const geometry=sculpt16(shapes,palette),statues=new V.InstancedMesh(geometry,new V.MeshLambertMaterial({vertexColors:true,emissive:ink,emissiveIntensity:.13}),points.length);
 const temp=new V.Object3D();
 points.forEach(([x,y,z,k,a],i)=>{
  temp.position.set(x,y,z);temp.rotation.y=a;temp.scale.setScalar(k);temp.updateMatrix();statues.setMatrixAt(i,temp.matrix)
 });
 sc.add(statues);
 const particles=[],N=quality11==="Éco"?48:arena?220:630;
 for(let i=0;i<N;i++){
  const x=(R()-.5)*(arena?46:110),z=(R()-.5)*(arena?32:84);
  if(arena&&Math.abs(x)<11&&Math.abs(z)<7)continue;
  particles.push(x,R()*(arena?6:11)-(arena?3:0),z);
 }
 const dust=new V.BufferGeometry();dust.setAttribute('position',new V.Float32BufferAttribute(particles,3));
 const motes=new V.Points(dust,new V.PointsMaterial({color:acc,size:arena?.115:.095,transparent:true,opacity:.76,depthWrite:false,blending:V.AdditiveBlending}));
 sc.add(motes);
 return t=>{
  motes.position.y=Math.sin(t*.74)*1.25;motes.position.x=Math.sin(t*.47);
  motes.material.opacity=.68+.21*Math.cos(t*2.7);
  if(!w)statues.position.y=.38*Math.sin(t*1.65);
 }
}
function accents16(sc,g,cub){
 const w=({18:0,19:2,20:2,21:1,22:3,23:0,24:3,25:0,16:0,17:1,1:2,3:0,7:1})[g]??3;
 const x=g===18?9.5:12.6,points=[];
 for(const sign of [-1,1]){
  for(let n=-1;n<=1;n++){
   const k=(n===0?.30:.20)*(w===2?.86:1);
   points.push([sign*x,-1.7,n*6,k,-sign*.42]);
   cub(sign*x,-2.36,n*6,3.8,1.3,3.8,"#242343");
   for(const j of [-1,1]){
    cub(sign*x+j*1.76,-1.47,n*6,.25,.5,3.8,"#374272");
    cub(sign*x,-1.47,n*6+j*1.76,3.8,.5,.25,"#374272");
   }
   cub(sign*x,-1.71,n*6,3.8,.14,3.8,["#37eafa","#ff6036","#ffe29b","#73ffd9"][w]);
  }
 }
 if(g>=18&&g!==18){
  for(const s of [-1,1])for(let n=-4;n<=4;n++){
    cub(n*2.26,.008,s*5.87,1.95,.016,.06,"#fff4d8");
    cub(n*2.26,.012,s*5.77,.07,.02,.22,"#fff4d8")
  }
 }
 const rim=new V.DirectionalLight([0x96baff,0xff7155,0xffb3df,0x6fffdb][w],1.26);
 rim.position.set(-4,3,-7);sc.add(rim);
 return landscape16(sc,w,points,true,g);
}
