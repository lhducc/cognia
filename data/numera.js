const types = [
  "Tất cả",
  "Phần trăm",
  "Tỉ lệ & phân số",
  "Dãy số",
  "Bảng dữ liệu",
  "Biểu đồ",
  "Tính nhanh & ước lượng",
  "Thống kê",
  "Tốc độ & năng suất",
  "Toán kinh doanh",
  "Suy luận nhiều bước",
];
const shuffle = (a) => {
  for (let i = a.length - 1; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const tab = (rows) =>
  "<table>" +
  rows
    .map(
      (row, i) =>
        "<tr>" +
        row
          .split("|")
          .map((c) => (i ? "<td>" + c + "</td>" : "<th>" + c + "</th>"))
          .join("") +
        "</tr>",
    )
    .join("") +
  "</table>";
function pie() {
  return (
    '<div class="chart"><strong>Annual budget by department</strong><div class="row" style="justify-content:center;flex-wrap:wrap;padding:14px"><div style="background:conic-gradient(#3774ee 40%,#38b9af 40% 70%,#ffb854 70% 90%,#97a7bd 90%);width:150px;height:150px;border-radius:50%"></div><div>' +
    ["Sales 40%", "Operations 30%", "Research 20%", "HR 10%"]
      .map(
        (a, i) =>
          '<div><i class="dot" style="background:' +
          ["#3774ee", "#38b9af", "#ffb854", "#97a7bd"][i] +
          '"></i>' +
          a +
          "</div>",
      )
      .join("") +
    "</div></div></div>"
  );
}
function bank(fixed) {
  let qs = [],
    r = (n) => (fixed ? Math.floor(n / 2) : Math.floor(Math.random() * n)),
    k = 2 + r(7),
    m = 2 + r(4),
    x = 10 * k,
    y = 10 * m;
  function add(t, q, a, b, c, d, h, e, v = "") {
    qs.push({ t, q, a: String(a), o: shuffle([a, b, c, d].map(String)), h, e, v });
  }
  function bars(a, b, title = "Units sold", labels = ["Product A", "Product B"]) {
    return (
      '<div class="chart"><div class="row"><strong>' +
      title +
      '</strong><div><span class="dot" style="background:#3774ee"></span>' +
      labels[0] +
      '　<span class="dot" style="background:#38b9af"></span>' +
      labels[1] +
      '</div></div><div class="plot">' +
      [0, 100, 200, 300, 400, 500]
        .map((n) => '<div class="tick" style="bottom:' + n / 5 + '%"><span>' + n + "</span></div>")
        .join("") +
      a
        .map(
          (n, i) =>
            '<div class="pair"><div class="bar" title="' +
            n +
            '" style="height:' +
            n / 5 +
            '%"></div><div class="bar" title="' +
            b[i] +
            '" style="height:' +
            b[i] / 5 +
            '%"></div><b>Q' +
            (i + 1) +
            "</b></div>",
        )
        .join("") +
      "</div></div>"
    );
  }

  let z = 3 + r(3);
  add(
    1,
    "By what percentage did sales of Product A increase from Q1 to Q3?",
    (z - 2) * 50 + "%",
    "25%",
    "75%",
    z == 3 ? "100%" : "50%",
    "Chỉ đọc các cột màu xanh dương. Lấy mức tăng chia cho số bán ở Q1.",
    "Q1 bán 200 sản phẩm và Q3 bán " +
      z * 100 +
      ". Mức tăng là (" +
      z * 100 +
      " − 200) ÷ 200 × 100 = " +
      (z - 2) * 50 +
      "%.",
    bars([200, 300, z * 100, 400], [100, 200, 200, 300]),
  );
  add(
    1,
    "If Research receives $" + 2 * x + ", how much more does Sales receive than Operations?",
    x,
    2 * x,
    3 * x,
    4 * x,
    "Dùng ngân sách Research để tìm giá trị của 10% tổng ngân sách.",
    "Sales và Operations chênh nhau 40% − 30% = 10% tổng ngân sách, bằng một nửa mức 20% của Research. Chênh lệch là " +
      x +
      " USD.",
    pie(),
  );
  add(
    1,
    "In which quarter did online orders account for the largest share of total orders?",
    "Q2",
    "Q1",
    "Q3",
    "Q4",
    "So sánh tỉ trọng thay vì số đơn tuyệt đối.",
    "Tỉ trọng online lần lượt là 50%, 75%, khoảng 57% và 60%. Q2 cao nhất vì 300 ÷ 400 = 75%.",
    bars([200, 300, 400, 300], [200, 100, 300, 200], "Orders", ["Online", "In-store"]),
  );
  add(
    1,
    "What was the average quarterly output in tons?",
    250,
    300,
    200,
    350,
    "Cộng sản lượng của cả bốn quý rồi chia cho 4.",
    "(100 + 300 + 200 + 400) ÷ 4 = 250.",
    '<div class="chart"><strong>Output (tons)</strong><svg viewBox="0 0 400 155" style="width:100%;height:auto;max-height:190px"><path d="M40 20H380M40 50H380M40 80H380M40 110H380M40 140H380" stroke="#d6dfee"/><path d="M60 110L160 50 260 80 360 20" stroke="#3774ee" fill="none" stroke-width="3"/>' +
      [100, 300, 200, 400]
        .map(
          (n, i) =>
            '<circle cx="' +
            (60 + i * 100) +
            '" cy="' +
            (140 - n * 0.3) +
            '" r="5" fill="#3774ee"/><text x="' +
            (50 + i * 100) +
            '" y="154">Q' +
            (i + 1) +
            '</text><text x="5" y="' +
            (24 + i * 30) +
            '">' +
            (400 - 100 * i) +
            "</text>",
        )
        .join("") +
      "</svg></div>",
  );
  add(
    2,
    `After a 20% discount, a desk costs $${8 * x}. What was its original price?`,
    "$" + 10 * x,
    "$" + 9 * x,
    "$" + 12 * x,
    "$" + 11 * x,
    "Giá sau giảm bằng 80% giá gốc.",
    8 * x + " ÷ 0,8 = " + 10 * x + " USD.",
  );
  add(
    2,
    `A team splits a bonus of $${8 * x} in the ratio 3 : 5. How much is the larger share?`,
    5 * x,
    3 * x,
    4 * x,
    6 * x,
    "Tổng cộng có 8 phần bằng nhau.",
    8 * x + " ÷ 8 × 5 = " + 5 * x + " USD.",
  );
  add(
    2,
    `Of ${20 * k} tickets, 3/5 were sold online. One quarter of the online tickets were refunded. How many online tickets were kept?`,
    9 * k,
    12 * k,
    3 * k,
    15 * k,
    "Có hai bước liên tiếp. Tính số vé online rồi giữ lại 3/4.",
    20 * k + " × 3/5 × 3/4 = " + 9 * k + " vé.",
  );
  add(
    2,
    "A price rises by 20% and then falls by 20%. What is the overall change?",
    "4% decrease",
    "No change",
    "4% increase",
    "8% decrease",
    "Thử với giá ban đầu là 100.",
    "Giá tăng từ 100 lên 120 rồi giảm 24 xuống 96, tức giảm 4%.",
  );
  function seq(a, b, c, d, e, h, f) {
    add(
      3,
      "Which number comes next in the sequence?",
      b,
      c,
      d,
      e,
      h,
      f,
      '<div class="series">' +
        a.join("　").replaceAll("　", " , ") +
        ' , <span class="blue">?</span></div>',
    );
  }
  seq(
    [k, k + 3, k + 9, k + 18, k + 30],
    k + 45,
    k + 42,
    k + 48,
    k + 44,
    "Xét hiệu hai số liền nhau.",
    "Các hiệu là 3, 6, 9, 12. Cộng tiếp 15 vào " + (k + 30) + " được " + (k + 45) + ".",
  );
  seq(
    [m, 2 * m + 1, 4 * m + 3, 8 * m + 7],
    16 * m + 15,
    16 * m + 14,
    16 * m + 16,
    12 * m + 11,
    "Thử nhân đôi rồi điều chỉnh một đơn vị.",
    "Mỗi bước nhân 2 rồi cộng 1. Số tiếp theo là " + (8 * m + 7) + " × 2 + 1 = " + (16 * m + 15) + ".",
  );
  seq(
    [k, k + 5, k + 3, k + 8, k + 6, k + 11],
    k + 9,
    k + 16,
    k + 13,
    k + 8,
    "Chú ý hai phép tính luân phiên.",
    "Lần lượt cộng 5 rồi trừ 2. Bước này lấy " + (k + 11) + " − 2 = " + (k + 9) + ".",
  );
  seq(
    [81 * m, 27 * m, 9 * m, 3 * m],
    m,
    2 * m,
    0,
    3 * m - 1,
    "Thử lấy số trước chia số sau.",
    "Mỗi bước chia cho 3. Ta có " + 3 * m + " ÷ 3 = " + m + ".",
  );
  let v = tab([
    "Branch|Revenue ($)|Costs ($)",
    "North|" + 12 * x + "|" + 9 * x,
    "South|" + 10 * x + "|" + 6 * x,
    "West|" + 15 * x + "|" + 12 * x,
  ]);
  add(
    4,
    "What is the combined profit of all three branches?",
    10 * x,
    9 * x,
    12 * x,
    37 * x,
    "Lợi nhuận bằng doanh thu trừ chi phí.",
    "Lợi nhuận ba chi nhánh lần lượt là " +
      3 * x +
      ", " +
      4 * x +
      " và " +
      3 * x +
      " USD. Tổng là " +
      10 * x +
      " USD.",
    v,
  );
  add(
    4,
    "Which branch has the highest profit margin (profit divided by revenue)?",
    "South",
    "North",
    "West",
    "All equal",
    "Tính lợi nhuận rồi chia cho doanh thu của từng chi nhánh.",
    "North đạt 3/12 = 25%, South đạt 4/10 = 40%, West đạt 3/15 = 20%.",
    v,
  );
  add(
    4,
    "What percentage of all applicants were hired?",
    "15%",
    "12%",
    "20%",
    "18%",
    "Cộng từng cột trước khi chia.",
    "Có 60 người được tuyển trong 400 ứng viên. 60 ÷ 400 = 15%.",
    tab(["Role|Applicants|Hired", "Sales|100|20", "Design|50|10", "Support|250|30"]),
  );
  add(
    4,
    "How many units were still in stock at the end of Tuesday?",
    7 * y,
    8 * y,
    6 * y,
    9 * y,
    "Tồn kho cuối ngày bằng tồn đầu ngày cộng nhập, trừ bán.",
    "Tồn cuối thứ Hai là " +
      5 * y +
      " + " +
      4 * y +
      " − " +
      2 * y +
      " = " +
      7 * y +
      ". Thứ Ba nhập bằng bán nên tồn kho giữ nguyên.",
    tab([
      "Day|Opening stock|Received|Sold",
      "Mon|" + 5 * y + "|" + 4 * y + "|" + 2 * y,
      "Tue|?|" + 3 * y + "|" + 3 * y,
    ]),
  );
  add(
    5,
    `Four identical machines produce ${12 * x} parts in 3 hours. At the same rate, how many parts can six machines produce in 5 hours?`,
    30 * x,
    18 * x,
    24 * x,
    36 * x,
    "Tìm năng suất của một máy trong một giờ.",
    12 * x +
      " ÷ (4 × 3) = " +
      x +
      " sản phẩm mỗi máy mỗi giờ. Sáu máy trong 5 giờ làm được " +
      30 * x +
      " sản phẩm.",
  );
  add(
    5,
    `A van travels ${3 * y} km at ${y} km/h, then ${3 * y} km at ${y * 1.5} km/h. What is its average speed in km/h?`,
    1.2 * y,
    1.25 * y,
    y,
    1.5 * y,
    "Lấy tổng quãng đường chia tổng thời gian.",
    "Hai chặng mất 3 giờ và 2 giờ. Vận tốc trung bình là " + 6 * y + " ÷ 5 = " + 1.2 * y + " km/h.",
  );
  add(
    5,
    `A supplier packs ${12 * x + 3} items into boxes holding 12 items each. What is the minimum number of boxes needed?`,
    x + 1,
    x,
    x + 2,
    x + 3,
    "Các món còn dư cũng cần một hộp.",
    x + " hộp đầy và 3 món dư cần thêm 1 hộp, tổng cộng " + (x + 1) + " hộp.",
  );
  add(
    5,
    `A shop buys ${x} mugs for $6 each. It sells 80% at $10 each and the rest at $5 each. What is its total profit?`,
    3 * x,
    4 * x,
    2 * x,
    9 * x,
    "Tính doanh thu của hai nhóm rồi trừ chi phí mua toàn bộ cốc.",
    "Giá bán bình quân là 0,8 × 10 + 0,2 × 5 = 9 USD. Lãi là (9 − 6) × " + x + " = " + 3 * x + " USD.",
  );

  // Additional exercises. The first option is shuffled with the distractors by add().
  function rows(t, src, visuals = []) {
    src
      .trim()
      .split("\n")
      .forEach((line, i) => {
        let [q, a, b, c, d, h, e] = line.split("|");
        add(t, q, a, b, c, d, h, e, visuals[i]);
      });
  }
  rows(
    1,
    `
In which quarter was the shortfall against target largest?|Q3|Q1|Q2|Q4|Tính chỉ tiêu trừ thực tế từng quý.|Các mức thiếu lần lượt là 100, 0, 200 và 100. Q3 thiếu nhiều nhất.
What was the ratio of total exports to domestic sales in the first half of the year?|3 : 5|5 : 3|1 : 2|2 : 3|Nửa đầu năm chỉ gồm Q1 và Q2.|Xuất khẩu 100 + 200 = 300, nội địa 300 + 200 = 500. Rút gọn được 3 : 5.
If the full budget is $${10 * x}, how much remains after Sales and HR are funded?|$${5 * x}|$${4 * x}|$${6 * x}|$${7 * x}|Tìm phần trăm còn lại trước.|100% − 40% − 10% = 50%. Một nửa ngân sách là ${5 * x} USD.
Each new customer pays $20 and each returning customer pays $15. What is Q2 revenue?|$8,500|$9,000|$7,500|$10,000|Nhân riêng số khách từng nhóm với mức chi tương ứng.|200 × 20 + 300 × 15 = 8.500 USD.
Between which consecutive quarters did combined output fall the most?|Q2 to Q3|Q1 to Q2|Q3 to Q4|It never fell|Cộng hai cột mỗi quý trước khi tìm mức giảm.|Tổng lần lượt là 600, 800, 400, 300. Từ Q2 sang Q3 giảm 400.
If 20% of the Sales budget is moved to HR, what percentage of the total budget will HR have?|18%|30%|12%|20%|20% được tính trên phần ngân sách Sales.|Chuyển 20% × 40% = 8% tổng ngân sách. HR tăng từ 10% lên 18%.
`,
    [
      bars([200, 300, 200, 400], [300, 300, 400, 500], "Units", ["Actual", "Target"]),
      bars([100, 200, 400, 300], [300, 200, 200, 500], "Units sold", ["Exports", "Domestic"]),
      pie(),
      bars([100, 200, 300, 400], [300, 300, 200, 100], "Customers", ["New", "Returning"]),
      bars([400, 500, 100, 200], [200, 300, 300, 100], "Output", ["Site A", "Site B"]),
      pie(),
    ],
  );
  rows(
    2,
    `
A subscription rises from $${4 * x} to $${5 * x}. What percentage cut would restore the original price?|20%|25%|15%|30%|Dùng giá sau tăng làm mẫu số.|Mức giảm ${x} chia cho giá mới ${5 * x} bằng 20%.
A conversion rate rises from 8% to 12%. What is the increase in percentage points?|4|50|1.5|33.3|Phân biệt điểm phần trăm với tốc độ tăng.|12 − 8 = 4 điểm phần trăm. Mức tăng tương đối mới là 50%.
A : B = 2 : 3 and B : C = 4 : 5. What is A : C?|8 : 15|2 : 5|3 : 4|5 : 8|Quy đồng số phần của B.|Đưa B về 12 phần. A là 8 phần và C là 15 phần.
A tank is 2/5 full. Adding ${3 * x} liters makes it 7/10 full. What is its capacity in liters?|${10 * x}|${7 * x}|${5 * x}|${12 * x}|Tìm phân số dung tích vừa được thêm.|7/10 − 2/5 = 3/10. Lấy ${3 * x} chia 0,3 được ${10 * x} lít.
A team has ${3 * k} designers and ${5 * k} engineers. How many designers must join for designers to make up 50%?|${2 * k}|${k}|${3 * k}|${4 * k}|Một nửa nghĩa là hai nhóm bằng nhau.|Số kỹ sư giữ nguyên. Cần thêm ${5 * k} − ${3 * k} = ${2 * k} người.
A store applies discounts of 10% and 30% in succession. What is the effective discount?|37%|40%|63%|27%|Nhân hai tỉ lệ giá còn lại.|Giá còn 0,9 × 0,7 = 0,63 lần giá gốc, tức giảm 37%.
`,
  );
  rows(
    3,
    `
Which number replaces the question mark?|25|20|24|30|Nhận diện các số chính phương.|Đây là bình phương của 2 đến 7. Số thiếu là 5² = 25.
What is the next number?|34|32|35|29|Xét tổng hai số đứng ngay trước.|Mỗi số là tổng hai số trước. 13 + 21 = 34.
Which number is missing?|24|20|18|22|Đọc riêng các vị trí lẻ và chẵn.|Dãy lẻ là 3, 6, 12, 24. Dãy chẵn là 30, 27, 24, 21.
Which number comes next?|720|600|240|840|So sánh thương của các cặp liên tiếp.|Các hệ số lần lượt là 2, 3, 4, 5. Bước tiếp theo là 120 × 6 = 720.
Which number comes next?|−32|32|−24|64|Chú ý cả dấu và độ lớn.|Nhân liên tiếp với −2 nên 16 × (−2) = −32.
Which number comes next?|1.25|1.75|1.5|2.25|Đổi các số thập phân thành hiệu liên tiếp.|Lần lượt trừ 0,25, 0,5, 0,75 rồi 1. Tiếp theo trừ 1,25 khỏi 2,5.
`,
    [
      "4 9 16 ? 36 49",
      "2 3 5 8 13 21 ?",
      "3 30 6 27 12 24 ? 21",
      "1 2 6 24 120 ?",
      "1 −2 4 −8 16 ?",
      "5 4.75 4.25 3.5 2.5 ?",
    ].map((a) => '<div class="series">' + a.split(" ").join(" , ") + "</div>"),
  );
  rows(
    4,
    `
Which channel had the lowest cost per sale?|Email|Search|Social|All equal|Chia chi phí cho số đơn hàng.|Chi phí mỗi đơn lần lượt là 5, 6 và 8 USD. Email thấp nhất.
What is the missing April figure if the four-month average is ${5 * x}?|${6 * x}|${5 * x}|${4 * x}|${7 * x}|Nhân trung bình với số tháng.|Tổng cần đạt ${20 * x}, ba tháng đầu đạt ${14 * x}. Tháng 4 cần ${6 * x}.
Which product earned the most total profit?|B|A|C|A and C tied for first|Nhân lãi mỗi sản phẩm với số bán.|A lãi 4 × 50 = 200 USD, B lãi 3 × 100 = 300 USD, C lãi 5 × 40 = 200 USD.
Which region had the largest percentage increase in users?|East|North|West|All equal|So sánh theo quy mô năm đầu.|North tăng 20%, East tăng 30%, West tăng 25%. Mức tăng tuyệt đối lớn nhất thuộc North.
What proportion of all staff are remote engineers?|15%|30%|25%|60%|Mẫu số là tổng nhân viên của cả hai bộ phận.|Có 30 kỹ sư từ xa trong 200 người. 30 ÷ 200 = 15%.
Which supplier is cheapest for exactly 100 units, including one delivery fee?|B|A|C|A and B tie|Cộng phí giao một lần cho mỗi phương án.|Tổng giá A là 240 USD, B là 230 USD, C là 250 USD.
`,
    [
      ["Channel|Spend ($)|Sales", "Email|300|60", "Search|600|100", "Social|400|50"],
      ["Jan|Feb|Mar|Apr", 3 * x + "|" + 5 * x + "|" + 6 * x + "|?"],
      ["Item|Cost ($)|Price ($)|Sold", "A|6|10|50", "B|5|8|100", "C|9|14|40"],
      ["Region|2024|2025", "North|500|600", "East|100|130", "West|200|250"],
      ["Team|Remote|On-site", "Engineering|30|70", "Sales|20|80"],
      ["Supplier|Unit ($)|Delivery ($)", "A|2.00|40", "B|2.20|10", "C|2.50|0"],
    ].map(tab),
  );
  rows(
    5,
    `
One pump fills a tank in 6 hours and another in 3 hours. How long do both take together?|2 hours|4.5 hours|1.5 hours|9 hours|Cộng phần bể mỗi máy bơm được trong một giờ.|1/6 + 1/3 = 1/2 bể mỗi giờ. Cần 2 giờ.
A train leaves at 22:45 and arrives at 01:20 the next day. How long is the trip?|2 h 35 min|3 h 25 min|2 h 25 min|3 h 35 min|Tách thời gian ở mốc nửa đêm.|Từ 22 giờ 45 đến nửa đêm là 75 phút, sau đó thêm 80 phút, tổng 155 phút.
A rectangular floor is ${k} m by 6 m. Each tile is 50 cm by 50 cm. How many tiles cover it without gaps?|${24 * k}|${12 * k}|${6 * k}|${36 * k}|Đổi cạnh viên gạch sang mét trước khi tính diện tích.|Diện tích sàn là ${6 * k} m². Mỗi viên có diện tích 0,25 m² nên cần ${24 * k} viên.
A courier drives at 72 km/h. How far does the courier travel in 25 minutes?|30 km|28 km|36 km|18 km|Đổi 25 phút sang phần của một giờ.|72 × 25 ÷ 60 = 30 km.
A 12-liter mixture is 25% juice. How many liters of water must be added to make it 15% juice?|8|5|3|20|Thể tích nước ép nguyên chất giữ nguyên.|Có 3 lít nước ép. Tổng mới là 3 ÷ 0,15 = 20 lít nên thêm 8 lít.
Six workers finish a job in ${2 * k} days. After ${k} days, two more join. How many more days are needed at equal productivity?|${0.75 * k}|${1.5 * k}|${k}|${0.5 * k}|Tính số ngày công còn lại.|Còn ${6 * k} ngày công. Chia đều cho 8 người được ${0.75 * k} ngày.
`,
  );
  rows(
    6,
    `
Which value is closest to 49.8 × 20.2?|1,000|900|1,200|100|Làm tròn hai thừa số.|50 × 20 = 1.000, gần tích thực 1.005,96 nhất.
What is 17.5% of 398, rounded to the nearest whole number?|70|68|72|75|Lấy 17,5% của 400 rồi điều chỉnh.|70 − 0,35 = 69,65, làm tròn thành 70.
Which fraction is largest?|7/9|3/4|5/7|11/15|So sánh dưới dạng số thập phân.|7/9 ≈ 0,778 lớn hơn 0,75, 0,714 và 0,733.
Which value is closest to 5,988 ÷ 30.1?|200|20|180|220|Dùng hai số tròn gần nhất.|6.000 ÷ 30 = 200. Thương thật xấp xỉ 198,94.
What is 48 ÷ (3 + 5) × 2²?|24|12|6|96|Tính trong ngoặc và lũy thừa trước.|48 ÷ 8 × 4 = 6 × 4 = 24.
Which value is equivalent to 0.035?|3.5%|0.35%|35%|0.035%|Đổi sang phần trăm bằng cách nhân 100.|0,035 × 100 = 3,5 nên kết quả là 3,5%.
What is 2⅓ minus ¾?|1 7/12|1 5/12|2 1/12|1 1/3|Quy đồng mẫu số về 12.|7/3 − 3/4 = (28 − 9)/12 = 19/12 = 1 và 7/12.
What is the smallest multiple of 12 greater than 250?|252|240|264|256|Xét bội của 12 gần 250.|12 × 20 = 240, cộng thêm 12 được 252.
A report lists revenue as 3.46 in millions of dollars. What is this in thousands of dollars?|3,460|346|34,600|0.00346|Một triệu gồm một nghìn lần một nghìn.|3,46 × 1.000 = 3.460 nghìn USD.
Which of the following is closest to √630?|25|21|27|31|Tìm số chính phương gần 630.|25² = 625, còn 26² = 676. Căn bậc hai của 630 xấp xỉ 25,1.
`,
  );
  rows(
    7,
    `
A class of 20 averages 70 points and a class of 30 averages 80. What is the combined mean?|76|75|74|78|Tính tổng điểm từng lớp.|(20 × 70 + 30 × 80) ÷ 50 = 76.
What is the median of 18, 7, 22, 10, 9 and 14?|12|14|10|13|Sắp xếp rồi lấy trung bình hai số giữa.|Dãy tăng là 7, 9, 10, 14, 18, 22. Trung vị bằng (10 + 14) ÷ 2 = 12.
The mean of five values is 32. If 48 is removed, what is the new mean?|28|30|24|26|Trừ giá trị bị loại khỏi tổng ban đầu.|(5 × 32 − 48) ÷ 4 = 28.
The average of six scores is 68. One score was entered as 38 instead of 68. What is the corrected average?|73|63|70|75|Phân bổ phần chênh lệch cho cả sáu điểm.|Tổng tăng 30 nên trung bình tăng 30 ÷ 6 = 5, đạt 73.
A project counts for 40% of a grade and an exam for 60%. With 75 on the project, what exam score gives an overall 84?|90|89|87|96|Trừ phần điểm dự án trước.|Dự án đóng góp 30 điểm. Cần (84 − 30) ÷ 0,6 = 90 điểm thi.
Which number occurs most often in 8, 5, 3, 8, 6, 5, 8, 9?|8|5|6|9|Đếm số lần xuất hiện.|Số 8 xuất hiện 3 lần, số 5 xuất hiện 2 lần, các số còn lại chỉ 1 lần.
Temperatures ranged from −7°C to 13°C. What was the range?|20°C|6°C|13°C|7°C|Lấy giá trị lớn nhất trừ giá trị nhỏ nhất.|13 − (−7) = 20°C.
Over four days a shop averaged ${x} orders per day. How many orders are needed on day five to raise the daily average by 4?|${x + 20}|${x + 4}|${x + 16}|${x + 8}|Mức tăng trung bình áp dụng cho cả năm ngày.|5 × ${x + 4} − 4 × ${x} = ${x + 20} đơn.
A factory rejects 2% of 500 items and 6% of 1,500 items. What is the overall rejection rate?|5%|4%|3%|8%|Tính số sản phẩm bị loại trước.|Có 10 + 90 = 100 sản phẩm bị loại trên 2.000, tức 5%.
The mean of three consecutive even integers is ${x}. What is the largest?|${x + 2}|${x + 1}|${x + 4}|${x - 2}|Trung bình là số ở giữa.|Ba số chẵn liên tiếp cách nhau 2 đơn vị nên số lớn nhất là ${x} + 2 = ${x + 2}.
`,
  );
  rows(
    8,
    `
At €1 = $1.20, how many euros can be bought with $${12 * x}, with no fees?|€${10 * x}|€${12 * x}|€${15 * x}|€${8 * x}|Xác định số USD cần cho mỗi euro.|Lấy ${12 * x} USD chia 1,2 được ${10 * x} EUR.
A product costs $${x} to make. What selling price gives a 20% profit margin on sales?|$${1.25 * x}|$${1.2 * x}|$${1.5 * x}|$${0.8 * x}|Chi phí bằng 80% giá bán.|Giá bán = ${x} ÷ 0,8 = ${1.25 * x} USD. Cộng 20% vào chi phí sẽ cho một tỉ lệ khác.
A firm has fixed costs of $${6 * x}. It sells each item for $15 with a variable cost of $9. How many units must it sell to break even?|${x}|${2 * x}|${3 * x}|${x / 2}|Mỗi đơn vị đóng góp bao nhiêu để bù chi phí cố định?|Mỗi sản phẩm đóng góp 15 − 9 = 6 USD. Hòa vốn tại ${6 * x} ÷ 6 = ${x} sản phẩm.
A salesperson earns 4% commission only on sales above $5,000. What commission is earned on $8,500?|$140|$340|$200|$350|Chỉ phần vượt ngưỡng được tính hoa hồng.|(8.500 − 5.000) × 0,04 = 140 USD.
An invoice of $${11 * x} includes 10% tax. How much of the invoice is tax?|$${x}|$${11 * k}|$${2 * x}|$${10 * x}|Giá hóa đơn bằng 110% giá chưa thuế.|Thuế chiếm 10/110 của hóa đơn nên bằng ${x} USD.
Revenue grows by 10% each year for two years. What is the total growth?|21%|20%|22%|19%|Năm sau lấy doanh thu năm trước làm gốc.|1,1 × 1,1 = 1,21 lần ban đầu, tức tăng 21%.
Plan A costs $30 plus $2 per visit. Plan B costs $10 plus $4 per visit. At how many visits do they cost the same?|10|5|15|20|So sánh chênh lệch phí cố định và phí mỗi lần.|Phí cố định lệch 20 USD, mỗi lần lệch 2 USD. Sau 10 lần cả hai đều tốn 50 USD.
A store sells 3 items for the price of 2. If each normally costs $${k}, what is the lowest price for 8 items?|$${6 * k}|$${5 * k}|$${7 * k}|$${8 * k}|Tách thành các nhóm đủ ba món.|Hai nhóm ba món tính tiền 4 món. Hai món lẻ tính đủ, tổng cộng 6 × ${k} = ${6 * k} USD.
A company's sales grow by 20% while its market grows by 50%. If its initial market share was 25%, what is its new share?|20%|30%|15%|22.5%|Cho quy mô thị trường ban đầu bằng 100.|Doanh số từ 25 lên 30, thị trường từ 100 lên 150. Thị phần mới là 30 ÷ 150 = 20%.
A factory ships 95% of its output. Of the shipped units, 4% are returned. How many of ${500 * k} units are shipped and kept?|${456 * k}|${455 * k}|${475 * k}|${480 * k}|Tỉ lệ giữ lại tính trên số đã giao.|Số giao thành công và được giữ lại là ${500 * k} × 0,95 × 0,96 = ${456 * k}.
`,
  );

  return qs;
}
const extra = [
  "1",
  "M A survey had 480 respondents, 35% of whom selected A. How many more selected B if everyone chose exactly one of A or B?|144;168;312;72|So sánh hai tỉ trọng.|B chiếm 65%, hơn A 30 điểm phần trăm. Chênh lệch là 480 × 0,30 = 144.",
  "E A team completed 84 of its 120 tasks. What percentage remains?|30%;70%;36%;40%|Tìm số việc chưa xong.|Còn 36 việc. 36 ÷ 120 = 30%.",
  "M An error rate falls from 5% to 3%. What is the relative decrease?|40%;2%;60%;66.7%|Dùng tỉ lệ lỗi cũ làm mẫu số.|Mức giảm là 2 điểm phần trăm. 2 ÷ 5 = 40%.",
  "M After a 15% raise, an employee earns $2,760 monthly. What was the raise in dollars?|360;414;240;390|Lương mới bằng 115% lương cũ.|2.760 ÷ 1,15 = 2.400. Phần tăng là 360 USD.",
  "H A price falls by 25% and then rises by 12%. What further increase restores the original price, to one decimal place?|19.0%;13.0%;16.0%;21.3%|Thử giá ban đầu 100 rồi đổi mẫu số.|100 → 75 → 84. Từ 84 cần tăng 16 ÷ 84 ≈ 19,0%.",
  "E What percentage of 640 is 96?|15%;12%;18%;6.67%|Chia phần cho tổng.|64 là 10%, 32 là 5%. Cộng lại được 15%.",
  "M Website visits rose by 25% to 15,000. How many extra visits were recorded?|3000;3750;12000;2500|Tìm số lượt trước khi tăng.|15.000 ÷ 1,25 = 12.000. Số tăng thêm là 3.000.",
  "H A team is 40% permanent staff. After 12 temporary workers leave, permanent staff account for 50%. How many people were originally on the team?|60;48;72;120|Số nhân viên chính thức giữ nguyên.|Gọi tổng cũ là x. Ta có 0,4x = 0,5(x − 12). Suy ra 0,1x = 6, nên x = 60.",
  "M A factory operates at 72% of capacity. By what percentage must current output rise to reach 90% of capacity?|25%;18%;20%;22%|Chia phần tăng cho mức đang chạy.|Tăng 18 điểm trên nền 72. Tỉ lệ cần tăng là 18 ÷ 72 = 25%.",
  "E A campaign exceeds its target of 850 sign-ups by 8%. How many sign-ups were recorded?|918;858;782;935|Tính thêm 8% chỉ tiêu.|850 × 0,08 = 68. Tổng là 918.",
  "H A firm's payroll rises 14% while headcount falls 5%. How does average pay change?|20% increase;19% increase;9% increase;15% increase|Lương bình quân là quỹ lương chia số người.|Hệ số mới là 1,14 ÷ 0,95 = 1,20. Mức tăng là 20%.",
  "M A fund lost 20% in year one. What gain in year two would leave it 8% above its starting value?|35%;28%;32%;30%|So sánh giá trị đích với giá trị sau năm đầu.|Từ 100 còn 80. Để lên 108 cần tăng 28 ÷ 80 = 35%.",
  "H Expenditure was 60% of revenue. Revenue grew by 20% and expenditure rose by 10%. What percentage of new revenue goes to expenditure?|55%;50%;66%;54%|Quy doanh thu ban đầu về 100.|Chi phí từ 60 lên 66, doanh thu lên 120. 66 ÷ 120 = 55%.",
  "M If 6% of packages are late and 25% of those are damaged, what percentage of all packages are both late and damaged?|1.5%;19%;31%;2.4%|Tỉ lệ thứ hai áp dụng trong nhóm đi trễ.|Một phần tư của 6% bằng 1,5%.",
  "H Two divisions have equal revenue. One grows by 30%. How much must the other shrink for combined revenue to grow by 4%?|22%;26%;11%;18%|Mỗi bên bắt đầu với 100.|Tổng mới là 208. Bên đầu đạt 130 nên bên kia còn 78, giảm 22%.",
  "2",
  "E Split 180 samples in the ratio 4 : 5. How many are in the smaller group?|80;100;72;90|Tổng số phần là 9.|Mỗi phần có 20 mẫu. Bốn phần là 80.",
  "M Red and blue pens are in a 7 : 4 ratio. There are 45 more red pens. How many pens are there in total?|165;105;135;180|Chênh lệch ứng với 3 phần.|Một phần bằng 45 ÷ 3 = 15. Tổng 11 phần bằng 165.",
  "E Which is equivalent to 0.625?|5/8;3/5;7/10;2/3|Đổi thành phân số mẫu 1.000.|625/1.000 chia cả hai cho 125 được 5/8.",
  "M A map scale is 1 : 25,000. What distance in km does 7.2 cm represent?|1.8;18;0.18;2.88|Đổi từ centimet sang kilomet.|7,2 × 25.000 = 180.000 cm. Chia 100.000 được 1,8 km.",
  "H A and B share funds in the ratio 5 : 3. A gives B $24 and their shares become equal. What was the total?|$192;$96;$240;$384|Mỗi đô chuyển đi làm chênh lệch giảm hai đô.|Chênh lệch ban đầu là 48 USD, ứng với 2 phần. Tám phần bằng 192 USD.",
  "M A recipe uses flour, sugar and butter in a 5 : 2 : 3 ratio by weight. If butter weighs 240 g, how much sugar is needed?|160 g;96 g;360 g;400 g|Dùng tỉ lệ đường trên bơ.|Ba phần bơ là 240 g, nên hai phần đường là 160 g.",
  "H A jar contains red and blue beads in a 3 : 2 ratio. After 10 red beads are removed, the ratio is 1 : 1. How many blue beads are there?|20;30;10;50|Màu xanh giữ nguyên.|Đỏ hơn xanh một phần, bằng 10 hạt. Xanh có 2 phần tức 20 hạt.",
  "M Two fifths of a budget is spent on rent and one third of the remainder on staff. What fraction is left?|2/5;4/15;1/5;3/5|Sau tiền thuê còn 3/5.|Giữ lại 2/3 của 3/5, tức 2/5.",
  "M If 3/8 of a shipment weighs 54 kg, how much do the remaining goods weigh?|90 kg;144 kg;72 kg;108 kg|Phần còn lại chiếm 5 phần.|Một phần là 54 ÷ 3 = 18 kg. Năm phần nặng 90 kg.",
  "H Mix a 10% solution and a 40% solution to make a 22% solution. In what ratio should the weaker and stronger solutions be combined?|3 : 2;2 : 3;1 : 2;4 : 3|So sánh khoảng cách từ 22 đến hai nồng độ.|Dung dịch yếu thiếu 12 điểm, mạnh dư 18 điểm. Tỉ lệ yếu trên mạnh là 18 : 12 = 3 : 2.",
  "E A scale drawing shows a 12 m wall as 8 cm. How long is a 9 m wall on the drawing?|6 cm;9 cm;10 cm;4 cm|Hai độ dài tỉ lệ thuận.|9 bằng 3/4 của 12 nên hình vẽ dài 8 × 3/4 = 6 cm.",
  "H A, B and C share $780. A receives half as much as B, and C receives 1.5 times B. How much does C receive?|$390;$260;$520;$195|Biểu diễn cả ba theo B.|Tổng bằng 3 lần B, nên B nhận 260 USD. C nhận 390 USD.",
  "M For every 4 paid tickets, 1 free ticket is issued. If 325 tickets are issued in complete groups, how many are paid?|260;245;65;300|Mỗi nhóm có 5 vé.|325 ÷ 5 = 65 nhóm. Nhân 4 được 260 vé trả tiền.",
  "H A box is 3/4 full. Removing 18 items leaves it 3/8 full. How many more items can now fit?|30;48;24;18|Tìm sức chứa trước, rồi tính phần trống.|18 món ứng với 3/8 nên sức chứa là 48. Còn trống 5/8 × 48 = 30.",
  "M A machine uses 2.4 liters for 36 units. At the same rate, how many units can 7 liters produce?|105;96;108;84|Tính số sản phẩm mỗi lít.|36 ÷ 2,4 = 15 sản phẩm mỗi lít. Bảy lít làm được 105.",
  "3",
  "E 91 83 75 67 ?|59;61;57;60|Tính hiệu liên tiếp.|Mỗi bước trừ 8, vậy 67 − 8 = 59.",
  "M 4 7 13 25 49 ?|97;96;99;98|Thử nhân đôi rồi bớt một.|Mỗi số bằng số trước × 2 − 1. Kết quả 49 × 2 − 1 = 97.",
  "H 2 5 11 14 32 35 ?|89;41;70;53|Xét riêng các bước sau khi cộng 3.|Các hiệu là 3, 6, 3, 18, 3. Các hiệu ở vị trí chẵn nhân 3 nên tiếp theo cộng 54, được 89.",
  "M 1 8 27 ? 125 216|64;54;81;49|Thử lũy thừa bậc ba.|Dãy lập phương từ 1 đến 6. Số thiếu là 4³ = 64.",
  "M 320 160 80 40 ? 10|20;25;15;30|So sánh thương hai số kề nhau.|Mỗi bước chia 2. 40 ÷ 2 = 20.",
  "H 3 8 15 24 35 ? 63|48;46;47;50|Các hiệu tăng dần theo số lẻ.|Hiệu là 5, 7, 9, 11, 13, 15. Lấy 35 + 13 = 48.",
  "H 2 6 12 36 42 126 ?|132;378;252;138|Thử xen kẽ nhân và cộng.|Nhân 3 rồi cộng 6, lặp lại. Sau 126 cần cộng 6 được 132.",
  "M 64 65 61 70 54 ?|79;74;29;75|Xét dấu và độ lớn của hiệu.|Cộng 1², trừ 2², cộng 3², trừ 4². Tiếp theo cộng 5² được 79.",
  "H 4 6 12 14 42 44 ?|176;132;88;46|Quan sát từng cặp rồi so sánh hai cặp kề nhau.|Trong mỗi cặp cộng 2. Giữa các cặp lần lượt nhân 2, 3, 4. Kết quả 44 × 4 = 176.",
  "E 0.2 0.6 1.8 5.4 ?|16.2;10.8;15.4;8.1|Thử chia mỗi số cho số trước.|Mỗi số gấp ba số trước nên 5,4 × 3 = 16,2.",
  "4",
  "E How many units were sold across both sites in May?|390;360;410;420|Đọc đúng cột tháng 5.|Cộng 170 và 220 được 390.|Site,Apr,May/North,140,170/South,220,220",
  "M Which team resolved the highest share of assigned cases?|Blue;Red;Gold;Red and Blue|Chia số xử lý xong cho số được giao.|Red đạt 80%, Blue đạt 90%, Gold đạt 85%.|Team,Assigned,Resolved/Red,200,160/Blue,150,135/Gold,300,255",
  "H Which campaign generated the most net income per dollar spent? Net income equals revenue minus spend.|B;A;C;A and C|So sánh tỉ số thay vì số tiền lãi.|A lãi 600/400 = 1,5 lần chi phí. B đạt 400/200 = 2. C đạt 750/500 = 1,5.|Ad,Spend ($),Revenue ($)/A,400,1000/B,200,600/C,500,1250",
  "M How many more passengers could the two flights carry if filled to capacity?|55;45;65;325|Tính ghế trống của từng chuyến.|Chuyến A còn 20, B còn 35. Tổng là 55.|Flight,Seats,Booked/A,180,160/B,200,165",
  "H If each returned unit is fully refunded, what is net revenue?|$1760;$1900;$1740;$1820|Trừ hàng trả trước khi nhân giá.|A bán ròng 90 × 12 = 1.080 USD, B bán 68 × 10 = 680 USD. Tổng 1.760 USD.|Item,Sold,Returns,Price ($)/A,100,10,12/B,70,2,10",
  "M At these rates, what is the USD value of £200 plus €300?|$580;$550;$600;$615|Đổi từng khoản sang USD.|200 × 1,25 + 300 × 1,10 = 580 USD.|Currency,USD per unit/GBP,1.25/EUR,1.10",
  "E Which month had the largest absolute gap between forecast and actual demand?|March;January;February;April|Bỏ qua dấu của chênh lệch.|Các sai lệch lần lượt là 10, 20, 35 và 15 đơn vị.|Month,Forecast,Actual/January,120,130/February,150,130/March,180,145/April,125,140",
  "H What is the overall on-time rate, rounded to one decimal place?|91.0%;90.0%;92.5%;89.0%|Đổi tỉ lệ từng kho thành số đơn.|Có 80 + 190 + 185 = 455 đơn đúng giờ trên 500 đơn, tức 91%.|Hub,Orders,On time/A,100,80%/B,200,95%/C,200,92.5%",
  "M How many whole days can both sites operate before either runs out, without transfers?|6;7;8;14|Hệ thống dừng khi kho đầu tiên hết.|A đủ 240 ÷ 30 = 8 ngày, B đủ 300 ÷ 50 = 6 ngày. Lấy số nhỏ hơn.|Site,Stock,Daily use/A,240,30/B,300,50",
  "H If output per hour stays constant, how many units will both lines make in 5 hours together?|425;410;450;400|Tìm năng suất riêng theo giờ.|A làm 180 ÷ 4 = 45, B làm 240 ÷ 6 = 40 mỗi giờ. Tổng 85 × 5 = 425.|Line,Hours,Units/A,4,180/B,6,240",
  "5",
  "M What percentage of annual revenue was earned in Q4?|40%;25%;30%;50%|Chia doanh thu quý 4 cho tổng bốn quý.|Tổng là 1.000 nghìn USD, Q4 đạt 400 nghìn USD, tức 40%.|Revenue ($ thousands),100,300,200,400",
  "H If the Q2 to Q3 percentage growth repeats in Q4, what will Q4 sales be?|450;400;500;350|Tìm hệ số tăng trưởng thay vì hiệu.|Từ 200 lên 300 là gấp 1,5 lần. 300 × 1,5 = 450.|Sales (units),150,200,300",
  "E In which quarter did output first exceed 300 units?|Q3;Q2;Q1;Q4|Vượt nghĩa là lớn hơn hẳn.|Q2 chỉ bằng 300, đến Q3 mới vượt với 350 đơn vị.|Output (units),250,300,350,400",
  "M What was the largest quarter-to-quarter decrease in orders?|150;100;200;50|Chỉ xét hai quý kề nhau.|Q1 sang Q2 giảm 150, Q2 sang Q3 tăng 100, Q3 sang Q4 giảm 100.|Orders,450,300,400,300",
  "H The target was 350 units per quarter. By how much did actual yearly output fall short of the annual target?|150;200;100;250|Bù trừ quý vượt và quý thiếu.|Mục tiêu là 4 × 350 = 1.400. Thực tế đạt 1.250, thiếu 150.|Production (units),200,450,250,350",
  "M What is the ratio of first-half to second-half orders?|3 : 4;4 : 3;2 : 3;5 : 6|Gộp mỗi hai quý thành một nửa năm.|Nửa đầu 450, nửa sau 600. Rút gọn 450 : 600 thành 3 : 4.|Orders,200,250,350,250",
  "H Each unit sold for $12 in Q1 and Q2, then $10 in Q3 and Q4. What was annual revenue?|$10800;$10000;$11200;$12000|Gộp các quý có cùng giá bán.|400 × 12 + 600 × 10 = 10.800 USD.|Units sold,150,250,200,400",
  "M What percentage lower was Q4 demand than Q1 demand?|37.5%;60%;62.5%;25%|Lấy Q1 làm gốc.|Giảm 400 − 250 = 150. Chia 400 được 37,5%.|Demand (units),400,350,450,250",
  "E What is the range of quarterly attendance?|300;200;350;250|Tìm đỉnh và đáy.|Lớn nhất là 450, nhỏ nhất là 150. Khoảng biến thiên bằng 300.|Attendance,250,450,150,350",
  "H Q1 and Q2 had 50 working days each. Q3 and Q4 had 60 each. What was the average number of calls per working day over the year?|5;5.5;4.5;6|Chia tổng cuộc gọi cho tổng ngày.|Có 1.100 cuộc gọi trong 220 ngày. Trung bình 5 cuộc mỗi ngày.|Calls,200,300,250,350",
  "6",
  "E What is 0.48 ÷ 0.06?|8;0.8;80;6|Dịch dấu phẩy ở cả hai số.|Nhân cả hai với 100 được 48 ÷ 6 = 8.",
  "M Which is closest to 19.9% of 2,015?|400;380;420;450|Ước lượng bằng một phần năm.|20% của 2.000 là 400. Giá trị chính xác là 400,985.",
  "M What is 3.6 × 0.25 + 1.2 ÷ 0.4?|3.9;3.3;4.2;5.25|Thực hiện nhân và chia trước.|3,6 ÷ 4 = 0,9. Cộng 1,2 ÷ 0,4 = 3 được 3,9.",
  "H Which is closest to (298 × 51) ÷ 19.8?|770;720;810;680|Dùng 300 và 20 để ước lượng.|300 × 51 ÷ 20 = 765. Kết quả thật gần 767,6 nên chọn 770.",
  "E How many 125 ml servings are in 3.5 liters?|28;24;32;26|Đổi lít sang ml.|3.500 ÷ 125 = 28.",
  "M What is 1.08 million divided by 4,500?|240;24;2400;180|Viết đầy đủ số chữ số.|1.080.000 ÷ 4.500 = 10.800 ÷ 45 = 240.",
  "H Which expression has the largest value?|49 × 51;48 × 52;47 × 53;46 × 54|Dùng hằng đẳng thức hiệu hai bình phương.|Mỗi tích bằng 50² trừ bình phương độ lệch. Độ lệch 1 cho tích lớn nhất là 2.499.",
  "M Round the total of 12.46, 7.48 and 3.55 to the nearest whole number.|23;24;22;25|Cộng trước rồi mới làm tròn.|Tổng là 23,49 nên làm tròn xuống 23.",
  "M Which is closest to the cost of 79 items at $12.49 each?|$990;$930;$1050;$900|Dùng 80 món giá 12,50 USD rồi bớt một.|Chi phí thật 986,71 USD gần 990 nhất.",
  "H A number is divided by 0.8 and then multiplied by 0.6. The result is 72. What was the number?|96;54;108;90|Đảo ngược thứ tự các phép tính.|72 ÷ 0,6 = 120. Lấy 120 × 0,8 = 96.",
  "7",
  "M The average of 8 numbers is 15. Adding one number raises the mean to 17. What was added?|33;17;31;19|So sánh tổng mới và tổng cũ.|9 × 17 − 8 × 15 = 33.",
  "H The average of 12 observations is 45. The first five average 36 and the last six average 50. What is observation six?|60;45;54;48|Trừ hai nhóm đã biết khỏi tổng.|12 × 45 − 5 × 36 − 6 × 50 = 60.",
  "E What is the median of 4, 9, 11, 17 and 80?|11;17;24.2;9|Lấy phần tử giữa dãy đã sắp xếp.|Có 5 giá trị, số thứ 3 là 11.",
  "M A store sold 40 units at $15 and 60 units at $25. What was the mean selling price?|$21;$20;$19;$22|Tính tổng tiền rồi chia số món.|(600 + 1.500) ÷ 100 = 21 USD.",
  "H A group averages 72. One subgroup averages 60 and the remaining 18 people average 80. How many people are in the first subgroup?|12;15;10;24|Cân bằng phần thiếu và phần vượt trung bình.|Mỗi người nhóm đầu thiếu 12 điểm. Nhóm kia dư 18 × 8 = 144 điểm. 144 ÷ 12 = 12 người.",
  "M A runner records 10, 12, 14 and 16 minutes. What fifth time makes the mean 13 minutes?|13;12;14;15|Tổng năm lần phải bằng 65.|Bốn lần đầu mất 52 phút. Cần 65 − 52 = 13 phút.",
  "H Six values average 24. Replacing the lowest value with 30 raises the mean to 27. What was the lowest value?|12;15;18;21|Tính mức tăng của tổng.|Tổng tăng 6 × 3 = 18 nên số cũ là 30 − 18 = 12.",
  "E A shop sells 15, 19 and 26 items on three successive days. What is the daily mean?|20;19;21;18|Chia tổng cho ba ngày.|(15 + 19 + 26) ÷ 3 = 20.",
  "M Which measure stays unchanged if 100 replaces 30 in the list 1, 2, 3, 4, 30?|Median;Mean;Range;Sum|Xem số giữa có đổi vị trí không.|Trung vị vẫn là 3. Tổng, trung bình và khoảng biến thiên đều tăng.",
  "H January through March averaged 240 orders per month. February through April averaged 275. January had 210 orders. How many orders did April have?|315;245;305;275|Hai tháng ở giữa xuất hiện trong cả hai tổng.|Tháng 4 hơn tháng 1 là 3 × (275 − 240) = 105. Vậy tháng 4 có 315 đơn.",
  "8",
  "M A van must cover 210 km in 3 hours. It travels 90 km in the first 90 minutes. What speed is needed for the rest?|80 km/h;70 km/h;60 km/h;90 km/h|Tính quãng đường và thời gian còn lại.|Còn 120 km trong 1,5 giờ. Cần 80 km/h.",
  "H A completes a job in 12 days and B in 18 days. After 3 days together, A leaves. How many more days does B need?|10.5;9;12;7.5|Tìm phần việc đã hoàn thành chung.|Mỗi ngày làm 5/36. Sau 3 ngày còn 7/12 công việc. B cần 18 × 7/12 = 10,5 ngày.",
  "E A cyclist covers 42 km in 1 hour 45 minutes. What is the average speed?|24 km/h;28 km/h;21 km/h;30 km/h|Đổi phút thành phần của giờ.|1 giờ 45 phút = 1,75 giờ. 42 ÷ 1,75 = 24 km/h.",
  "M A conveyor moves 18 packages every 45 seconds. How many does it move in 8 minutes?|192;144;216;180|Đổi 8 phút thành giây.|480 × 18 ÷ 45 = 192 kiện.",
  "H A driver covers equal distances at 40 and 60 km/h. What is the average speed?|48 km/h;50 km/h;52 km/h;45 km/h|Chọn mỗi chặng dài 120 km.|Hai chặng mất 3 và 2 giờ. 240 ÷ 5 = 48 km/h.",
  "M Two trains 360 km apart move toward each other at 70 and 50 km/h. When do they meet?|3 h;6 h;4 h;2.5 h|Cộng hai tốc độ khi đi ngược chiều về phía nhau.|Khoảng cách giảm 120 km mỗi giờ. 360 ÷ 120 = 3 giờ.",
  "H A tank fills in 4 hours with the drain shut. A full tank drains in 10 hours. With both open, how long to fill an empty tank?|6 h 40 min;6 h;7 h;5 h 30 min|Trừ tốc độ thoát khỏi tốc độ bơm.|Mỗi giờ tăng 1/4 − 1/10 = 3/20 bể. Cần 20/3 giờ tức 6 giờ 40 phút.",
  "M A 150 m train passes a 250 m platform in 20 seconds. What is its speed in km/h?|72;45;54;90|Đuôi tàu phải qua hết sân ga.|Tàu đi 400 m trong 20 giây, tức 20 m/s. Nhân 3,6 được 72 km/h.",
  "H A car leaves at 08:00 at 60 km/h. A second leaves the same place at 09:30 at 90 km/h on the same route. When does it catch up?|12:30;11:30;12:00;13:00|Chia khoảng cách dẫn trước cho hiệu vận tốc.|Xe đầu đi trước 90 km. Xe sau rút ngắn 30 km mỗi giờ nên cần 3 giờ từ 09 giờ 30.",
  "M Five identical printers finish a batch in 24 minutes. How long would eight printers take?|15 min;18 min;20 min;12 min|Số máy nhân thời gian là hằng số.|Cần 120 phút máy. Chia cho 8 được 15 phút.",
  "9",
  "M An item costing $80 is marked up by 40%, then discounted by 25%. What is the profit per item?|$4;$12;$8;$32|Lần lượt tính giá niêm yết và giá bán.|80 × 1,4 × 0,75 = 84. Lãi 4 USD.",
  "H Revenue grew 20% from $500,000. Costs grew 15% from $350,000. By what percentage did operating profit grow, to two decimal places?|31.67%;20%;5%;35%|Tính hai mức lợi nhuận trước khi chia.|Lãi cũ 150 nghìn, lãi mới 600 − 402,5 = 197,5 nghìn. 47,5 ÷ 150 ≈ 31,67%.",
  "E An order of 45 units costs $540. What is the unit cost?|$12;$15;$10;$18|Chia tổng giá cho số sản phẩm.|540 ÷ 45 = 12 USD.",
  "M A retailer earns $18 profit per unit on a selling price of $90. What is the markup on cost?|25%;20%;18%;22.5%|Mẫu số của markup là giá vốn.|Vốn 90 − 18 = 72. Lãi trên vốn là 18 ÷ 72 = 25%.",
  "H Fixed costs are $1,800 and variable cost is $14 per unit. At a $24 selling price, how many units produce $700 profit?|250;180;210;280|Bù cả chi phí cố định và lợi nhuận mục tiêu.|Mỗi đơn vị đóng góp 10 USD. Cần (1.800 + 700) ÷ 10 = 250 đơn vị.",
  "M An account earns simple interest at 6% a year. How much interest accrues on $4,000 in nine months?|$180;$240;$160;$200|Dùng 9/12 năm.|4.000 × 0,06 × 9/12 = 180 USD.",
  "H At $1.25 per pound, a bank converts £800 to dollars and deducts 2% of the dollar amount. How many dollars remain?|980;1000;960;1020|Đổi tiền rồi giữ 98%.|800 × 1,25 = 1.000 USD. Trừ phí 20 USD còn 980.",
  "M A company spends $900 on ads, generating 60 purchases. Each purchase contributes $24 before ad costs. What is the net contribution?|$540;$1440;$600;$360|Trừ chi phí quảng cáo một lần.|60 × 24 − 900 = 540 USD.",
  "E A shop has monthly rent of $900 and pays $4 per unit made. What is its total cost for 150 units?|$1500;$1350;$600;$1050|Cộng chi phí cố định và biến đổi.|900 + 4 × 150 = 1.500 USD.",
  "H A seller charges $50 per item. The platform takes 12% of sales plus $2 per item. If cost is $30, what is the profit on 80 items?|$960;$1120;$1440;$800|Tách phần phí cố định và phần theo giá bán.|Phí mỗi món là 6 + 2 = 8 USD. Lãi mỗi món 12 USD, tổng 960 USD.",
  "10",
  "H A warehouse receives 1,200 units. Five percent fail inspection. Of those that pass, 80% are shipped in cartons of 24. How many full cartons are shipped?|38;40;36;42|Tính số hàng đạt rồi mới lấy 80%.|1.200 × 0,95 = 1.140. Giao 912 món. 912 ÷ 24 = 38 thùng.",
  "M A theater sells 120 tickets for $1,560. Adult tickets cost $15 and child tickets $9. How many adult tickets were sold?|80;40;90;60|Giả sử tất cả mua vé trẻ em.|Giá nền 120 × 9 = 1.080. Phần dư 480 tương ứng 480 ÷ 6 = 80 vé người lớn.",
  "H A store starts with 500 units. It sells 30%, receives 120 more, then loses 10% of current stock to damage. How many usable units remain?|423;420;435;450|Cập nhật tồn kho sau từng sự kiện.|500 × 0,7 = 350. Nhập thêm thành 470. Còn 470 × 0,9 = 423.",
  "M A phone plan includes 8 GB for $18. Each additional GB costs $3. What is the total for 13 GB after a 10% tax on the entire bill?|$36.30;$33.00;$34.80;$39.60|Chỉ tính phụ phí cho phần vượt.|Dùng thêm 5 GB, giá trước thuế là 18 + 15 = 33. Sau thuế là 36,30 USD.",
  "H A charity keeps 8% of donations for administration, then spends 25% of the remainder on transport. How much must it raise to leave $6,900 for supplies?|$10000;$9200;$10300;$9500|Tìm tỉ lệ còn lại sau hai khoản chi.|Còn 0,92 × 0,75 = 0,69. Chia 6.900 cho 0,69 được 10.000 USD.",
  "H A team needs 360 acceptable parts. Each batch contains 25 parts and exactly 4% are defective. How many batches are needed?|15;14;16;18|Tính số món tốt mỗi lô.|Mỗi lô có 25 × 0,96 = 24 món tốt. 360 ÷ 24 = 15 lô.",
  "M A company books 3 rooms for 4 nights at $85 per room per night. A single cleaning fee of $60 is added. What is the cost per person for six people sharing equally?|$180;$170;$190;$210|Tính tổng tiền cả đoàn trước.|12 đêm phòng tốn 1.020 USD. Thêm 60 rồi chia 6 được 180 USD.",
  "H A store sells two bikes for $240 each. One earns 20% on cost and the other loses 20% on cost. What is the overall result?|4% loss;No change;4% gain;8% loss|Giá vốn của hai xe khác nhau.|Vốn lần lượt 240 ÷ 1,2 = 200 và 240 ÷ 0,8 = 300. Thu 480 trên vốn 500 nên lỗ 4%.",
  "M A delivery costs $8 plus $1.50 per km. A customer applies a $5 coupon and pays $30. How far was the delivery?|18 km;15 km;22 km;20 km|Hoàn tác mã giảm giá trước.|Giá gốc 35 USD. Trừ 8 còn 27. Chia 1,5 được 18 km.",
  "H An event had 800 registrations. Of these, 15% did not attend. Of the attendees, 25% were guests who paid nothing. How much was collected at $12 per paying attendee?|$6120;$6240;$5760;$7200|Loại người vắng trước, sau đó loại khách miễn phí.|Có 680 người dự, 510 người trả tiền. Thu 510 × 12 = 6.120 USD.",
  "H A retailer has $2,400. It spends 25% on shipping and uses the rest to buy packs of 16 items at $45 per pack. How many items can it buy?|640;600;800;720|Tính ngân sách mua hàng sau phí.|Còn 1.800 USD mua được 40 gói. 40 × 16 = 640 món.",
  "M A 40-seat bus runs 5 trips at 75% occupancy. Each passenger pays $3. Fuel costs $90 in total. What remains after fuel?|$360;$450;$390;$510|Tìm số lượt khách thực tế.|200 chỗ × 75% = 150 khách. Thu 450, trừ 90 còn 360 USD.",
  "H A plant produces 200 units per hour for 3 hours, then runs at 75% of that speed for 2 hours. If 6% of total output is rejected, how many units are accepted?|846;900;864;940|Cộng hai ca rồi loại hàng lỗi.|600 + 150 × 2 = 900. Số đạt là 900 × 0,94 = 846.",
  "H Three stores share a budget in the ratio 2 : 3 : 5. The largest spends 60% of its share and has $900 left. What was the total budget?|$4500;$2250;$3000;$5400|Từ số dư suy ra phần của cửa hàng lớn nhất.|900 bằng 40% của 2.250. Cửa hàng này nhận 5/10 tổng nên ngân sách là 4.500 USD.",
  "M A class of 32 needs 3 notebooks each. Notebooks come in packs of 10 at $14 per pack. What is the minimum cost?|$140;$134.40;$126;$154|Phải mua nguyên gói.|Cần 96 quyển, làm tròn lên 10 gói. Chi phí là 140 USD.",
  "H A website gets 20,000 visits. Of visitors, 8% add an item to the cart and 35% of those buy. One in eight buyers requests a refund. How many purchases remain?|490;560;480;420|Tính từng bước của quá trình mua.|1.600 người thêm hàng, 560 người mua. Giữ lại 7/8 × 560 = 490 giao dịch.",
  "H A project is 30% complete after 6 days. Daily output then rises by 40%. At this new rate, how many additional days are needed?|10;14;12;16|Tính tỉ lệ hoàn thành mỗi ngày sau thay đổi.|Ban đầu làm 5% mỗi ngày, sau tăng làm 7%. Còn 70% nên cần 10 ngày.",
  "M A cafe uses 18 g of beans per cup. From 3 kg of beans, 120 g is wasted. How many whole cups can it make?|160;166;150;164|Đổi đơn vị rồi trừ hao hụt.|3.000 − 120 = 2.880 g. Chia 18 được 160 cốc.",
  "H A firm has 60 employees. The ratio of onsite to remote staff is 2 : 3. Six onsite employees switch to remote work. What is the new ratio of onsite to remote staff?|3 : 7;1 : 2;1 : 3;2 : 5|Khi một nhóm giảm thì nhóm kia tăng.|Ban đầu 24 tại chỗ và 36 từ xa. Chuyển 6 người thành 18 và 42. Rút gọn được 3 : 7.",
  "H A 600-liter tank is 70% full. A pump adds 24 liters per minute while 9 liters per minute leak out. How long until the tank is 95% full?|10 min;12 min;15 min;8 min|Tìm phần dung tích còn cần thêm và lưu lượng ròng.|Cần thêm 25% × 600 = 150 lít. Mỗi phút tăng 15 lít nên cần 10 phút.",
].join("\n");
function chartV2(str, index) {
  let [title, ...values] = str.split(","),
    xy = values.map((v, i) => [90 + i * (400 / (values.length - 1)), 180 - v * 0.32]);
  let body = [0, 100, 200, 300, 400, 500]
    .map(
      (n) =>
        '<path d="M53 ' +
        (180 - n * 0.32) +
        'h476" stroke="#d4dfed" stroke-dasharray="4 3"/><text x="42" y="' +
        (185 - n * 0.32) +
        '" text-anchor="end">' +
        n +
        "</text>",
    )
    .join("");
  return (
    '<div class="chart"><strong>' +
    title +
    '</strong><svg style="width:100%;height:auto;display:block;max-height:225px" viewBox="0 -5 545 222" font-size="16" fill="#465775">' +
    body +
    (index % 2
      ? '<polyline fill="none" stroke="#2563eb" stroke-width="4" points="' + xy.join(" ") + '"/>'
      : "") +
    xy
      .map(
        ([x, y], j) =>
          (index % 2
            ? '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#2563eb"/>'
            : '<rect x="' +
              (x - 29) +
              '" y="' +
              y +
              '" width="58" height="' +
              (180 - y) +
              '" rx="5" fill="#3677ed"/>') +
          '<text x="' +
          x +
          '" y="' +
          (y - 10) +
          '" text-anchor="middle">' +
          values[j] +
          '</text><text x="' +
          x +
          '" y="205" text-anchor="middle">Q' +
          (j + 1) +
          "</text>",
      )
      .join("") +
    "</svg></div>"
  );
}
const levels = ["", "Cơ bản", "Vừa", "Khó"];
function buildBank(fixed = true) {
  let old = bank(fixed),
    all = [],
    group = 0,
    num = 0;
  const grades = [
    "",
    "EMMEEMMHMH",
    "EMMMEMHMEM",
    "EMMEEMHHME",
    "EMMMMMMHMM",
    "MMEMHMEEMM",
    "EEEEEMMMEM",
    "MEMMHEEMEM",
    "EMMEHMEMHH",
  ];
  for (let t = 1; t <= 8; t++)
    old
      .filter((q) => q.t === t)
      .map((q) => ({ ...q }))
      .forEach((q, j) => {
        q.t = t === 2 ? ([1, 2, 6, 7, 8].includes(j) ? 2 : 1) : [0, 5, 0, 3, 4, 8, 6, 7, 9][t];
        if (t === 5 && [2, 3, 6, 8].includes(j)) q.t = 10;
        q.level = " EMH".indexOf(grades[t][j]);
        all.push(q);
      });
  for (let line of extra.trim().split(/\r?\n/)) {
    if (!line.trim()) continue;
    if (+line) {
      group = +line;
      num = 0;
      continue;
    }
    let [q, opts, h, e, data] = line.slice(2).split("|"),
      o = opts.split(";"),
      v = "",
      t = group;
    if (group === 3) {
      v = '<div class="series">' + q.split(" ").join(" , ") + "</div>";
      q = q.endsWith("?") ? "Which number comes next in the sequence?" : "Which number is missing?";
    }
    if (group === 4) v = tab(data.split("/").map((r) => r.replaceAll(",", "|")));
    if (group === 5) v = chartV2(data, num);
    if (group === 10 && [11, 12, 16, 19].includes(num)) t = 8;
    all.push({ t, q, o: shuffle([...o]), a: o[0], v, h, e, level: " EMH".indexOf(line[0]) });
    num++;
  }
  return all.map((q, id) => ({ ...q, id }));
}
const standard = buildBank();
const sets = [
  [0, 21, 10, 31, 60, 50, 180, 161, 125, 12, 135, 171],
  [2, 26, 84, 120, 61, 142, 182, 40, 33, 95, 5, 71],
  [131, 110, 14, 124, 62, 51, 184, 41, 34, 17, 6, 72],
  [3, 22, 13, 35, 65, 143, 187, 166, 36, 105, 8, 175],
  [130, 23, 15, 126, 63, 52, 189, 169, 38, 104, 137, 78],
].map((ids) => ids.map((i) => standard[i]));
