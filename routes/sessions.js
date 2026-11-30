const express = require("express");

module.exports = function(db) {
  const router = express.Router();

  router.post("/", (req, res) => {
    const { uid, email, type, asset } = req.body || {};
    const id = "-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    const expiresAt = Date.now() + 600000;
    const session = {
      id,
      uid,
      email,
      type,
      asset,
      amount: 0,
      status: "active",
      createdAt: Date.now(),
      expiresAt
    };
    db.set("activeSessions/" + id, session);
    res.json(session);
  });

  router.patch("/:id", (req, res) => {
    const existing = db.get("activeSessions/" + req.params.id) || {};
    const updated = Object.assign({}, existing, req.body, { updatedAt: Date.now() });
    db.set("activeSessions/" + req.params.id, updated);
    res.json(updated);
  });

  return router;
};
