const express = require("express");

module.exports = function(db) {
  const router = express.Router();

  router.post("/message", (req, res) => {
    const { visitorId, text } = req.body || {};
    if (!visitorId || !text) return res.status(400).json({ error: "missing fields" });
    const msgId = "m_" + Date.now();
    const msg = {
      id: msgId,
      text,
      from: "user",
      at: Date.now()
    };
    const messages = db.get("chats/" + visitorId + "/messages") || {};
    messages[msgId] = msg;
    db.set("chats/" + visitorId + "/messages", messages);
    db.set("chats/" + visitorId + "/meta", {
      visitorId,
      lastMessageAt: Date.now(),
      lastMessage: text,
      status: "open"
    });
    res.json(msg);
  });

  router.get("/:visitorId", (req, res) => {
    const messages = db.get("chats/" + req.params.visitorId + "/messages") || {};
    res.json(Object.values(messages));
  });

  return router;
};
