const label = (f) =>
  f === 0
    ? "Trộn đề · 15 câu"
    : f <= 5
      ? "Bộ " + f + " · 15 câu"
      : f === 6
        ? "Đề nâng cao · 15 câu"
        : f === 7
          ? "Toàn bộ · 150 câu"
          : types[f - 7] + " · 15 câu";
function options(f, test = false) {
  let opt = (i) =>
    '<option value="' + i + '" ' + (i === f ? "selected" : "") + ">" + label(i) + "</option>";
  return (
    [0, 1, 2, 3, 4, 5, 6].map(opt).join("") +
    (test
      ? ""
      : '<option value="18">Thử thách · 15 câu</option>' +
        opt(7) +
        '<optgroup label="Luyện từng dạng">' +
        types
          .slice(1)
          .map((_, i) => opt(i + 8))
          .join("") +
        "</optgroup>")
  );
}
function deck(f) {
  let a = standard.map((q) => ({ ...q, o: q.t === 6 ? [...q.o] : shuffle([...q.o]) }));
  if (f >= 1 && f <= 5) return sets[f - 1].map((q) => a[q.id]);
  if (f >= 8) return shuffle(a.filter((q) => q.t === f - 7)).sort((x, y) => x.level - y.level);
  if (f === 7) return shuffle(a);
  if (f === 6) return shuffle(a.filter((q) => q.level === 3)).slice(0, 15);
  let first = types.slice(1).map((_, k) => shuffle(a.filter((q) => q.t === k + 1))[0]);
  return [...first, ...shuffle(a.filter((q) => !first.includes(q))).slice(0, 5)].sort(
    (a, b) => a.t - b.t,
  );
}
const ctx = parent.session;
let s = structuredClone(ctx.state),
  cache = true,
  legacy = [],
  historyList = structuredClone(ctx.logs);
function save() {
  if (parent.session === ctx && !ctx.review) parent.saveChild(s);
}
function start(mode = false, f = 1, items = null, strict = false) {
  modal.close();
  let qs = items || deck(f);
  s = {
    qs,
    mode,
    strict,
    f,
    retry: !!items,
    i: 0,
    flags: {},
    answers: {},
    done: {},
    end: mode ? Date.now() + 600000 : 0,
  };
  if (ctx.full) s.end = ctx.run.end;
  render();
  alignEntry();
}
function live() {
  return s.strict && !s.finished;
}
function change(mode, f = 0, strict = false) {
  if (f === 18) return change(true, 0, true);
  if (
    !mode &&
    !s.mode &&
    !Object.keys(s.answers).length &&
    !Object.values(s.flags).some(Boolean) &&
    !s.finished &&
    f !== s.f
  )
    return start(false, f);
  let info = strict
    ? "Bạn có thể đổi đáp án ở câu hiện tại. Khi bấm <b>Câu tiếp</b>, đáp án sẽ bị khóa. Nếu bỏ qua, bạn không thể quay lại và câu đó được 0 điểm. Chỉ xem lời giải sau khi nộp."
    : mode
      ? "Bạn có thể đánh dấu, quay lại và sửa đáp án đến khi nộp. Chọn Thử thách nếu muốn tập làm bài một chiều."
      : "Bộ 1–5 có 75 câu riêng biệt. Đề nâng cao gồm 15 câu khó. Luyện từng dạng để làm đủ 150 câu.";
  pop(
    mode ? (strict ? "Thử thách" : "Thi thử") + " · 15 câu trong 10 phút" : "Chọn bài luyện",
    "<p>" +
      info +
      "</p>" +
      (mode
        ? "<p>Chọn bằng A–D (A–C với câu ba lựa chọn), nhấn Enter để tiếp tục. Hết giờ bài sẽ tự nộp.</p>"
        : "") +
      '<select class="full" aria-label="Chọn bài" id="pick">' +
      options(f, mode) +
      "</select><p>" +
      (!s.finished ? "Bắt đầu lượt mới sẽ thay thế lượt đang làm." : "") +
      "</p>" +
      btn("launch(" + mode + "," + strict + ")", "Bắt đầu", "primary full"),
  );
}
function launch(mode, strict) {
  let f = +$("pick").value;
  if (f === 18) return change(true, 0, true);
  start(mode, f, null, strict);
}
function advance() {
  if (!live() || s.i >= s.qs.length - 1) return;
  modal.close();
  if (Date.now() >= s.end) return finish();
  s.i++;
  render();
  focusQuestion();
}
function skip() {
  if (!live()) return;
  pop(
    "Bỏ qua câu " + (s.i + 1) + "?",
    '<p>Câu này sẽ được 0 điểm. Bạn không thể quay lại sau khi bỏ qua.</p><div class="row">' +
      btn("modal.close()", "Ở lại") +
      btn("advance()", "Bỏ qua", "primary") +
      "</div>",
  );
}

function selectAnswer(j) {
  if (s.done[s.i] || j >= s.qs[s.i].o.length) return;
  if (s.mode && Date.now() >= s.end) return finish();
  s.answers[s.i] = s.qs[s.i].o[j];
  render();
}
document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
  if (modal.open || e.target.tagName === "SELECT") return;
  let j = "ABCD".indexOf(e.key.toUpperCase());
  if (j >= 0) selectAnswer(j);
  if (e.key === "Enter" && (e.target === document.body || e.target.matches("article"))) {
    e.preventDefault();
    if (s.done[s.i] || s.mode) next();
    else checkAnswer();
  }
});

const btn = (fn, label, cls = "") =>
  '<button class="' + cls + '" onclick="' + fn + '">' + label + "</button>";
const modal = $("modal");
function pop(title, body) {
  modal.innerHTML =
    '<div class="row"><h3>' +
    title +
    '</h3><button aria-label="Đóng" class="flat" onclick="modal.close()">' +
    I("close") +
    "</button></div>" +
    body;
  if (!modal.open) modal.showModal();
}

function go(i) {
  if (live()) return;
  if (modal.open) modal.close();
  s.i = i;
  render();
  focusQuestion();
}

function status(i) {
  return s.done[i]
    ? s.answers[i] === s.qs[i].a
      ? "good"
      : "bad"
    : s.answers[i] != null
      ? "picked"
      : "";
}
function render() {
  const before = rememberView();
  save();
  let strict = live(),
    { i, qs, mode, f, answers, flags, done, finished } = s,
    q = qs[i],
    n = qs.length,
    locked = done[i],
    total = Object.keys(mode ? answers : done).length,
    ok = qs.filter((_, j) => status(j) == "good").length;
  $("nav").innerHTML =
    btn("change(false,1)", I("pen") + "Luyện tập", !mode ? "active" : "") +
    btn("change(true,s.f<=6?s.f:0)", I("clock") + "Thi thử", mode && !s.strict ? "active" : "") +
    btn("change(true,s.f<=6?s.f:0,true)", I("cup") + "Thử thách", s.strict ? "active" : "") +
    btn("hist()", I("hist") + "Lịch sử");
  $("book").hidden = strict;
  $("book").innerHTML = I("study") + "Mẹo giải";
  $("app").innerHTML =
    `<div class="row intro"><div><div class="tag">CHỦ ĐỀ 03 · 150 CÂU HỎI</div><h1>Verbal Reasoning</h1></div>
${mode ? (finished ? btn("change(true,s.f,s.strict)", "Thi lại", "primary") : '<span class="time">' + I("clock") + ' <span id="timer"></span> <small> / 10:00</small></span>') : '<select aria-label="Chọn bộ đề hoặc dạng câu hỏi" onchange="change(false,+this.value);this.value=s.f">' + options(f) + "</select>"}</div>
<div class="layout"><article id="question"><div class="row"><div class="count">Câu ${i + 1} / ${n} <span class="type">${mode && !locked ? label(f).split(" ·")[0] : I("study") + types[q.t] + " · " + levels[q.level]}</span></div>
${strict ? "" : `<button class="flat ${flags[i] ? "warn" : ""}" aria-label="Đánh dấu" aria-pressed="${!!flags[i]}" onclick="s.flags[s.i]=!s.flags[s.i];render()">${I("flag")}<span class="marktext">${flags[i] ? "Đã đánh dấu" : "Đánh dấu"}</span></button>`}</div>
${strict ? '<div class="rule">' + I("cup") + "<span><b>Thử thách</b> · Không thể quay lại sau khi chuyển câu.</span></div>" : ""}
<div lang="en">${q.t >= 6 ? q.v + "<h2>" + q.q + "</h2>" : "<h2>" + q.q + "</h2>" + q.v}<div class="row sub" lang="vi"><b>Chọn đáp án</b><small>Phím A – ${q.t === 6 ? "C" : "D"}</small></div><div class="answers ${q.t === 6 ? "tri" : q.o.some((v) => v.length > 29) ? "long" : ""}">${q.o.map((o, j) => "<button " + (locked ? "disabled" : "") + ' class="' + (locked && o === q.a ? "good" : answers[i] === o ? (locked ? "bad" : "picked") : "") + '" onclick="selectAnswer(' + j + ')"><span class="letter">' + "ABCD"[j] + "</span>" + o + "</button>").join("")}</div></div>
${locked ? '<div class="note"><b>' + (status(i) == "good" ? "Chính xác!" : (answers[i] == null ? "Bỏ trống." : "Chưa đúng.") + " Đáp án đúng là " + q.a + ".") + "</b><br>" + q.e + "</div>" : '<div id="hint" class="note" hidden>' + q.h + "</div>"}
<div class="row foot">${strict ? "<small>Chỉ được đi tiếp</small>" : !mode && !locked ? btn("toggleHint()", I("bulb") + "Gợi ý", "flat blue") : btn("go(Math.max(0,s.i-1))", "← Câu trước", "flat")}
${!mode && !locked ? btn("checkAnswer()", "Kiểm tra " + I("check"), "primary") : btn("next()", i < n - 1 ? (strict && answers[i] == null ? "Bỏ qua " : "Câu tiếp ") + I("arrow") : finished ? "Xem kết quả" : mode ? "Nộp bài" : "Tiếp tục", "primary")}</div></article>
<div><aside><div class="row"><h3>${finished ? "Kết quả" : strict ? "Thử thách" : mode ? "Tiến độ thi thử" : "Tiến độ luyện tập"}</h3><b class="blue">${finished ? ok : total}/${n}</b></div><div class="track"><div style="width:${(100 * (finished ? ok : total)) / n}%"></div></div>
<div class="grid">${qs.map((_, j) => (strict ? '<button disabled class="' + (i === j ? "current" : j < i ? (answers[j] == null ? "missed" : "sent") : "") + '">' + (j + 1) + "</button>" : btn("go(" + j + ")", j + 1, status(j) + (i == j ? " current" : "") + (flags[j] ? " marked" : "")))).join("")}</div>
<div class="row muted" style="flex-wrap:wrap;gap:5px">${mode && !finished ? "Đã chọn " + total + " câu" : '<span><i class="dot" style="background:#13ae83"></i>Đúng ' + ok + '</span><span><i class="dot" style="background:#ef6b66"></i>Sai ' + (Object.keys(done).filter((j) => answers[j] != null).length - ok) + "</span>"}${finished ? "<span>Bỏ trống " + (n - Object.keys(answers).length) + "</span>" : strict ? "<span>Bỏ qua " + qs.slice(0, i).filter((_, j) => answers[j] == null).length + "</span>" : '<span><i class="dot" style="background:#efa21a"></i>Đánh dấu ' + Object.values(flags).filter(Boolean).length + "</span>"}</div>
<div class="foot">${strict ? "<small>Chọn A–D rồi nhấn Enter để tiếp tục. Câu đã bỏ qua được 0 điểm.</small>" : btn(finished ? "results()" : "submitTest()", finished ? "Xem kết quả" : mode ? "Nộp bài" : "Kết thúc luyện tập", "full")}</div></aside>
<div class="row tools">${btn("change(s.mode,s.f,s.strict)", I("repeat") + "Đề mới")}</div><div class="pace">${I("clock")}<div><b>40 giây mỗi câu</b><br><small>Nhịp trung bình cho 15 câu trong 10 phút.</small></div></div></div></div>
<footer>${btn("sources()", "Thông tin bài thi & nguồn tham khảo", "flat")}${cache ? "" : "<p>Trình duyệt đang chặn lưu tiến độ.</p>"}</footer>`;
  restoreView(before);
  tick();
}
function toggleHint() {
  let h = $("hint");
  if (h.textContent !== s.qs[s.i].h) h.hidden = true;
  h.textContent = s.qs[s.i].h;
  delete h.dataset.message;
  h.hidden = !h.hidden;
  if (!h.hidden) showFeedback();
}
function checkAnswer() {
  if (s.mode) return;
  if (s.answers[s.i] == null) {
    $("hint").hidden = false;
    $("hint").dataset.message = "missing";
    $("hint").textContent = "Bạn hãy chọn một đáp án trước khi kiểm tra.";
    showFeedback();
    return;
  }
  s.done[s.i] = true;
  render();
  showFeedback();
}
function next() {
  if (live()) {
    if (s.i === s.qs.length - 1) return submitTest();
    return s.answers[s.i] == null ? skip() : advance();
  }
  if (s.i < s.qs.length - 1) return go(s.i + 1);
  if (s.finished) return results();
  let j = s.qs.findIndex((_, j) => !s.done[j]);
  if (!s.mode && j >= 0) return go(j);
  submitTest();
}
function submitTest() {
  if (live() && s.i < s.qs.length - 1) return;
  let left = s.qs.length - Object.keys(s.answers).length;
  pop(
    ctx.full ? "Nộp phần " + (ctx.i + 1) + " / 4?" : "Nộp bài?",
    "<p>" +
      (live() && s.answers[s.i] == null
        ? "Câu cuối chưa có đáp án. Nếu nộp, bạn sẽ không thể quay lại và câu này được 0 điểm. "
        : "") +
      (left
        ? "Bạn còn " + left + " câu chưa trả lời. Câu bỏ trống được tính là sai."
        : "Bạn đã trả lời tất cả các câu.") +
      "</p>" +
      reviewActions() +
      btn(
        "finish()",
        ctx.full ? (ctx.i < 3 ? "Nộp và chuyển phần" : "Nộp và xem tổng kết") : "Nộp và xem kết quả",
        "primary full",
      ),
  );
}
function finish() {
  if (s.finished) return;
  modal.close();
  s.qs.forEach((_, j) => (s.done[j] = true));
  s.finished = Date.now();
  historyList.unshift(JSON.parse(JSON.stringify(s)));
  historyList.length = Math.min(30, historyList.length);
  if (ctx.full) {
    parent.complete(s);
    return;
  }
  render();
  results();
}
function score(a) {
  return a.qs.filter((q, j) => a.answers[j] === q.a).length + "/" + a.qs.length;
}
function results() {
  if (ctx.full) return;
  let bad = s.qs.filter((q, j) => status(j) == "bad");
  pop(
    "Bạn làm đúng " + score(s) + " câu",
    "<p>" +
      (s.mode && s.finished >= s.end ? "Đã hết giờ. " : "") +
      (s.qs.length - Object.keys(s.answers).length) +
      " câu bỏ trống. Chọn số câu trong bảng tiến độ để xem lời giải.</p>" +
      tab([
        ["Dạng câu hỏi", "Số câu đúng"].join("|"),
        ...types
          .slice(1)
          .map((t, j) => {
            let a = s.qs.filter((q) => q.t == j + 1);
            return a.length
              ? t + "|" + (a.length - bad.filter((q) => q.t == j + 1).length) + "/" + a.length
              : "";
          })
          .filter(Boolean),
      ]) +
      (bad.length
        ? btn("retry()", "Ôn lại " + bad.length + " câu sai hoặc trống", "primary full")
        : btn(
            "modal.close();change(s.mode,s.f>=1&&s.f<5?s.f+1:0,s.strict)",
            s.f >= 1 && s.f < 5 ? "Làm bộ " + (s.f + 1) : "Chọn đề tiếp theo",
            "primary full",
          )),
  );
}
function retry() {
  let items = s.qs.filter((q, j) => status(j) == "bad");
  modal.close();
  start(false, s.f, items);
}
function hist() {
  if (live())
    return pop("Lịch sử", "<p>Bạn có thể xem lại các lượt làm bài sau khi kết thúc thử thách.</p>");
  let entries = historyList.concat(legacy);
  pop(
    "Lịch sử làm bài",
    entries.length
      ? "<p>Lưu tối đa 30 lượt gần nhất trên trình duyệt này.</p>" +
          entries
            .map((a, j) =>
              btn(
                "review(" + j + ")",
                (a.finished ? new Date(a.finished).toLocaleDateString("vi-VN") : "Đang làm") +
                  " · " +
                  (a.retry
                    ? "Ôn lại"
                    : (a.strict ? "Thử thách · " : a.mode ? "Thi · " : "") + label(a.f).split(" ·")[0]) +
                  " · " +
                  score(a),
                "full",
              ),
            )
            .join("")
      : "<p>Bạn chưa nộp bài nào trên trình duyệt này.</p>",
  );
}
function review(j) {
  let a = historyList.concat(legacy)[j];
  pop(
    "Xem lại · " + score(a),
    a.qs
      .map(
        (q, i) =>
          "<details><summary>" +
          (i + 1) +
          ". " +
          q.q +
          "</summary>" +
          q.v +
          "<p>Bạn chọn <b>" +
          (a.answers[i] ?? "—") +
          "</b> · Đáp án <b>" +
          q.a +
          "</b></p>" +
          q.e +
          "</details><br>",
      )
      .join(""),
  );
}
function book() {
  pop(
    "Mẹo giải Verbal Reasoning",
    "<p>Trung bình bạn có 40 giây mỗi câu. Tiết kiệm thời gian ở phần từ vựng để đọc kỹ những đoạn dài.</p>" +
      types
        .slice(1)
        .map((t, i) => "<p><b>" + t + "</b><br>" + tips[i + 1] + "</p>")
        .join(""),
  );
}
function sources() {
  pop(
    "Verbal Reasoning",
    '<p><a target="_blank" href="https://www.testgorilla.com/test-library/cognitive-ability-tests/verbal-reasoning-test/facts/">Thông số TestGorilla</a> xác nhận 15 câu trong 10 phút, độ khó trung bình.</p><p><a target="_blank" href="https://www.testgorilla.com/test-library/cognitive-ability-tests/verbal-reasoning-test/">Mô tả kỹ năng</a> gồm quan hệ từ, suy luận và kết luận từ văn bản. Thử thách áp dụng <a target="_blank" href="https://candidates.testgorilla.com/hc/en-us/articles/30851898009115-Common-questions-about-assessments-and-tests">quy tắc không quay lại</a>.</p><p>Verba tự biên soạn 150 câu. Mỗi bộ có đủ 10 dạng, không trùng câu giữa 5 bộ. Cách chia nhóm và độ khó do Verba đề xuất. Đây là tài liệu luyện tập độc lập với TestGorilla.</p>',
  );
}
if (ctx.full || ctx.review) document.body.classList.add("combined");
if (ctx.review) document.body.classList.add("readonly");
if (ctx.review) {
  render();
  alignEntry();
} else if (ctx.full) {
  if (s) {
    render();
    alignEntry();
  } else start(true, ctx.run.f, null, ctx.run.strict);
} else if (ctx.redo) {
  start(false, 0, structuredClone(ctx.redo));
  parent.normalize(ctx.i);
} else {
  if (s) {
    render();
    alignEntry();
  } else start(false, 1);
  if (ctx.mode != null && !modal.open) {
    parent.normalize(ctx.i);
    change(ctx.mode !== 0, 1, ctx.mode === 2);
  }
}

setInterval(tick, 250);
