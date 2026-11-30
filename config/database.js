const fs = require("fs");
const path = require("path");

function initDb(url) {
  const archivePath = path.join(__dirname, "..", "database_archive.json");
  let archive = {};
  try {
    archive = JSON.parse(fs.readFileSync(archivePath, "utf8"));
  } catch (e) {
    archive = {};
  }
  return {
    url: url || "REPLACE_DATABASE_URL",
    archive,
    get(path) {
      const parts = path.split("/").filter(Boolean);
      let cur = this.archive;
      for (const p of parts) {
        if (cur == null || typeof cur !== "object") return null;
        cur = cur[p];
      }
      return cur;
    },
    set(path, value) {
      const parts = path.split("/").filter(Boolean);
      let cur = this.archive;
      for (let i = 0; i < parts.length - 1; i++) {
        const p = parts[i];
        if (typeof cur[p] !== "object" || cur[p] === null) cur[p] = {};
        cur = cur[p];
      }
      cur[parts[parts.length - 1]] = value;
      return value;
    }
  };
}

module.exports = { initDb };
