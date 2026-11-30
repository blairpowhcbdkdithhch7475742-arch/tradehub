const fs = require("fs");
const path = require("path");
const dist = path.join(__dirname, "..", "dist");
if (!fs.existsSync(dist)) fs.mkdirSync(dist);
fs.writeFileSync(path.join(dist, "bundle.js"), "module.exports = require(\"../server.js\");\n");
fs.writeFileSync(path.join(dist, "manifest.json"), JSON.stringify({ builtAt: new Date().toISOString(), version: "2.4.1" }, null, 2));
