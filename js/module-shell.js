// Use a separate document for each quiz to isolate its styles and keyboard controls.
function modulePage(m, dark) {
  const folder = "modules/" + m.key;
  const styles = [
    "css/fonts.css",
    folder + "/style.css",
    "css/modules.css",
    "css/advanced.css",
    "css/picker.css",
    "css/coach.css",
    "css/confirm.css",
    "css/feedback.css",
  ];
  const scripts = [
    "js/icons.js",
    "data/" + m.key + ".js",
    "data/" + m.key + "-advanced.js",
    "js/advanced.js",
    "js/confirm.js",
    "js/picker.js",
    ...(m.key === "numera" ? ["data/numera-insights.js"] : []),
    "js/feedback.js",
    ...(m.key === "verba" ? ["data/verba-insights.js"] : []),
    ...(m.key === "prisma" ? ["data/prisma-insights.js"] : []),
    "js/coach.js",
    ...(m.key === "forma" ? ["js/forma-study.js"] : []),
    "js/question-ux.js",
    "js/timer.js",
    folder + "/app.js",
  ];
  return (
    '<!doctype html><html lang="vi" class="' +
    (dark ? "dark" : "") +
    '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    m.name +
    " · " +
    m.title +
    "</title>" +
    styles.map((file) => '<link rel="stylesheet" href="' + file + '">').join("") +
    '<body><svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs><pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="white"/><rect width="2" height="4" fill="#233446"/></pattern></defs></svg><header><div class="wrap"><div class="logo">' +
    m.logo +
    m.name +
    '</div><nav id="nav"></nav><button onclick="book()" id="book"></button></div></header><main id="app"></main><dialog id="modal"></dialog>' +
    scripts.map((file) => '<script src="' + file + '"></script>').join("") +
    "</body></html>"
  );
}
