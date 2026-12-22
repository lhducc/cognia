const names = [
  "Xoay hình",
  "Di chuyển trên lưới",
  "Đếm và tô màu",
  "Hai quỹ đạo",
  "Dãy xen kẽ",
  "Đổi vị trí",
  "Bước nhảy tăng dần",
  "Phản chiếu",
  "Chồng lớp",
  "Ba quy luật",
];
const tips = [
  "Tìm một đầu nhọn làm mốc. So sánh góc quay giữa các khung.",
  "Đọc tám ô ngoài theo vòng tròn. Đừng tính ô ở giữa.",
  "Đếm các chấm đặc, kiểm tra giới hạn của vòng và màu của chúng.",
  "Theo dõi hai vành riêng biệt. Chúng có thể đi ngược chiều.",
  "Che lần lượt các khung chẵn và lẻ. Khung 6 tiếp nối khung 2 và 4.",
  "Theo dõi một ký hiệu qua từng bước và xem cặp nào đổi chỗ.",
  "Ghi số nấc đã đi giữa các khung thay vì chỉ nhớ vị trí.",
  "Dùng dấu chấm nhỏ để phân biệt phép lật với phép xoay.",
  "So sánh từng ô của hai khung liền nhau với khung sau chúng.",
  "Tách hướng mũi tên, vị trí chấm và số vạch thành ba dãy.",
];
const mod = (a, n = 8) => ((a % n) + n) % n,
  dir = (d) => (d > 0 ? "thuận chiều kim đồng hồ" : "ngược chiều kim đồng hồ"),
  clock = (d) => Math.abs(d) + " nấc " + dir(d);
const ink = "#162d49",
  teal = "#008776",
  line = "#b9ccda";
const circle = (x, y, r, c = ink, stroke = "none", w = 3) =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  c +
  '" stroke="' +
  stroke +
  '" stroke-width="' +
  w +
  '"/>';
const path = (d, c = ink, stroke = "none", w = 3) =>
  '<path d="' +
  d +
  '" fill="' +
  c +
  '" stroke="' +
  stroke +
  '" stroke-width="' +
  w +
  '" stroke-linejoin="round"/>';
const rot = (a, obj) => '<g transform="rotate(' + mod(a) * 45 + ' 50 50)">' + obj + "</g>";
const svg = (obj) => '<svg viewBox="0 0 100 100" aria-hidden="true">' + obj + "</svg>";
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const ring = (r, a, c) =>
  circle(50, 50, r, "none", line, 1.6) +
  many(8, (i) => rot(i, circle(50, 50 - r, 2, line))) +
  rot(a, circle(50, 50 - r, 6, c));
const arrow = (a, b = 0) => rot(a, path("M50 15L69 39H56V77H44V39H31Z", b ? "white" : ink, ink, 3.5));
const grid = path("M8 8H92V92H8Z M36 8V92 M64 8V92 M8 36H92 M8 64H92", "none", line, 1.8);
const cells = [1, 2, 5, 8, 7, 6, 3, 0];
function tile(i, c) {
  let x = (i % 3) * 28 + 22,
    y = Math.floor(i / 3) * 28 + 22;
  return circle(x, y, 9, c);
}
const icons3 = [
  circle(0, 0, 10, ink),
  path("M-9 -9H9V9H-9Z", teal),
  path("M0 -11L11 9H-11Z", "white", ink),
];
const abc = "ABCDE";
function make(id) {
  if(id>=250)return advanced[id-250];
  let t = Math.floor(id / 25),
    j = id % 25,
    a = j % 5,
    b = Math.floor(j / 5),
    sg = b % 2 ? -1 : 1,
    d = [1, -1, 2, -2, 3][b],
    u = mod(j * 3),
    v = mod(j * 5 + 2),
    ex,
    draw;
  let seq = (i) => u + i * d;
  switch (t) {
    case 0:
      draw = (i, p, q) => arrow(seq(i) + p, (a + i * (b % 2) + q) % 2);
      ex =
        "Mũi tên quay " +
        Math.abs(d) * 45 +
        "° " +
        dir(d) +
        " sau mỗi bước. Phần tô " +
        (b % 2 ? "luân phiên đặc và rỗng." : "giữ nguyên.");
      break;
    case 1:
      draw = (i, p, q) =>
        grid + tile(cells[mod(seq(i) + p)], ink) + tile(4, (i + a + q) % 2 ? teal : "white");
      ex =
        "Chấm đậm đi " +
        clock(d) +
        " trên viền. Chấm giữa lần lượt xuất hiện rồi biến mất hoặc ngược lại.";
      break;
    case 2: {
      let n = b + 5;
      draw = (i, p, q) => {
        let count = 1 + mod(a + i * sg + p, n),
          filled = 1 + mod(i + b + q, 2);
        return many(
          n,
          (k) =>
            '<g transform="rotate(' +
            (360 * k) / n +
            ' 50 50)">' +
            circle(
              50,
              18,
              8,
              k < count ? (filled === 1 ? teal : ink) : "white",
              k < count ? (filled === 1 ? teal : ink) : line,
              2.5,
            ) +
            "</g>",
        );
      };
      ex =
        "Số chấm đặc " +
        (sg > 0 ? "tăng một, sau " + n + " trở về 1" : "giảm một, sau 1 trở về " + n) +
        ". Các chấm đặc đổi màu sau mỗi bước.";
      break;
    }
    case 3: {
      let e = [-2, 1, -1, 3, -3][b];
      draw = (i, p, q) => ring(38, seq(i) + p, ink) + ring(18, v + e * i + q, teal);
      ex =
        "Mỗi bước, chấm ngoài đi " + clock(d) + ", chấm trong đi " + clock(e) + ". Mỗi vòng có 8 nấc.";
      break;
    }
    case 4: {
      let h = [-1, 2, 1, 3, -2][b];
      draw = (i, p, q) => arrow((i % 2 ? v + h * Math.floor(i / 2) : u + (d * i) / 2) + p, (i + q) % 2);
      ex =
        "Ở vị trí 1, 3, 5, mũi tên đặc quay " +
        clock(d) +
        ". Ở vị trí 2, 4, 6, mũi tên rỗng quay " +
        clock(h) +
        " mỗi lần (1 nấc = 45°). Tính từ hình 4 để chọn hình 6.";
      break;
    }
    case 5: {
      let pos = [
          [0, 1, 2],
          [0, 2, 1],
          [1, 0, 2],
          [1, 2, 0],
          [2, 0, 1],
        ][a].slice(),
        pairs = [
          [0, 1],
          [1, 2],
          [0, 2],
        ],
        order = [
          [0, 1],
          [1, 0],
          [0, 2],
          [2, 1],
          [1, 2],
        ][b];
      let states = [];
      for (let i = 0; i < 6; i++) {
        states.push(pos.slice());
        let [l, r] = pairs[order[i % 2]];
        [pos[l], pos[r]] = [pos[r], pos[l]];
      }
      draw = (i, p, q) => {
        let ar = states[i].slice();
        if (p) ar.reverse();
        if (q) ar.push(ar.shift());
        return ar
          .map((z, k) => '<g transform="translate(' + (20 + k * 30) + ' 50)">' + icons3[z] + "</g>")
          .join("");
      };
      let pair = (idx) => pairs[order[idx]].map((n) => n + 1).join(" và ");
      ex =
        "Đánh số từ trái qua phải. Đổi vị trí " +
        pair(0) +
        ", rồi đổi vị trí " +
        pair(1) +
        ". Lặp lại hai bước này. Từ hình 5 sang 6, đổi vị trí " +
        pair(0) +
        ".";
      break;
    }
    case 6: {
      let step = (b % 3) + 1;
      draw = (i, p, q) => ring(37, u + sg * (i * step + (i * (i - 1)) / 2) + p + q * 2, ink);
      ex =
        "Đếm theo chiều " +
        dir(sg) +
        ". Các bước nhảy là " +
        [0, 1, 2, 3, 4].map((n) => n + step).join(", ") +
        " nấc. Vì vậy bước cuối đi " +
        (step + 4) +
        " nấc.";
      break;
    }
    case 7: {
      let z = rot(a, path("M24 23H38V60H72V75H24Z") + circle(61, 34, 8, teal));
      let flip = ["ngang", "dọc", "chéo xuống", "chéo lên"],
        order = [
          [1, 0],
          [0, 1],
          [1, 2],
          [0, 3],
          [2, 3],
        ][b];
      let transforms = [
        "translate(0 100) scale(1 -1)",
        "translate(100 0) scale(-1 1)",
        "matrix(0 1 1 0 0 0)",
        "matrix(0 -1 -1 0 100 100)",
      ];
      function mirror(s, j) {
        return '<g transform="' + transforms[j] + '">' + s + "</g>";
      }
      draw = (i, p, q) => {
        let obj = z;
        for (let n = 0; n < i; n++) obj = mirror(obj, order[n % 2]);
        return rot(p * 2 + q * 4, obj);
      };
      ex =
        "Luân phiên lật qua trục " +
        flip[order[0]] +
        " rồi trục " +
        flip[order[1]] +
        " đi qua tâm. Bước thứ năm lật qua trục " +
        flip[order[0]] +
        ". Trục chéo xuống đi từ góc trên trái tới góc dưới phải.";
      break;
    }
    case 8: {
      let x = [13, 82, 275, 168, 372][a],
        y = [354, 157, 104, 293, 198][b],
        masks = [x, y];
      let spin = b < 2 ? 0 : b === 2 ? 1 : b === 3 ? 3 : 2;
      function turn(z) {
        return Array.from({ length: 9 }, (_, k) => k).reduce(
          (sum, k) => sum | (((z >> k) & 1) << ((k % 3) * 3 + 2 - Math.floor(k / 3))),
          0,
        );
      }
      while (masks.length < 6) {
        let z = masks.at(-1) ^ masks.at(-2);
        for (let m = 0; m < spin; m++) z = turn(z);
        masks.push(z);
      }
      ex = "";
      draw = (i, p, q) =>
        grid + many(9, (k) => (((masks[i] ^ (p ? 1 : 0) ^ (q ? 16 : 0)) >> k) & 1 ? tile(k, ink) : ""));
      ex = spin
        ? "Chồng hai hình liền trước rồi xóa các chấm trùng nhau. Xoay kết quả " +
          (spin === 3
            ? "90° ngược chiều kim đồng hồ"
            : spin === 1
              ? "90° thuận chiều kim đồng hồ"
              : "180°") +
          " để được khung tiếp theo."
        : "Chồng hai hình trước. Chỉ giữ chấm có mặt ở đúng một hình, xóa chấm trùng. Quy luật này tạo chu kỳ 3 hình, nên hình 6 giống hình 3.";
      ex +=
        " Đánh số ô từ 1 đến 9 theo từng hàng từ trái qua phải. Các ô có chấm là " +
        Array.from({ length: 9 }, (_, k) => k + 1)
          .filter((n) => (masks[5] >> (n - 1)) & 1)
          .join(", ") +
        ".";
      break;
    }
    case 9: {
      let e = [-1, 2, -2, 1, -3][b];
      draw = (i, p, q) =>
        ring(40, v + e * i + (p && q ? 0 : q), teal) +
        rot(
          seq(i) + (p && q ? 0 : p),
          path("M50 24L65 44H55V57H45V44H35Z") +
            many(1 + mod(i + a + Number(!!(p && q)), 3), (k) =>
              path("M39 " + (62 + 5 * k) + "h22", "none", ink, 3),
            ),
        );
      ex =
        "Mũi tên quay " +
        clock(d) +
        ", chấm đi " +
        clock(e) +
        " (1 nấc = 45°). Số vạch chạy theo vòng 1, 2, 3. Hình 6 có " +
        (1 + mod(5 + a, 3)) +
        " vạch.";
      break;
    }
  }
  const compass = ["trên", "trên phải", "phải", "dưới phải", "dưới", "dưới trái", "trái", "trên trái"];
  const at = (n) => compass[mod(n)];
  if (t === 0) ex += " Mũi tên cần hướng về phía " + at(seq(5)) + ".";
  if (t === 1)
    ex += " Chấm đậm ở ô " + at(seq(5)) + ", ô giữa " + ((5 + a) % 2 ? "có chấm xanh." : "để trống.");
  if (t === 2)
    ex +=
      " Cần " +
      (1 + mod(a + 5 * sg, b + 5)) +
      " chấm đặc màu " +
      ((5 + b) % 2 ? "xanh đậm." : "xanh ngọc.");
  if (t === 3 || t === 9) {
    let inc = (t === 3 ? [-2, 1, -1, 3, -3] : [-1, 2, -2, 1, -3])[b];
    ex +=
      " Kết quả có " +
      (t === 3 ? "chấm ngoài" : "mũi tên") +
      " ở hướng " +
      at(seq(5)) +
      " và chấm xanh ở hướng " +
      at(v + inc * 5) +
      ".";
  }
  if (t === 4) ex += " Hướng cần chọn là " + at(v + 2 * [-1, 2, 1, 3, -2][b]) + ".";
  if (t === 6) ex += " Chấm dừng ở phía " + at(u + sg * (5 * ((b % 3) + 1) + 10)) + ".";
  let options = [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
  ].map(([p, q]) => svg(draw(5, p * (a % 2 ? -1 : 1), q * ((a + b) % 2 ? -1 : 1))));
  return { t, ex, frames: many(5, (i) => "<div>" + svg(draw(i, 0, 0)) + "</div>"), options };
}
