const btn = (fn, label, cls = "") =>
  '<button class="' + cls + '" onclick="' + fn + '">' + label + "</button>";
const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const modal = $("modal"),
  nav = $("nav");
function pop(title, body) {
  modal.innerHTML =
    '<div class="row"><h3>' +
    title +
    '</h3><button aria-label="Đóng" class="flat" onclick="modal.close()">' +
    I("close") +
    "</button></div>" +
    body;
  modal.showModal();
  modal.scrollTop = 0;
}
const ctx = parent.session;
let s = structuredClone(ctx.state),
  saved = true,
  logs = structuredClone(ctx.logs);
function save() {
  if (parent.session === ctx && !ctx.review) parent.saveChild(s);
}
const range = (n) => Array.from({ length: n }, (_, i) => i);
const title = (f) =>
  f >= 100
    ? advancedLabel(f)
    : f === 0
      ? "Trộn đề · 50 câu"
      : f <= 5
        ? "Bộ " + f + " · 50 câu"
        : f === 6
          ? "Tổng ôn · 50 câu"
          : names[f - 7] + " · 25 câu";
function deck(f) {
  if (f >= 100) return advancedDeck(f);
  if (f >= 7) return shuffle(range(25).map((j) => (f - 7) * 25 + j));
  if (f === 6)
    return shuffle([3, 4, 6, 7, 8, 9].flatMap((t) => range(25).map((j) => t * 25 + j))).slice(0, 50);
  return shuffle(
    range(10).flatMap((t) =>
      (f ? range(5).map((j) => j * 5 + f - 1) : shuffle(range(25)).slice(0, 5)).map((j) => t * 25 + j),
    ),
  );
}
function start(test = false, f = 1, ids = null, strict = false) {
  if (test && f < 100) f += 100;
  modal.close();
  let list = ids || deck(f);
  s = {
    test,
    strict,
    f,
    list,
    i: 0,
    orders: list.map((id) => shuffle(range(id >= 250 ? 5 : 4))),
    ans: {},
    flags: {},
    done: {},
    end: test ? Date.now() + 600000 : 0,
    retry: !!ids,
  };
  if (ctx.full) s.end = ctx.run.end;
  else if (f >= 150 && test) {
    s.speed = true;
    s.end = Date.now() + (s.list || s.qs).length * paceSeconds * 1000;
  }
  render();
  alignEntry();
}

function ok(a, i) {
  return a.ans[i] != null && a.orders[i][a.ans[i]] === 0;
}
function count(a) {
  return a.list.filter((_, i) => ok(a, i)).length;
}
function live() {
  return s.strict && !s.finished;
}
function setup(test, f = 0, strict = false) {
  quizPicker(test, f, strict);
}
function advance() {
  if (!live() || s.i >= s.list.length - 1) return;
  modal.close();
  if (Date.now() >= s.end) return finish();
  s.i++;
  render();
  focusQuestion();
}

function go(i) {
  if (live()) return;
  if (modal.open) modal.close();
  s.i = i;
  render();
  focusQuestion();
}
function choose(j) {
  if (j >= s.orders[s.i].length) return;
  if (s.done[s.i]) return;
  if (s.test && Date.now() >= s.end) return finish();
  s.ans[s.i] = j;
  render();
}
function toggleHint() {
  showHint();
}
function check() {
  if (s.test || s.ans[s.i] == null) return;
  s.done[s.i] = true;
  render();
  showFeedback();
}
function next() {
  if (live()) {
    if (s.i === s.list.length - 1) return submitTest();
    return s.ans[s.i] == null ? skip() : advance();
  }
  if (s.i < s.list.length - 1) return go(s.i + 1);
  if (s.finished) return results();
  let j = s.list.findIndex((_, i) => !s.done[i]);
  if (!s.test && j >= 0) return go(j);
  submitTest();
}

function sequence(q) {
  return '<div class="seq">' + q.frames + '<div class="missing">?</div></div>';
}
function render() {
  vMeasure();
  const before = rememberView();
  save();
  let strict = live(),
    { test, f, list, i, orders, ans, done, flags, finished } = s,
    n = list.length,
    q = make(list[i]),
    locked = done[i],
    selected = ans[i],
    total = Object.keys(test ? ans : done).length;
  nav.innerHTML =
    btn("setup(false,s.f)", I("pen") + "Luyện tập", !test ? "active" : "") +
    btn(
      "setup(true,s.f>=101&&s.f<=110?s.f:100)",
      I("clock") + "Thi thử",
      test && !s.strict ? "active" : "",
    ) +
    btn("setup(true,s.f>=101&&s.f<=110?s.f:100,true)", I("cup") + "Thử thách", s.strict ? "active" : "") +
    btn("hist()", I("hist") + "Lịch sử");
  $("book").hidden = strict;
  $("book").innerHTML = I("study") + "Mẹo giải";
  let status = (j) => (done[j] ? (ok(s, j) ? "good" : "bad") : ans[j] != null ? "picked" : "");
  $("app").innerHTML =
    `<div class="row intro"><div><div class="tag">CHỦ ĐỀ 02 · ${courseInfo.n} CHUỖI HÌNH</div><h1>Abstract Reasoning</h1></div>
${test ? (finished ? btn("setup(true,s.f,s.strict)", "Thi lại", "primary") : '<div class="time">' + I("clock") + ' <span id="timer"></span> <small> / 10:00</small></div>') : quizTrigger()}</div>
<div class="layout"><article><div class="row"><div class="count">Câu ${i + 1} / ${n} <span class="type">${vBadge(q)}</span></div>
${strict ? "" : `<button class="flat ${flags[i] ? "warn" : ""}" aria-label="Đánh dấu" aria-pressed="${!!flags[i]}" onclick="s.flags[s.i]=!s.flags[s.i];render()">${I("flag")}<span class="marktext">${flags[i] ? "Đã đánh dấu" : "Đánh dấu"}</span></button>`}</div>
${strict ? '<div class="rule">' + I("cup") + "<span><b>Thử thách</b> · Không thể quay lại sau khi chuyển câu.</span></div>" : ""}
<h2 lang="en">Which figure comes next in the sequence?</h2>
${sequence(q)}
<div class="row sub"><b>Chọn đáp án</b><small>Phím A – ${q.g != null ? "E" : "D"}</small></div>
<div class="choices">${orders[i].map((v, j) => "<button " + (locked ? "disabled" : "") + ' class="' + (locked && v === 0 ? "good" : selected === j ? (locked ? "bad" : "picked") : "") + '" onclick="choose(' + j + ')">' + q.options[v] + '<span class="letter">' + abc[j] + "</span></button>").join("")}</div>
${locked ? '<div class="note"><b>' + (ok(s, i) ? "Chính xác" : selected == null ? "Bỏ trống" : "Chưa đúng") + " · Đáp án " + abc[orders[i].indexOf(0)] + "</b>" + explanation(q, list[i]) + "</div>" : hintMarkup(q, list[i])}
<div class="row foot">${strict ? "<small>Chỉ được đi tiếp</small>" : !test && !locked ? btn("toggleHint()", I("bulb") + "Gợi ý", "flat blue") : '<button class="flat" ' + (!i ? "disabled" : "") + ' onclick="go(s.i-1)">← Câu trước</button>'}
${!test && !locked ? '<button class="primary" onclick="check()" ' + (selected == null ? "disabled" : "") + ">Kiểm tra " + I("check") + "</button>" : btn("next()", i < n - 1 ? (test && !locked && selected == null ? "Bỏ qua" : "Câu tiếp") + I("arrow") : finished ? "Kết quả" : test ? "Nộp bài" : "Tiếp tục", "primary")}</div></article>
<div><aside><div class="row"><h3>${finished ? "Kết quả" : test ? "Tiến độ thi thử" : "Tiến độ luyện tập"}</h3><b class="blue">${finished ? count(s) : total}/${n}</b></div>
<div class="track"><div style="width:${(100 * (finished ? count(s) : total)) / n}%"></div></div>
<div class="grid">${list.map((_, j) => (strict ? '<button disabled class="' + (i === j ? "current" : j < i ? (ans[j] == null ? "missed" : "sent") : "") + '">' + (j + 1) + "</button>" : btn("go(" + j + ")", j + 1, status(j) + (i === j ? " current" : "") + (flags[j] ? " marked" : "")))).join("")}</div>
<div class="row muted">${test && !finished ? "Còn " + (n - total) + " câu trống" : '<span><i class="dot" style="background:#13ae83"></i>Đúng ' + count(s) + '</span><span><i class="dot" style="background:#ef6b66"></i>Sai ' + (Object.keys(done).filter((k) => ans[k] != null).length - list.filter((_, j) => done[j] && ok(s, j)).length) + "</span>"}${finished ? "<span>Bỏ trống " + (n - Object.keys(ans).length) + "</span>" : strict ? "<span>Bỏ qua " + list.slice(0, i).filter((_, j) => ans[j] == null).length + "</span>" : '<span><i class="dot" style="background:#efa21a"></i>Đánh dấu ' + Object.values(flags).filter(Boolean).length + "</span>"}</div>
<div class="foot">${strict ? "<small>Chọn đáp án rồi nhấn Enter để tiếp tục. Câu đã bỏ qua được 0 điểm.</small>" : btn(finished ? "results()" : "submitTest()", finished ? "Xem kết quả" : test ? "Nộp bài" : "Kết thúc luyện tập", "full")}</div></aside>
<div class="pace">${I("clock")}<div><b>12 giây mỗi câu</b><br><small>Nhịp trung bình cho 50 câu trong 10 phút.</small></div></div></div></div>
<footer>${btn("sources()", "Thông tin bài thi & nguồn tham khảo", "flat")}${saved ? "" : "<p>Trình duyệt đang chặn lưu tiến độ.</p>"}</footer>`;
  vPaint();
  restoreView(before);
  tick();
}

function finish() {
  if (s.finished) return;
  s.list.forEach((_, j) => (s.done[j] = true));
  vMeasure();
  s.finished = Date.now();
  logs.unshift(JSON.parse(JSON.stringify(s)));
  logs.length = Math.min(30, logs.length);
  modal.close();
  if (ctx.full) {
    parent.complete(s);
    return;
  }
  render();
  results();
}
function results() {
  if (ctx.full) return;
  let n = s.list.length,
    right = count(s),
    wrong = n - right,
    skip = n - Object.keys(s.ans).length;
  pop(
    "Đúng " + right + " / " + n + " câu",
    "<p>" +
      (s.test && s.finished >= s.end ? "Đã hết giờ. " : "") +
      (wrong - skip) +
      " câu sai · " +
      skip +
      " câu bỏ trống. Đây là điểm luyện tập, không quy đổi sang bách phân vị.</p>" +
      vResults() +
      "<p>Chọn số câu trong bảng bên cạnh để xem lời giải.</p>" +
      (wrong
        ? btn(
            "start(false,s.f,s.list.filter((_,i)=>!ok(s,i)))",
            "Ôn lại " + wrong + " câu sai và bỏ trống",
            "primary full",
          )
        : btn(
            "setup(s.test,s.f>=101&&s.f<110?s.f+1:s.f<5?s.f+1:s.f>=100?100:0,s.strict)",
            "Chọn bộ tiếp theo",
            "primary full",
          )),
  );
}
function hist() {
  if (live())
    return pop("Lịch sử", "<p>Bạn có thể xem lại các lượt làm bài sau khi kết thúc thử thách.</p>");
  pop(
    "Lịch sử làm bài",
    logs.length
      ? "<p>30 lượt gần nhất trên trình duyệt này</p>" +
          logs
            .map((a, j) =>
              btn(
                "review(" + j + ")",
                new Date(a.finished).toLocaleDateString("vi-VN") +
                  " · " +
                  (a.retry
                    ? "Ôn lại"
                    : a.strict
                      ? "Thử thách"
                      : a.test
                        ? "Thi thử"
                        : title(a.f).split(" ·")[0]) +
                  " · " +
                  count(a) +
                  "/" +
                  a.list.length,
                "full",
              ),
            )
            .join("")
      : "<p>Chưa có lượt nào đã nộp.</p>",
  );
}
function review(j) {
  let a = logs[j];
  pop(
    "Xem lại · " + count(a) + "/" + a.list.length,
    a.list
      .map(
        (id, i) =>
          '<details ontoggle="detail(this,' +
          j +
          "," +
          i +
          ')"><summary>Câu ' +
          (i + 1) +
          " · " +
          (id >= 250 ? courseInfo.groups[make(id).g] : names[Math.floor(id / 25)]) +
          " · " +
          (ok(a, i) ? "Đúng" : a.ans[i] == null ? "Trống" : "Sai") +
          "</summary><div></div></details>",
      )
      .join(""),
  );
}
function detail(el, j, i) {
  if (!el.open) return;
  let a = logs[j],
    q = make(a.list[i]);
  el.lastElementChild.innerHTML =
    sequence(q) +
    '<div class="choices">' +
    a.orders[i]
      .map(
        (v, k) =>
          '<div class="' +
          (v === 0 ? "good" : a.ans[i] === k ? "bad" : "") +
          '">' +
          q.options[v] +
          abc[k] +
          "</div>",
      )
      .join("") +
    "</div><p>Bạn chọn " +
    (abc[a.ans[i]] || "—") +
    ". Đáp án " +
    abc[a.orders[i].indexOf(0)] +
    ". " +
    "</p>" +
    explanation(q, a.list[i], a, i);
}
function book() {
  pop(
    "Mẹo đọc chuỗi hình",
    "<p>Quan sát thứ thay đổi trước. Nếu một quy luật khớp nhiều đáp án, kiểm tra thêm hướng, số lượng hoặc màu.</p>" +
      names.map((n, i) => "<p><b>" + n + "</b><br>" + tips[i] + "</p>").join(""),
  );
}
function sources() {
  pop(
    "Abstract Reasoning",
    '<p><a target="_blank" href="https://www.testgorilla.com/blog/intro-testgorilla-abstract-reasoning-test/">TestGorilla</a> mô tả bài chọn hình tiếp theo gồm 50 câu trong 10 phút. Họ so sánh kết quả với nhóm thí sinh khác nên số câu đúng ở đây không dự đoán được thứ hạng.</p><p>Cơ bản dành cho luyện tập. Nâng cao gồm 10 bộ đề. Thi thử cho phép quay lại và chỉnh sửa. Thử thách khóa đáp án khi chuyển câu. Các nhóm kỹ năng và lời giải phục vụ việc tự ôn.</p>',
  );
}
document.addEventListener("keydown", (e) => {
  if (modal.open || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.target.tagName === "SELECT")
    return;
  let k = abc.indexOf(e.key.toUpperCase());
  if (k >= 0) choose(k);
  if (e.key === "Enter" && (e.target === document.body || e.target.matches("article"))) {
    e.preventDefault();
    if (s.done[s.i] || s.test) next();
    else check();
  }
});
if (ctx.full || ctx.review) document.body.classList.add("combined");
if (ctx.review) document.body.classList.add("readonly");
if (ctx.launch) {
  const { mode, f } = ctx.launch;
  start(!!mode, f, null, mode === 2);
} else if (ctx.review) {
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
    setup(ctx.mode !== 0, 1, ctx.mode === 2);
  }
}

setInterval(tick, 250);
