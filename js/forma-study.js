// Keep the source frame and its reading together. A track isolates one observation.
function figureStudy(q, id) {
  const frames = [...q.frames.match(/<svg[\s\S]*?<\/svg>/g), q.options[0]];
  const tracks = [];
  const add = (name, values, note, paint = (x) => x) => tracks.push({ name, values, note, paint });
  const where = ["trên", "trên phải", "phải", "dưới phải", "dưới", "dưới trái", "trái", "trên trái"];
  const direction = (i) => where[mod(i)];
  const steps = (a, b) => mod(b - a + 4) - 4;
  const move = (d) => Math.abs(d) + " nấc " + dir(d);
  const cycle = (v) => `${v[0]} → ${v[1]} → ${v[2]}. Ô 4 lại là ${v[0]}, nên ô 5 sẽ là ${v[1]}.`;
  const swatch = (c) => svg(circle(50, 50, 24, c, ink, 3));
  const skip = (x, i) => (i % 2 ? svg('<path d="M39 50H61" stroke="#aab8c9" stroke-width="3"/>') : x);
  const spot = (x, y) => mod(Math.round((Math.atan2(+x - 50, 50 - y) * 4) / Math.PI));
  let hint,
    quick,
    why,
    pair = [0, 1];
  const cue = figureCues[id - 250] || otherCues[id];
  if (cue) {
    const [label, series, reason, second, extra] = specialStudies[id].split("|");
    hint = cue;
    quick = q.ex;
    why = reason;
    const clip = (s, side) =>
      s.replace(
        "</svg>",
        '<rect x="0" y="' +
          (side ? 0 : 50) +
          '" width="100" height="50" fill="white" opacity=".96"/></svg>',
      );
    const halves = [250, 252, 265, 272, 283].includes(id);
    const odds = [254, 255, 289, 291, 383, 476, 504, 603].includes(id);
    if (odds) pair = [0, 2];
    else if ([253, 259, 260, 265, 270, 279, 282, 286, 290, 293, 294, 305, 525, 621].includes(id))
      pair = [0, 1, 3];
    add(label, series.split(","), reason, halves ? (s) => clip(s, false) : odds ? skip : (x) => x);
    if (second) add(second, extra.split(","), quick, halves ? (s) => clip(s, true) : (x) => x);
  } else if (id >= 300) {
    // Read the actual marks, including rotation and color, instead of assuming one seed per family.
    const shapes = {
      "M-9 -9": "hình vuông",
      "M-9 0A": "hình tròn",
      "M0 -10L10 -": "ngũ giác",
      "M0 -10L10 9": "tam giác",
      "M0 -10L10 0": "hình thoi",
      "M-4 -10": "hình chữ T",
      "M0 -11": "mũi tên",
      "M-9 -10": "hình chữ L",
    };
    const marks = frames.map((s) =>
      [
        ...s.matchAll(
          /<path transform="translate\((\S+) ([^)]+)\) rotate\(([^)]+)\).*?d="([^"]+)" fill="([^"]+)"[^>]*\/>/g,
        ),
      ].map(([tag, x, y, r, d, c]) => ({
        tag,
        x: +x,
        pos: spot(x, y),
        turn: +r / 45,
        c,
        color: { "#fff": "trắng", "#152d47": "xanh đậm", "#00a08b": "xanh ngọc" }[c],
        shape: Object.entries(shapes).find(([key]) => d.startsWith(key))[1],
      })),
    );
    const first = marks.map((a) => a[0]),
      last = marks.map((a) => a.at(-1));
    const colors = first.map((x) => x.color),
      dots = last.map((x) => x.color),
      names = first.map((x) => x.shape);
    const only = (keep) => (s, i) =>
      marks[i].reduce((img, m, j) => (keep(m, j) ? img : img.replace(m.tag, "")), s);
    const t = q.t;
    if (t === 0) {
      first.forEach((m, i) => {
        if (m.shape === "hình chữ L" && mod(m.turn) === 7) names[i] = "hình chữ V";
        if (m.shape === "hình thoi" && mod(m.turn) % 2) names[i] = "hình vuông";
        if (m.shape === "hình vuông" && mod(m.turn) % 2) names[i] = "hình vuông nghiêng";
      });
      pair = [0, 1, 2, 3];
      hint = `Ô 1 có ${names[0]} màu ${colors[0]} và chấm ${dots[0]}. Dáng hình lặp lại ở ô nào? Cặp màu lặp lại ở ô nào?`;
      if (first[0].turn >= 16)
        hint = `Ở ô 4, chấm nhỏ trở lại màu ${dots[0]} như ô 1. Sau màu đó là màu gì? Nếu chỉ xét dáng hình, bạn thấy ${names[0]} ở ô 1 xuất hiện lại ở ô nào?`;
      else if (first[0].turn >= 8)
        hint = `Trong hai ô 3 và 4, ô nào có cùng dáng ${names[0]} với ô 1? Ô nào có cùng màu ${colors[0]} và chấm ${dots[0]}?`;
      quick = `Ô 1 và ô 3 đều là ${names[0]}, nên ô 5 cũng có dáng này. Màu hình và màu chấm lại lặp sau ba bước. Vì vậy, ${names[0]} ở ô 5 có màu ${colors[1]} và đi cùng chấm ${dots[1]} như ô 2.`;
      why = `Nếu chọn nguyên hình ở ô 3, bạn sẽ đúng về dáng nhưng lại lấy màu ${colors[2]}. Để kiểm tra màu, bạn có thể nhìn lại ô 4. Cặp màu ở đó giống hệt ô 1, nên sau nó phải là cặp màu của ô 2.`;
      add(
        "Dáng hình",
        names,
        `Khi bỏ phần tô, ta thấy ${names[0]} và ${names[1]} thay phiên nhau. Sau ${names[1]} ở ô 4 lại đến ${names[0]}.`,
        (_, i) => svg(first[i].tag.replace(/fill="[^"]+"/, 'fill="white"')),
      );
      add(
        "Màu hình",
        colors,
        "Chỉ nhìn màu bên trong hình lớn. Ba màu lần lượt là " + cycle(colors),
        (_, i) => swatch(first[i].c),
      );
      add(
        "Chấm nhỏ",
        dots,
        "Chấm ở góc trên trái được phóng to để bạn dễ so màu. Thứ tự là " + cycle(dots),
        (_, i) =>
          svg(
            last[i].tag
              .replace("translate(13 13)", "translate(50 50)")
              .replace("scale(0.53)", "scale(1.9)"),
          ),
      );
    } else if (t === 1) {
      pair = [0, 2];
      const pos = first.map((m) => direction(m.pos)),
        d = steps(first[0].pos, first[2].pos);
      hint = `Tìm ${names[0]} ở phía ${pos[0]} trong ô 1 và phía ${pos[2]} trong ô 3. Nó đã đi mấy nấc trên vòng? Màu có giữ nguyên không?`;
      quick = `Ô 5 tiếp nối ô 1 và ô 3 trong dãy ô lẻ. Từ ô 1 đến ô 3, ${names[0]} đi ${move(d)}. Đi thêm từng ấy nấc, hình sẽ tới phía ${pos[4]} và trở lại màu ${colors[0]}.`;
      why = `Hình tròn ở các ô chẵn có đường đi riêng. Khi bạn theo dõi riêng các ô lẻ, hình ở giữa cũng giữ nguyên qua cả ba ô.`;
      add(
        "Ô lẻ",
        pos.map((x, i) => (i % 2 ? "—" : x)),
        `Bắt đầu ở phía ${pos[0]}. Mỗi lần ${names[0]} trở lại, nó đi thêm ${move(d)}.`,
        skip,
      );
      add(
        "Màu ở viền",
        colors.map((x, i) => (i % 2 ? "—" : x)),
        `Hai màu đổi qua lại trong các ô lẻ. Sau ${colors[0]} và ${colors[2]} lại đến ${colors[0]}.`,
        (s, i) => skip(swatch(first[i].c), i),
      );
    } else if (t === 2) {
      const counts = marks.map((a) => a.length),
        change = counts[1] > counts[0] ? "thêm" : "bớt";
      hint = `Bắt đầu đếm từ phía ${direction(first[0].pos)} theo chiều kim đồng hồ. Ô 1 có ${counts[0]} hình màu ${colors[0]}. Sang ô 2 có bao nhiêu? Dáng ${names[0]} xuất hiện lại ở ô nào?`;
      quick = `Sau mỗi bước, ta thấy dãy ${change} một hình. Từ ${counts[3]} hình ở ô 4, ta sẽ có ${counts[4]} hình ở ô 5. Vì ${names[0]} vừa xuất hiện lại như ở ô 1, tiếp theo sẽ là ${names[1]} như ở ô 2.`;
      why = `Vị trí đầu tiên luôn ở phía ${direction(first[0].pos)}. Đếm từ đó theo chiều kim đồng hồ và dừng sau ${counts[4]} hình. Tất cả phải là ${names[1]} màu ${colors[4]}.`;
      add(
        "Số lượng",
        counts,
        `Mỗi lần ${change} đúng một hình. Đếm từ ô đầu sẽ được ${counts.join(" → ")}.`,
        (_, i) =>
          svg(
            marks[i]
              .map((m) =>
                m.tag
                  .replace(/d="M[^"]+"/, 'd="M-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"')
                  .replace(/fill="[^"]+"/, 'fill="#162d49"'),
              )
              .join(""),
          ),
      );
      add("Loại hình", names, "Nhìn một hình đại diện cho mỗi ô. Thứ tự là " + cycle(names), (_, i) =>
        svg(
          first[i].tag
            .replace(/translate\([^)]+\)/, "translate(50 50)")
            .replace(/scale\([^)]+\)/, "scale(2.4)"),
        ),
      );
    } else if (t === 3) {
      const gaps = marks.map((arr) => where.findIndex((v, k) => !arr.some((m) => m.pos === k))),
        d = steps(gaps[0], gaps[1]);
      hint = `Hãy nhìn khoảng trống giữa các ${names[0]} màu ${colors[0]} ở ô 1. Từ phía ${direction(gaps[0])} đến ${direction(gaps[1])} trong ô 2 là bao nhiêu nấc trên vòng tám chỗ?`;
      quick = `Mỗi lần, chỗ trống dịch ${move(d)}. Từ phía ${direction(gaps[3])} ở ô 4, nó sẽ tới phía ${direction(gaps[4])} ở ô 5. Các hình còn lại có màu ${colors[1]} như ở ô 2.`;
      why =
        "Theo dõi một chỗ trống dễ hơn nhớ vị trí cả bảy hình. Vòng nét đứt chỉ đánh dấu chỗ trống để bạn dễ nhìn.";
      add(
        "Chỗ trống",
        gaps.map(direction),
        `Đếm từ chỗ trống này sang chỗ trống kế tiếp. Mỗi lần bạn đi ${move(d)}.`,
        (s, i) =>
          s.replace(
            "</svg>",
            rot(
              gaps[i],
              '<circle cx="50" cy="15" r="11" fill="none" stroke="#bd4415" stroke-width="3" stroke-dasharray="4 2"/>',
            ) + "</svg>",
          ),
      );
      add("Màu hình", colors, cycle(colors), (_, i) => swatch(first[i].c));
    } else if (t === 7) {
      hint = `Ô 1 chỉ có một ${names[0]} màu ${colors[0]} ở bên trái. Khi bên trái thêm một hình, nhóm ${last[0].shape} bên phải thay đổi ra sao? Đọc màu từng cột riêng.`;
      quick = `Mỗi khi bên trái thêm một hình, bên phải lại bớt một hình. Đến ô 5, bên trái có năm hình màu ${colors[1]} và bên phải còn một hình màu ${dots[1]}, theo đúng cặp màu ở ô 2.`;
      why =
        "Hai bên luôn có tổng cộng 6 hình. Nếu đã đếm được 5 hình bên trái, chỉ cần kiểm tra bên phải còn đúng 1 hình và hai màu đều khớp.";
      add(
        "Bên trái",
        colors.map((x, i) => i + 1 + " · " + x),
        "Số hình tăng từ 1 lên 5. Màu lần lượt là " + cycle(colors),
        only((m) => m.x < 50),
      );
      add(
        "Bên phải",
        dots.map((x, i) => 5 - i + " · " + x),
        "Số hình giảm từ 5 còn 1. Màu lần lượt là " + cycle(dots),
        only((m) => m.x > 50),
      );
    } else {
      const grid = t === 5,
        main = first.map((m) => (grid ? m.pos : m.turn)),
        d = steps(main[0], main[1]),
        dot = last.map((m) => m.pos),
        e = steps(dot[0], dot[1]);
      const feature = grid
        ? "Hình lớn"
        : names[0] === "hình chữ L"
          ? "Góc vuông của chữ L"
          : names[0] === "hình chữ T"
            ? "Phần hẹp của hình"
            : "Đỉnh nhọn của hình";
      // The elbow of the unrotated L points down and left.
      const pos = main.map((x) => direction(x + (!grid && names[0] === "hình chữ L" ? 5 : 0)));
      const motion = grid ? "đi " + move(d) : "xoay " + Math.abs(d) * 45 + "° " + dir(d);
      const travel =
        t === 6
          ? "đi lần lượt 1, 2, 3 rồi 4 nấc theo chiều kim đồng hồ"
          : "đi " + move(e) + " mỗi lượt";
      hint = `Nhìn ${names[0]} ${colors[0]} trong ô 1. ${feature} dịch từ phía ${pos[0]} đến ${pos[1]} trong ô 2. Có bao nhiêu nấc giữa hai vị trí? Chấm nhỏ ${t === 6 ? "đi xa như nhau mỗi lượt không" : "đi cùng chiều hay ngược chiều"}?`;
      quick = `${feature} ${motion} mỗi lượt, nên ở ô 5 nó nằm phía ${pos[4]}. Trong khi đó, chấm nhỏ ${travel} nên dừng ở phía ${direction(dot[4])}.`;
      why =
        t === 6
          ? `Bước cuối dài 4 trong 8 nấc, vừa đúng nửa vòng. Chấm phải nằm đối diện vị trí ở ô 4, tức phía ${direction(dot[4])}.`
          : `Hai chi tiết có vị trí xuất phát riêng trong ô 4. Hình lớn đi từ phía ${pos[3]} đến ${pos[4]}, còn chấm nhỏ từ phía ${direction(dot[3])} đến ${direction(dot[4])}.`;
      add(
        grid ? "Hình lớn" : "Hình giữa",
        pos,
        `${feature} ${motion}. Mỗi nấc trên vòng tám vị trí tương ứng 45°.`,
        only((m, j) => j === 0),
      );
      add(
        "Chấm nhỏ",
        dot.map(direction),
        `Xuất phát ở phía ${direction(dot[0])}, chấm ${travel}.`,
        only((m, j) => j === 1),
      );
    }
  } else {
    const t = q.t,
      angles = frames.map((s) => [...s.matchAll(/rotate\((\d+) /g)].map((m) => +m[1] / 45));
    const turns = angles.map((a) => a.at(-1)),
      face = turns.map(direction),
      d = steps(turns[0], turns[1]);
    const tiles = frames.map((s) =>
      [...s.matchAll(/<circle cx="(\d+)" cy="(\d+)" r="9"/g)].map(
        ([, x, y]) => 1 + (x - 22) / 28 + (3 * (y - 22)) / 28,
      ),
    );
    if (t === 0 || t === 4) {
      const fill = frames.map((x) => (x.includes('fill="white"') ? "rỗng" : "đặc"));
      if (t === 0) {
        hint = `Ở ô 1, mũi tên ${fill[0]} chỉ về phía ${face[0]}. Đếm xem nó đi qua bao nhiêu nấc 45° để tới phía ${face[1]} ở ô 2. Phần bên trong có đổi màu không?`;
        quick = `Mũi tên quay đều ${Math.abs(d) * 45}° ${dir(d)} sau mỗi bước. Vì ở ô 5 nó đang chỉ về phía ${face[4]}, ô 6 sẽ có mũi tên ${fill[5]} chỉ về phía ${face[5]}.`;
        why =
          fill[0] === fill[1]
            ? `Cả năm mũi tên đều ${fill[0]}. Bạn có thể loại ngay những hình có cách tô khác dù chúng chỉ đúng hướng.`
            : `Mũi tên ${fill[0]} và ${fill[1]} xen kẽ nhau. Ô 6 là ô chẵn, nên có cách tô giống ô 2 và 4.`;
        add(
          "Hướng",
          face,
          `Trên vòng tám hướng, mỗi lần đi ${move(d)}. Bắt đầu từ phía ${face[0]} và đếm từ nấc kế bên.`,
          (_, i) => svg(arrow(turns[i])),
        );
        add("Cách tô", fill, why, (_, i) => svg(arrow(0, fill[i] === "rỗng")));
      } else {
        pair = [1, 3];
        const e = steps(turns[1], turns[3]);
        hint = `Mũi tên rỗng chỉ về phía ${face[1]} ở ô 2 rồi về phía ${face[3]} ở ô 4. Nó đã quay bao nhiêu nấc giữa hai lần xuất hiện?`;
        quick = `Các ô chẵn đều có mũi tên rỗng. Từ ô 2 sang ô 4, mũi tên này quay ${move(e)}. Nếu quay tiếp như vậy từ phía ${face[3]}, nó sẽ chỉ về phía ${face[5]} ở ô 6.`;
        why =
          "Hãy xem đây là hai chiếc kim thay phiên xuất hiện. Ô 5 cho biết vị trí của kim đặc, nên để tìm kim rỗng bạn cần quay lại ô 4.";
        for (const k of [1, 0])
          add(
            k ? "Ô chẵn" : "Ô lẻ",
            face.map((x, i) => (i % 2 === k ? x : "—")),
            `Mũi tên ${fill[k]} đi từ phía ${face[k]} đến ${face[k + 2]}, tức ${move(k ? e : d)} mỗi lượt.`,
            (s, i) => skip(s, i + 1 - k),
          );
      }
    } else if (t === 1) {
      const p = tiles.map((a) => cells.indexOf(a[0] - 1)),
        mid = frames.map((s) => (s.includes(teal) ? "có chấm" : "trống")),
        e = steps(p[0], p[1]);
      hint = `Chấm đậm bắt đầu ở phía ${direction(p[0])}. Đếm dọc viền tới phía ${direction(p[1])} ở ô 2. Ô giữa đang ${mid[0]} ở lượt đầu, sang lượt sau thì sao?`;
      quick = `Chấm đậm đi ${move(e)} sau mỗi bước, nên từ phía ${direction(p[4])} nó sẽ tới phía ${direction(p[5])}. Ô giữa xen kẽ hai trạng thái có chấm và trống, vì vậy lần này ô giữa ${mid[5]}.`;
      why =
        "Đường đi của chấm đậm chỉ gồm tám ô ở viền. Qua mỗi góc, chấm tiếp tục men theo viền nên ô giữa không được tính vào số bước.";
      add(
        "Chấm ở viền",
        p.map(direction),
        `Mỗi lượt đi ${move(e)} dọc theo viền. Đếm từ ô kế bên, kể cả khi đi qua góc.`,
        (_, i) => svg(grid + tile(cells[p[i]], ink)),
      );
      add(
        "Ô giữa",
        mid,
        `Ở ô 1 phần giữa ${mid[0]}, sang ô 2 thì ${mid[1]}. Cặp này lặp lại ở ô 3 và 4, rồi 5 và 6.`,
        (_, i) => svg(grid + tile(4, mid[i] === "trống" ? "white" : teal)),
      );
    } else if (t === 2) {
      const n = angles[0].length,
        counts = frames.map((s) => s.match(/<circle[^>]+fill="#/g).length),
        colors = frames.map((x) => (x.includes(teal) ? "xanh ngọc" : "xanh đậm")),
        up = mod(counts[1] - counts[0], n) === 1;
      hint = `Vòng có ${n} chỗ. Ô đầu có ${counts[0]} chấm đặc. Đếm tiếp số chấm đặc rồi nhìn lại xem chúng đổi màu thế nào.`;
      quick = `Số chấm đặc ${up ? "tăng" : "giảm"} một sau mỗi bước. ${up ? "Khi đã đủ " + n + " chấm, lượt tiếp theo trở về một chấm." : "Khi chỉ còn một chấm, lượt tiếp theo trở lại " + n + " chấm."} Vì ô 5 có ${counts[4]} chấm, ô 6 sẽ có ${counts[5]} chấm màu ${colors[5]}.`;
      why = `Số chấm và màu thay đổi độc lập. Các ô chẵn 2 và 4 đều có chấm ${colors[1]}, nên ô 6 cũng cần màu ấy.`;
      add(
        "Số chấm",
        counts,
        `Chỉ đếm phần đã tô. Khi đến ${up ? n : 1} chấm, dãy quay về ${up ? 1 : n}.`,
        (s) => s.replaceAll(teal, ink),
      );
      add("Màu chấm", colors, why, (_, i) => swatch(colors[i] === "xanh ngọc" ? teal : ink));
    } else if (t === 3 || t === 9) {
      const both = t === 3,
        outer = angles.map((a) => a[both ? 8 : 9]),
        inner = angles.map((a) => a[both ? 17 : 8]);
      const one = both ? "Chấm ngoài" : "Mũi tên",
        two = both ? "Chấm trong" : "Chấm xanh",
        bar = frames.map((x) => (x.match(/h22/g) || []).length);
      const first = move(steps(outer[0], outer[1])),
        second = move(steps(inner[0], inner[1]));
      hint = `${one} bắt đầu ở phía ${direction(outer[0])}. Đếm số nấc tới phía ${direction(outer[1])} ở ô 2, rồi làm lại với chấm xanh từ phía ${direction(inner[0])} tới ${direction(inner[1])}.${both ? "" : " Còn số vạch phía sau mũi tên thì sao?"}`;
      quick = `${one} đi ${first} mỗi bước nên sẽ tới phía ${direction(outer[5])}. ${two} lại đi ${second} nên sẽ tới phía ${direction(inner[5])}.${both ? "" : " Số vạch phía sau mũi tên chuyển từ " + bar[4] + " sang " + bar[5] + "."}`;
      why = both
        ? "Mỗi vòng đều có tám nấc. Chấm ở xa tâm đi một đoạn dài hơn cho cùng một nấc, nên hãy đếm nấc thay vì so độ dài đường đi."
        : `Số vạch có quy luật riêng. Ô 4 và ô 5 lặp lại số vạch của ô 1 và 2, nên ô 6 có ${bar[2]} vạch như ô 3.`;
      add(
        one,
        outer.map(direction),
        `Từ phía ${direction(outer[0])} đến ${direction(outer[1])} là ${first}. Giữ nguyên bước ấy cho các ô sau.`,
        (_, i) => svg(both ? ring(38, outer[i], ink) : arrow(outer[i])),
      );
      add(
        two,
        inner.map(direction),
        `Bắt đầu ở phía ${direction(inner[0])}. Mỗi bước đi ${second}.`,
        (_, i) => svg(ring(both ? 18 : 40, inner[i], teal)),
      );
      if (!both)
        add("Số vạch", bar, why, (_, i) =>
          svg(many(bar[i], (k) => path("M26 " + (40 + 10 * k) + "h48", "none", ink, 4))),
        );
    } else if (t === 5) {
      pair = [0, 1, 2];
      const order = frames.map((s) =>
        [...s.matchAll(/<g transform="translate[^>]+>(.*?)<\/g>/g)].map((m) => icons3.indexOf(m[1])),
      );
      const swapped = (i) =>
        order[i].flatMap((x, k) => (order[i - 1][k] !== x ? [k + 1] : [])).join(" và ");
      hint = `Đọc ô 1 từ trái qua phải được ${order[0].map((v) => ["tròn", "vuông", "tam giác"][v]).join(", ")}. Từ ô 1 sang 2, vị trí ${1 + order[0].findIndex((x, k) => x === order[1][k])} đứng yên. Từ ô 2 sang 3, hãy kiểm tra xem hai vị trí ${swapped(2)} đổi chỗ hay đứng yên.`;
      quick = `Ở bước đầu, hai hình tại vị trí ${swapped(1)} đổi chỗ cho nhau. Bước sau đến lượt hai vị trí ${swapped(2)}. Hai bước này luân phiên nên từ ô 5 sang ô 6, cặp đổi chỗ là ${swapped(1)}.`;
      why = `Vị trí được tính lại từ trái sang phải ở mỗi ô. Hai hình đổi chỗ ở lượt đầu có thể đã rời vị trí cũ khi bạn đến ô 5.`;
      ["Tròn", "Vuông", "Tam giác"].forEach((name, k) => {
        const vals = order.map((a) => ["trái", "giữa", "phải"][a.indexOf(k)]);
        add(
          name,
          vals,
          `Theo dõi hình này qua ba ô đầu. Nó lần lượt ở bên ${vals[0]}, ${vals[1]}, ${vals[2]}.`.replace(
            "bên giữa",
            "giữa",
          ),
          (s) =>
            s.replace(/<g transform="translate[^>]+>(.*?)<\/g>/g, (all, obj) =>
              obj === icons3[k] ? all : "",
            ),
        );
      });
    } else if (t === 6) {
      const jumps = turns.map((x, i) => (i ? Math.abs(mod((x - turns[i - 1]) * Math.sign(d))) : 0));
      hint = `Chấm đi từ phía ${face[0]} tới ${face[1]}. Đếm số nấc vừa đi và so với lần nó đi tiếp tới ${face[2]}. Hai lần đi có dài bằng nhau không?`;
      quick = `Chấm di chuyển ${dir(d)} với các bước dài lần lượt ${jumps.slice(1, 5).join(", ")} nấc. Mỗi bước dài hơn bước trước một nấc, nên từ phía ${face[4]} chấm sẽ đi ${jumps[5]} nấc đến phía ${face[5]}.`;
      why = `Một bước dài vẫn đi cùng chiều với các bước trước. Đi ${jumps[5]} nấc trên vòng tám nấc sẽ đến cùng chỗ với đi ${8 - jumps[5]} nấc theo chiều ngược lại.`;
      add(
        "Đếm bước",
        jumps.map((x) => (x ? x + " nấc" : "Bắt đầu")),
        `Chấm đậm là điểm đến. Các chấm xanh đánh dấu những nấc vừa đi qua ${dir(d)}.`,
        (s, i) =>
          s.replace(
            "</svg>",
            many(Math.max(0, jumps[i] - 1), (k) =>
              rot(turns[i - 1] + (k + 1) * Math.sign(d), circle(50, 13, 4, teal)),
            ) + "</svg>",
          ),
      );
    } else if (t === 7) {
      pair = [0, 1, 2];
      const [, x, y] = q.ex.match(/trục (.*?) rồi trục (.*?) đi/);
      const axes = {
        ngang: "M0 50H100",
        dọc: "M50 0V100",
        "chéo xuống": "M0 0L100 100",
        "chéo lên": "M0 100L100 0",
      };
      hint = `Ở ô 1, chấm xanh nằm phía ${direction(angles[0].at(-1) + 1)}. Thử gấp qua đường ${x} đi qua tâm. Chấm có tới đúng vị trí trong ô 2 không? Sang ô 3, đường gấp mới là ${y.includes("chéo") ? "đường chéo nào" : "đường ngang hay dọc"}?`;
      quick = `Hình được lật qua trục ${x} ở bước đầu rồi qua trục ${y} ở bước thứ hai. Hai trục này tiếp tục thay phiên nhau, nên từ ô 5 sang ô 6 hình sẽ lật qua trục ${x}.`;
      why =
        "Khi gấp giấy, chấm xanh và ảnh của nó cách đường gấp một khoảng bằng nhau. Dùng chấm để kiểm tra trước, sau đó đối chiếu cả hai cạnh của chữ L.";
      const labels = [x, y, x, y, x, "Đã lật"];
      add("Đường gấp", labels, "Nét đứt trên mỗi ô là đường gấp để tạo ra ô kế tiếp.", (s, i) =>
        i === 5
          ? s
          : s.replace(
              "</svg>",
              '<path d="' +
                axes[labels[i]] +
                '" stroke="#c44b13" stroke-dasharray="4 3" stroke-width="2"/></svg>',
            ),
      );
      add(
        "Chấm xanh",
        labels,
        "Che chữ L để theo dõi chấm. Sau mỗi lần gấp, chấm chuyển sang bên kia đường gấp.",
        (s) => s.replace(/<path[^>]*\/>/, ""),
      );
    } else {
      pair = [0, 1, 2];
      const spin = q.ex.match(/Xoay kết quả (.*?) để/)?.[1];
      const merged = tiles.map((a, i) =>
        i < 2
          ? a
          : [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(
              (k) => tiles[i - 1].includes(k) !== tiles[i - 2].includes(k),
            ),
      );
      const cut = tiles[3].filter((k) => tiles[4].includes(k));
      hint = `Đánh số từ 1 đến 9 theo hàng ngang. Khung 1 có chấm ở ${tiles[0].join(", ")}. Khi chồng lên các chấm ở ${tiles[1].join(", ")} của khung 2, vị trí nào trùng nhau? Thử xóa chấm trùng rồi so với khung 3.`;
      quick = `Khi chồng khung 4 lên khung 5, ${cut.length ? "các chấm trùng nhau ở vị trí " + cut.join(", ") + " sẽ biến mất." : "ta giữ lại tất cả các chấm vì không có vị trí nào trùng nhau."} ${spin ? "Phần còn lại xoay " + spin + ". " : ""}Vì vậy khung 6 có chấm ở vị trí ${tiles[5].join(", ")}.`;
      why =
        "Các vị trí được đánh số từ 1 đến 9 theo từng hàng. Sau khi chồng hai khung, chỉ những vị trí có chấm ở đúng một trong hai khung mới giữ lại chấm.";
      add(
        "Sau khi chồng",
        merged.map((a, i) => (i < 2 ? "Đề cho" : a.length + " chấm")),
        `Từ khung 3, mỗi ô minh họa kết quả chồng hai khung gốc ngay trước đó${spin ? ", trước khi xoay " + spin : ""}.`,
        (_, i) => svg(grid + merged[i].map((k) => tile(k - 1, ink)).join("")),
      );
      add(
        "Số vị trí",
        tiles.map((a) => a.length + " chấm"),
        "Đối chiếu từng vị trí có chấm với lưới đánh số.",
        (s, i) =>
          s.replace(
            "</svg>",
            tiles[i]
              .map(
                (k) =>
                  '<text x="' +
                  (22 + 28 * ((k - 1) % 3)) +
                  '" y="' +
                  (26 + 28 * Math.floor((k - 1) / 3)) +
                  '" font-size="12" text-anchor="middle" fill="white">' +
                  k +
                  "</text>",
              )
              .join("") + "</svg>",
          ),
      );
    }
  }
  const goal =
    tracks.length === 1
      ? "Bạn có thể chọn một ô để xem điều gì thay đổi so với ô liền trước."
      : `Bạn có thể xem riêng từng đặc điểm rồi chọn “Ghép lại” để kiểm tra hình hoàn chỉnh.`;
  tracks.push({
    name: "Ghép lại",
    values: frames.map(() => ""),
    note: "Đối chiếu hình đầy đủ với từng đặc điểm vừa kiểm tra. Chọn ô cuối để xem bước dẫn tới đáp án.",
    paint: (s) => s,
  });
  return { frames, tracks, quick, hint, pair, deep: cue ? goal : `${why}|${goal}` };
}
// Labels follow the five source frames for diagrams with a one-off rule.
const specialStudies = {
  250: "Nửa trên|trên trái,giữa trên,trên phải,bên phải,sát vạch|Khi ô vuông tới góc phải, nó hết chỗ đi ngang. Nhìn ô 4 để thấy nó rẽ xuống, rồi đi thêm một bước tới vạch chia.|Nửa dưới|tam giác,vuông,tam giác,vuông,tam giác",
  251: "Góc quay|ban đầu,90°,180°,270°,360°|Hãy tưởng tượng xoay cả tờ giấy sang trái một phần tư vòng. Bốn lần xoay đưa cả hai nét về đúng hướng ban đầu.",
  252: "Nửa trên|trái,giữa,phải,giữa,trái|Ô 4 là manh mối quan trọng. Khối vuông đã quay đầu về giữa nên nó tiếp tục sang trái. Mũi tên vẫn quay đều.|Nửa dưới|phải,xuống,trái,lên,phải",
  253: "Chiều dài|dài,vừa,ngắn,dài,vừa|So chiều dài ở ô 1 và 4. Cả hai đều dài nhưng cách tô khác nhau. Tìm độ dài ở ô 2 rồi kiểm tra sọc theo các ô lẻ.",
  254: "Ô lẻ|đen,—,đen,—,đen|Hai hình ở ô 1 và 3 trùng nhau cả về màu lẫn chiều của đáy rộng. Đổi màu mà giữ đáy rộng ở dưới vẫn sai.",
  255: "Ô lẻ|chấm trái,—,chấm trái,—,chấm trái|Ô 3 lặp đúng ô 1 và ô 4 lặp đúng ô 2. Ta có thể đặt thêm một bản sao của cặp đầu, bắt đầu bằng ô 1.",
  256: "Số hình|5,4,3,2,1|Sau khi bỏ một hình bên trái rồi một hình bên phải, hai đầu đã mất mỗi bên một hình. Lặp lại cặp thao tác đó sẽ để lại hình chính giữa.",
  257: "Góc quay|ban đầu,45°,90°,135°,180°|Hãy tưởng tượng lật ngược cả tờ giấy sau bốn bước 45°. Cung và dấu gấp đổi bên, còn dấu cộng nhìn vẫn như cũ.",
  258: "Số mũi tên|1,2,3,4,5|Nếu chỉ đếm, bạn có thể chọn nhầm hình đủ số nhưng sai hướng. Đối chiếu từng đầu nhọn với mũi tên đầu tiên.",
  259: "Màu tô|đen,xám,trắng,đen,xám|Ô 4 đã trở về màu đen của ô 1. Tiếp theo cần đúng màu của ô 2. Nhìn kỹ phần giữa để phân biệt xám đều với sọc.",
  260: "Vị trí|dưới phải,trên phải,dưới phải,dưới phải,trên phải|Hai ô 3 và 4 cùng vị trí vì một ô kết thúc nhóm cũ và một ô mở đầu nhóm mới. Giữ cách tô viền của nhóm mới.",
  261: "Vị trí|dưới trái,tâm,trên phải,dưới trái,tâm|Đường chéo có ba điểm dừng. Ô 4 đã quay về điểm xuất phát, vậy bước tiếp theo giống bước từ ô 1 sang ô 2.",
  262: "Số chấm|0,1,2,3,4|Tính cả ô đầu dù nó chưa có chấm nào. Từ ô 1 đến ô 5 có bốn lần thêm chấm và bốn lần xoay, vừa đủ một vòng.",
  263: "Chỗ trống|không có,1,2,3,4|Ô 3 cho thấy hình ở vị trí 1 xuất hiện lại. Hãy di chuyển một miếng giấy che từ trái sang phải, mỗi lần chỉ che một vị trí.",
  264: "Số chấm|4,3,2,1,0|Ô 4 chỉ còn một chấm nên sau khi bớt đi, vùng đó phải trống. Bốn lần xoay một phần tư vòng đưa phần khuyết về góc ban đầu.",
  265: "Hình nhỏ|vuông,tam giác,tròn,vuông,tam giác|Vị trí cần bốn bước để quay lại, nhưng loại hình chỉ cần ba. Dùng góc của ô 1 và hai loại hình của ô 2.|Hình lớn|tam giác,vuông,tròn,tam giác,vuông",
  266: "Số nét|4,3,2,1,0|Sau bốn lần xoay 45°, khung đã quay nửa vòng. Khung chữ nhật lúc này trông giống ban đầu, nhưng nét cuối vừa biến mất.",
  267: "Số hình|5,4,3,2,1|Số lượng cho phép chọn hai phương án. Để chọn tam giác, lời giải giả định mỗi lượt dùng một loại mới. Chỉ từ dãy đã cho, ta chưa thể khẳng định đây là đáp án duy nhất.",
  268: "Cạnh thiếu|đủ cạnh,trái,đáy,phải,ngang giữa|Lần ngón tay từ cạnh trái xuống đáy rồi lên cạnh phải. Đoạn tiếp theo trên đường viền là đoạn ngang ở giữa. Cạnh phải sẽ hiện lại.",
  269: "Số tam giác|1,2,3,4,5|Hãy nhìn ô 1 và 3 để biết màu của các lượt lẻ. Dù thêm tam giác, ô 5 vẫn là lượt lẻ.|Màu|đen,xám,đen,xám,đen",
  270: "Chân chữ L|phải,trái,phải,trái,phải|Ô 5 có hướng giống ô 3 nhưng màu giống ô 2. Nếu sao chép toàn bộ một trong hai ô đó, bạn sẽ sai một chi tiết.|Màu|trắng,xám,đen,trắng,xám",
  271: "Mỗi loại|1,2,3,4,5|Ở ô cuối, đếm hai hình vuông ở mỗi nhóm đầu rồi cộng thêm hình vuông lẻ. Bạn sẽ có đúng năm cặp tam giác và hình vuông.",
  272: "Nửa trên|trên trái,dưới trái,dưới phải,trên phải,trên trái|Khối nhỏ đã đi qua bốn góc nên trở về nơi bắt đầu. Hình dưới lặp lại sớm hơn một bước, từ ô 4.|Nửa dưới|tam giác,vuông,tròn,tam giác,vuông",
  273: "Độ dài thân|ngắn,dài,ngắn,dài,ngắn|Đọc độ dài ở các ô lẻ trước. Giữ thân ngắn rồi xoay cả chữ T bốn lần 45°, vừa đủ để lộn ngược nó.",
  274: "Số cung|1,2,3,4,5|Hãy tưởng tượng mỗi cung là một chiếc bát. Cứ tăng số bát thêm một thì cả nhóm lại lật úp hoặc lật ngửa.|Hướng mở|xuống,lên,xuống,lên,xuống",
  275: "Vị trí|trên trái,giữa trái,dưới trái,giữa đáy,dưới phải|Từ góc đến giữa cạnh tính là một bước. Từ giữa cạnh đến góc tiếp theo cũng là một bước, nên chưa rẽ lên cạnh phải.",
  276: "Tam giác|1,2,3,4,5|Cứ một tam giác đi kèm hai hình vuông. Nhân số tam giác với hai để kiểm tra nhanh, rồi cộng số vuông ở ba cột.|Hình vuông|2,4,6,8,10",
  277: "Cặp chấm|dọc phải,ngang,dọc trái,ngang,dọc phải|Lấy ô 1 làm mẫu về hướng của cặp chấm. Hai chấm đã đi lên qua từng lượt nên cặp mới phải nằm cao hơn ban đầu.",
  278: "Loại hình|chữ L,tam giác,chữ L,chữ L,tam giác|Ô 4 giống vị trí đầu cụm nhưng chuyển sang nét viền. Đọc lại lượt thứ hai của cụm với cách tô mới.",
  279: "Đường thẳng|trái,trên,phải,dưới,trái|Ô 1 và 4 đều có chấm. Hai ô ngay sau ô 1 đều không có chấm nên ô ngay sau ô 4 cũng trống.|Chấm|có,không,không,có,không",
  280: "Góc quay|ban đầu,45°,90°,135°,180°|Lấy đúng góc bị khoét làm dấu. Sau nửa vòng, góc ấy sang phía đối diện trong khi các nét sọc dọc vẫn trông thẳng đứng.",
  281: "Mũi tên|phải,trái,phải,trái,phải|So hai ô 3 và 4 để thấy cung đang trượt dọc cạnh trái. Theo cách đọc này, nó đi tới cuối cạnh trước khi rẽ.",
  282: "Vị trí chấm|trên,giữa,dưới,giữa,trên|Sau khi tới đáy, hai chấm quay đầu đi lên. Phần nền đã bắt đầu lượt màu mới ở ô 4 nên tiếp theo là sọc.|Nền|trắng,sọc,đen,trắng,sọc",
  283: "Nửa trên|trái,giữa,phải,giữa,trái|Khối trên đổi chiều khi tới mép phải. Mũi tên dưới đổi hướng ở mọi bước, kể cả khi khối trên vừa quay đầu.|Nửa dưới|phải,trái,phải,trái,phải",
  284: "Vị trí|trên trái,trên phải,dưới trái,dưới phải,trên trái|Hãy đọc như đọc sách. Hết hàng trên thì xuống đầu hàng dưới. Hết cả bảng thì quay về đầu bảng.",
  285: "Chấm rỗng|0,1,2,3,4|Mỗi lần chỉ đổi một chấm đặc thành rỗng. Ở ô 4 chỉ còn một chấm đặc để đổi, nên sau đó không còn chấm đặc nào.",
  286: "Màu vành|xám,đen,trắng,xám,đen|Từ ô 1 đến ô 5 có bốn lần xoay 45°, vì vậy phần khuyết đến phía đối diện. Hai màu đã lặp lại từ ô 4.|Màu ruột|trắng,xám,đen,trắng,xám",
  287: "Dáng hình|dẹt,tròn,dẹt,tròn,dẹt|Sau hai bước, dáng dẹt đã trở lại nhưng góc khuyết vẫn ở phía đối diện. Cần thêm hai bước nữa để cả hai cùng trở lại.",
  288: "Số lớp|2,3,4,5,6|Đặt mắt vào tâm. Mỗi lượt thêm một lớp khác màu với lớp ngay ngoài nó. Hãy tìm dấu gấp trắng ở giữa lớp đen.",
  289: "Ô lẻ|có chấm,—,có chấm,—,có chấm|Lấy chấm giữa làm dấu hiệu nhận ra ô lẻ. Khi có chấm, hình vuông nhỏ luôn ở góc dưới phải.",
  290: "Hình tròn|lớn,vừa,nhỏ,lớn,vừa|Khối vuông cần bốn bước để về chỗ cũ. Hình tròn chỉ cần ba bước để lớn trở lại, nên ở bước thứ tư nó đã nhỏ đi một mức.",
  291: "Ô lẻ|trên,—,dưới,—,trên|Đọc riêng ba khung đứng. Chấm lần lượt ở hai đầu đối diện, vì vậy sau đầu dưới lại đến đầu trên.",
  292: "Góc quay|ban đầu,45°,90°,135°,180°|Hãy ghép từng chấm với chấm đối diện qua tâm. Sau nửa vòng, mỗi cặp đổi chỗ nên cả hình trông như chưa xoay.",
  293: "Bề rộng|hẹp,vừa,rộng,hẹp,vừa|Ô 4 quay lại bề rộng đầu tiên. Bề rộng kế tiếp giống ô 2 nhưng cách tô giống các ô lẻ.|Cách tô|đen,sọc,đen,sọc,đen",
  294: "Dáng hình|tròn,vuông,tròn,vuông,tròn|Mỗi ô lẻ là hình tròn. Để chọn đúng màu, nhìn xem sau màu đen ở ô 1 là màu gì rồi áp dụng lại sau ô 4.|Màu|đen,xám,trắng,đen,xám",
  295: "Số cạnh|3,4,5,6,7|Chọn một đỉnh làm điểm bắt đầu, đi theo đường viền đến khi quay lại điểm đó. Mỗi khung có thêm đúng một đoạn thẳng.",
  296: "Bước đi|ban đầu,1 nấc,2 nấc,3 nấc,4 nấc|Đếm cả góc lẫn điểm giữa cạnh. Bốn nấc là nửa vòng, nên từ góc trên phải hãy tìm góc đối diện.",
  297: "Mỗi lần quay|ban đầu,45°,90°,135°,180°|Đếm số nấc 45° giữa hai mũi tên liên tiếp. Sau 1, 2 và 3 nấc là 4 nấc, vừa đủ để mũi tên chỉ hướng ngược lại.",
  298: "Chấm đen|4,3,2,1,0|Từ ô 4 chỉ cần đổi chấm đen cuối cùng thành chấm rỗng. Vị trí bốn chấm vẫn giữ nguyên.",
  299: "Màu chữ T|đen,xám,đen,xám,đen|Một lượt xoay chữ T là một phần tư vòng. Cùng thời gian đó, hình vuông chỉ đi nửa cạnh, nên sau bốn bước nó mới đi được hai cạnh.",
  301: "Góc|dưới phải,trên phải,trên trái,dưới trái,dưới phải|Sau khi đi hết bốn góc, cung cũng đã xoay bốn lần một phần tư vòng. Cả vị trí lẫn hướng mở đều giống ô 1.",
  305: "Cách đặt|đứng,nghiêng,đứng,nghiêng,đứng|Nhìn ô lẻ để chọn hướng đặt. Sau đó tìm màu đi ngay sau trắng ở lượt đầu tiên.|Màu|trắng,xám,đen,trắng,xám",
  366: "Đường qua tâm|0,1,2,3,4|Một đường đi xuyên qua tâm tạo hai tia. Đếm từ mép này tới mép đối diện để tránh tính một đường thành hai.",
  383: "Ô lẻ|1 nét,—,2 nét,—,3 nét|Đặt ô 1 cạnh ô 3. Cả hai đều có nét bên trong và ô 3 nhiều hơn một nét. Tiếp tục thêm một nét cho ô lẻ kế tiếp.",
  407: "Hình sát viền|0,1,2,3,4|Giữ nguyên những hình đã ra sát viền. Trong số còn lại, tìm hình có thể di chuyển xuống dưới mà không làm xê dịch hình vuông ở giữa.",
  426: "Hình bị cắt|1,2,3,4,5|Đi theo đường mảnh từ đầu này đến đầu kia. Mỗi khi đường đi vào trong một hình thì đếm thêm một, kể cả ở cột trái.",
  468: "Tổng số cạnh|3,4,5,6,7|Mỗi ô tăng một cạnh dù số hình có thể thay đổi. Ba cạnh của tam giác cộng bốn cạnh của hình vuông vừa đủ bảy.",
  476: "Ô lẻ|phải,—,dưới,—,trái|Chỉ xét đường sát viền. Từ bên phải xuống đáy là một phần tư vòng theo chiều kim đồng hồ. Đi thêm chừng ấy từ đáy sẽ tới bên trái.",
  504: "Ô lẻ|hướng lên,—,hướng lên,—,hướng lên|Ô 1 và 3 trùng nhau. Sau khi so mũi tên, hãy kiểm tra cả góc trống vì có thể có hai lựa chọn cùng hướng.",
  525: "Chiều cao|thấp,vừa,cao,thấp,vừa|Dùng cạnh đáy làm mốc. Ô 4 trở về chiều cao ban đầu nên bước tiếp theo giống bước từ ô 1 sang ô 2.",
  553: "Số góc đã đi|0,1,2,3,4|Thử di chuyển một quân cờ qua bốn góc mà không xoay quân cờ. Nó sẽ trở về đúng vị trí và hướng ban đầu.",
  554: "Góc trên phải|tam giác,vuông,tam giác,vuông,tam giác|Che ba góc đứng yên. Góc còn lại lặp thành từng cặp, vì vậy sau hình vuông ở ô 4 là hình đầu cặp.",
  603: "Ô lẻ|dọc,—,chéo,—,ngang|Mỗi lần trở lại ô lẻ, đường thẳng quay thêm 45°. Hai lần như vậy biến một đường dọc thành đường ngang.",
  621: "Màu|đen,xám,trắng,đen,xám|Đáy ngũ giác về vị trí cũ sau bốn bước. Nhưng màu đen đã lặp từ ô 4, nên màu kế tiếp phải giống ô 2.",
  655: "Số cạnh|8,7,6,5,4|Đặt ngón tay ở một đỉnh rồi lần theo đường bao. Mỗi lần đổi hướng là sang cạnh mới, ngay cả ở góc lõm.",
  684: "Đường qua tâm|0,1,2,3,4|Ô số 5 có dáng vòm như hai ô lẻ trước. Bên trong, mỗi đường tạo hai tia nên bốn đường cho tám tia.",
};
function figureLesson(q, id) {
  const study = figureStudy(q, id);
  const { tracks, frames, hint, quick, deep, pair } = study;
  const initial = tracks[0].values.findIndex((v) => v !== "—");
  const replay = `<div class="sequenceStudy" data-figure="${id}"><div class="parts" role="group" aria-label="Chọn đặc điểm để quan sát">${tracks.map((track, k) => `<button type="button" aria-pressed="${!k}" onclick="focusFigure(this,${k})">${safeText(track.name)}</button>`).join("")}</div><p class="studyNote">${safeText(tracks[0].note)}</p><div class="film">${frames.map((s, i) => `<button type="button" data-phase="${i}" ${tracks[0].values[i] === "—" ? "disabled" : ""} aria-pressed="${initial === i}" onclick="showPhase(this,${i})">${figureTile(study, 0, i)}</button>`).join("")}</div><div class="stepbar"><button type="button" disabled onclick="showPhase(this,-1,true)">← Trước</button><span aria-live="polite">Ô ${initial + 1} / ${frames.length}</span><button type="button" onclick="showPhase(this,1,true)">Bước sau →</button></div><div class="studyCompare" aria-live="polite">${comparePhase(study, 0, initial)}</div></div>`;
  const result = lesson(hint, quick, deep, replay);
  result.example =
    '<div class="lookPair">' +
    pair.map((i) => "<span>" + frames[i] + "Ô " + (i + 1) + "</span>").join("") +
    "</div>";
  return result;
}
function figureTile({ tracks, frames }, k, i) {
  const track = tracks[k];
  return (
    track.paint(frames[i], i) +
    "<span>" +
    (i === frames.length - 1 ? "Đáp án" : "Ô " + (i + 1)) +
    "</span><strong>" +
    safeText(track.values[i]) +
    "</strong>"
  );
}
function comparePhase(study, k, i) {
  const valid = study.frames.map((s, j) => j).filter((j) => study.tracks[k].values[j] !== "—");
  const idx = valid.indexOf(i);
  if (idx < 0) return "Ô này thuộc dãy còn lại. Chọn ô có hình để so sánh.";
  const start = Math.max(0, idx - 1);
  return valid
    .slice(start, start + 2)
    .map(
      (j) =>
        '<div class="' + (i === j ? "studyActive" : "") + '">' + figureTile(study, k, j) + "</div>",
    )
    .join('<span aria-hidden="true">→</span>');
}
function focusFigure(el, k) {
  const wrap = el.closest(".sequenceStudy"),
    id = Number(wrap.dataset.figure),
    study = figureStudy(make(id), id);
  wrap.querySelectorAll(".parts button").forEach((b, j) => b.setAttribute("aria-pressed", j === k));
  wrap.querySelector(".studyNote").textContent = study.tracks[k].note;
  const items = [...wrap.querySelectorAll("[data-phase]")];
  items.forEach((b, i) => {
    b.disabled = study.tracks[k].values[i] === "—";
    b.innerHTML = figureTile(study, k, i);
  });
  showPhase(
    el,
    items.findIndex((b) => b.getAttribute("aria-pressed") === "true"),
  );
}
function showPhase(el, index, relative = false) {
  const wrap = el.closest(".sequenceStudy"),
    id = Number(wrap.dataset.figure),
    study = figureStudy(make(id), id);
  const k = [...wrap.querySelectorAll(".parts button")].findIndex(
    (b) => b.getAttribute("aria-pressed") === "true",
  );
  const items = [...wrap.querySelectorAll("[data-phase]")],
    bar = wrap.querySelector(".stepbar");
  const valid = items.map((b, j) => j).filter((j) => !items[j].disabled);
  if (relative) {
    const current = items.findIndex((b) => b.getAttribute("aria-pressed") === "true");
    index = valid[valid.indexOf(current) + index] ?? current;
  }
  if (!valid.includes(index)) index = valid.find((j) => j >= index) ?? valid.at(-1);
  items.forEach((b, j) => b.setAttribute("aria-pressed", index === j));
  bar.firstChild.disabled = index === valid[0];
  bar.lastChild.disabled = index === valid.at(-1);
  bar.querySelector("span").textContent =
    index === items.length - 1 ? "Đáp án" : "Ô " + (index + 1) + " / " + items.length;
  wrap.querySelector(".studyCompare").innerHTML = comparePhase(study, k, index);
}
const figureCues =
  `Che nửa dưới và dõi theo ô vuông nhỏ. Khi nó chạm cạnh phải, nó đi đâu tiếp? Sau đó che nửa trên để xem hai hình dưới thay phiên nhau ra sao.
Hãy đặt ngón tay lên chân chữ T. Sau mỗi bước, cả chân chữ T và phần cong có cùng xoay không?
Theo dõi hình vuông nhỏ ở hàng trên. Đến mép phải nó đi tiếp hay quay lại? Sau đó kiểm tra riêng mũi tên.
Tạm bỏ qua màu. So chiều dài mũi tên ở ô 1 và ô 4 rồi nhìn cách tô ở các ô lẻ.
So hai hình thang ở ô 1 và 3. Cạnh dài nằm phía nào, và phần trong được tô ra sao?
Đặt ô 1 cạnh ô 3. Chấm tròn ở bên nào so với hai hình vuông?
Mỗi lần mất một hình, hãy chỉ vào đầu hàng vừa mất hình. Có phải lúc nào cũng là cùng một đầu?
Dùng cung tròn làm mốc. Khi cung đổi hướng, dấu gấp và đường trục đi theo như thế nào?
Đếm mũi tên trong hai ô đầu. Khi thêm mũi tên, hướng và cách tô có thay đổi không?
Đường viền tròn giữ nguyên. Thử gọi tên màu của phần trong theo thứ tự.
So vị trí ở ô 1 và ô 4. Nếu chúng trùng nhau, ô nào có thể giúp dự đoán vị trí kế tiếp?
Nhìn vào điểm xuất phát và ô giữa trên đường chéo. Sau khi chạm góc đối diện, chấm trở về đâu?
Theo dõi chữ T qua bốn lần đổi hướng. Sau đó đếm riêng những chấm bên phải.
Thử tìm ô trống ở từng hình thay vì đếm các phần đã tô.
Dùng phần khuyết làm kim đồng hồ. Mỗi bước nó đi qua mấy góc?
Chỉ nhìn góc chứa hình nhỏ ở mỗi ô trước. Sau đó so riêng loại hình và màu.
Nhìn cạnh dài của khung chữ nhật rồi đếm riêng các nét bên trong.
Đếm số hình và ghi lại những loại đã xuất hiện. Nếu hai lựa chọn có cùng số lượng, loại nào đã từng có trong dãy?
Đánh dấu cạnh vừa biến mất. Ở lượt tiếp theo, cạnh đó còn trống không?
Đếm các tam giác rồi đọc riêng cách tô ở ô lẻ và ô chẵn.
Che phần thân chữ L. Chân chữ L quay về phía nào ở các ô lẻ?
Đếm riêng hình vuông và tam giác. Khi các hình tách thành nhiều hàng, đừng bỏ qua hàng ngắn.
Theo dõi ô vuông phía trên qua từng góc trước khi xét phần còn lại.
Dùng đầu chữ T để đo góc quay. Sau hai lượt, nó quay được bao nhiêu?
Đếm số cung trước, rồi nhìn hướng mở của cung mới thêm vào.
Đếm số bước hình vuông nhỏ cần để đi hết một cạnh.
Tách tam giác và vuông thành hai nhóm. Mỗi nhóm tăng bao nhiêu sau một lượt?
Quan sát cặp dọc bên phải. Khoảng cách giữa hai chấm có thay đổi khi chúng di chuyển không?
Tìm ba hình đen rồi theo dõi vị trí của cả cụm.
Đường thẳng chạm phía nào của khung ở mỗi bước? Thử đọc tên bốn phía.
Đánh dấu góc khuyết của chữ L rồi so hai khung liên tiếp.
Chỉ xét hướng mũi tên trước. Loại được những lựa chọn quay sai hướng rồi mới xét phần còn lại.
Dõi theo một ô vuông qua các lần đổi giữa trắng, sọc và màu đặc.
Nhìn riêng khối trên. Sau khi chạm mép phải, nó quay về đâu?
Đọc lưới từ trái sang phải. Khi hết một hàng, hãy thử nhìn đầu hàng kế.
Đếm số chấm rỗng. Chấm mới nằm cạnh chấm cũ về phía nào?
Dõi theo khoảng hở trên vành thay vì nhìn toàn bộ khối.
Nếu đánh dấu góc khuyết, sau mấy bước nó trở về góc ban đầu?
Hãy đếm từng lớp từ ngoài vào trong. Phần mới xuất hiện ở tâm có cùng màu với lớp sát nó không?
Che ô 2 và ô 4. Dò lại vị trí chấm tròn và hình vuông trong ô 1 và ô 3.
Theo dõi một góc của khối vuông để nhận ra hướng xoay.
So hướng của các hình ở ô 2 và 4, rồi kiểm tra riêng ô 1 và 3.
Tưởng tượng sáu chấm được dán trên khung. Khi xoay khung, từng chấm sẽ đi đến đâu?
So bề rộng ở hai ô cách nhau ba bước rồi so riêng cách tô.
Đọc dãy màu đen, xám, trắng riêng trước khi theo dõi đặc điểm thứ hai.
Đi ngón tay theo đường viền và đếm số cạnh ở từng ô.
Theo dõi hình vuông nhỏ trên viền. Đếm cả bước đi qua góc.
Dùng mặt đồng hồ để đo quãng quay của mũi tên ở từng bước.
Đếm chấm đen qua từng ô. Chấm nào đã đổi trạng thái?
So góc quay của chữ T trước rồi nhìn màu ở hai vị trí lẻ.`.split("\n");
const otherCues = {
  301: "Dùng cung làm mốc và chỉ lần lượt các góc mà nó đi qua.",
  305: "So màu ở ô 1 và 4. Hình ở ô 2 gợi ý gì cho bước kế tiếp?",
  366: "Đặt hai ô cạnh nhau và tìm đúng nét chưa có ở ô trước.",
  383: "Che các ô chẵn. Ở ô 1 và 3, có mấy đường đi qua tâm?",
  407: "Lần theo viền của khung. Sau mỗi lượt, bạn tìm được hình mới ở đâu?",
  426: "Dùng đầu bút đi dọc đường mảnh. Đường ấy thực sự xuyên qua bao nhiêu hình?",
  468: "Đếm tổng số cạnh trong từng khung, kể cả khi có nhiều hình nhỏ.",
  476: "Chỉ nhìn các khung lẻ. Đường nằm sát cạnh nào trong ô 1 rồi ô 3?",
  504: "Thử đặt ô 1 lên ô 3, rồi ô 2 lên ô 4. Có gì lệch nhau không?",
  525: "So chiều cao của các khối khi giữ nguyên đường đáy.",
  553: "Chọn một hình và xem nó dịch qua những góc nào. Lặp lại với hình khác.",
  554: "Che ba góc còn lại và chỉ so tam giác phía trên bên phải.",
  603: "So đường ở ô 1 và 3. Hãy thử xoay thêm một bước cùng chiều.",
  621: "Tìm cạnh đáy ngũ giác ban đầu. Sau mỗi lượt, cạnh đó quay tới đâu?",
  655: "Chỉ đi theo đường viền lớn. Đừng bỏ qua những chỗ gấp vào trong.",
  684: "Nhìn độ cao của vòm ở ô 1 và 3, rồi đếm riêng những chi tiết bên trong.",
};
