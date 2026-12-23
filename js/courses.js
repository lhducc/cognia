// Stable question IDs keep previous attempts and new progress on the same scale.
function metrics(i, sessions) {
  const m = mods[i],
    rows = new Map();
  for (const s of sessions)
    questions(s).forEach((q, j) => {
      if (!s.done[j]) return;
      const id = q.id ?? q,
        advanced = id >= m.base,
        group = +m.map[id],
        key = (advanced ? "a" : "b") + group;
      if (!rows.has(key))
        rows.set(key, {
          i,
          advanced,
          group,
          name: (advanced ? m.groups : m.basic)[group],
          n: 0,
          ok: 0,
          ms: 0,
          timed: 0,
        });
      const r = rows.get(key);
      r.n++;
      if (correct(s, j)) r.ok++;
      if (s.times?.[j] > 0) {
        r.ms += s.times[j];
        r.timed++;
      }
    });
  return [...rows.values()].sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n);
}
var average = (r) => (r?.timed ? (r.ms / r.timed / 1000).toFixed(1).replace(".", ",") + " giây" : "—");
function weakPanel() {
  let rows = mods.map((m, i) => metrics(i, info(i).logs).find((r) => r.ok < r.n)).filter(Boolean);
  return rows.length
    ? `<section class="panel weak"><h2>Gợi ý ôn tiếp</h2><p>Dạng có tỉ lệ đúng thấp nhất ở mỗi học phần, tính trên các lượt đã nộp, kể cả câu trống.</p>${rows.map((r) => `<div class="row item">${identity(r.i)}<span>${r.advanced ? "Nâng cao" : "Cơ bản"} · ${r.name}</span><b>${r.ok} / ${r.n}</b><button onclick="playCourse(${r.i},${groupCode(r.i, r.advanced, r.group)})">Ôn dạng này</button></div>`).join("")}</section>`
    : "";
}
function groupCode(i, advanced, g) {
  return (advanced ? 120 : i === 1 ? 7 : 8) + g;
}
function confirmReplacement(i, title, action, proceed) {
  const { state, active } = info(i);
  if (!active) return proceed();
  confirmChoice({
    title,
    action,
    proceed,
    message:
      progressLine(state, mods[i].name) +
      "<br>" +
      action +
      " sẽ xóa tiến độ của lượt này. Lịch sử đã nộp vẫn được giữ nguyên.",
    keep: () => goto("m" + i),
  });
}
function playCourse(i, f, mode = 0) {
  confirmReplacement(i, "Bắt đầu lượt mới?", "Bắt đầu lượt mới", () => {
    modal.close();
    history.pushState(null, "", "#m" + i);
    mount(i, { launch: { f, mode } });
  });
}
const levelsShown = [false, false, false, false],
  selectedSets = [101, 101, 101, 101];
function course(i) {
  const m = mods[i],
    d = info(i),
    a = levelsShown[i],
    rows = metrics(i, d.logs),
    span = a ? m.n - m.base : m.base,
    pace = (m.min * 60) / m.len;
  const groups = a ? m.groups : m.basic;
  const ids = m.map.slice(a ? m.base : 0, a ? m.n : m.base);
  return `<div class="course" style="--c:${color(i)}">
 <div class="row trail"><a class="line return" href="#study">${ic("left")} Tất cả học phần</a><button onclick="document.querySelector('.simulator').scrollIntoView({block:'start'})">Chọn đề thi ${ic("right")}</button></div>
 <div class="row heading"><div class="line">${m.logo}<div><strong>${m.name}</strong><h1>${m.title}</h1></div></div>
 ${d.active ? `<a class="btn primary" href="#m${i}">Tiếp tục câu ${d.state.i + 1} / ${questions(d.state).length} ${ic("right")}</a>` : ""}</div>
 <div class="course-grid">
 <section class="panel syllabus">
 <div class="level-choice">${["Cơ bản", "Nâng cao"].map((l, k) => `<button aria-pressed="${a === !!k}" onclick="levelsShown[${i}]=${!!k};route()">${l} <small>${k ? m.n - m.base : m.base} câu</small></button>`).join("")}</div>
 <h2>${a ? "Rèn từng dạng nâng cao" : "Làm quen từng dạng"}</h2>
 <p>${a ? "Luyện tự do hoặc bấm đồng hồ để làm tối đa 10 câu theo nhịp thi." : "Chọn một dạng để luyện không giới hạn thời gian. Dùng gợi ý khi cần và xem lời giải sau mỗi câu."}</p>
 <div class="group-list">${groups
   .map((name, g) => {
     const r = rows.find((r) => r.advanced === a && r.group === g),
       count = [...ids].filter((c) => +c === g).length,
       code = groupCode(i, a, g);
     return `<div class="topic"><span>${String(g + 1).padStart(2, "0")}</span><div><b>${name}</b><small>${count} câu${r ? "　·　Đúng " + r.ok + "/" + r.n + (r.timed ? "　·　" + average(r) + "/câu" : "") : ""}</small></div>
 ${a ? `<button title="Luyện tốc độ · ${Math.min(count, 10)} câu" aria-label="Luyện tốc độ · ${name}" onclick="playCourse(${i},${150 + g},1)">${ic("clock")}</button>` : ""}
 <button onclick="playCourse(${i},${code})">Luyện ${ic("right")}</button></div>`;
   })
   .join("")}</div>
 <button class="wide" onclick="playCourse(${i},${a ? 100 : 0})">Luyện trộn ${m.len} câu ${a ? "nâng cao" : "cơ bản"}</button>
 </section>
 <aside><section class="panel simulator"><div class="eyebrow">NÂNG CAO</div><h2>Mô phỏng bài thi</h2><div class="line specs">${ic("clock")} ${m.len} câu · ${m.min} phút · ${pace} giây/câu</div>
 ${dashboardTrigger(i)}
 <button class="primary wide" onclick="playCourse(${i},selectedSets[${i}],1)">${ic("clock")} Thi thử</button><p>Được đánh dấu, quay lại và sửa đáp án trước khi nộp.</p>
 <button class="wide" onclick="playCourse(${i},selectedSets[${i}],2)">${ic("right")} Thử thách</button><p>Chuyển câu sẽ khóa đáp án. Câu bỏ qua được tính 0 điểm.</p>
 <button class="wide self" onclick="playCourse(${i},selectedSets[${i}])">Luyện đề này không tính giờ</button></section>
 ${d.miss.length ? `<button class="wide" onclick="retry(${i})">Ôn lại ${d.miss.length} câu sai hoặc trống</button>` : ""}
 </aside></div>${sample(i)}</div>`;
}
