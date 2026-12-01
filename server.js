require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const fs = require("fs");
const { initDb } = require("./config/database");
const sessionRouter = require("./routes/sessions");
const ledgerRouter = require("./routes/ledger");
const chatRouter = require("./routes/chat");
const { requestLogger } = require("./middleware/logger");
const { errorHandler } = require("./middleware/error");

const app = express();
const PORT = process.env.PORT || 3000;
const db = initDb(process.env.DATABASE_URL || "REPLACE_DATABASE_URL");

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("combined"));
app.use(requestLogger);
app.use("/static", express.static(path.join(__dirname, "public")));
app.use("/dist", express.static(path.join(__dirname, "dist")));

app.use("/api/sessions", sessionRouter(db));
app.use("/api/ledger", ledgerRouter(db));
app.use("/api/chat", chatRouter(db));

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "tradehubx-core", uptime: process.uptime() });
});

app.use(errorHandler);

app.listen(PORT, () => {
  fs.appendFileSync(path.join(__dirname, "logs", "server.log"), `[${new Date().toISOString()}] server listening on ${PORT}\n`);
});

module.exports = app;
