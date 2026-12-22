function pastRuns() {
  let runs = get("past") || [];
  return runs.length
    ? '<div class="panel"><h2>Lịch sử thi tổng hợp</h2>' +
        runs
          .map(
            (r, j) =>
              '<div class="item history-row history-full"><small>' +
              fmt(r.finished) +
              "</small><b>" +
              r.parts.reduce((a, s) => a + score(s), 0) +
              ' / 93</b><a class="btn" href="#report' +
              j +
              '">Xem kết quả</a></div>',
          )
          .join("") +
        "</div>"
    : "";
}
function report(j) {
  let r = get("past")?.[j];
  if (!r) return clockPage();
  return (
    intro(
      "KẾT QUẢ TỔNG HỢP",
      r.parts.reduce((a, s) => a + score(s), 0) + " / 93 câu đúng",
      fmt(r.finished) +
        " · " +
        (r.strict ? "Thử thách" : "Thi thử") +
        " · " +
        (r.f ? "Bộ " + r.f : "Trộn đề"),
    ) +
    '<div class="panel">' +
    r.parts
      .map(
        (s, i) =>
          '<div class="item row">' +
          identity(i) +
          "<small>" +
          (mods[i].len - Object.keys(ans(s)).length) +
          " câu trống</small><strong>" +
          score(s) +
          " / " +
          mods[i].len +
          '</strong><a class="btn" href="#exam' +
          i +
          "-" +
          j +
          '">Xem lời giải</a></div>',
      )
      .join("") +
    '<p>Đây là số câu đúng, chưa quy đổi thành thứ hạng so với các ứng viên khác.</p></div><a class="btn primary" href="#clock">Về phòng thi</a>'
  );
}
function clockPage() {
  let r = get("run");
  return (
    intro(
      "FULL COGNITIVE ASSESSMENT",
      "Thi thử tổng hợp",
      "Nâng cao · 93 câu hỏi · 42 phút · 4 phần thi liên tiếp",
    ) +
    '<div class="half"><div class="panel"><h2>Thứ tự làm bài</h2><div class="flow">' +
    mods.map((m, i) => '<span style="--c:' + color(i) + ";--w:" + m.min + '"></span>').join("") +
    '</div><div class="testlist">' +
    mods
      .map(
        (m, i) =>
          '<div class="row item">' +
          identity(i) +
          "<small>" +
          m.title +
          "</small><b>" +
          m.len +
          " câu · " +
          m.min +
          " phút</b></div>",
      )
      .join("") +
    '</div><p>Mỗi phần có đồng hồ riêng. Khi nộp hoặc hết giờ, phần tiếp theo bắt đầu ngay. Thời gian dư không chuyển sang phần sau. Xem đáp án khi hoàn thành cả 4 phần.</p></div><div class="panel"><h2>' +
    (r ? "Đang làm bài" : "Chọn đề thi") +
    "</h2>" +
    (r
      ? "<p>Phần " +
        (r.parts.length + 1) +
        " / 4 · " +
        mods[r.parts.length].name +
        '</p><p>Đồng hồ vẫn chạy khi rời trang.</p><button class="primary wide" style="margin-top:16px" onclick="goto(\'run\')">Tiếp tục bài thi</button><button class="wide" style="margin-top:10px" onclick="discard()">Hủy lượt đang thi</button>'
      : dashboardTrigger(-1) +
        '<div style="margin:18px 0"><label class="line"><input type="radio" name="method" value="test" checked> <b>Thi thử</b></label><p>Được quay lại và sửa đáp án trong phần hiện tại.</p><br><label class="line"><input type="radio" name="method" value="strict"> <b>Thử thách</b></label><p>Chuyển câu sẽ khóa đáp án. Có cảnh báo trước khi bỏ qua.</p></div><button class="primary wide" onclick="begin()">Bắt đầu thi ' +
        ic("right") +
        "</button>") +
    "</div></div>" +
    pastRuns()
  );
}
function begin() {
  let f = combinedSet - 100,
    strict = document.querySelector("input[name=method]:checked").value === "strict";
  if (get("run")) return goto("run");
  put("run", { f, strict, parts: [], current: null, end: Date.now() + 600000 });
  goto("run");
}
function discard() {
  const r = get("run");
  if (!r) return;
  const i = r.parts.length;
  confirmChoice({
    title: "Hủy bài thi tổng hợp?",
    message:
      "Bạn đang ở <strong>phần " +
      (i + 1) +
      "/4 · " +
      mods[i].name +
      "</strong>.<br>Hủy bài sẽ xóa kết quả của cả lượt thi này, kể cả các phần đã làm. Lịch sử các lượt trước vẫn được giữ nguyên.",
    action: "Hủy bài thi",
    resume: "Tiếp tục thi",
    proceed: () => {
      put("run", null);
      goto("clock");
    },
    keep: () => goto("run"),
  });
}
function complete(obj) {
  let r = get("run");
  if (!r || !session?.full || session.i !== r.parts.length) return;
  let s = JSON.parse(JSON.stringify(obj));
  s.full = true;
  s.finished = Math.min(s.finished, r.end);
  r.parts.push(s);
  r.current = null;
  if (r.parts.length === 4) {
    r.finished = s.finished;
    r.parts.forEach((v, i) => log(i, v));
    put("past", [r, ...(get("past") || [])].slice(0, 20));
    put("run", null);
    session = null;
    location.replace("#report0");
  } else {
    r.end = s.finished + mods[r.parts.length].min * 60000;
    put("run", r);
    session = null;
    setTimeout(() => {
      if (location.hash === "#run") route();
    }, 0);
  }
}
