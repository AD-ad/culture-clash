const fs = require("node:fs");
let body = ["race18.cjs","districts18.js","kart18.js","mechanics15.cjs","rules.cjs","arenas15.js", "atelier.js","models.js","art19.js","champions.js","scenery16.js","horizons17.js","stadium17.js", "orbital.js","theatre.js","world.js", "dice.js","client.js","sound.js", "extras.js","tour20.js"]
  .map((x) => fs.readFileSync(x, "utf8").split(/module\.exports\s*=/)[0].replace(/^const .*require\("\.\/mechanics15.cjs"\);$/gm,""))
  .join("\n;\n");
body+="\n;const culturalDuel=(()=>{"+fs.readFileSync("duel.cjs","utf8").replace("module.exports =","return")+"})();\n";
body+="\n;const arena14=(()=>{"+fs.readFileSync("live.cjs","utf8").replace(/^.*\n.*\n/,"").replace("module.exports =","return")+"})();\n";
fs.writeFileSync(
  "game.js",
  "'use strict';(()=>{window.standalone=location.protocol==='file:';\n" +
    body +
    "\nhome();if(code)enterRoom()})();",
);
