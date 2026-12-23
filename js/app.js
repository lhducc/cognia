const $ = (id) => document.getElementById(id),
  modal = $("modal");
const paths = {
  home: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  study: "M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1z M12 6v15",
  clock: "M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 9v5l3 1M9 1h6",
  stats: "M3 3v18h18M8 16v-5M13 16V5M18 16V9",
  moon: "M20.5 14A9 9 0 0 1 10 3a9 9 0 1 0 10.5 11Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  right: "M4 12h16m-6-6 6 6-6 6",
  left: "M20 12H4l6-6m-6 6 6 6",
  close: "M5 5l14 14M5 19 19 5",
};
const ic = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>';
const pages = { home: "Trang chủ", study: "Luyện tập", clock: "Thi thử", stats: "Thống kê" };
const range = (n) => Array.from({ length: n }, (_, i) => i),
  pct = (n, d) => (d ? Math.round((100 * n) / d) : 0),
  fmt = (t) => new Date(t).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });
var session = null;
let db,
  memory = {},
  offline = false,
  screen = "",
  dark = false;
function theme(toggle = true) {
  if (toggle) {
    dark = !dark;
    put("dark", dark);
  }
  document.body.classList.toggle("dark", dark);
  document.querySelectorAll(".theme").forEach((b) => {
    b.innerHTML = ic(dark ? "sun" : "moon");
    b.title = dark ? "Chế độ sáng" : "Chế độ tối";
  });
  let frame = $("frame");
  if (frame) frame.contentDocument?.documentElement.classList.toggle("dark", dark);
  else if (toggle) {
    const selectedDemo = document.querySelector(".figure-options input:checked")?.value;
    const expanded = [...document.querySelectorAll("#page details")].map((item) => item.open);
    const y = scrollY;
    route();
    document.querySelectorAll("#page details").forEach((item, i) => (item.open = expanded[i]));
    if (selectedDemo) {
      const choice = document.querySelector(`.figure-options input[value="${selectedDemo}"]`);
      if (choice) {
        choice.checked = true;
        markDemo(choice);
      }
    }
    scrollTo(0, y);
  }
}
function pop(title, body) {
  modal.innerHTML =
    '<div class="row"><h2>' +
    title +
    '</h2><button class="square" onclick="modal.close()" aria-label="Đóng">' +
    ic("close") +
    "</button></div>" +
    body;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function aboutContent() {
  return `<section class="about-cognia">
<p class="byline">Dự án cộng đồng của <a href="https://github.com/lhducc" target="_blank" rel="noopener">lhducc</a> · <a href="https://github.com/lhducc/cognia" target="_blank" rel="noopener">Mã nguồn trên GitHub</a></p>
<p>Mình xây dựng Cognia để các bạn ứng viên có một nơi luyện tập miễn phí, nhất là khi lần đầu gặp bài đánh giá tư duy (Cognitive Assessment).</p>
<p>Bạn có thể bắt đầu với từng dạng bài, đọc lời giải bằng tiếng Việt rồi thử sức với đồng hồ đếm ngược.</p>
<p class="about-goal"><strong>Điều mình mong nhất là khi gặp một câu hỏi mới, bạn biết bắt đầu từ đâu.</strong> Cứ luyện từng bước để nhận ra quy luật, xử lý nhanh hơn và tự tin hơn khi làm bài.</p>
<h3>Cách xây dựng bài luyện</h3>
<p>Cognia chia câu hỏi theo kỹ năng. Phần Cơ bản giúp bạn nhận ra từng dạng. Phần Nâng cao kết hợp nhiều dạng trong 10 bộ đề cho mỗi học phần, kèm đồng hồ để bạn tập phân bổ thời gian.</p>
<p>Hai mức độ này dùng để sắp xếp bài học trong Cognia. Điểm số là số câu đúng, không phải thứ hạng hay dự báo kết quả tuyển dụng. Khi có thông tin về bài thi sắp tới, bạn nên đối chiếu thêm với tài liệu mẫu của đơn vị tổ chức.</p>
<h3>Nguồn tham khảo và góp ý</h3>
<ul>
<li>Các bài luyện giúp bạn làm quen với cách tư duy và áp lực thời gian. Kết quả chỉ dùng để tự đánh giá.</li>
<li>Mình tham khảo các dạng bài từ tài liệu luyện tập công khai, trong đó có TestGorilla. Bạn có thể xem nguồn tham khảo trong từng học phần.</li>
<li>Câu hỏi, đáp án và lời giải có thể còn sai sót. Khi xem lời giải, bạn có thể chọn <strong>Báo lỗi câu hỏi</strong> để gửi góp ý kèm mã câu.</li>
<li>Cognia là dự án cá nhân độc lập, không đại diện cho TestGorilla hay bất kỳ đơn vị tuyển dụng nào. Các bên này không liên kết, bảo trợ hay xác nhận nội dung của Cognia.</li>
</ul>
<p>Cảm ơn bạn đã dành thời gian luyện tập và góp ý để Cognia ngày càng hữu ích hơn. ❤️</p>
<p class="about-storage">Bạn không cần tạo tài khoản. Tiến độ được lưu trong trình duyệt tại địa chỉ web đang dùng. Nếu xóa dữ liệu trang, bạn cũng sẽ mất lịch sử luyện tập. Khi bạn gửi góp ý, Cognia lưu mã câu, thông tin đáp án và nội dung bạn gửi vào Google Sheets riêng của dự án để kiểm tra lỗi.</p>
</section>`;
}
function about() {
  pop(
    "Về Cognia",
    aboutContent() +
      `<details><summary>Giấy phép phông chữ</summary><div class="license" id="lic"></div></details>`,
  );
  $("lic").innerHTML =
    '<a href="assets/fonts/plus-jakarta-sans-LICENSE.txt" target="_blank">Plus Jakarta Sans</a> · <a href="assets/fonts/be-vietnam-pro-LICENSE.txt" target="_blank">Be Vietnam Pro</a>';
}
const isTest = (s) => s?.mode || s?.test,
  questions = (s) => s.qs || s.list,
  ans = (s) => s.answers || s.ans;
function correct(s, i) {
  return ans(s)[i] != null && (s.qs ? s.answers[i] === s.qs[i].a : s.orders[i][s.ans[i]] === 0);
}
function score(s) {
  return questions(s).filter((_, j) => correct(s, j)).length;
}
function seenIds(i) {
  return get("seen" + i) || [];
}
function info(i) {
  let m = mods[i],
    state = get("state" + i),
    logs = get("logs" + i) || [],
    done = new Set(),
    miss = new Map(),
    right = 0,
    total = 0;
  function process(s, submitted) {
    if (!s) return;
    questions(s).forEach((q, j) => {
      if (!s.done[j]) return;
      let id = q.id ?? q;
      if (ans(s)[j] != null) done.add(id);
      if (correct(s, j)) miss.delete(id);
      else miss.set(id, q);
      if (submitted) {
        total++;
        if (correct(s, j)) right++;
      }
    });
  }
  logs
    .slice()
    .reverse()
    .forEach((s) => process(s, true));
  if (!state?.finished) process(state, false);
  let seen = get("seen" + i) || [];
  seen.forEach((id) => done.add(id));
  return {
    state,
    logs,
    done: done.size,
    miss: [...miss.values()],
    right,
    total,
    active:
      !!state &&
      !state.finished &&
      (isTest(state) ||
        Object.keys(ans(state)).length > 0 ||
        state.i > 0 ||
        Object.values(state.flags || {}).some(Boolean)),
  };
}
function mount(i, opts = {}) {
  let r = opts.full ? get("run") : null,
    review = opts.review;
  session = {
    i,
    ...opts,
    state: review || (r ? r.current : get("state" + i)),
    logs: get("logs" + i) || [],
    run: r,
    redo: opts.retry ? info(i).miss : null,
  };
  $("shell").style.display = "none";
  $("room").style.display = "flex";
  $("room").innerHTML =
    '<div class="mini row"><a class="line" href="#' +
    (review ? opts.back : r ? "clock" : "learn" + i) +
    '">' +
    ic("left") +
    (review ? "Kết quả" : r ? "Phòng thi" : "Học phần") +
    "</a><strong>" +
    (r
      ? "Phần " + (i + 1) + " / 4 · " + mods[i].name
      : review
        ? "Xem lại · " + mods[i].name
        : '<span class="optional">Cognia　/　</span>' + mods[i].title) +
    '</strong><button class="square theme" aria-label="Đổi giao diện" onclick="theme()"></button></div><iframe title="' +
    mods[i].title +
    '" id="frame"></iframe>';
  const back = $("room").querySelector(".mini a");
  if (!review && !r) {
    back.dataset.page = "learn" + i;
    back.href = address(back.dataset.page);
  } else if (r) {
    back.dataset.page = "clock";
    back.href = address("clock");
  }
  const themeBtn = document.querySelector(".mini .theme");
  if (!r && !review) {
    const up = document.createElement("button");
    up.className = "open-module";
    up.innerHTML = "↑ <span>Menu</span>";
    up.setAttribute("aria-label", "Mở đầu trang học phần");
    up.onclick = () => {
      let f = $("frame");
      f.focus();
      f.contentWindow.scrollTo({
        top: 0,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    };
    themeBtn.before(up);
  }
  themeBtn.insertAdjacentHTML(
    "beforebegin",
    '<div class="studyTools"><span id="remaining" role="timer" aria-label="Thời gian còn lại" hidden></span><button id="mapButton" aria-haspopup="dialog" hidden></button></div>',
  );
  theme(false);
  let frame = $("frame");
  frame.onload = () => {
    if (frame === $("frame")) frame.focus();
  };
  frame.srcdoc = modulePage(mods[i], dark);
  document.title = mods[i].name + " · Cognia";
}
function studyBar(ctx, i, n, locked) {
  if (session !== ctx) return;
  const b = $("mapButton");
  b.hidden = false;
  b.disabled = locked;
  b.title = locked ? "Thử thách không cho phép chuyển tự do" : "Mở danh sách câu hỏi";
  b.setAttribute("aria-label", b.title + ", câu " + (i + 1) + " trên " + n);
  b.innerHTML =
    (locked
      ? ""
      : '<svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z"/></svg>') +
    "Câu " +
    (i + 1) +
    "/" +
    n;
  b.onclick = () => {
    if (!locked) {
      $("frame").focus();
      $("frame").contentWindow.questionMap();
    }
  };
}
function timeLeft(ctx, value, urgent) {
  if (session !== ctx) return;
  const el = $("remaining");
  el.hidden = !value;
  if (el.textContent !== value) el.textContent = value;
  el.classList.toggle("urgent", !!urgent);
}
function navigation(screen) {
  return publicLinks(
    Object.entries(pages)
      .map(
        ([k, t]) =>
          '<a href="#' + k + '" class="' + (screen === k ? "active" : "") + '">' + ic(k) + t + "</a>",
      )
      .join(""),
  );
}
function pageContent(id, r) {
  const learn = id.match(/^learn([0-3])$/);
  const rep = id.match(/^report(\d+)$/);
  let content;
  if (learn) content = course(+learn[1]);
  else if (rep) content = report(+rep[1]);
  else if (id === "clock") content = clockPage();
  else if (id === "stats") content = stats();
  else if (id === "about") content = aboutPage();
  else content = home(id === "study") + introGuide();
  const notice =
    r && id !== "clock"
      ? '<div class="notice row"><b>Thi tổng hợp · Đồng hồ vẫn chạy</b><a class="btn" href="#run">Tiếp tục</a></div>'
      : "";
  return publicLinks('<div class="screen">' + notice + content + "</div>");
}
function route() {
  modal.close();
  session = null;
  $("room").replaceChildren();
  $("room").style.display = "none";
  $("shell").style.display = "block";
  let id = pageId(),
    r = get("run"),
    match = id.match(/^(m|redo|log|exam)([0-3])(?:-(\d+))?$/);
  if (r && r.end <= Date.now() && id !== "run") {
    location.replace("#run");
    return;
  }
  if (id === "run" && r) return mount(r.parts.length, { full: true });
  if (match) {
    let [, kind, x, y] = match,
      i = +x;
    if (kind === "m") return mount(i, { mode: y === undefined ? null : +y });
    if (kind === "redo" && info(i).miss.length) return mount(i, { retry: true });
    if (kind === "log" && get("logs" + i)?.[+y])
      return mount(i, { review: get("logs" + i)[+y], back: "stats" });
    if (kind === "exam" && get("past")?.[+y])
      return mount(i, { review: get("past")[+y].parts[i], back: "report" + y });
  }
  const learn = id.match(/^learn([0-3])$/);
  let rep = id.match(/^report(\d+)$/);
  const isPublic = Object.hasOwn(publicPages, id);
  if (isPublic && location.hash && location.protocol !== "file:") {
    history.replaceState(null, "", address(id));
  }
  screen = learn ? "study" : rep ? "stats" : isPublic || id === "stats" ? id : "home";
  if (isPublic) updateHead(id);
  else document.title = pages[screen] + " · Cognia";
  $("nav").innerHTML = navigation(screen);
  $("page").innerHTML = pageContent(id, r);
  scrollTo(0, 0);
}
init().then(() => {
  dark = !!get("dark");
  theme(false);
  bindNavigation();
  document.querySelectorAll("a[data-page]").forEach((link) => (link.href = address(link.dataset.page)));
  route();
});

setInterval(() => {
  let r = get("run");
  if (r && !session?.full && Date.now() >= r.end) goto("run");
}, 900);
function normalize(i) {
  history.replaceState(null, "", "#m" + i);
}
