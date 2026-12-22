// Format codes 0–18 belong to V1. 100 = mixed, 101–110 = fixed,
// 120+ = focused practice, 150+ = timed drill.
const courseInfo = parent.mods[parent.session.i];
const paceSeconds = (courseInfo.min * 60) / courseInfo.len;
function advancedLabel(f) {
  if (f >= 120) {
    const g = f - (f >= 150 ? 150 : 120);
    return f >= 150
      ? "Tốc độ · " + courseInfo.groups[g]
      : courseInfo.groups[g] + " · " + advanced.filter((q) => q.g === g).length + " câu";
  }
  return (f === 100 ? "Trộn đề" : "Bộ " + (f - 100)) + " · " + courseInfo.len + " câu";
}
function advancedDeck(f) {
  const { len, base } = courseInfo;
  let ids = advanced.map((_, i) => i);
  if (f >= 120)
    ids = shuffle(ids.filter((j) => advanced[j].g === f - (f >= 150 ? 150 : 120))).slice(
      0,
      f >= 150 ? 10 : Infinity,
    );
  else if (f > 100) ids = ids.slice((f - 101) * len, (f - 100) * len);
  else ids = shuffle(Array.from({ length: len }, (_, j) => j + len * Math.floor(Math.random() * 10)));
  return ids.map((j) => {
    const q = advanced[j];
    return ctx.i === 1 ? base + j : { ...q, o: q.o.length === 3 ? [...q.o] : shuffle([...q.o]) };
  });
}
function vBadge(q) {
  const adv = q.g != null;
  if ((s.mode || s.test) && !s.done[s.i])
    return (
      (s.speed ? "Tốc độ" : adv ? "Nâng cao" : "Cơ bản") +
      (s.f > 100 && s.f <= 110 ? " · Bộ " + (s.f - 100) : "")
    );
  return adv ? courseInfo.groups[q.g] : courseInfo.basic[ctx.i === 1 ? q.t : q.t - 1];
}
function vText(q, locked) {
  const body = locked || q.g == null ? q.v : q.v.replace(/<\/?mark>/gi, "");
  const title = "<h2>" + q.q + "</h2>";
  return q.g != null || ctx.i === 3 || (ctx.i === 2 && q.t >= 6) ? body + title : title + body;
}
let timing = null;
function vMeasure() {
  const now = Date.now();
  if (timing && timing.state === s) {
    const stop = s.end ? Math.min(now, s.end) : now;
    const j = timing.index;
    s.times ??= {};
    s.times[j] = (s.times[j] || 0) + Math.max(0, stop - timing.start);
  }
  timing = null;
  if (!s.finished && !ctx.review && !s.done[s.i] && !document.hidden)
    timing = { state: s, index: s.i, start: now };
}
function vPaint() {
  document.body.classList.toggle("advanced", (s.list?.[s.i] ?? s.qs?.[s.i]?.id) >= courseInfo.base);
  if (ctx.i === 0) {
    for (const el of document.querySelectorAll("article .chart,article .scrollData")) {
      if (el.scrollWidth > el.clientWidth + 1)
        el.insertAdjacentHTML(
          "afterend",
          '<small class="slide-note">↔ Vuốt ngang để xem đủ dữ liệu</small>',
        );
    }
  }
  if (s.speed) {
    const heading = document.querySelector("aside h3");
    if (heading && !s.finished) heading.textContent = "Luyện tốc độ";
    const total = (s.list || s.qs).length * paceSeconds;
    const sub = document.querySelector(".time small");
    if (sub) sub.textContent = " / " + Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
    const el = document.querySelector(".pace div");
    if (el) el.textContent = "Luyện tốc độ · " + paceSeconds + " giây mỗi câu";
  }
}
function vResults() {
  const rows = parent.metrics(ctx.i, [s]);
  return `<table><thead><tr><th>Dạng bài</th><th>Đúng</th><th>TB/câu</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r.name}</td><td>${r.ok}/${r.n}</td><td>${parent.average(r)}</td></tr>`).join("")}</tbody></table>`;
}
document.addEventListener("visibilitychange", () => {
  if (parent.session === ctx && s && !s.finished) {
    vMeasure();
    save();
  }
});
