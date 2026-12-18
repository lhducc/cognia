const get = (k) => memory[k] ?? null;
function put(k, v) {
  memory[k] = v;
  if (db) {
    try {
      let tx = db.transaction("store", "readwrite");
      tx.objectStore("store").put(v, k);
      tx.onabort = warn;
    } catch {
      warn();
    }
  }
}
function warn() {
  offline = true;
  if (!$("warning"))
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<div id="warning" style="background:#ffecbe;color:#754500;text-align:center;padding:6px">Không thể lưu bền vững trên trình duyệt này. Hãy giữ trang đang mở.</div>',
    );
}
function init() {
  return new Promise((resolve) => {
    try {
      let req = indexedDB.open("CogniaStudy1", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("store");
      req.onerror = () => {
        warn();
        resolve();
      };
      req.onsuccess = () => {
        db = req.result;
        let c = db.transaction("store").objectStore("store").openCursor();
        c.onsuccess = () => {
          let r = c.result;
          if (r) {
            memory[r.key] = r.value;
            r.continue();
          } else resolve();
        };
        c.onerror = () => {
          warn();
          resolve();
        };
      };
    } catch {
      warn();
      resolve();
    }
  });
}
function remember(i, s) {
  let seen = new Set(get("seen" + i) || []);
  questions(s).forEach((q, j) => {
    if (s.done[j] && ans(s)[j] != null) seen.add(q.id ?? q);
  });
  if (seen.size !== (get("seen" + i) || []).length) put("seen" + i, [...seen]);
}
function log(i, s) {
  remember(i, s);
  put("logs" + i, [s, ...(get("logs" + i) || [])].slice(0, 30));
}
function saveChild(obj) {
  let a = session;
  if (!a || a.review) return;
  let i = a.i,
    s = JSON.parse(JSON.stringify(obj));
  if (a.full) {
    let r = get("run");
    if (!r || i !== r.parts.length) return;
    r.current = s;
    put("run", r);
    return;
  }
  let prev = get("state" + i);
  if (s.finished && prev?.finished !== s.finished) log(i, s);
  else remember(i, s);
  put("state" + i, s);
}
