global.window=global;global.beep=()=>{};
require('./assets/three.js');require('./assets/physics.js');
require('vm').runInThisContext(require('fs').readFileSync('dice.js','utf8'));
for(let i=0;i<12;i++)for(let v=1;v<=6;v++){
const die=new THREE.Object3D(),run=dieMotion12(THREE,die,v,i);
for(let f=0;f<=96;f++) run(f/60,new THREE.Vector3(),new THREE.Vector3(1,2,3));
require('assert')(new THREE.Vector3(...dieAxes12[v-1]).applyQuaternion(die.quaternion).y>.999);
}
console.log("72 lancers validés");
