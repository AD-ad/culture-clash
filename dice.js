// Cache short rigid-body tracks. Relabel local cube axes before frame zero.
const dieAxes12=[[0,1,0],[1,0,0],[0,0,1],[0,0,-1],[-1,0,0],[0,-1,0]],tracks12=[];
function dieMotion12(T,die,value,seed){
 const C=window.CCDynamics, k=Math.abs(seed|0)%12;
 if(!tracks12[k]){
  const world=new C.World({gravity:new C.Vec3(0,-21,0)});
  world.defaultContactMaterial.restitution=.34;
  world.defaultContactMaterial.friction=.54;
  const ground=new C.Body({mass:0,shape:new C.Plane()});
  ground.quaternion.setFromEuler(-Math.PI/2,0,0);
  const cube=new C.Body({mass:1,shape:new C.Box(new C.Vec3(.67,.67,.67))});
  cube.position.set(0,1.9,0);cube.velocity.set(2.4,3.8,.2);
  cube.angularVelocity.set(7+k*.34,5,4+k%4);
  world.addBody(ground);world.addBody(cube);
  let frames=[];
  for(let i=0;i<300;i++){
   world.step(1/120);
   frames.push({q:new T.Quaternion().copy(cube.quaternion).normalize(),h:cube.position.y,x:cube.position.x});
  }
  tracks12[k]=frames;
 }
 const track=tracks12[k],end=track.at(-1),up=new T.Vector3(0,1,0);
 const top=dieAxes12.map(axis=>new T.Vector3(...axis)).sort((a,b)=>b.clone().applyQuaternion(end.q).y-a.clone().applyQuaternion(end.q).y)[0];
 const offset=new T.Quaternion().setFromUnitVectors(new T.Vector3(...dieAxes12[value-1]),top);
 const rest=new T.Quaternion().setFromUnitVectors(top.clone().applyQuaternion(end.q),up).multiply(end.q);
 let sounded=false;
 return (t,a,b)=>{
   const f=track[Math.min(299,Math.floor(t*210))], blend=Math.max(0,Math.min(1,(t-1.19)/.28));
   die.quaternion.copy(f.q).slerp(rest,blend).multiply(offset);
   die.position.lerpVectors(a,b,.12+.88*((1-blend)*Math.min(1,Math.max(0,f.x/(end.x||1)))+blend));
   const h=f.h*(1-blend)+.67*blend;
   die.position.y+=h+.035;
   if(!sounded&&f.h<1.09){sounded=true;beep(145)}
   return h;
 }
}
