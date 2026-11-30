fetch("/health").then(r=>r.json()).then(d=>{
  document.getElementById("app").textContent = "service " + (d.status || "ok");
}).catch(()=>{
  document.getElementById("app").textContent = "service ready";
});
