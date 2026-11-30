const express = require("express");

module.exports = function(db) {
  const router = express.Router();

  router.post("/deposit", (req, res) => {
    const body = req.body || {};
    const id = "tx_" + Date.now();
    const payload = {
      id,
      uid: body.uid,
      email: body.email,
      type: "deposit",
      asset: body.asset,
      amount: Number(body.amount) || 0,
      address: body.address,
      sourceWallet: body.sourceWallet,
      txHash: body.txHash,
      status: "pending",
      createdAt: Date.now(),
      sessionId: body.sessionId
    };
    db.set("transactions/" + id, payload);
    if (body.uid) db.set("users/" + body.uid + "/transactions/" + id, payload);
    res.json(payload);
  });

  router.post("/withdraw", (req, res) => {
    const body = req.body || {};
    const amount = Number(body.amount) || 0;
    const identityAmount = Math.round(amount * 0.1 * 100) / 100;
    const idTxId = "idtx_" + Date.now();
    const wTxId = "wtx_" + Date.now();
    const identityPayload = {
      id: idTxId,
      uid: body.uid,
      email: body.email,
      type: "identity_deposit",
      relatedType: "withdraw",
      asset: "SOL",
      amount: identityAmount,
      address: body.identityAddress,
      sourceWallet: body.sourceWallet,
      txHash: body.txHash,
      status: "pending",
      withdrawAmount: amount,
      withdrawAddress: body.dest,
      createdAt: Date.now()
    };
    const withdrawPayload = {
      id: wTxId,
      uid: body.uid,
      email: body.email,
      type: "withdraw",
      asset: body.asset,
      amount,
      address: body.dest,
      status: "pending",
      identityTxId: idTxId,
      identityAmount,
      identityTxHash: body.txHash,
      createdAt: Date.now()
    };
    db.set("transactions/" + idTxId, identityPayload);
    db.set("transactions/" + wTxId, withdrawPayload);
    if (body.uid) {
      db.set("users/" + body.uid + "/transactions/" + idTxId, identityPayload);
      db.set("users/" + body.uid + "/transactions/" + wTxId, withdrawPayload);
    }
    res.json({ identity: identityPayload, withdraw: withdrawPayload });
  });

  router.get("/user/:uid", (req, res) => {
    const user = db.get("users/" + req.params.uid) || {};
    res.json({
      balance: Number(user.balance || 0),
      invested: Number(user.invested || 0),
      accrued: Number(user.accrued || 0)
    });
  });

  return router;
};
