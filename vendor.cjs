// npm i --no-save fastnoise-lite@1.1.1 cannon-es@0.20.0 esbuild@0.28.2
const fs=require("fs"), build=require("esbuild").buildSync;
for(const [file,code,license] of [
 ["noise","import F from 'fastnoise-lite';window.FastNoiseLite=F",fs.readFileSync(require.resolve("fastnoise-lite"),"utf8").split("\n").slice(0,22).join("\n")],
 ["physics","import {World,Body,Box,Plane,Vec3} from 'cannon-es'; window.CCDynamics={World,Body,Box,Plane,Vec3}",fs.readFileSync(require("path").resolve(require.resolve("cannon-es"),"../../LICENSE"),"utf8")]
])build({stdin:{contents:code,resolveDir:process.cwd()},bundle:true,nodePaths:module.paths.concat(require("module").globalPaths),minify:true,banner:{js:"/*!\n"+license.replaceAll("*/","* /")+"\n*/"},outfile:"assets/"+file+".js"});
