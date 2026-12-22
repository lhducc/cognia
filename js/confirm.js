// Shared by the dashboard and quiz documents. Keep the non-destructive option first in focus order.
function progressLine(attempt, name) {
  const total = (attempt.qs || attempt.list).length;
  return `Bạn đang làm <strong>câu ${attempt.i + 1}/${total}</strong> trong ${name}.`;
}

function confirmChoice({
  title,
  message,
  action,
  proceed,
  resume = "Tiếp tục làm bài",
  keep,
  extra = "",
  preferResume = true,
}) {
  pop(
    title,
    `<div class="decision">
    <p>${message}</p>${extra}
    <div class="decision-buttons">
      <button type="button" data-proceed class="${preferResume ? "" : "primary"}">${action}</button>
      <button type="button" data-resume class="${preferResume ? "primary" : ""}">${resume}</button>
    </div></div>`,
  );
  const yes = modal.querySelector("[data-proceed]");
  const back = modal.querySelector("[data-resume]");
  yes.onclick = () => {
    modal.close();
    proceed();
  };
  back.onclick = () => {
    modal.close();
    keep?.();
  };
  modal.querySelector(".decision-buttons .primary").focus({ preventScroll: true });
}
