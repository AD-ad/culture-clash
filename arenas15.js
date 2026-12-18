const marks15=["●","▲","◆","✚"];
function hint15(g,d,id){
 const t=d.t,F=d.fx,p=d.ps[id],left=n=>(n-t%n).toFixed(1)+" s";
 switch(g){
 case 18:return (p.falls||0)+(p.falls===1?" impact · ":" impacts · ")+(t-p.last<.87?"En vol":"Espace • Saut");
 case 19:return "Peins les dalles · "+p.points+" à toi";
 case 20:return p.cargo?"Livre à droite →":"← Prends un colis";
 case 21:return (F.owner===id?"À TOI DE PASSER LA BOMBE":"Fuis la bombe")+" · "+left(6);
 case 22:return "Passe entre les fanions · "+p.points/15+(p.points===15?" porte":" portes");
 case 23:return "← → Déplace-toi · Maintiens le tir";
 case 24:return ["VERT • Cours →","ORANGE • Relâche !","ROUGE • Stop !"][light15(t)];
 case 25:return "Rejoins "+marks15[memo15(t,F.seed).ans]+" · "+left(4);
 }
}
function arena15(sc,g,cub,team,mesh,R){
 const n=g-18,ink=["#12edf2","#ff72c3","#ffc746","#ff4a66","#5fe8ff","#9862ff","#86ff53","#ffdc87"][n];
 const bg=["#180e3a","#321548","#245655","#201534","#8cb6db","#070921","#125353","#281449"][n];
 sc.background=new V.Color(bg);sc.fog=new V.Fog(bg,37,75);
 const box=(o,x,y,z,w,h,d,c)=>mesh(o,"box",[w,h,d],c,x,y,z);
 const lit=(geo,c)=>new V.Mesh(geo,new V.MeshBasicMaterial({color:c}));
 const ring=(o,r,s,c,y)=>{
  const t=lit(new V.RingGeometry(r-s,r,64),c);o.add(t);t.rotation.x=-Pi/2;t.position.y=y;return t
 };
 const plane=(x,z,w,d,c)=>cub(x,-.12,z,w,.23,d,c);
 const light=(x,z,w,d,c)=>cub(x,g===20&&w<3?.028:.01,z,w,.025,d,c);
 const anim=[];
 if(g!==18){
  cub(0,-.52,0,20.72,.8,12.72,"#12162e");
  for(const s of [-1,1]){
    cub(s*10.15,0,0,.18,.18,12.4,ink);cub(0,0,s*6.14,20.5,.16,.16,ink);
    for(let i=-9;i<=9;i+=3)cub(i,-.31,s*6.39,1.6,.24,.14,ink);
  }
  plane(0,0,20,12,["","#2b2652","#785444","#35294c","#d6eaf7","#0e1747","#954457","#2b2450"][n]);
 }
 if(g===18){
  mesh(sc,"cyl",[6.36,5.95,1,64],0x26245c,0,-.52);
  for(const radius of [2.05,3.8,5.94,6.18])ring(sc,radius,radius===3.8?.042:.13,radius===3.8?"#8b73fd":ink,.018);
  const hub=holder(sc);mesh(hub,"cyl",[1.08,1.39,1.34,12],0xf19536,0,.56);
  mesh(hub,"cyl",[.81,.81,.24,16],0xfff47d,0,1.32);
  for(const j of [-1,1]){
   box(hub,j*3.55,.39,0,5.1,.48,.5,"#fa314c");box(hub,j*3.55,.65,0,5,.06,.22,"#fff9aa");
   box(hub,j*5.96,.4,0,.66,.84,.83,"#ff8627");
  }
  anim.push(d=>hub.rotation.y=-rotor15(d.t))
 }
 if(g===19){
  const grid=new V.InstancedMesh(new V.PlaneGeometry(1.19,1.14).rotateX(-Pi/2),new V.MeshBasicMaterial(),160);
  const m=new V.Matrix4(),C=new V.Color();sc.add(grid);
  const prev=new Int8Array(160).fill(-2);
  for(let i=0;i<160;i++)grid.setMatrixAt(i,m.makeTranslation((i%16-7.5)*1.25,.016,(Math.floor(i/16)-4.5)*1.2));
  anim.push(d=>{let dirty=false;for(let i=0;i<160;i++){
   const j=d.fx.tiles[i];if(prev[i]===j)continue;prev[i]=j;dirty=true;
   grid.setColorAt(i,C.set(j<0?(i%2?"#40365a":"#493f66"):colors15[j]));
  }if(dirty)grid.instanceColor.needsUpdate=true})
 }
 if(g===20){
  for(let i=0;i<12;i++)light(0,i-5.5,20,.96,i%2?"#95553b":"#af6947");
  for(const j of [-1,1]){
   light(j*8.75,0,2.45,12,j<0?"#faaa34":"#36d894");
   for(let i=-4;i<=4;i+=2){
    cub(11*j,.52,i,1.36,1.22,1.4,"#9d5328");cub(11*j,1.16,i,.22,.07,1.38,"#ffde94")
   }
  }
  for(let i=0;i<3;i++){
   const x=-4+i*4;light(x,0,1.55,12,"#393044");
   for(const a of [-1,1])cub(x+.62*a,.042,0,.08,.08,12,"#b5ced1");
   const train=holder(sc,x,0,0);box(train,0,.58,0,1.46,1.04,1.7,"#ff233b");box(train,0,1.22,0,1.21,.38,.96,"#ff8752");
   for(const a of [-1,1])box(train,0,.5,a*.87,1.1,.23,.09,"#fff399");
   anim.push(d=>train.position.z=trolley15(d.t,i))
  }
  team.forEach(({obj},i)=>{
   const parcel=holder(obj,0,2.6,0);box(parcel,0,0,0,.8,.8,.8,"#ffb122");box(parcel,0,0,0,.21,.85,.85,"#fff1c8");
   anim.push(d=>parcel.visible=!!d.ps[i].cargo)
  })
 }
 if(g===21){
  for(let i=0;i<10;i++)for(let j=0;j<6;j++)light(-9+2*i,-5+2*j,1.97,1.97,(i+j)%2?"#47376c":"#302654");
  const beacon=holder(sc),a=ring(beacon,1.2,.22,"#ff3455",.08);
  const bomb=mesh(beacon,"sphere",[.57,14,9],0xec1635,0,3.1);box(beacon,0,3.7,0,.22,.62,.22,"#ffd566");
  anim.push(d=>{const p=d.ps[d.fx.owner];beacon.position.set(p.x,0,p.y);a.scale.setScalar(1+.1*Math.sin(d.t*16));bomb.material.emissive.setHex(d.t%6>4.5?0xff9400:0x9a0011)})
 }
 if(g===22){
  for(let j=0;j<8;j++)light(j*2.5-8.75,0,2.5,12,j%2?"#b5dce7":"#c5ecff");
  for(let j=0;j<3;j++){
   const gates=holder(sc);
   for(const a of [-1,1]){
    box(gates,a*2.08,.82,0,.145,1.8,.145,"#193154");
    box(gates,a*2.58,1.53,0,1.08,.66,.12,a<0?"#ef3654":"#005ce9")
   }
   box(gates,0,.065,0,4,.065,.19,"#18af74");
   anim.push(d=>{const s=slope15(d.t),i=Math.floor(s)+j-1;gates.visible=i>=0;gates.position.set(gate15(i),0,2.5+(s-i-.78)*10.9);if(Math.abs(gates.position.z)>6.6)gates.visible=false})
  }
  team.forEach(({obj},i)=>{
   for(let j of [-1,1])box(obj,j*.19,.11,0,.15,.15,1.85,colors15[i]);
   anim.push(d=>obj.rotation.z=d.ps[i].vx*.024)
  })
 }
 if(g===23){
  for(let i=-9;i<10;i++)light(i,0,.035,12,"#263362");
  for(let i=-5;i<6;i++)light(0,i,20,.035,"#263362");
  light(0,4.7,20,.15,"#5bc6ff");
  const rocks=new V.InstancedMesh(new V.DodecahedronGeometry(.63),new V.MeshLambertMaterial({flatShading:true}),20);
  const shots=new V.InstancedMesh(new V.BoxGeometry(.145,.2,.76),new V.MeshBasicMaterial(),40);
  rocks.frustumCulled=shots.frustumCulled=false;sc.add(rocks,shots);
  const a=new V.Object3D(),col=new V.Color();
  anim.push(d=>{
    for(const [obj,list] of [[rocks,d.fx.rocks],[shots,d.fx.shots]]){
     obj.count=list.length;
     list.forEach((v,i)=>{a.position.set(v.x,.6,v.y);a.rotation.set(v.h?d.t:0,v.h?i+d.t:0,0);a.updateMatrix();obj.setMatrixAt(i,a.matrix);
     obj.setColorAt(i,col.set(v.h?(v.h===3?"#ffcb35":"#c751fe"):colors15[v.j]))});
     obj.instanceMatrix.needsUpdate=true;if(obj.instanceColor)obj.instanceColor.needsUpdate=true;
    }
  })
 }
 if(g===24){
  team.forEach((v,j)=>{const y=(j-(team.length-1)/2)*10/team.length;light(0,y,20,10/team.length-.08,j%2?"#994060":"#ba5153");light(-9,y,.26,10/team.length-.15,colors15[j])});
  for(let j=0;j<20;j++)for(let i=0;i<2;i++)cub(8.7+i*.42,.044,j*.5-4.75,.42,.04,.5,(i+j)%2?"#fbffff":"#1c1835");
  const lights=[];
  for(const z of [-5.62,5.62])for(let i=0;i<3;i++)lights.push(mesh(sc,"cyl",[.41,.41,.19,12],0x333333,(i-1)*1.2,.12,z));
  anim.push(d=>lights.forEach((o,j)=>o.material.color.setHex(0x38344a)));
  // Each lamp needs its own material since the engine shares materials by color.
  lights.forEach(o=>o.material=o.material.clone());
  anim.push(d=>lights.forEach((o,j)=>o.material.emissive.setHex(light15(d.t)===j%3?[0x21ff52,0xff9500,0xff0022][j%3]:0)))
 }
 if(g===25){
  const marks=[];
  for(let i=0;i<4;i++){
   let x=i%2?5:-5,z=i>=2?3:-3;
   const pad=box(sc,x,-.1,z,9.78,.28,5.81,"#484189");pad.material=pad.material.clone();
   const label=badge11(sc,"",x,1.3,z,"white",4);
   marks.push({pad,label});
  }
  let prior=-1;
  anim.push(d=>{
    const v=memo15(d.t,d.fx.seed),phase=Math.floor(d.t/4),show=d.t%4<1.3||d.t%4>3.74;
    marks.forEach(({pad,label},i)=>{
     if(prior!==phase){
      const ctx=label.material.map.image.getContext("2d");ctx.clearRect(0,0,512,108);ctx.fillStyle="#13162f";ctx.font="bold 103px sans-serif";ctx.fillText(marks15[v.slots[i]],256,88);label.material.map.needsUpdate=true;
     }
     label.visible=show;label.scale.set(9,1.9,1);
     pad.material.color.set(show?colors15[v.slots[i]]:"#433571");
    });prior=phase
  })
 }
 return d=>{for(const update of anim)update(d)}
}
