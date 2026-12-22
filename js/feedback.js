// Keep the on-screen option order with the report, including when reviewing a past attempt.
function reportLink(q, id, a, i) {
  if (!Number.isInteger(id) || id < 0 || id >= courseInfo.n) return "";
  const figure = courseInfo.key === "forma";
  const options = figure ? a.orders[i] : q.o;
  const label = (n) =>
    n == null || n < 0
      ? "Bỏ trống"
      : String.fromCharCode(65 + n) + (figure ? "" : " · " + plainText(String(options[n])));
  const data = {
    module: courseInfo.key,
    id,
    version: "2.3",
    group: (id >= courseInfo.base ? courseInfo.groups : courseInfo.basic)[+courseInfo.map[id]],
    correct: label(options.indexOf(figure ? 0 : q.a)),
    selected: label(figure ? a.ans[i] : options.indexOf(a.answers[i])),
    order: figure ? options.join(",") : "",
  };
  return `<button type="button" class="reportLink" data-report="${encodeURIComponent(JSON.stringify(data))}">${I("flag")} Báo lỗi câu hỏi</button>`;
}
const issueLabels = [
  "Đáp án chưa chính xác",
  "Giải thích chưa hợp lý",
  "Đề bài thiếu hoặc sai dữ kiện",
  "Lỗi hiển thị",
  "Khác",
];
const reportDialog = document.createElement("dialog");
reportDialog.id = "reportDialog";
reportDialog.setAttribute("aria-labelledby", "reportTitle");
document.body.append(reportDialog);
reportDialog.addEventListener("keydown", (e) => e.stopPropagation());
const recentReports = new Map();
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-report]");
  if (!button || reportDialog.open) return;
  const data = JSON.parse(decodeURIComponent(button.dataset.report));
  const m = courseInfo,
    adv = data.id >= m.base;
  const code =
    m.key.slice(0, 3).toUpperCase() +
    "-" +
    (adv ? "ADV" : "BAS") +
    "-" +
    String(data.id + 1 - (adv ? m.base : 0)).padStart(3, "0");
  const d = reportDialog;
  d.innerHTML = `<form>
 <div class="rpHead"><img alt="" width="38" height="38" src="assets/logos/${m.key}.svg"><div><h2 id="reportTitle">Báo lỗi câu hỏi</h2><small>${m.name} · ${adv ? "Nâng cao" : "Cơ bản"} · <span style="white-space:nowrap">${code}</span></small></div>
 <button type="button" aria-label="Đóng" data-dismiss>${I("close")}</button></div>
 <fieldset><legend>Bạn gặp vấn đề gì?</legend>
 ${issueLabels.map((name, i) => `<label><input type="radio" name="issue" value="${i}" required>${name}</label>`).join("")}</fieldset>
 <label for="rpText">Mô tả thêm <small>(không bắt buộc)</small></label>
 <textarea id="rpText" maxlength="500" placeholder="Bạn thấy chi tiết nào cần kiểm tra lại?"></textarea>
 <div class="rpInfo"><small>Cognia tự đính kèm mã câu và đáp án. Bạn đừng gửi thông tin cá nhân nhé.</small><small id="rpCount">0/500</small></div>
 <div role="status" class="rpStatus"></div>
 <div class="rpActions"><button type="button" data-dismiss>Hủy</button><button type="submit" class="primary">Gửi góp ý</button></div></form>`;
  const form = d.querySelector("form"),
    status = d.querySelector(".rpStatus"),
    note = form.querySelector("textarea"),
    send = form.querySelector('[type="submit"]');
  note.oninput = () => (d.querySelector("#rpCount").textContent = note.value.length + "/500");
  d.querySelectorAll("[data-dismiss]").forEach((b) => (b.onclick = () => d.close()));
  d.showModal();
  d.scrollTop = 0;
  function showThanks() {
    const height = d.offsetHeight;
    const next = ctx.review || s.finished || modal.open ? "Tiếp tục xem lại" : "Tiếp tục luyện tập";
    d.innerHTML = `<section class="rpThanks">
      <div class="rpMark">${I("check")}</div>
      <h2 id="reportTitle" tabindex="-1" aria-describedby="rpReceipt">Cảm ơn bạn đã góp ý!</h2>
      <p id="rpReceipt">Cognia đã ghi nhận góp ý của bạn cho câu hỏi <strong>${code}</strong>.</p>
      <button type="button" class="primary">${next}</button>
    </section>`;
    d.scrollTop = 0;
    const panel = d.firstElementChild;
    panel.querySelector("button").onclick = () => d.close();
    panel.querySelector("h2").focus({ preventScroll: true });
    const timer = setTimeout(() => {
      if (panel.isConnected && d.open) d.close();
    }, 2500);
    d.addEventListener("close", () => clearTimeout(timer), { once: true });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const shrink = d.animate([{ height: height + "px" }, { height: d.offsetHeight + "px" }], {
        duration: 270,
        easing: "cubic-bezier(.2,.8,.25,1)",
      });
      d.addEventListener("close", () => shrink.cancel(), { once: true });
    }
  }
  let busy = false;
  d.oncancel = (e) => {
    if (busy) e.preventDefault();
  };
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (busy) return;
    const issue = issueLabels[form.elements.issue.value],
      message = note.value.trim();
    const fingerprint = JSON.stringify([code, issue, message, data.selected, data.order]);
    let entry = recentReports.get(fingerprint);
    if (!entry) {
      entry = { requestId: crypto.randomUUID() };
      recentReports.set(fingerprint, entry);
    }
    if (entry.sent) {
      status.textContent = "Bạn đã gửi góp ý này rồi. Cảm ơn bạn!";
      return;
    }
    busy = true;
    const toggle = (state) => {
      form.setAttribute("aria-busy", String(state));
      form.querySelector("fieldset").inert = state;
      note.readOnly = state;
      form.querySelectorAll("button").forEach((el) => (el.disabled = state));
    };
    toggle(true);
    send.innerHTML = '<span class="rpSpinner" aria-hidden="true"></span>Đang gửi…';
    status.textContent = "";
    try {
      if (!["http:", "https:"].includes(parent.location.protocol)) throw Error();
      const response = await fetch(new URL("/api/feedback", parent.location.href), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, issue, message, requestId: entry.requestId }),
        signal: AbortSignal.timeout(18000),
      });
      if (!response.ok || (await response.json()).ok !== true) throw Error();
      entry.sent = true;
    } catch {
      status.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4v-.1"/></svg>
        <div><strong>Chưa xác nhận được góp ý</strong><br>Nội dung vẫn còn. Bạn thử gửi lại nhé.</div>`;
      send.textContent = "Gửi lại";
      toggle(false);
      send.focus({ preventScroll: true });
      d.scrollTop = d.scrollHeight;
      return;
    } finally {
      busy = false;
    }
    showThanks();
  };
});
