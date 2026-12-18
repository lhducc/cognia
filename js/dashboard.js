const color = (i) => (dark ? ["#84b0ff", "#53d4bd", "#ffa479", "#ff89ae"][i] : mods[i].c);
function paint(i) {
  let a = [
    '<g fill="currentColor">' +
      [24, 42, 65, 88]
        .map(
          (v, k) =>
            '<rect x="' +
            (39 + 32 * k) +
            '" y="' +
            (114 - v) +
            '" width="21" height="' +
            v +
            '" rx="5" opacity="' +
            (0.13 + 0.08 * k) +
            '"/>',
        )
        .join("") +
      '</g><path d="M12 83 52 49 82 60 135 18m-19 0h19v19" stroke="currentColor" stroke-width="4" fill="none" stroke-linejoin="round"/>',
    '<g transform="rotate(-16 100 58)" fill="currentColor"><circle cx="67" cy="32" r="23" opacity=".25"/><path d="M98 55 145 8v47Z" opacity=".55"/><rect x="44" y="64" width="45" height="45" rx="8" opacity=".45"/><path d="M98 64h47a47 47 0 0 1-47 47Z" opacity=".2"/></g>',
    '<g fill="currentColor"><path opacity=".24" d="M38 40q0-11 11-11h84q11 0 11 11v42q0 11-11 11H85l-28 20V93h-8q-11 0-11-11Z"/><path opacity=".4" d="M64 22q0-11 11-11h76q11 0 11 11v44q0 10-10 10h-12v18l-24-18H75q-11 0-11-10Z"/></g><path d="M83 33h59M83 46h44M83 59h29" stroke="var(--paper)" stroke-width="4" stroke-linecap="round"/>',
    '<g fill="currentColor"><path opacity=".18" d="M86 7 28 107h115Z"/><path opacity=".38" d="M86 7 75 107h68Z"/><path opacity=".26" d="M26 107 88 64l55 43Z"/><path opacity=".45" d="M86 7 88 64l55 43Z"/></g>',
  ][i];
  return '<svg class="art" aria-hidden="true" viewBox="0 0 176 132"><g opacity=".8">' + a + "</g></svg>";
}
function intro(k, h, desc, right = "") {
  return (
    '<div class="row intro"><div><div class="eyebrow">' +
    k +
    "</div><h1>" +
    h +
    "</h1><p>" +
    desc +
    "</p></div>" +
    right +
    "</div>"
  );
}
function banner() {
  return (
    '<div class="banner row"><svg aria-hidden="true" class="waves" viewBox="0 0 600 160" preserveAspectRatio="none">' +
    range(26)
      .map(
        (j) =>
          '<path d="M0 ' +
          (155 + j * 3) +
          " Q170 " +
          (180 - j * 8) +
          " 280 " +
          (95 + j * 4) +
          " T600 " +
          (-20 + j * 6) +
          '" fill="none" stroke="#babbff" stroke-opacity=".31"/>',
      )
      .join("") +
    '</svg><div><div class="eyebrow">FULL COGNITIVE ASSESSMENT</div><h2>Thi thử tổng hợp</h2><p>93 câu hỏi　·　42 phút　·　4 kỹ năng</p></div><a class="btn" href="#clock">' +
    (get("run") ? "Tiếp tục bài thi" : "Vào phòng thi") +
    ic("right") +
    "</a></div>"
  );
}
function track(n, d) {
  return '<div class="track"><div style="width:' + pct(n, d) + '%"></div></div>';
}
function home(study) {
  let data = mods.map((_, i) => info(i)),
    n = data.reduce((a, b) => a + b.done, 0);
  return (
    intro(
      study ? "THƯ VIỆN CÂU HỎI" : "COGNIA — THINK BETTER. PRACTICE SMARTER.",
      study ? "Luyện theo kỹ năng" : n ? "Chào mừng bạn trở lại!" : "Luyện tư duy, tự tin ứng tuyển.",
      study
        ? "Chọn một học phần hoặc ôn lại những câu đã trả lời sai và bỏ trống."
        : "Hôm nay bạn muốn rèn luyện kỹ năng nào?",
      '<div class="line progress"><div class="ring" style="--p:' +
        pct(n, 760) +
        '%"><b>' +
        pct(n, 760) +
        "%</b></div><div><strong>" +
        n +
        " / 760</strong><br><small>Câu đã làm</small></div></div>",
    ) +
    '<div class="grid">' +
    mods
      .map((m, i) => {
        let d = data[i];
        return (
          '<div><a class="card" style="--c:' +
          color(i) +
          '" href="#m' +
          i +
          (d.state?.finished ? "-0" : "") +
          '">' +
          paint(i) +
          '<div class="line">' +
          m.logo +
          "<div><h2>" +
          m.name +
          "</h2><small>" +
          m.title +
          '</small></div></div><div class="meta">' +
          m.n +
          " câu hỏi<i></i>5 bộ đề<i></i>" +
          m.len +
          " câu / " +
          m.min +
          " phút</div>" +
          track(d.done, m.n) +
          '<div class="row bottom"><small>' +
          d.done +
          " / " +
          m.n +
          ' câu đã làm</small><span class="cta">' +
          (d.active ? "Tiếp tục" : d.done ? "Luyện thêm" : "Bắt đầu luyện") +
          ic("right") +
          "</span></div></a>" +
          (study
            ? '<div class="row" style="padding:10px 2px"><button onclick="openMode(' +
              i +
              ')">Chọn chế độ</button><button ' +
              (!d.miss.length ? "disabled" : "") +
              ' onclick="retry(' +
              i +
              ')">Ôn lại ' +
              d.miss.length +
              " câu</button></div>"
            : "") +
          "</div>"
        );
      })
      .join("") +
    "</div>" +
    (study ? "" : banner())
  );
}
function identity(i) {
  return '<div class="identity">' + mods[i].logo + "<strong>" + mods[i].name + "</strong></div>";
}
function openMode(i) {
  pop(
    mods[i].name,
    "<p>Chọn bộ đề và chế độ trong " +
      mods[i].name +
      ". Bạn có thể tiếp tục bài đang làm hoặc bắt đầu lượt mới.</p>" +
      ["Luyện tập", "Thi thử", "Thử thách"]
        .map(
          (t, j) =>
            '<button class="wide" style="margin-top:8px" onclick="goto(\'m' +
            i +
            "-" +
            j +
            "')\">" +
            t +
            "</button>",
        )
        .join(""),
  );
}
function retry(i) {
  pop(
    "Ôn lại " + info(i).miss.length + " câu",
    "<p>Lượt ôn này sẽ thay thế bài đang làm trong " +
      mods[i].name +
      '. Lịch sử đã nộp được giữ nguyên.</p><button class="primary" onclick="goto(\'redo' +
      i +
      "')\">Bắt đầu ôn lại</button>",
  );
}
function goto(id) {
  modal.close();
  if (location.hash === "#" + id) route();
  else location.hash = id;
}
function stats() {
  let data = mods.map((_, i) => info(i)),
    n = data.reduce((v, d) => v + d.done, 0),
    a = data.reduce((v, d) => v + d.right, 0),
    b = data.reduce((v, d) => v + d.total, 0),
    logs = data
      .flatMap((d, i) => d.logs.map((s, j) => ({ i, j, s })))
      .sort((x, y) => y.s.finished - x.s.finished);
  return (
    intro(
      "THỐNG KÊ",
      "Tiến độ của bạn",
      "Mỗi câu đã trả lời và được chấm chỉ tính một lần vào tiến độ. Độ chính xác tính trên tối đa 30 lượt nộp gần nhất mỗi học phần, gồm cả câu bỏ trống.",
    ) +
    '<div class="trio">' +
    [
      ["Câu đã làm", n + " / 760"],
      ["Đã nộp", logs.length + " lượt"],
      ["Độ chính xác", b ? pct(a, b) + "%" : "—"],
    ]
      .map(
        ([t, v]) => '<div class="panel"><small>' + t + '</small><div class="stat">' + v + "</div></div>",
      )
      .join("") +
    '</div><div class="panel"><h2>Theo kỹ năng</h2>' +
    data
      .map(
        (d, i) =>
          '<div class="item statrow" style="--c:' +
          color(i) +
          '">' +
          identity(i) +
          "<div><small>" +
          d.done +
          " / " +
          mods[i].n +
          " câu đã làm</small>" +
          track(d.done, mods[i].n) +
          '</div><div class="row"><div><b>' +
          (d.total ? pct(d.right, d.total) + "%" : "—") +
          "</b><br><small>Đúng</small></div><button " +
          (!d.miss.length ? "disabled" : "") +
          ' onclick="retry(' +
          i +
          ')">Ôn lại ' +
          d.miss.length +
          "</button></div></div>",
      )
      .join("") +
    "</div>" +
    pastRuns() +
    '<div class="panel"><h2>Lịch sử học phần</h2>' +
    (logs.length
      ? logs
          .map(
            ({ s, i, j }) =>
              '<div class="item history-row">' +
              identity(i) +
              "<small>" +
              fmt(s.finished) +
              " · " +
              (s.full
                ? "Tổng hợp"
                : s.retry
                  ? "Ôn lại"
                  : s.strict
                    ? "Thử thách"
                    : isTest(s)
                      ? "Thi thử"
                      : "Luyện tập") +
              '</small><strong class="result-score"><span>' +
              score(s) +
              "</span><span>/</span><span>" +
              questions(s).length +
              '</span></strong><a class="btn" href="#log' +
              i +
              "-" +
              j +
              '">Xem lại</a></div>',
          )
          .join("")
      : '<p>Chưa có bài đã nộp. <a style="color:var(--accent)" href="#study">Chọn kỹ năng để bắt đầu →</a></p>') +
    "</div>"
  );
}
