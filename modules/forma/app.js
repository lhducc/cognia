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
  f === 0
    ? "Trộn đề · 50 câu"
    : f <= 5
      ? "Bộ " + f + " · 50 câu"
      : f === 6
        ? "Đề nâng cao · 50 câu"
        : names[f - 7] + " · 25 câu";
function deck(f) {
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
  modal.close();
  let list = ids || deck(f);
  s = {
    test,
    strict,
    f,
    list,
    i: 0,
    orders: list.map(() => shuffle(range(4))),
    ans: {},
    flags: {},
    done: {},
    end: test ? Date.now() + 600000 : 0,
    retry: !!ids,
  };
  if (ctx.full) s.end = ctx.run.end;
  render();
  alignEntry();
}
function options(f, test = false) {
  let op = (i) =>
    '<option value="' + i + '" ' + (i === f ? "selected" : "") + ">" + title(i) + "</option>";
  return (
    range(7).map(op).join("") +
    (test
      ? ""
      : '<option value="18">Thử thách · 50 câu</option><optgroup label="Luyện từng quy luật">' +
        names.map((_, i) => op(i + 7)).join("") +
        "</optgroup>")
  );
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
  if (f === 18) return setup(true, 0, true);
  if (
    !test &&
    !s.test &&
    !Object.keys(s.ans).length &&
    !Object.values(s.flags).some(Boolean) &&
    !s.finished &&
    f !== s.f
  )
    return start(false, f);
  let info = strict
    ? "Bạn có thể đổi đáp án ở câu hiện tại. Khi bấm <b>Câu tiếp</b>, đáp án sẽ bị khóa. Nếu bỏ qua, bạn không thể quay lại và câu đó được 0 điểm. Chỉ xem lời giải sau khi nộp."
    : test
      ? "Bạn có thể đánh dấu, quay lại và sửa đáp án đến khi nộp. Chọn Thử thách nếu muốn tập làm bài một chiều."
      : "Bộ 1–5 có 250 chuỗi riêng biệt. Đề nâng cao gồm 50 câu khó. Luyện riêng từng quy luật với 25 câu mỗi nhóm.";
  pop(
    test ? (strict ? "Thử thách" : "Thi thử") + " · 50 câu trong 10 phút" : "Chọn bài luyện",
    "<p>" +
      info +
      "</p>" +
      (test ? "<p>Chọn bằng A–D, nhấn Enter để tiếp tục. Hết giờ bài sẽ tự nộp.</p>" : "") +
      '<select class="full" aria-label="Chọn bài" id="pick">' +
      options(f, test) +
      "</select><p>" +
      (!s.finished ? "Bắt đầu lượt mới sẽ thay thế lượt đang làm." : "") +
      "</p>" +
      btn("launch(" + test + "," + strict + ")", "Bắt đầu", "primary full"),
  );
}
function launch(test, strict) {
  let f = +$("pick").value;
  if (f === 18) return setup(true, 0, true);
  start(test, f, null, strict);
}
function advance() {
  if (!live() || s.i >= s.list.length - 1) return;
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

function go(i) {
  if (live()) return;
  if (modal.open) modal.close();
  s.i = i;
  render();
  focusQuestion();
}
function choose(j) {
  if (s.done[s.i]) return;
  if (s.test && Date.now() >= s.end) return finish();
  s.ans[s.i] = j;
  render();
}
function toggleHint() {
  let h = $("hint");
  h.hidden = !h.hidden;
  if (!h.hidden) showFeedback();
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
    btn("setup(false,1)", I("pen") + "Luyện tập", !test ? "active" : "") +
    btn("setup(true,s.f<=6?s.f:0)", I("clock") + "Thi thử", test && !s.strict ? "active" : "") +
    btn("setup(true,s.f<=6?s.f:0,true)", I("cup") + "Thử thách", s.strict ? "active" : "") +
    btn("hist()", I("hist") + "Lịch sử");
  $("book").hidden = strict;
  $("book").innerHTML = I("study") + "Mẹo giải";
  let status = (j) => (done[j] ? (ok(s, j) ? "good" : "bad") : ans[j] != null ? "picked" : "");
  $("app").innerHTML =
    `<div class="row intro"><div><div class="tag">CHỦ ĐỀ 02 · 250 CHUỖI HÌNH</div><h1>Abstract Reasoning</h1></div>
${test ? (finished ? btn("setup(true,s.f,s.strict)", "Thi lại", "primary") : '<div class="time">' + I("clock") + ' <span id="timer"></span> <small> / 10:00</small></div>') : '<select aria-label="Chọn bộ đề" onchange="setup(false,+this.value);this.value=s.f">' + options(f) + "</select>"}</div>
<div class="layout"><article><div class="row"><div class="count">Câu ${i + 1} / ${n} <span class="type">${locked || f >= 7 ? names[q.t] : s.retry ? "Ôn câu sai" : f === 6 ? "Đề nâng cao" : f ? "Bộ " + f : "Trộn đề"}</span></div>
${strict ? "" : `<button class="flat ${flags[i] ? "warn" : ""}" aria-label="Đánh dấu" aria-pressed="${!!flags[i]}" onclick="s.flags[s.i]=!s.flags[s.i];render()">${I("flag")}<span class="marktext">${flags[i] ? "Đã đánh dấu" : "Đánh dấu"}</span></button>`}</div>
${strict ? '<div class="rule">' + I("cup") + "<span><b>Thử thách</b> · Không thể quay lại sau khi chuyển câu.</span></div>" : ""}
<h2 lang="en">Which figure comes next in the sequence?</h2>
${sequence(q)}
<div class="row sub"><b>Chọn đáp án</b><small>Phím A – D</small></div>
<div class="choices">${orders[i].map((v, j) => "<button " + (locked ? "disabled" : "") + ' class="' + (locked && v === 0 ? "good" : selected === j ? (locked ? "bad" : "picked") : "") + '" onclick="choose(' + j + ')">' + q.options[v] + '<span class="letter">' + abc[j] + "</span></button>").join("")}</div>
${locked ? '<div class="note"><b>' + (ok(s, i) ? "Chính xác" : selected == null ? "Bỏ trống" : "Chưa đúng") + " · Đáp án " + abc[orders[i].indexOf(0)] + "</b><br>" + q.ex + "</div>" : '<div id="hint" class="note" hidden>' + tips[q.t] + "</div>"}
<div class="row foot">${strict ? "<small>Chỉ được đi tiếp</small>" : !test && !locked ? btn("toggleHint()", I("bulb") + "Gợi ý", "flat blue") : '<button class="flat" ' + (!i ? "disabled" : "") + ' onclick="go(s.i-1)">← Câu trước</button>'}
${!test && !locked ? '<button class="primary" onclick="check()" ' + (selected == null ? "disabled" : "") + ">Kiểm tra " + I("check") + "</button>" : btn("next()", i < n - 1 ? (test && !locked && selected == null ? "Bỏ qua" : "Câu tiếp") + I("arrow") : finished ? "Kết quả" : test ? "Nộp bài" : "Tiếp tục", "primary")}</div></article>
<div><aside><div class="row"><h3>${finished ? "Kết quả" : test ? "Tiến độ thi thử" : "Tiến độ luyện tập"}</h3><b class="blue">${finished ? count(s) : total}/${n}</b></div>
<div class="track"><div style="width:${(100 * (finished ? count(s) : total)) / n}%"></div></div>
<div class="grid">${list.map((_, j) => (strict ? '<button disabled class="' + (i === j ? "current" : j < i ? (ans[j] == null ? "missed" : "sent") : "") + '">' + (j + 1) + "</button>" : btn("go(" + j + ")", j + 1, status(j) + (i === j ? " current" : "") + (flags[j] ? " marked" : "")))).join("")}</div>
<div class="row muted">${test && !finished ? "Còn " + (n - total) + " câu trống" : '<span><i class="dot" style="background:#13ae83"></i>Đúng ' + count(s) + '</span><span><i class="dot" style="background:#ef6b66"></i>Sai ' + (Object.keys(done).filter((k) => ans[k] != null).length - list.filter((_, j) => done[j] && ok(s, j)).length) + "</span>"}${finished ? "<span>Bỏ trống " + (n - Object.keys(ans).length) + "</span>" : strict ? "<span>Bỏ qua " + list.slice(0, i).filter((_, j) => ans[j] == null).length + "</span>" : '<span><i class="dot" style="background:#efa21a"></i>Đánh dấu ' + Object.values(flags).filter(Boolean).length + "</span>"}</div>
<div class="foot">${strict ? "<small>Chọn A–D rồi nhấn Enter để tiếp tục. Câu đã bỏ qua được 0 điểm.</small>" : btn(finished ? "results()" : "submitTest()", finished ? "Xem kết quả" : test ? "Nộp bài" : "Kết thúc luyện tập", "full")}</div></aside>
<div class="pace">${I("clock")}<div><b>12 giây mỗi câu</b><br><small>Nhịp trung bình cho 50 câu trong 10 phút.</small></div></div></div></div>
<footer>${btn("sources()", "Thông tin bài thi & nguồn tham khảo", "flat")}${saved ? "" : "<p>Trình duyệt đang chặn lưu tiến độ.</p>"}</footer>`;
  restoreView(before);
  tick();
}
function submitTest() {
  if (live() && s.i < s.list.length - 1) return;
  let left = s.list.length - Object.keys(s.ans).length;
  pop(
    ctx.full ? "Nộp phần " + (ctx.i + 1) + " / 4?" : "Nộp bài?",
    "<p>" +
      (live() && s.ans[s.i] == null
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
  s.list.forEach((_, j) => (s.done[j] = true));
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
      " câu bỏ trống. Đây là điểm luyện tập, không quy đổi sang bách phân vị.</p><table><tr><th>Quy luật</th><th>Đúng / Tổng</th></tr>" +
      names
        .map((name, t) => {
          let ids = range(n).filter((i) => Math.floor(s.list[i] / 25) === t);
          return ids.length
            ? "<tr><td>" +
                name +
                "</td><td>" +
                ids.filter((i) => ok(s, i)).length +
                " / " +
                ids.length +
                "</td></tr>"
            : "";
        })
        .join("") +
      "</table><p>Chọn số câu trong bảng bên cạnh để xem lời giải.</p>" +
      (wrong
        ? btn(
            "start(false,s.f,s.list.filter((_,i)=>!ok(s,i)))",
            "Ôn lại " + wrong + " câu sai và bỏ trống",
            "primary full",
          )
        : btn("setup(s.test,s.f<5?s.f+1:0,s.strict)", "Chọn bộ tiếp theo", "primary full")),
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
          names[Math.floor(id / 25)] +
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
    q.ex +
    "</p>";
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
    '<p><a target="_blank" href="https://www.testgorilla.com/blog/intro-testgorilla-abstract-reasoning-test/">TestGorilla</a> mô tả bài chọn hình tiếp theo gồm 50 câu trong 10 phút. Họ so sánh kết quả với nhóm thí sinh khác nên số câu đúng ở đây không dự đoán được thứ hạng.</p><p>Forma tự biên soạn 250 chuỗi từ 10 nhóm quy luật. Độ khó và thao tác chuyển câu là thiết kế luyện tập.</p><p>Bộ 1–5 không trùng chuỗi. Trộn đề lấy 5 câu mỗi nhóm. Đề nâng cao lấy 50 câu từ 6 nhóm phức tạp hơn. Thử thách không cho quay lại câu trước. Thi thử cho phép quay lại.</p>',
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
    setup(ctx.mode !== 0, 1, ctx.mode === 2);
  }
}

setInterval(tick, 250);
