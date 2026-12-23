// Public pages have static HTML on Pages. Attempts and reports stay local, using fragments.
const siteRoot = "https://cognia-bgz.pages.dev/";
const publicPages = {
  home: {
    slug: "",
    title: "Cognia · Luyện tư duy, tự tin ứng tuyển",
    description:
      "Luyện Cognitive Test miễn phí với 1.690 câu hỏi tiếng Anh, lời giải tiếng Việt, 40 bộ đề nâng cao và bài thi thử 93 câu trong 42 phút. Không cần tài khoản.",
  },
  study: {
    slug: "luyen-tap",
    title: "Luyện Cognitive Test theo kỹ năng · Cognia",
    description:
      "Học từng dạng tư duy số, hình, ngôn ngữ và phản biện. Chọn bài cơ bản, luyện tốc độ với câu nâng cao hoặc ôn lại câu sai trên Cognia.",
  },
  clock: {
    slug: "thi-thu",
    title: "Thi thử Cognitive Test · 93 câu trong 42 phút · Cognia",
    description:
      "Thử sức với 4 phần thi liên tiếp bằng tiếng Anh. Chọn Thi thử để được sửa đáp án hoặc Thử thách để khóa từng câu khi chuyển tiếp.",
  },
  about: {
    slug: "ve-cognia",
    title: "Về Cognia · Tác giả, cách xây dựng bài luyện và nguồn tham khảo",
    description:
      "Tìm hiểu dự án luyện tư duy miễn phí Cognia, cách phân chia cấp độ, giới hạn của kết quả, nơi lưu tiến độ và cách báo lỗi câu hỏi.",
  },
};
const guides = [
  {
    skill: "Tư duy số liệu",
    summary:
      "Đọc bảng, so sánh tỉ lệ và tính mức tăng giảm. Trước khi bấm máy, hãy xác định đại lượng nào được dùng làm mốc.",
    source: "test-library/cognitive-ability-tests/numerical-reasoning-test/",
    question:
      "A store sold 240 tickets on Friday and 300 on Saturday. By what percentage did ticket sales increase from Friday to Saturday?",
    options: ["20%", "25%", "60%", "80%"],
    quick: "B · 25%. Cửa hàng bán thêm 300 − 240 = 60 vé. So với 240 vé ban đầu, mức tăng là 60 ÷ 240 × 100 = 25%.",
    deep: "Cụm “from Friday” cho biết thứ Sáu là mốc so sánh. Nếu bạn chia 60 cho 300 và ra 20%, bạn đang tính mức giảm từ 300 vé xuống 240 vé. Cùng chênh lệch 60 vé, nhưng đổi mốc thì phần trăm cũng đổi.",
  },
  {
    skill: "Tư duy hình ảnh",
    summary:
      "Thử tách chuỗi thành ba yếu tố. Hình lớn thay đổi thế nào? Màu của hình và màu của chấm chạy theo thứ tự nào?",
    source: "blog/intro-testgorilla-abstract-reasoning-test/",
    question: "Which figure comes next in the sequence?",
    figures: [
      ["triangle", "teal", "white"],
      ["square", "white", "navy"],
      ["triangle", "navy", "teal"],
      ["square", "teal", "white"],
    ],
    options: [
      ["square", "navy", "teal"],
      ["triangle", "white", "navy"],
      ["triangle", "navy", "teal"],
      ["triangle", "teal", "white"],
      ["square", "white", "navy"],
    ],
    answer: "B",
    quick: "B · Các ô lẻ đều có tam giác. Màu lặp sau ba bước nên ô 5 có tam giác trắng và chấm xanh đậm như ô 2.",
    deep: "Dáng hình và màu sắc thay đổi theo hai quy luật riêng. Ô 1 và ô 4 khác dáng nhưng cùng có hình lớn màu xanh ngọc và chấm trắng. Đến ô 5, cặp màu của ô 2 xuất hiện lại, còn dáng hình vẫn theo ô 3. Đáp án E đúng màu nhưng sai hình.",
  },
  {
    skill: "Tư duy ngôn ngữ",
    summary:
      "Đọc kỹ nghĩa của từ và phạm vi của thông tin. Khi đánh giá một nhận định, chỉ dùng những điều đoạn văn cho phép kết luận.",
    source: "test-library/cognitive-ability-tests/verbal-reasoning-test/",
    question:
      "All new employees attend an orientation session. Some sessions are held online. Using only this information, choose True, False or Cannot say for the statement below.",
    statement: "Every new employee attends an online session.",
    options: ["True", "False", "Cannot say"],
    quick:
      "C · Cannot say. Đoạn văn cho biết có buổi trực tuyến, nhưng chưa cho biết ai tham dự các buổi đó.",
    deep: "Biết một buổi học được tổ chức chưa cho ta biết ai đã tham dự. Có thể tất cả nhân viên mới đều dự một buổi trực tuyến, cũng có thể vài người chỉ dự trực tiếp. Cả hai tình huống đều khớp với đoạn văn. Muốn chọn False, bạn cần biết có ít nhất một nhân viên mới không dự buổi trực tuyến nào.",
  },
  {
    skill: "Tư duy phản biện",
    summary:
      "Kiểm tra một kết luận có thực sự theo sau dữ kiện hay không. Hãy thử tìm một tình huống trong đó dữ kiện đúng nhưng kết luận sai.",
    source: "test-library/cognitive-ability-tests/critical-thinking-test/",
    question:
      "A team introduced flexible hours in May. In June, fewer employees arrived late. The manager concludes that flexible hours caused the decrease. Which fact most weakens this conclusion?",
    options: [
      "The office added more meeting rooms.",
      "A long-running rail strike ended in late May.",
      "Most employees like the new schedule.",
      "The team plans to keep flexible hours.",
    ],
    quick: "B · Việc kết thúc đình công đường sắt có thể giúp nhân viên đến đúng giờ hơn.",
    deep: "Người quản lý cho rằng thay đổi của mình giúp nhân viên đến đúng giờ vì hai việc xảy ra liên tiếp. Đáp án B đưa ra một nguyên nhân khác cũng giải thích được thay đổi về giờ đến. Ta chỉ cần làm kết luận yếu đi, chưa cần chứng minh nó sai.",
  },
];
mods.forEach((m, i) => {
  const g = guides[i];
  publicPages["learn" + i] = {
    slug: m.title.toLowerCase().replaceAll(" ", "-"),
    title: m.title + " · " + g.skill + " | " + m.name + " · Cognia",
    description: `Luyện ${m.title} với ${m.n} câu hỏi, 10 bộ đề nâng cao và câu mẫu có lời giải tiếng Việt. Thi thử ${m.len} câu trong ${m.min} phút cùng ${m.name}.`,
  };
});

function address(id) {
  const page = Object.hasOwn(publicPages, id) && publicPages[id];
  if (!page || location.protocol === "file:") return "#" + id;
  return page.slug || "./";
}
function pageId() {
  const slug = location.pathname
    .split("/")
    .pop()
    .replace(/\.html$/, "");
  return (
    location.hash.slice(1) || Object.keys(publicPages).find((k) => publicPages[k].slug === slug) || "home"
  );
}
function publicLinks(html) {
  return html.replace(
    /href="#(home|study|clock|learn[0-3]|about)"/g,
    (_, id) => `href="${address(id)}" data-page="${id}"`,
  );
}
function navigatePublic(id) {
  if (location.protocol === "file:") return goto(id);
  const url = new URL(address(id), location.href);
  if (url.href !== location.href) history.pushState(null, "", url);
  route();
}
function bindNavigation() {
  document.addEventListener("change", (e) => {
    if (e.target.matches(".figure-options input")) markDemo(e.target);
  });
  document.addEventListener("keydown", (e) => {
    if (
      e.repeat ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      modal.open ||
      session ||
      !/^[a-e]$/i.test(e.key)
    )
      return;
    if (e.target.closest("textarea,select,[contenteditable],input:not([name=demoFigure])")) return;
    const input = document.querySelector(
      `.guide[open] .figure-options input[value="${e.key.toUpperCase()}"]`,
    );
    if (!input) return;
    const box = input.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return;
    e.preventDefault();
    input.focus({ preventScroll: true });
    input.click();
  });
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-page]");
    if (!link || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
      return;
    e.preventDefault();
    if (link.dataset.page === "about" && link.closest("footer")) about();
    else navigatePublic(link.dataset.page);
  });
  addEventListener("popstate", () => {
    if (!location.hash) route();
  });
  addEventListener("hashchange", (e) => {
    if (location.hash && e.newURL === location.href) route();
  });
}
function structuredPage(id) {
  const page = publicPages[id],
    url = siteRoot + page.slug;
  const author = { "@type": "Person", name: "lhducc", url: "https://github.com/lhducc" };
  const site = {
    "@type": "WebSite",
    "@id": siteRoot + "#website",
    name: "Cognia",
    url: siteRoot,
    inLanguage: "vi",
    author,
  };
  const application = {
    "@type": "WebApplication",
    "@id": siteRoot + "#app",
    name: "Cognia",
    url: siteRoot,
    description: publicPages.home.description,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    inLanguage: ["vi", "en"],
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "VND" },
    author,
  };
  const current = {
    "@type": id === "about" ? "AboutPage" : "WebPage",
    url,
    name: page.title,
    description: page.description,
    inLanguage: "vi",
    isPartOf: { "@id": site["@id"] },
    about: { "@id": application["@id"] },
  };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [site, application, current] });
}
function updateHead(id) {
  const p = publicPages[id],
    url = siteRoot + p.slug;
  document.title = p.title;
  document.querySelector('link[rel="canonical"]').href = url;
  document.querySelector('meta[property="og:url"]').content = url;
  for (const key of ["title", "description"]) {
    document
      .querySelectorAll(`meta[property="og:${key}"],meta[name="twitter:${key}"],meta[name="${key}"]`)
      .forEach((el) => (el.content = p[key]));
  }
  $("cognia-schema").textContent = structuredPage(id);
}
function guideFigure([shape, fill, dot]) {
  const inks = { navy: "#162d49", teal: "#009e8b", white: "#fff" };
  const label = { navy: "dark blue", teal: "teal", white: "white" };
  return `<svg role="img" aria-label="${label[fill]} ${shape}, ${label[dot]} dot" viewBox="0 0 100 100">
   <circle cx="15" cy="15" r="4.5" fill="${inks[dot]}" stroke="${inks.navy}" stroke-width=".75"/>
   <path d="${shape === "triangle" ? "M50 25 26 72H74Z" : "M28 28H72V72H28Z"}" fill="${inks[fill]}" stroke="${inks.navy}" stroke-width="3"/>
 </svg>`;
}
function figureExercise(g) {
  return `<div class="figure-demo">
    <h3 lang="en">${g.question}</h3>
    <div class="sequence-demo" lang="en">${g.figures.map(guideFigure).join("")}<span aria-label="Missing figure">?</span></div>
    <div class="demo-heading"><b id="demo-prompt">Chọn đáp án</b><small class="demo-keys">Phím A – E</small></div>
    <div class="figure-options" role="radiogroup" aria-labelledby="demo-prompt">
    ${g.options
      .map((opt, i) => {
        const key = "ABCDE"[i];
        return `<label><input type="radio" name="demoFigure" value="${key}">${guideFigure(opt)}<span>${key}</span></label>`;
      })
      .join("")}</div>
    <div class="demo-result" role="status"></div>
  </div>`;
}
function markDemo(input) {
  const result = input.closest(".figure-demo").querySelector(".demo-result");
  const correct = input.value === guides[1].answer;
  result.textContent = correct
    ? "Chính xác! Hình tiếp theo là tam giác trắng với chấm xanh đậm."
    : "Chưa đúng. Thử so sánh màu của ô thứ nhất và ô thứ tư nhé.";
  result.classList.toggle("try-again", !correct);
}
function sample(i) {
  const m = mods[i],
    g = guides[i];
  const exercise = g.figures
    ? figureExercise(g)
    : `<p>${g.summary}</p>
 <div class="example" lang="en"><strong>${g.question}</strong>
 ${g.statement ? `<p>${g.statement}</p>` : ""}
 <ol type="A">${g.options.map((opt) => "<li>" + opt + "</li>").join("")}</ol></div>`;
  return `<details class="guide">
 <summary>${ic("study")} Câu mẫu và cách giải · ${g.skill}</summary>
 <div class="guide-body sample-body"><div>${exercise}
 <details class="solution"><summary>Xem đáp án và lời giải</summary>
 <h3>Giải thích nhanh</h3><p>${g.quick}</p><h3>Hiểu sâu hơn</h3><p>${g.deep}</p></details>
 </div><div class="guide-context"><h3>Luyện nâng cao</h3><p>${m.groups.join(" · ")}.</p>
 <p>${m.name} có ${m.n} câu hỏi và 10 bộ đề nâng cao. Mỗi đề gồm ${m.len} câu trong ${m.min} phút.</p>
 <div class="reference-links">
 <a href="https://www.testgorilla.com/${g.source}" target="_blank" rel="noopener">Dạng bài trên TestGorilla ${externalArrow()}</a>
 <a href="#about">Cách Cognia xây dựng bài luyện ${ic("right")}</a></div>
 </div></div></details>`;
}
function externalArrow() {
  return '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M5 15 15 5M5 5h10v10"/></svg>';
}
function introGuide() {
  const links = mods.map((m, i) => `
    <a href="#learn${i}" style="--skill:${color(i)}">
      ${m.logo}
      <span><b>${m.title}</b><small>${guides[i].skill}</small></span>
      <small>${m.n} câu</small>${ic("right")}
    </a>`).join("");
  const basic = mods.reduce((sum, m) => sum + m.base, 0);
  const total = mods.reduce((sum, m) => sum + m.n, 0);
  return `<details class="guide starter">
    <summary>${ic("study")} Lần đầu luyện Cognitive Test?</summary>
    <div class="guide-body">
      <p>Cognia có ${total.toLocaleString("vi-VN")} câu hỏi tiếng Anh kèm lời giải tiếng Việt. Nếu bạn đang ôn thi Management Trainee hoặc Fresher, hãy thử một câu mẫu trong học phần bạn quan tâm.</p>
      <div class="starter-grid">
        <section class="starter-skills">
          <h3>Chọn kỹ năng bạn muốn luyện</h3>
          ${links}
        </section>
        <section class="starter-plan">
          <h3>Gợi ý cách ôn</h3>
          <ol>
            <li><b>Làm quen từng dạng</b><p>Bắt đầu với ${basic} câu cơ bản. Khi bí, mở gợi ý rồi thử tự giải trước khi xem đáp án.</p></li>
            <li><b>Luyện tốc độ</b><p>Có ${total - basic} câu nâng cao chia thành 40 bộ đề. Xem lại những câu sai để biết mình cần luyện thêm dạng nào.</p></li>
            <li><b>Thi thử tổng hợp</b><p>Làm 93 câu trong 42 phút. Thi thử cho phép sửa đáp án trong từng phần. Thử thách sẽ khóa câu khi bạn chuyển tiếp.</p></li>
          </ol>
        </section>
      </div>
      <div class="starter-footer">
        <a href="#about">Về Cognia và nguồn tham khảo ${ic("right")}</a>
        <a href="#clock">${ic("clock")} Vào phòng thi</a>
      </div>
    </div>
  </details>`;
}
function aboutPage() {
  const steps = [
    [
      "study",
      "Làm quen từng dạng",
      "Chọn một kỹ năng và bắt đầu với câu cơ bản. Nếu chưa biết bắt đầu từ đâu, hãy mở gợi ý trước khi xem đáp án.",
    ],
    [
      "clock",
      "Thử sức với đồng hồ",
      "Mỗi học phần có 10 bộ đề nâng cao. Khi đã quen nhịp, bạn có thể làm một lượt tổng hợp 93 câu trong 42 phút.",
    ],
    [
      "stats",
      "Nhìn lại cách giải",
      "Xem cách suy luận bằng tiếng Việt, tìm dạng mình hay nhầm trong Thống kê rồi thử lại những câu đã bỏ qua.",
    ],
  ];
  return `<article class="public-about">
 <section class="about-hero">
   <div class="about-message">
     <div class="eyebrow">DỰ ÁN CỘNG ĐỒNG</div>
     <h1>Về Cognia</h1>
     <p>Mình làm Cognia để những bạn lần đầu gặp bài đánh giá tư duy khi ứng tuyển có một nơi luyện tập miễn phí, từ câu hỏi đầu tiên đến bài thi thử trọn vẹn.</p>
     <div class="about-actions"><a class="btn primary" href="#study">Chọn học phần ${ic("right")}</a>
     <a class="repo-link" href="https://github.com/lhducc/cognia" target="_blank" rel="noopener">Mã nguồn GitHub ${externalArrow()}</a></div>
   </div>
   <div class="about-art" aria-hidden="true">
     <div class="about-tiles">${mods.map((m) => `<span>${m.logo}</span>`).join("")}</div>
   </div>
 </section>
 <div class="about-layout">
   <section class="panel about-steps">
     <h2>Học cùng Cognia</h2>
     ${steps.map(([icon, title, copy]) => `<div class="about-step"><span>${ic(icon)}</span><div><h3>${title}</h3><p>${copy}</p></div></div>`).join("")}
   </section>
   <section class="panel about-sources">
     <h2>Nguồn tham khảo</h2>
     <p>Bạn có thể đối chiếu từng học phần với mô tả dạng bài công khai của TestGorilla.</p>
     ${mods.map((m, i) => `<a href="https://www.testgorilla.com/${guides[i].source}" target="_blank" rel="noopener">${m.logo}<div><b>${m.title}</b><small>${guides[i].skill}</small></div>${externalArrow()}</a>`).join("")}
   </section>
 </div>
 <section class="panel about-notes">
   <h2>Một vài điều cần biết</h2>
   <details><summary>Cognia chia cấp độ và tính điểm thế nào?</summary>
   <p>Ở phần Cơ bản, bạn tập nhận ra từng dạng bài. Phần Nâng cao kết hợp nhiều dạng và có thêm lựa chọn bấm giờ. Hai cấp độ này do Cognia sắp xếp để bạn dễ học.</p>
   <p>Điểm của bạn là số câu trả lời đúng. Kết quả giúp bạn theo dõi tiến độ cá nhân. Mỗi nhà tuyển dụng có thể dùng cấu trúc đề và cách tính điểm riêng.</p></details>
   <details><summary>Tiến độ luyện tập được lưu ở đâu?</summary>
   <p>Bạn không cần tạo tài khoản. Cognia lưu tiến độ trong trình duyệt trên thiết bị bạn đang dùng. Lịch sử không đồng bộ sang máy khác và sẽ mất nếu bạn xóa dữ liệu trang.</p></details>
   <details><summary>Mình có thể góp ý về một câu hỏi không?</summary>
   <p>Câu hỏi, đáp án và lời giải có thể còn sai sót. Khi xem lời giải, chọn <b>Báo lỗi câu hỏi</b>. Cognia sẽ gửi mã câu, thông tin đáp án và góp ý của bạn đến bảng Google Sheets riêng của dự án để mình kiểm tra. Bạn đừng gửi thông tin cá nhân nhé.</p></details>
 </section>
 <div class="about-credit"><p>Dự án cá nhân của <a href="https://github.com/lhducc" target="_blank" rel="noopener">lhducc ${externalArrow()}</a></p>
 <p>Cognia hoạt động độc lập, không đại diện hay liên kết với TestGorilla hoặc bất kỳ đơn vị tuyển dụng nào. Các bên này không bảo trợ hay xác nhận nội dung của dự án.</p></div>
 </article>`;
}
