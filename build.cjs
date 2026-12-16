const fs = require("node:fs");
let body = ["rules.cjs", "models.js", "world.js", "dice.js","client.js","sound.js", "extras.js"]
  .map((x) => fs.readFileSync(x, "utf8").split(/module\.exports\s*=/)[0])
  .join("\n;\n");
fs.writeFileSync(
  "game.js",
  "'use strict';(()=>{window.standalone=location.protocol==='file:';\n" +
    body +
    "\nhome();if(code)enterRoom()})();",
);
