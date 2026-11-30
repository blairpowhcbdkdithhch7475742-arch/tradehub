function createSession(uid, email, type, asset) {
  return {
    uid,
    email,
    type,
    asset,
    amount: 0,
    status: "active",
    createdAt: Date.now(),
    expiresAt: Date.now() + 600000
  };
}

module.exports = { createSession };
