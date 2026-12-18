function tick() {
  if (!(s.mode || s.test) || s.finished) return parent.timeLeft(ctx, "", false);
  let t = Math.max(0, Math.ceil((s.end - Date.now()) / 1000));
  if (!t) return finish();
  $("timer").textContent = [Math.floor(t / 60), t % 60].map((v) => String(v).padStart(2, "0")).join(":");
  parent.timeLeft(ctx, $("timer").textContent, t <= 60);
}
