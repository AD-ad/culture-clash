const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=__dirname;const ctx={console,window:{},matchMedia:()=>({matches:false}),performance,Math};ctx.globalThis=ctx;vm.createContext(ctx);
try{vm.runInContext(fs.readFileSync(dir+'/assets/three.js','utf8'),ctx)}catch(e){console.error('THREE',e.message);process.exit(1)}
console.log('three',Object.keys(ctx.window.THREE||{}).length);
let r=fs.readFileSync(dir+'/rules.cjs','utf8');r=r.slice(r.indexOf('function gearSlot19'),r.indexOf('function outfit'));
const src=r+'\nfunction family19(i){return Math.floor((i-13)/9);}\n'+fs.readFileSync(dir+'/models.js','utf8')+'\n'+fs.readFileSync(dir+'/champions.js','utf8');
vm.runInContext(src,ctx);
const data=vm.runInContext(`
const result=[];for(let i=0;i<20;i++)for(let f=-1;f<3;f++){
 const look=f<0?[]:[13+f*9,14+f*9,18+f*9,19+f*9];
 const scene=new V.Scene();const obj=figure(scene,{id:i,look});
 obj.rotation.y=-.12;obj.userData.tick(0,0,"");scene.updateMatrixWorld(true);
 const meshes=[];let triangles=0;
 obj.traverse(o=>{if(!o.isMesh)return;const g=o.geometry,ps=g.attributes.position,cs=g.attributes.color,idx=g.index.array;
 const pts=[],colors=[];for(let j=0;j<ps.count;j++){const v=new V.Vector3().fromBufferAttribute(ps,j).applyMatrix4(o.matrixWorld);pts.push([v.x,v.y,v.z]);colors.push([cs.getX(j),cs.getY(j),cs.getZ(j)])}
 if(pts.flat().some(v=>!Number.isFinite(v)))throw Error("Nonfinite mesh");
 triangles+=idx.length/3; if(f<0||i===0)meshes.push({pts,colors,idx:Array.from(idx)});
 });result.push({id:i,f,triangles,meshes});
}
const shapes=new Set();
for(let n=0;n<42;n++){
 const sc=new V.Scene(),obj=figure(sc,{id:0,look:[n]});
 let signature="";
 obj.traverse(o=>{if(o.isMesh)for(const attr of ["position","color"]){
 const a=o.geometry.attributes[attr].array;
 if(!a.every(Number.isFinite))throw Error("Invalid geometry "+n);
 signature+=a.join(",");
 }});
 if(shapes.has(signature))throw Error("Duplicate equipment "+n);
 shapes.add(signature);
}
console.log("42 equipment signatures validated");
result;`,ctx);
console.log('Model checks',data.length,'models',Math.min(...data.map(x=>x.triangles))+'-'+Math.max(...data.map(x=>x.triangles)),'triangles');
if(process.argv.includes('--export'))fs.writeFileSync('mesh-preview.json',JSON.stringify(data.filter(x=>x.meshes.length)));
