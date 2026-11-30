async function post(path, body) {
  const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return r.json();
}
window.submitDeposit = async function() {
  const amount = Number(document.getElementById("amountToSend")?.value || 0);
  if (amount <= 0) return;
  await post("/api/ledger/deposit", { amount, asset: "TRON" });
};
window.completeWithdrawal = async function() {
  const amount = Number(document.getElementById("withdrawAmount")?.value || 0);
  await post("/api/ledger/withdraw", { amount, dest: document.getElementById("withdrawAddress")?.value });
};
