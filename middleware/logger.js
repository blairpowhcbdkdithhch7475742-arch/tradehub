const fs = require("fs");
const path = require("path");

function requestLogger(req, res, next) {
  const line = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${req.ip}\n`;
  fs.appendFileSync(path.join(__dirname, "..", "logs", "access.log"), line);
  next();
}

module.exports = { requestLogger };
