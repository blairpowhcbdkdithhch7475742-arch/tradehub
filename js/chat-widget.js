async function send(text) {
  const visitorId = localStorage.getItem("vid") || ("v_" + Date.now());
  localStorage.setItem("vid", visitorId);
  await fetch("/api/chat/message", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ visitorId, text })
  });
}
function boot() {
  const btn = document.createElement("button");
  btn.textContent = "Support";
  btn.style.cssText = "position:fixed;right:1rem;bottom:1rem;padding:0.75rem 1rem;border-radius:999px;background:#5b5fcf;color:#fff;border:0";
  btn.onclick = () => {
    const t = prompt("Message");
    if (t) send(t);
  };
  document.body.appendChild(btn);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
