// Use a separate document for each quiz to isolate its styles and keyboard controls.
function modulePage(m, dark) {
  const folder = "modules/" + m.key;
  const styles = ["css/fonts.css", folder + "/style.css", "css/modules.css"];
  const scripts = [
    "js/icons.js",
    "data/" + m.key + ".js",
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
    '<body><header><div class="wrap"><div class="logo">' +
    m.logo +
    m.name +
    '</div><nav id="nav"></nav><button onclick="book()" id="book"></button></div></header><main id="app"></main><dialog id="modal"></dialog>' +
    scripts.map((file) => '<script src="' + file + '"></script>').join("") +
    "</body></html>"
  );
}
