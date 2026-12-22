const motion = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth");
const responses = () => s.answers || s.ans;
const questionCount = () => (s.qs || s.list).length;
function focusQuestion(behavior = motion()) {
  const card = document.querySelector("article");
  card.focus({ preventScroll: true });
  const target = scrollY + card.getBoundingClientRect().top - 12;
  if (Math.abs(scrollY - target) > 1) window.scrollTo({ top: target, behavior });
}
function showFeedback() {
  let note = document.querySelector("article .note:not([hidden])");
  if (!note) return;
  let rect = note.getBoundingClientRect();
  if (rect.bottom > innerHeight - 10 || rect.top < 10) {
    let bottom = document.querySelector("article .foot").getBoundingClientRect().bottom;
    window.scrollBy({ top: Math.min(rect.top - 15, bottom - innerHeight + 16), behavior: motion() });
  }
}
function rememberView() {
  const card = document.querySelector("article");
  const same = card && card.dataset.number === String(s.i) && card._attempt === s;
  return {
    position: card ? document.querySelector("aside .grid").scrollTop : 0,
    hint: same && $("hint") && !$("hint").hidden && $("hint").dataset.message !== "missing",
    attempt: card ? card._attempt : null,
  };
}
function revealCell(grid, cell) {
  if (!cell) return;
  let rect = cell.getBoundingClientRect(),
    bounds = grid.getBoundingClientRect();
  if (rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1)
    grid.scrollTop += rect.top - bounds.top - (grid.clientHeight - rect.height) / 2;
}
function restoreView(before) {
  const card = document.querySelector("article"),
    grid = document.querySelector("aside .grid");
  card.tabIndex = -1;
  card._attempt = s;
  card.dataset.number = s.i;
  card.setAttribute("aria-label", "Câu " + (s.i + 1) + " trên " + questionCount());
  if (before.hint && $("hint")) $("hint").hidden = false;
  grid.setAttribute("aria-label", "Danh sách câu hỏi");
  grid.children[s.i].setAttribute("aria-current", "step");
  const answers = responses();
  Array.from(grid.children).forEach((b, j) => {
    const status =
      answers[j] == null
        ? s.finished || (live() && j < s.i)
          ? "bỏ trống"
          : "chưa trả lời"
        : s.done[j]
          ? b.classList.contains("good")
            ? "đúng"
            : "sai"
          : "đã chọn";
    b.setAttribute("aria-label", "Câu " + (j + 1) + ", " + status + (s.flags[j] ? ", đã đánh dấu" : ""));
    if (s.finished && answers[j] == null) b.classList.add("blank");
  });
  grid.scrollTop = before.attempt === s ? before.position : 0;
  revealCell(grid, grid.children[s.i]);
  card.querySelectorAll(".choices button,.answers button").forEach((b, j) => {
    const picked = s.list ? answers[s.i] === j : answers[s.i] === s.qs[s.i].o[j];
    b.setAttribute("aria-pressed", String(picked));
  });
  parent.studyBar(ctx, s.i, questionCount(), !!live());
}
function groups() {
  let all = Array.from({ length: questionCount() }, (_, i) => i),
    a = responses();
  let g = {
    all: ["Tất cả", all],
    empty: ["Chưa trả lời", all.filter((j) => a[j] == null)],
    flag: ["Đánh dấu", all.filter((j) => s.flags[j])],
  };
  if (s.finished) g.empty[0] = "Bỏ trống";
  if (!(s.mode || s.test) || s.finished)
    g.wrong = [
      "Sai",
      all.filter(
        (j) =>
          s.done[j] &&
          a[j] != null &&
          document.querySelector("aside .grid").children[j].classList.contains("bad"),
      ),
    ];
  return g;
}
function filterMap(key) {
  let g = groups(),
    allowed = new Set(g[key][1]),
    list = $("questionList");
  Array.from(list.children).forEach((b, j) => (b.hidden = !allowed.has(j)));
  document
    .querySelectorAll(".mapTabs button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
  list.scrollTop = 0;
  if (allowed.has(s.i)) revealCell(list, list.children[s.i]);
}
function questionMap(key = "all") {
  if (live()) return;
  if (modal.open && $("questionList")) return modal.close();
  if (modal.open && !$("submitPrompt")) return;
  const g = groups(),
    grid = document.querySelector("aside .grid");
  const tabs = Object.entries(g)
    .filter(([, v]) => v[1].length)
    .map(
      ([k, [name, ids]]) =>
        '<button data-filter="' +
        k +
        '" onclick="filterMap(this.dataset.filter)">' +
        name +
        " (" +
        ids.length +
        ")</button>",
    )
    .join("");
  pop(
    "Danh sách câu hỏi",
    '<div class="mapTabs">' +
      tabs +
      '</div><div id="questionList" class="grid">' +
      grid.innerHTML +
      '</div><small class="mapHelp">Chọn số câu để ' +
      (s.finished ? "xem lời giải." : "chuyển đến câu đó.") +
      "</small>",
  );
  modal.scrollTop = 0;
  filterMap(key);
  modal.querySelector('.mapTabs button[aria-pressed="true"]').focus({ preventScroll: true });
}
function reviewActions() {
  if (live()) return "";
  const g = groups();
  let links = ["empty", "flag"]
    .filter((k) => g[k][1].length)
    .map(
      (k) =>
        '<button data-filter="' +
        k +
        '" onclick="questionMap(this.dataset.filter)">' +
        g[k][0] +
        " (" +
        g[k][1].length +
        ")</button>",
    )
    .join("");
  return links ? '<div id="submitPrompt" class="reviewActions">' + links + "</div>" : "";
}

function alignEntry() {
  const card = document.querySelector("article");
  if (!card || modal.open) return;
  queueMicrotask(() => {
    if (!card.isConnected || modal.open || parent.session !== ctx) return;
    focusQuestion("instant");
    const top = scrollY + card.getBoundingClientRect().top;
    document.fonts.ready.then(() => {
      if (!card.isConnected || document.activeElement !== card || modal.open) return;
      if (Math.abs(scrollY + card.getBoundingClientRect().top - top) > 1) focusQuestion();
    });
  });
}

function skip() {
  if (!live()) return;
  confirmChoice({
    title: "Bỏ qua câu " + (s.i + 1) + "?",
    message: "Bạn sẽ nhận 0 điểm cho câu này và không thể quay lại.",
    action: "Bỏ qua câu này",
    resume: "Ở lại làm tiếp",
    proceed: advance,
  });
}
function submitTest() {
  const strict = live(),
    n = questionCount();
  if (strict && s.i < n - 1) return;
  const left = n - Object.keys(responses()).length;
  const canAnswer = strict ? responses()[s.i] == null : left > 0;
  const action = ctx.full && ctx.i < 3 ? "Nộp và chuyển phần" : "Nộp bài";
  confirmChoice({
    title: ctx.full ? "Nộp phần " + (ctx.i + 1) + "/4?" : "Nộp bài?",
    message:
      (strict && canAnswer ? "Câu cuối chưa có đáp án. " : "") +
      (left
        ? "Bạn còn <strong>" + left + " câu trống</strong>. Mỗi câu bỏ trống được 0 điểm."
        : "Bạn đã trả lời đủ " + n + " câu.") +
      (ctx.full && ctx.i < 3
        ? " Phần tiếp theo sẽ bắt đầu ngay."
        : " Bạn không thể sửa đáp án sau khi nộp."),
    extra: reviewActions(),
    action,
    proceed: finish,
    preferResume: canAnswer,
  });
}
