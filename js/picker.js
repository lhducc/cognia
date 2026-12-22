// One picker for module practice, timed attempts and the two dashboard entry points.
function pickTrigger(top, name, handler, id = "") {
  return `<button id="${id}" class="pick-trigger" type="button" aria-haspopup="dialog" onclick="${handler}"><span><small>${top}</small>${name}</span><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
}
function quizTrigger() {
  const f = s.f,
    group = f >= 120 || (f < 100 && f >= (ctx.i === 1 ? 7 : 8));
  const top = s.retry
    ? "Luyện tập"
    : (f >= 100 ? "Nâng cao" : "Cơ bản") +
      " · " +
      (group ? (ctx.i === 1 ? "Từng quy luật" : "Từng dạng") : "Bộ đề tổng hợp");
  return pickTrigger(
    top,
    s.retry ? "Ôn lại · " + (s.list || s.qs).length + " câu" : ctx.i === 1 ? title(f) : label(f),
    "quizPicker(false,s.f,false,this)",
    "practicePick",
  );
}
function dashboardTrigger(i) {
  const f = i < 0 ? combinedSet : selectedSets[i];
  return pickTrigger(
    "Nâng cao · Bộ đề",
    (f === 100 ? "Trộn ngẫu nhiên" : "Bộ " + (f - 100)) + " · " + (i < 0 ? 93 : mods[i].len) + " câu",
    "dashboardPicker(" + i + ",this)",
    i < 0 ? "set" : "edition",
  );
}
let combinedSet = 100;
function dashboardPicker(i, anchor) {
  const all = i < 0;
  showPicker({
    anchor,
    i,
    m: all ? { len: 93 } : mods[i],
    test: true,
    f: all ? combinedSet : selectedSets[i],
    heading: "Chọn đề thi",
    accent: all ? "var(--accent)" : color(i),
    logs: all
      ? (get("past") || []).map((r) => ({
          f: r.f + 100,
          points: r.parts.reduce((n, s) => n + score(s), 0),
        }))
      : pickerLog(i),
    select(f) {
      if (all) combinedSet = f;
      else selectedSets[i] = f;
      const id = anchor.id;
      anchor.outerHTML = dashboardTrigger(i);
      document.getElementById(id).focus({ preventScroll: true });
    },
  });
}
function pickerLog(i) {
  return (get("logs" + i) || [])
    .filter((r) => !r.retry && !r.speed)
    .map((r) => ({ f: r.f, points: score(r) }));
}
function quizPicker(test, f, strict = false, anchor) {
  if (f >= 150) f = test ? 100 : f - 30;
  if (test && (f < 100 || f > 110)) f = f <= 10 ? 100 + f : 100;
  const active =
    !s.finished &&
    (s.mode ||
      s.test ||
      s.i > 0 ||
      Object.keys(s.answers || s.ans).length ||
      Object.values(s.flags).some(Boolean));
  showPicker({
    i: ctx.i,
    m: courseInfo,
    test,
    anchor,
    f,
    logs: parent.pickerLog(ctx.i),
    seen: parent.seenIds(ctx.i),
    accent: "var(--blue)",
    heading: test ? (strict ? "Thử thách" : "Thi thử") : "Chọn bài luyện",
    note: test
      ? courseInfo.len +
        " câu · " +
        courseInfo.min +
        " phút. " +
        (strict
          ? "Chuyển câu sẽ khóa đáp án. Câu bỏ qua được 0 điểm."
          : "Có thể đánh dấu, quay lại và sửa đáp án trước khi nộp.")
      : "",
    active,
    select(next) {
      start(test, next, null, strict);
    },
  });
}
function pickerFooter(active, valid) {
  const disabled = valid ? "" : "disabled";
  if (!active) return '<div class="pk-bottom"><button data-begin ' + disabled + ">Bắt đầu</button></div>";
  return (
    '<div class="pk-bottom"><small>' +
    progressLine(s, courseInfo.name) +
    ' Bắt đầu lượt mới sẽ xóa tiến độ của lượt này. Lịch sử đã nộp vẫn được giữ nguyên.</small><div class="decision-buttons"><button data-begin ' +
    disabled +
    '>Bắt đầu lượt mới</button><button data-dismiss class="primary">Tiếp tục làm bài</button></div></div>'
  );
}
function showPicker({
  i,
  m,
  test,
  anchor,
  f,
  heading,
  accent,
  logs,
  seen = [],
  active = false,
  note = "",
  select,
}) {
  const dialog = document.getElementById("modal");
  if (dialog.open) dialog.close();
  const offset = i === 1 ? 7 : 8,
    groupName = i === 1 ? "Từng quy luật" : "Từng dạng";
  let adv = f >= 100,
    group = !test && (adv ? f >= 120 : f >= offset),
    chosen = f;
  const opened = anchor?.getBoundingClientRect(),
    inline = opened && opened.bottom > 0 && opened.bottom < innerHeight - 345 && opened.right >= 435;
  const ids = new Set(seen);
  const tabs = (labels, k, selected) =>
    `<div class="pk-tabs ${k}">${labels.map((t, j) => `<button data-${k}="${j}" aria-pressed="${!!j === selected}">${t}</button>`).join("")}</div>`;
  function list() {
    const base = adv ? 100 : 0;
    if (group)
      return (adv ? m.groups : m.basic)
        .map((name, j) => {
          const code = (adv ? 120 : offset) + j;
          let n = 0,
            done = 0;
          for (let id = adv ? m.base : 0; id < (adv ? m.n : m.base); id++)
            if (+m.map[id] === j) {
              n++;
              if (ids.has(id)) done++;
            }
          return `<button data-code="${code}" aria-pressed="${chosen === code}"><span class="pk-check">${chosen === code ? "✓" : String(j + 1).padStart(2, "0")}</span><span>${name}</span><small aria-label="Đã làm ${done} trên ${n} câu">${done} / ${n}</small></button>`;
        })
        .join("");
    return [
      0,
      ...Array.from({ length: adv ? 10 : 5 }, (_, j) => j + 1),
      ...(adv ? [] : i === 1 ? [6] : [6, 7]),
    ]
      .map((j) => {
        const code = base + j,
          last = logs.find((r) => r.f === code),
          n = !adv && j === 7 ? m.base : m.len;
        const label =
          j === 0
            ? "Trộn ngẫu nhiên"
            : !adv && j === 6
              ? "Tổng ôn"
              : !adv && j === 7
                ? "Toàn bộ"
                : "Bộ " + String(j).padStart(2, "0");
        return `<button data-code="${code}" aria-pressed="${chosen === code}"><span>${label}</span><small>${last ? "Lần cuối " + last.points + "/" + n : n + " câu"}</small></button>`;
      })
      .join("");
  }
  function draw(focus) {
    dialog.innerHTML = `<section class="pk${inline ? " anchored" : ""}" style="--tone:${accent}"><div class="pk-head"><h3 id="pk-title">${heading}</h3><button aria-label="Đóng" data-dismiss>×</button></div>
 ${test ? "" : tabs(["Cơ bản", "Nâng cao"], "level", adv) + tabs([groupName, "Bộ đề tổng hợp"], "kind", !group)}
 ${note ? `<div class="pk-note">${note}</div>` : ""}
 <div class="pk-caption">${group ? "Tiến độ theo dạng" : "Bộ đề " + (adv ? "nâng cao" : "cơ bản")}<span>${group ? "Đã làm / Tổng" : m.len + " câu mỗi đề"}</span></div>
 <div class="pk-list ${group ? "pk-groups" : "pk-sets"}">${list()}</div>
 ${active || note ? pickerFooter(active, dialogHasChoice()) : ""}</section>`;
    const panel = dialog.firstElementChild;
    let finger;
    panel.onpointerdown = (e) => {
      if (
        !matchMedia("(max-width:640px)").matches ||
        !e.isPrimary ||
        e.target.closest("button") ||
        e.clientY - panel.getBoundingClientRect().top > 78
      )
        return;
      finger = { id: e.pointerId, y: e.clientY };
      panel.setPointerCapture(e.pointerId);
    };
    panel.onpointermove = (e) => {
      if (finger?.id !== e.pointerId) return;
      panel.style.transform = "translateY(" + Math.max(0, e.clientY - finger.y) + "px)";
    };
    panel.onpointerup = panel.onpointercancel = (e) => {
      if (finger?.id !== e.pointerId) return;
      panel.style.transform = "";
      if (e.type === "pointerup" && e.clientY - finger.y > 64) dialog.close();
      finger = null;
    };
    panel.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-dismiss")) return dialog.close();
      if (b.dataset.level != null) {
        adv = !!+b.dataset.level;
        draw('[data-level="' + b.dataset.level + '"]');
        return;
      }
      if (b.dataset.kind != null) {
        group = !+b.dataset.kind;
        draw('[data-kind="' + b.dataset.kind + '"]');
        return;
      }
      if (b.dataset.code != null) {
        chosen = +b.dataset.code;
        if (active || note) {
          panel.querySelectorAll("[data-code]").forEach((el) => {
            el.setAttribute("aria-pressed", el === b);
            if (group)
              el.firstChild.textContent =
                el === b ? "✓" : String(+el.dataset.code - (adv ? 120 : offset) + 1).padStart(2, "0");
          });
          panel.querySelector("[data-begin]").disabled = false;
          return;
        }
      }
      if (!dialogHasChoice()) return;
      dialog.close();
      select(chosen);
    };
    panel.onkeydown = (e) => {
      e.stopPropagation();
      if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
      const b = e.target.closest("button");
      if (!b) return;
      e.preventDefault();
      const items = [...panel.querySelectorAll("button:not(:disabled)")],
        idx = items.indexOf(b);
      const grid = b.closest(".pk-sets"),
        step =
          grid && b.dataset.code % 100 !== 0 && e.key.match(/Up|Down/)
            ? getComputedStyle(grid).gridTemplateColumns.split(" ").length
            : 1;
      let next =
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? items.length - 1
            : idx + (/Down|Right/.test(e.key) ? step : -step);
      if (grid && step > 1 && !items[next]?.hasAttribute("data-code"))
        next = idx + (/Down/.test(e.key) ? 1 : -1);
      items[Math.max(0, Math.min(items.length - 1, next))].focus();
    };
    if (focus) panel.querySelector(focus).focus({ preventScroll: true });
  }
  function dialogHasChoice() {
    return chosen >= 100 === adv && (adv ? chosen >= 120 : chosen >= offset) === group;
  }
  draw();
  dialog.setAttribute("aria-labelledby", "pk-title");
  const cleanup = new AbortController(),
    opts = { signal: cleanup.signal };
  dialog.addEventListener(
    "close",
    () => {
      cleanup.abort();
      if (!dialog.open || !dialog.querySelector(".pk")) dialog.removeAttribute("aria-labelledby");
    },
    { once: true },
  );
  dialog.addEventListener(
    "click",
    (e) => {
      if (e.target === dialog && dialog.querySelector(".pk")) dialog.close();
    },
    opts,
  );
  if (inline) {
    dialog.style.setProperty("--pk-right", Math.max(12, innerWidth - opened.right) + "px");
    dialog.style.setProperty("--pk-top", Math.round(opened.bottom + 8) + "px");
  }
  dialog.showModal();
  const current =
    dialog.querySelector("[data-code][aria-pressed=true]") || dialog.querySelector("[data-code]");
  current.focus({ preventScroll: true });
  current.scrollIntoView({ block: "nearest" });
}
