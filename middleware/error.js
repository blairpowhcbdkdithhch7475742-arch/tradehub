const fs = require("fs");
const path = require("path");

function errorHandler(err, req, res, next) {
  const line = `[${new Date().toISOString()}] ${err.stack || err.message}\n`;
  fs.appendFileSync(path.join(__dirname, "..", "logs", "error.log"), line);
  res.status(500).json({ error: "internal" });
}

module.exports = { errorHandler };
