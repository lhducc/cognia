// Lessons are derived at display time, including when reading an older saved attempt.
function plainText(html) {
  const box = document.createElement("template");
  box.innerHTML = html || "";
  return box.content.textContent.replace(/\s+/g, " ").trim();
}
const safeText = (t) =>
  String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const stripTags = (t) => plainText(t.replace(/<[^>]+>/g, " ")).replace(/\s+([.,])/g, "$1");
function compareRows(...rows) {
  return (
    '<div class="reasonRows">' +
    rows
      .map(([k, v]) => "<div><strong>" + safeText(k) + "</strong><span>" + safeText(v) + "</span></div>")
      .join("") +
    "</div>"
  );
}
function lesson(hint, quick, deep, visual = "") {
  return { hint, quick, deep, visual };
}
function coaching(q, id = q.id) {
  const result = [numberLesson, figureLesson, wordLesson, logicLesson][ctx.i](q, id);
  if (ctx.i === 3 && advancedLogicPrompts[id]) result.hint = advancedLogicPrompts[id];
  return result;
}
function explanation(q, id = q.id, attempt = s, position = attempt.i) {
  const { quick, deep, visual } = coaching(q, id);
  return `<div class="mmf"><h4>Giải thích nhanh</h4><div>${safeText(quick)}</div><details class="deeper"><summary>Hiểu sâu hơn</summary><div class="inside">${deep
    .split("|")
    .map((line, i) => (i === 1 ? visual : "") + "<p>" + safeText(line) + "</p>")
    .join("")}${deep.includes("|") ? "" : visual}</div></details>${reportLink(q,id,attempt,position)}</div>`;
}
const wordPrompts = `Cuộc bỏ phiếu sẽ diễn ra vào một ngày khác hay bị hủy hẳn?
Hãy nghĩ đến những người đang làm ở đây. Công ty muốn họ ở lại hay muốn tuyển thêm người?
Một bản tóm tắt có thể đúng từng chi tiết mà vẫn dài tới 20 trang. Nó đã “concise” chưa?
Nếu phải dựa vào một người nhiều lần, điều gì khiến bạn yên tâm giao việc?
Giả sử 9 người đồng ý và 1 người phản đối. Bạn còn gọi quyết định đó là “unanimous” được không?
Sau khi thắt dây an toàn, rủi ro vẫn còn. Vậy hành động này đã làm gì với rủi ro?
Nếu ngày hẹn vẫn có thể thay đổi, bạn có ghi nó vào lịch bằng bút chì hay bút mực?
Khi đối chiếu một con số với hóa đơn, bạn có nhất thiết phải sửa con số đó không?
Nhìn vào mốc tháng Sáu. Qua mốc đó, thứ đang được nhắc đến còn hiệu lực không?
Hai báo cáo ghi hai con số khác nhau cho cùng một mục. Từ nào mô tả vấn đề giữa chúng?
Nếu bạn không muốn làm thì có được phép bỏ qua yêu cầu này không?
Chú ý cụm “into one database”. Trước và sau thao tác có bao nhiêu nơi lưu dữ liệu?
Một người có thể được phép làm nhưng vẫn chần chừ. Câu này đang nói đến quyền hay ý muốn?
Nếu bỏ qua một tác động mà kết quả hầu như vẫn vậy, tác động đó lớn đến đâu?
Nếu công ty muốn “curb travel”, số chuyến đi sẽ thay đổi theo hướng nào?
Vẽ đường nhu cầu gần như nằm ngang. Đường biểu diễn tình huống ngược lại trông ra sao?
Hãy nghĩ đến một công việc có ngày kết thúc định trước. Điều gì sẽ khác nếu bỏ giới hạn thời gian đó?
Hai máy cùng tạo ra 100 sản phẩm. Máy trái với “efficient” sẽ dùng nguyên liệu thế nào?
Nếu hôm nay bạn có thể bỏ qua việc này, quy định ngược lại sẽ cho phép bạn làm gì?
Hãy vẽ mũi tên cho doanh số đang giảm rồi đảo chiều mũi tên.
Hãy tưởng tượng một cửa hàng mở thêm diện tích. Nếu làm ngược lại, diện tích sẽ thế nào?
Một câu khiến hai người hiểu theo hai cách. Câu có đặc điểm ngược lại sẽ thế nào?
Một lịch làm việc không thể xê dịch. Lịch có tính chất ngược lại cho phép điều gì?
So số tiền đang có với số tiền cần chi. Nếu đổi từ thừa sang phía bên kia thì sao?
Hãy thử tưởng tượng nguồn hàng từ chỗ rất khó tìm chuyển sang tình trạng ngược lại.
Một trọng tài công tâm đối xử với hai đội thế nào? Nếu làm ngược lại thì sao?
Khi một thông tin đã được công bố, ai biết nó? Nếu làm ngược lại thì sao?
Khi một người công khai ủng hộ đề xuất, người có quan điểm ngược lại sẽ làm gì?
Nếu một cam kết buộc bạn phải thực hiện, dạng cam kết ngược lại để bạn quyền gì?
Hãy nghĩ đến nút hoàn tác. Trong tình huống ngược lại, nút này còn giúp bạn trở về ban đầu được không?
Tác giả làm gì để tạo ra cuốn tiểu thuyết? Nhạc sĩ cũng tạo ra thứ gì đó.
Nhìn vào nhiệt kế, bạn đọc được đại lượng gì? Thử hỏi như vậy với chiếc cân.
Nhiều chương ghép thành một cuốn sách. Một cảnh nằm trong tác phẩm lớn hơn nào?
Hãy hình dung cây non sau nhiều năm. Bây giờ thử để ngựa con lớn lên.
Bạn đeo găng tay vào đâu? Thử đặt câu tương tự với tất.
Biên tập viên sửa bản thảo. Đối tượng được người thợ máy sửa là gì?
Từ thì thầm đến hét, âm lượng thay đổi thế nào? Áp dụng chiều đó cho tốc độ đi bộ.
Người thợ làm theo bản vẽ. Người nấu làm theo công thức để có được gì?
Dùng chìa khóa để mở ổ khóa. Muốn truy cập tài khoản, bạn dùng gì?
Bạn nhìn la bàn để biết hướng. Bạn nhìn đồng hồ để biết gì?
Thử nhìn qua một lớp kính trong rồi một lớp vật liệu đục. Hai tính chất quan hệ thế nào?
Hạn hán làm thiếu nước. Khi có nạn đói, người ta thiếu gì?
Lời mở đầu nằm ở đâu trong sách? Hãy lật đến phần kết.
Khi hoài nghi bạn thường cảm thấy ngờ vực. Khi lạc quan bạn mong điều gì?
Nhìn vào vườn cây, bạn thấy nhiều cây. Nhìn vào một hạm đội thì sao?
Chi phí hôm nay và khoản tiết kiệm về sau khiến bạn đánh giá kế hoạch theo cùng một hướng hay hai hướng khác nhau?
Nếu gửi đúng vào thời điểm được nêu, bạn có còn kịp hạn không?
Sự cố mất điện và việc đóng cửa, đâu là nguyên nhân?
Nhìn ngay sau khoảng trống. Đó là một cụm danh từ hay đã có đủ chủ ngữ và động từ?
Thử diễn đạt lại điều kiện này bằng cụm “nếu không”.
Đặt hai chỉ số cạnh nhau và vẽ mũi tên tăng giảm cho từng chỉ số.
Trước khi chọn giữa hai phương án, bạn cần làm gì với chúng?
Giao hàng trễ xảy ra trước. Việc hủy đơn có vai trò gì trong câu sau?
Thử hỏi điều gì phải tiếp tục đúng để thử nghiệm được duy trì.
Chú ý chữ “not”. Mốc thời gian đó đánh dấu lúc sớm nhất hay muộn nhất?
Nếu hai người đọc một câu theo hai cách khác nhau thì điều gì đã xảy ra?
Hình dung kế hoạch đã viết xong. Bước nào đưa nó từ trên giấy vào công việc?
Hai chi nhánh mới mở có nằm trong nhóm mà quy định áp dụng không?
Thử đặt thành câu hỏi có hoặc không về khả năng lặp lại kết quả.
Hệ thống dự phòng được lắp để làm gì? Hãy tìm từ nối diễn đạt ý định ấy.
Hãy thử với một quản lý chưa duyệt hoàn tiền lần nào. Người ấy có vi phạm câu gốc không?
Đóng cửa sớm và không mở cửa cả ngày có cho khách cùng cơ hội ghé thăm không?
Thử đặt đúng ba người vào nhóm. Cụm “at least” có cho phép trường hợp này không?
Nếu chỉ một ứng viên bị loại thì câu “không phải tất cả” đã đúng chưa?
Thử dùng ưu đãi vào chính ngày thứ Hai. Từ “through” có tính ngày đó không?
Nếu chỉ làm từ xa một ngày thì có trái với chữ “may” không?
Đặt lịch cũ ở giữa trang. “Bring forward” kéo lịch về phía hôm nay hay đẩy ra xa?
Hãy tìm số ghế nguyên lớn nhất vẫn nhỏ hơn 10.
Điều gì xảy ra vào ngày gia hạn nếu cả hai bên đều im lặng?
Thử gửi đúng 12 giờ trưa rồi so với yêu cầu về hạn chót.
Trong cụm “all but two”, hai đơn được nhắc tới nằm trong hay ngoài nhóm đã gửi?
Có giấy chấp thuận rồi thì còn khả năng bị từ chối ở bước sau không?
Thử lấy mức tháng Năm là 10. Nếu tăng thêm 100% thì con số mới là bao nhiêu?
“Stop short of” mô tả việc đã làm hay việc dừng lại ngay trước khi làm?
Một đề xuất còn được cân nhắc thì đã chắc chắn được duyệt chưa?`.split("\n");

const readingCues = `Ghi giờ mở cửa của ngày thường và thứ Bảy cạnh nhau. Ngày nào mở trước?
Đơn lúc 11 giờ nằm phía nào của hạn chót?
Hãy tìm dòng nói rõ bốn người còn lại thuộc bộ phận nào.
Kiểm tra xem có phòng khám nông thôn nào nằm trong phạm vi được nêu không.
Hai nơi đều tuyển thêm người. Bạn biết mỗi nơi tuyển thêm bao nhiêu không?
Chiếc đèn có thỏa cả hai yêu cầu về tình trạng và thời hạn trả hàng không?
Chia số người phản hồi thành hai nửa rồi so với 150.
Đoạn văn nói sự việc nào xảy ra trước hay còn giải thích vì sao việc sau xảy ra?
Thử đánh dấu từng người nhận hỗ trợ trong nhóm năm người.
Xếp tháng Hai và tháng Ba lên cùng một dòng thời gian.
Được quyền đề nghị và thực sự làm việc ở nhà có giống nhau không?
Hãy xét riêng những người đã được vào cửa trong đêm khai mạc.
Gạch ba trường hợp bị loại ra khỏi danh sách 30 trường hợp.
Nếu thời gian trễ khác nhau, thứ tự đến thực tế có nhất thiết giống lịch trình không?
Thử giả sử người nhận thưởng đã trượt chỉ tiêu. Điều đó có phù hợp với quy định không?
Bắt đầu ở 7 giờ sáng. Đếm thêm sáu giờ và nhớ đổi cách ghi sau buổi trưa.
Viết ba tên ra giấy và xếp từng cặp theo thứ tự được kể.
Đoạn văn đã đo được điều gì? Có đo riêng tác động của từng thay đổi không?
Thử xếp ghế vào kho dành cho thực phẩm. Có điều gì không hợp lý?
Đặt ngón tay ở chuyến thứ nhất. Sang chuyến thứ ba bạn phải nhảy qua mấy khoảng?
Người thuộc cả hai nhóm được đếm mấy lần khi bạn cộng hai con số?
Một kênh tăng, một kênh giảm. Bạn biết hai mức thay đổi lớn bao nhiêu không?
Đặt cây cao nhất và thấp nhất ở hai đầu. Cây nào phải đứng giữa?
Tìm kiện phải đứng trước kiện đỏ rồi kiểm tra hai kiện còn lại.
Những người được phỏng vấn có bao gồm tất cả những người mà đáp án nhắc tới không?
Cùng một số người chia cho một tổng lớn hơn thì phần họ chiếm thay đổi thế nào?
Ngoài khóa đào tạo, còn điều gì thay đổi cùng lúc?
Muốn nhận lời nhắc thứ hai thì hóa đơn phải ở tình trạng nào?
Tìm xem quy định nói về toàn bộ hàng giảm giá hay chỉ hàng thanh lý.
Ba người chắc chắn được mời. Có dòng nào khẳng định danh sách đã hết không?
Thiết bị K có gặp đúng tình huống đứng sau chữ “if” không?
Tìm thứ Leo cần xuất trình trước khi được vào.
Nếu tệp đã mã hóa, bạn sẽ phải làm gì khi mở nó?
Hãy nghĩ xem ngoài lý do được nêu, trận đấu còn có thể bị hủy vì lý do khác không.
Đối chiếu từng giấy tờ của Ria với cả hai yêu cầu vào cửa.
Sau khi nhận thông báo trễ hạn, biên tập viên phải làm gì tiếp?
Lần ngược từ giấy phép về khóa học rồi về thủ tục trước khóa học.
Đúng 100 có thỏa từ “exceeds” không?
Tìm xem đề có nói đây là cách duy nhất để kết quả xảy ra không.
Đã có khói. Muốn báo động kêu, điều kiện nào nữa phải đúng?
Có bao nhiêu đội được phép dẫn đầu cùng lúc?
Đọc kỹ ngoại lệ liên quan đến chữ ký rồi kiểm tra hồ sơ X.
Nếu máy chủ hỏng thì có thể còn một cổng mở không?
Thử giả sử hợp đồng được gia hạn. Khi đó bạn có phải nhận thông báo không?
Sam thiếu thẻ. Còn cách nào khác để đáp ứng điều kiện vào cửa?
Pip là loài gì và nó đang ở đâu? Tìm quy định áp dụng cho đúng nhóm ấy.
Tia thuộc nhóm nào? Quy định có cho phép nhóm ấy trùng với nhóm quản lý không?
Chọn một nhà thiết kế đồng thời là người viết. Quy định nào áp dụng cho người đó?
Hãy giữ nguyên một chiếc phong bì rồi mô tả màu và tình trạng niêm phong theo thứ tự ngược lại.
Tập trung vào những chiếc xe điện cho thuê. Chúng có dùng xăng không?
Có thẻ thì đã đủ để được vào hay còn bước kiểm tra nào khác?
Thử chọn một nghệ sĩ đồng thời là phi công. Người ấy có được lặn không?
Lần theo một biên tập viên từ yêu cầu đào tạo đến quy định miễn trừ.
Cây sồi trong vườn cao thế nào? Cây mới trồng có thể cao như vậy không?
Hai nhóm cùng nằm trong một nhóm lớn. Bạn có thể vẽ chúng tách nhau ra không?
Hãy thử nghĩ đến một nhà cung cấp có bảo hiểm nhưng chưa được duyệt.
Ai bắt buộc có mặt ngoài nhóm học viên?
Hồ sơ được lưu phải có đủ những gì? P còn thiếu gì?
Nếu chia 20 người thành hai nhóm không trùng nhau, mỗi nhóm có thể có hơn 10 người không?
Nếu hộp dễ vỡ thì mọi nhãn phải có màu nào?
Gạch một vạch giữa RED và MAP. Thao tác nào được phép vượt qua vạch đó?
Nhấc riêng chữ T ra. Phần còn lại có phải đổi thứ tự không?
Che ba chữ Coa giống nhau và so ký tự tiếp theo.
Gạch dưới nguyên âm trong NOTE rồi thực hiện thao tác thay chữ trước.
Viết riêng chữ đầu của từng từ rồi mới xếp theo bảng chữ cái.
Tách nhóm khẩn ra trước khi so giờ trong từng nhóm.
Đổi vị trí các chữ số trước. Lúc này chữ số nào đứng ở giữa?
Viết số thứ tự của từng chữ C, A, B dưới chữ đó.
Đánh số vị trí ban đầu rồi khoanh những chữ phải giữ trước khi đảo.
OPEN bắt đầu bằng loại chữ gì? Kiểm tra điều kiện này trước khi bớt chữ.
Đúng 500 có vượt ngưỡng không? Nếu chưa thì còn tiêu chí nào?
Gắn K và L thành một khối rồi thử đặt J.
Khi dịch qua Z, bạn sẽ quay về chữ nào? Đổi hai đầu sau cùng.
Lọc các từ đủ bốn chữ trước khi chọn theo vị trí.
Gạch các mục đã xử lý, sau đó kiểm tra trùng lặp.`.split("\n");
function wordLesson(q, id) {
  const v = stripTags(q.v.replace(/<div class="kicker">.*?<\/div>/, "")),
    a = q.a,
    question = stripTags(q.q);
  const mark = q.v.match(/<mark>(.*?)<\/mark>/)?.[1];
  if (id === 150)
    return lesson(
      "Hãy thử vẫy chào một người ở xa. Bạn vừa làm động tác gì và dùng bộ phận nào để làm động tác đó?",
      "Bạn dùng tay để vẫy, cũng như dùng chân để đá. Vì thế “Kick : Foot” giữ đúng vai trò của hai từ.",
      "Thử đặt mỗi cặp vào câu “Mình dùng … để …”. Chú ý bộ phận nào thực hiện động tác.|“Rub : Back” dễ gây nhầm vì ta vẫn nói “xoa lưng”. Khi bạn xoa lưng cho bạn mình, bàn tay thực hiện động tác, còn lưng là nơi được xoa.",
      compareRows(
        ["Wave · Hand", "Dùng tay để vẫy"],
        ["Kick · Foot", "Dùng chân để đá"],
        ["Rub · Back", "Dùng tay để xoa lưng"],
      ),
    );
  if (q.g != null && q.g < 7) {
    const [x, y] = q.q.split(" : ");
    const frames = [
      "có thể thay cho",
      "có nghĩa trái với",
      "là một phần của",
      "được dùng để",
      "ở mức nhẹ hơn",
      "là một loại",
      "tạo ra",
    ];
    const rule = id === 155 ? "làm việc với" : frames[q.g];
    const tests = [
      "Thay từ đầu bằng từ sau trong cùng một câu. Ý chính còn giữ được không?",
      "Hai từ mô tả hai hướng thay đổi hay hai đặc điểm hoàn toàn khác nhau?",
      "Thứ nào nằm trong thứ nào?",
      "Hãy hình dung bạn cầm vật thứ nhất. Bạn dùng nó làm gì?",
      "Từ nào diễn tả cảm giác hoặc động tác mạnh hơn?",
      "Đâu là ví dụ cụ thể, đâu là tên gọi chung?",
      "Từ nào chỉ người làm nghề, từ nào chỉ thứ họ làm ra hoặc thường xử lý?",
    ];
    return lesson(
      "Đọc “" + q.q + "”. " + tests[q.g],
      q.e,
      "Giữ nguyên cách nối giữa hai từ rồi thử thay cả cặp bằng các lựa chọn.|Hãy đọc lại từ trái sang phải. Với cặp này, mối liên hệ cần giữ là “" +
        rule +
        "”.",
      compareRows(["Cặp mẫu", x + " · " + y], ["Cặp phù hợp", a]),
    );
  }
  if (q.t === 6 && q.g != null) {
    const bits = question.replace(/^Statement\s*/, ""),
      witness = mark || v.split("Text ").pop();
    const direct = {
      158: "Chú ý chữ “normally”. Tìm xem phần bên trái của mỗi hàng thường chứa loại nguyên tố nào.",
      159: "Nếu ở nơi khô và nhiều cát, chiếc mũi cần làm gì? Đối chiếu từng chức năng ấy với đoạn văn.",
      160: "Để kiểm tra chữ “only”, thử tìm thêm một cách tự vệ khác ngoài độc tố.",
      161: "So sánh việc có người trốn thoát với việc có bằng chứng xác nhận họ đã trốn thoát. Hai điều này khác nhau ở đâu?",
      162: "Chú ý “every year”. Bạn có số liệu của từng năm hay chỉ của một vài mốc?",
      163: "Để xác nhận chữ “first”, bạn cần biết gì về những người đã leo trước Alex?",
      164: "Đánh dấu hướng dòng chảy. Đoạn văn nhắc tới phía nào của con đập?",
      173: "Lần ngược từ “one such breed”. Từ “such” đang nhắc đến nhóm chó nào ở câu trước?",
      174: "Một khẳng định có từ “all” sẽ ra sao nếu chỉ có một trường hợp ngoại lệ?",
    };
    const readIndex = id - 175 - Math.floor((id - 165) / 15) * 8;
    const cue = direct[id] || readingPrompts[readIndex];
    const verdict =
      a === "True"
        ? "Bạn có thể diễn đạt lại ý này bằng những gì đoạn văn đã cho."
        : a === "False"
          ? "Có một chi tiết trong bài khiến nhận định không thể đúng."
          : "Thử hình dung cả hai khả năng, nhận định đúng hoặc sai. Khi cả hai vẫn phù hợp với đoạn văn, ta phải chọn “Cannot be determined”.";
    return lesson(
      cue,
      q.e,
      "Đặt hai câu cạnh nhau. Hãy so cả thời điểm, số lượng và phạm vi mà mỗi câu nói tới.|" +
        verdict +
        " Nếu bài chỉ im lặng về một chi tiết thì riêng sự im lặng đó chưa đủ để chọn “False”.",
      compareRows(["Trong bài", witness], ["Cần kiểm tra", bits]),
    );
  }
  const cue = id < 75 ? wordPrompts[id] : readingCues[id - 75];
  if (q.t <= 2) {
    const rewritten = v.replace(mark, a);
    return lesson(
      cue,
      q.e,
      q.t === 1
        ? "Đọc hai phiên bản và hình dung sự việc diễn ra trong mỗi câu.|Nếu người đọc vẫn hình dung cùng một việc, từ thay thế đã giữ đúng nghĩa trong ngữ cảnh này."
        : "Giữ nguyên tình huống và thử đổi đúng một từ.|Đọc lại hai câu. Từ “" +
            a +
            "” khiến bạn hình dung trạng thái ngược với “" +
            mark +
            "”.",
      compareRows(["Câu gốc", v], ["Thay từ", rewritten]),
    );
  }
  const method = [
    "",
    "",
    "",
    "Nối hai từ đầu thành một câu ngắn. Dùng đúng câu đó cho cặp thứ hai.",
    "Thử điền từ vào câu và đọc liền hai vế.",
    "Đọc hai cách diễn đạt và kiểm tra xem có trường hợp nào được phép ở câu này mà bị loại ở câu kia không.",
    "Đối chiếu nhận định với chi tiết trong bài.",
    "Tách dữ kiện được nêu ra khỏi điều mình có thể đoán thêm.",
    "Thử giả sử kết quả ngược lại và kiểm tra từng điều kiện.",
    "Chọn một người hoặc một vật cụ thể rồi lần theo từng nhóm mà đối tượng ấy thuộc về.",
    "Làm lần lượt từng thao tác trên giấy. Mỗi bước dùng kết quả vừa viết ở bước trước.",
  ][q.t];
  const example =
    q.t === 3 ? v.replace("?", a) : q.t === 4 ? v.replace(/_+/, a) : q.t === 6 ? question : a;
  const focus = q.t === 10 ? question : v;
  const why = [
    "",
    "",
    "",
    "Đổi thứ tự hai từ có thể làm câu nối mất nghĩa, dù cả hai từ vẫn liên quan.",
    "Hãy nhìn cả những từ đứng sát chỗ trống. Chúng cho biết lựa chọn có vừa nghĩa vừa đúng ngữ pháp hay không.",
    "Chỉ cần thay đổi một chữ chỉ số lượng, thời hạn hoặc quyền hạn là câu mới có thể hứa nhiều hơn câu gốc.",
    a === "Cannot Say"
      ? "Để chọn False, bạn cần tìm được chi tiết bác bỏ nhận định. Ở đây vẫn còn thiếu dữ kiện để phân xử."
      : a === "False"
        ? "Thông tin đã cho và nhận định không thể cùng đúng. Vì vậy ta có đủ căn cứ để bác bỏ."
        : "Dùng đúng dữ kiện đã nêu là đủ để xác nhận câu này.",
    "Kiểm tra lại từng phần trong đáp án. Một chi tiết có vẻ hợp lý nhưng nằm ngoài bài vẫn cần bằng chứng.",
    "Điều kiện chỉ cho phép suy theo chiều được viết. Hãy thử hỏi liệu kết quả còn có thể xảy ra bằng con đường khác không.",
    "Đừng tự mở rộng điều đúng với một vài thành viên thành điều đúng với cả nhóm.",
    "Nếu ra kết quả khác, hãy dò ngược từ bước cuối xem mình đã đổi thứ tự thao tác hay đổi cả phần cần giữ nguyên.",
  ][q.t];
  return lesson(
    cue,
    q.e,
    method + "|" + why,
    compareRows(
      [q.t === 10 ? "Đầu vào" : "Đề cho", focus],
      [q.t === 6 ? "Nhận định" : "Đối chiếu", example],
    ),
  );
}
const reasoningCues =
  `210 người là đa số trong nhóm nào? Thử so với cả số người đã trả lời lẫn toàn công ty.
Một cửa hàng lãi ít hơn trước có nhất thiết đang thua lỗ không?
Một người có được nhận nhiều giải không? Hãy tách số giải khỏi số người.
Bạn nhìn thấy sân ga trống vào một thời điểm. Bạn có nhìn thấy lúc tàu rời ga không?
Nếu số màu xanh vừa bằng nửa tổng số thì đã được gọi là đa số chưa?
Thử phát 61 lượt cho 50 cửa hàng, mỗi cửa hàng nhận một lượt trước.
Đặt mức tăng của phần đang xét cạnh mức tăng của tổng. Phần nào tăng nhanh hơn?
Chia doanh thu cho số lượt. Nếu doanh thu tăng mà lượt lại giảm thì mỗi lượt đem về bao nhiêu?
Hãy khoanh riêng nhóm đã hoàn thành. Câu hỏi đang dùng nhóm nào làm mốc?
Thử viết hai phân số với cùng mức tăng 20 nhưng số ban đầu khác nhau.
Mỗi nơi đóng góp bao nhiêu sản phẩm vào số trung bình chung?
Trong 70 khách gia hạn, hãy tách riêng những người còn nâng cấp.
Xếp các giá trị từ nhỏ đến lớn. Nếu hai người cùng điểm thì mỗi người có chiếm một chỗ không?
Bắt đầu bằng số người cũ rồi cộng 40 người mới. Phải bớt đi bao nhiêu mới còn ít hơn ban đầu?
Hãy cộng đủ người từ ba nhóm trước khi xét riêng nhóm 15 người.
Hai phần trăm khác nhau một chút có thể trông giống nhau sau khi làm tròn không?
Tổng số phút trễ phải được chia cho những chuyến nào nếu các chuyến khác đúng giờ?
Thử xếp 79 lượt vào 80 chỗ. Có bắt buộc một người phải dùng hai chỗ không?
Vẽ một vòng cho các mục đạt ít nhất một tiêu chí, rồi khoanh riêng phần đạt cả hai.
Trong số bài qua phản biện, hãy chia thành hai đống được nhận và không được nhận.
Nếu khách quen chỉ dời giờ mua hàng thì doanh số cả ngày có đổi không?
Thử hình dung một công việc cần thiết bị chỉ có tại văn phòng. Kế hoạch có còn thực hiện được không?
Điều gì phải tương tự giữa hai kỳ để kết quả cũ giúp dự báo kỳ mới?
Nếu hai máy mới được lắp nhưng không ai dùng thì hàng chờ sẽ ra sao?
Nếu khách bỏ cuộc vì lý do khác ngoài giá, giảm phí có khiến họ quay lại không?
Thử giả sử người dùng bỏ dở vì nội dung quá khó. Rút ngắn có giúp họ hoàn thành không?
Có nhất thiết ai cũng sở hữu điện thoại riêng hay chỉ cần có cách sử dụng?
Khoản nào khác có thể tăng và làm mất phần tiết kiệm?
Những người được hỏi có sở thích giống những người mà kế hoạch muốn phục vụ không?
Nếu người bận vào giờ họp cũng không xem được bản ghi thì sao?
Hãy theo một lô hàng từ đầu tới cuối. Có chặng nào bị bỏ quên khi so lượng khí thải không?
Nếu nội dung rất phù hợp nhưng người cần học không thể tham gia thì sao?
Cần ngăn được mọi lần bỏ sót hay chỉ cần giảm số lần bỏ sót?
Phần doanh thu tăng thêm phải trang trải những khoản nào trước khi thành lợi nhuận?
Nếu chỉ tiết kiệm vài giây, người dùng có đổi thói quen không?
Trường hợp nào người ta vẫn cần mang bản gốc dù đã có bản quét?
Hành khách ở sân bay có thể mua sắm khác người ở địa điểm mới như thế nào?
Dự báo dựa vào việc nhà tài trợ thay đổi hành vi nào?
Nếu gói xong sớm hơn mà vẫn phải đợi cùng chuyến xe, hàng có đến sớm hơn không?
Nếu khách dời đơn từ thứ Ba sang thứ Hai thì cả tuần có thêm đơn nào không?
Hai người được hỏi có phản ánh hết ý kiến của cả công ty không?
Đổi bộ quần áo của người tính thì phép tính có đổi theo không?
Thử nghĩ thêm một lựa chọn ngoài hai phương án mà người nói đưa ra.
Bỏ đi những từ đồng nghĩa. Lý do còn cung cấp thông tin gì mới không?
Ngoài việc xảy ra trước, sự kiện đầu có bằng chứng nào cho thấy nó gây ra sự kiện sau?
Nhiều người cùng tin một dự báo thì dự báo có thể vẫn sai không?
So sánh việc bớt họp với việc ngừng liên lạc hoàn toàn.
Chưa thấy bằng chứng thất bại thì ta đã quan sát được thành công chưa?
Thành tích thể thao cho biết điều gì về chuyên môn đang cần đánh giá?
Ngoài lỗi tệp, còn lý do nào khác khiến bước kiểm tra thất bại không?
Nếu một đồng nghiệp gửi lại tài liệu, người vắng mặt có thể nhận được không?
Khoản đã chi có lấy lại được không? Từ hôm nay, bạn còn phải trả thêm bao nhiêu?
Hai việc mất một ngày mỗi việc. Việc thứ hai có thể bắt đầu ngay không?
Danh sách có bao gồm cả những cửa hàng từng bán cà phê nhưng đã đóng cửa không?
Thử dịch từ “light” ở từng lần xuất hiện. Bạn có dùng cùng một nghĩa không?
Tìm bằng chứng nối từng bước từ ngoại lệ đầu tiên đến hậu quả cuối cùng.
Một chi nhánh tăng 10 và một nơi giảm 2. Tổng có thể vẫn tăng không?
Đã dùng một cách rất lâu thì có biết cách khác làm tốt hơn hay kém hơn không?
Thử tính số khiếu nại trên 100 đơn ở hai thời điểm.
Tiêu chí xác định một trường hợp hợp lệ có bị thay đổi sau khi xuất hiện ngoại lệ không?
Ngoài âm nhạc, cửa hàng còn thay đổi điều gì vào cùng thời điểm?
Hãy so điểm của hai nhóm ngay trước khi họ đăng ký.
Nếu hai văn phòng khác nhau từ đầu, bạn sẽ chọn nơi áp dụng thay đổi bằng cách nào?
Khi đám cháy lớn hơn, số người chữa cháy và mức thiệt hại cùng thay đổi thế nào?
Một ngày mưa có thể làm thay đổi đồng thời nhu cầu đi xe và mua ô không?
Nhìn vào nhóm vẫn dùng giao diện cũ. Kết quả của họ có đổi không?
Tách thời điểm khách đặt chỗ khỏi thời điểm hệ thống ghi nhận giao dịch.
Khách cần hỗ trợ nhiều hơn trước hay sau khi quyết định nâng cấp?
Nếu đơn hàng dễ hơn, năng suất có thể tăng dù lịch làm việc giữ nguyên không?
Thử so tháng này với đúng tháng ấy ở các năm trước.
Nếu mọi người tự chọn nhóm thì hai nhóm có thể đã khác nhau ở điểm nào?
Tăng số lần kiểm tra có làm tăng số lỗi được phát hiện dù số lỗi thực không đổi không?
Nếu chọn đúng lúc kết quả thấp bất thường, lần đo sau có thể tự cao hơn không?
Ai cũng đủ điều kiện, nhưng ai nhận sớm và ai nhận muộn?
Giả sử có thưởng mà không đổi yếu tố kia, nhân viên có thể làm khác đi không?
Nếu biểu mẫu khai báo khó dùng hơn, số vụ được báo cáo có còn phản ánh số vụ thực không?
Bạn cần giữ mức giảm giá hay phí giao hàng cố định để đo tác động của phí giao?
Ngoài thay đổi trên tuyến, hành khách còn có thêm cách kết nối nào?
Nếu học sinh điểm thấp rời lớp thì điểm trung bình của những bạn còn lại có thể đổi ra sao?
Muốn kiểm tra lời giải thích về quãng đường, bạn cần đo thêm điều gì?
Mở cửa muộn hơn vừa có thêm khách vừa phát sinh chi phí. Cần so hai khoản nào?
Kết quả nào sẽ cho thấy phương án khó thực hiện ngay trong điều kiện thực tế?
Nếu người chấm biết phương án nào đang được thử, kết quả có thể lệch thế nào?
Tưởng tượng đổi tên đường nhưng giữ nguyên quãng đường và phương tiện.
Bạn có thể thiếu chỗ vào giờ cao điểm dù cả ngày vẫn còn chỗ trống không?
Nếu ai đó nói một việc luôn đúng thì cần bao nhiêu ngoại lệ để bác bỏ?
Một lần chạy tốt có đủ để nói về độ bền sau nhiều tháng không?
Đánh dấu từng yêu cầu bắt buộc. Phương án nào đã được thử với đủ các yêu cầu ấy?
Đóng cửa sẽ tiết kiệm những khoản nào và làm mất khoản thu nào?
Nếu chặn tất cả thư đến, bộ lọc có bỏ sót thư rác không? Người dùng mất gì?
Lỗi phát sinh ở bước nào? Người được đào tạo có can thiệp được vào bước đó không?
So mật độ dân cư và chi phí giữa nơi thử nghiệm và nơi định áp dụng.
Nếu chỉ hỏi cùng một kiểu người, hỏi thêm hàng nghìn người có khắc phục được không?
Các dự báo đã được so với kết quả thực trên những trường hợp mới chưa?
Nếu đổi tên dự án mà giữ nguyên cách vận hành, thời gian giao có thay đổi không?
Hãy quy tất cả chi phí về cùng số năm sử dụng trước khi so.
Nếu nhóm đông người tăng mạnh, chuyện gì có thể xảy ra với nhóm ít người?
Bạn muốn biết trải nghiệm thường gặp hay thời gian chờ của những người đợi lâu nhất?
Muốn biết khách có ở lại, bạn sẽ quan sát lúc đăng ký hay tới kỳ gia hạn?
Làm nhanh hơn có thể đi kèm nhiều lỗi hơn. Bằng chứng nào kiểm tra cả hai?`.split("\n");
function logicLesson(q, id) {
  const v = stripTags(q.v.replace(/<div class="kicker">.*?<\/div>/, ""));
  const blocks = [...q.v.matchAll(/<div class="passage"><b>[^<]+<\/b>(.*?)<\/div>/g)].map((m) =>
    stripTags(m[1]),
  );
  const facts = [...q.v.matchAll(/<span>\d<\/span><div>(.*?)<\/div>/g)].map((m) => stripTags(m[1]));
  const a = q.a;
  if (id === 160)
    return lesson(
      "Giả sử hôm nay bạn vào công ty làm SEO Writer. Theo câu đầu bạn thuộc phòng nào? Câu sau nói gì về giờ làm của phòng đó?",
      "Bạn viết SEO nên thuộc phòng Marketing. Mọi người trong phòng đều làm toàn thời gian, vậy bạn cũng làm toàn thời gian.",
      "Hãy tưởng tượng phòng Marketing có thêm một bạn thiết kế làm toàn thời gian và không viết SEO. Cả hai thông tin đề cho vẫn đúng.|Vậy một người làm toàn thời gian vẫn có thể làm công việc khác. Chỉ cần tìm được một trường hợp như thế là bạn đã bác bỏ được kết luận ngược.",
      compareRows(
        ["Bạn", "Viết SEO · Thuộc Marketing · Toàn thời gian"],
        ["Bạn thiết kế", "Không viết SEO · Thuộc Marketing · Toàn thời gian"],
      ),
    );
  if (id === 60)
    return lesson(
      reasoningCues[0],
      "Trong 300 người trả lời có 210 người ủng hộ, tức hơn một nửa. Ta chưa biết đa số trong cả công ty nghĩ gì.",
      "Thử giữ nguyên 210 phiếu ủng hộ và thay đổi ý kiến của 700 người chưa trả lời.|Cả hai kịch bản đều khớp với khảo sát nhưng kết luận cho toàn công ty lại trái ngược. Chỉ nhóm 300 người đã phản hồi cho ta câu trả lời chắc chắn.",
      compareRows(
        ["Nếu 700 người đều phản đối", "210 / 1.000 người ủng hộ"],
        ["Nếu 700 người đều ủng hộ", "910 / 1.000 người ủng hộ"],
      ),
    );
  if (id === 162)
    return lesson(
      "Hãy thử giả sử phần mềm có lỗi. Theo quy tắc trong đề, bạn buộc phải nhìn thấy điều gì?",
      "Nếu có lỗi thì phần mềm chắc chắn bị sập. Phần mềm này không sập, nên theo đề nó không có lỗi. Chỉ kết luận 1 đúng.",
      "Thử hai khả năng với cùng một chương trình và cùng quy tắc của đề.|Chỉ riêng chương trình này đã đủ bác bỏ câu “Không có phần mềm nào sạch lỗi”. Khi làm dạng này, tạm gác kinh nghiệm thực tế và dùng đúng quy tắc đề cho.",
      compareRows(
        ["Giả sử có lỗi", "Phải bị sập, trái với quan sát."],
        ["Không có lỗi", "Phù hợp với việc chương trình vẫn chạy."],
      ),
    );
  if (id < 20 || q.g === 0) {
    const lines = facts.length ? facts : blocks.slice(0, 2);
    const first = lines[0] || v.split(".")[0];
    const cue = /Some/i.test(first)
      ? "Chọn đúng một người thỏa câu này. Thông tin tiếp theo còn cho biết gì về người ấy?"
      : /If /i.test(first)
        ? "Nếu điều đứng trước dấu phẩy xảy ra thì bạn phải quan sát thấy điều gì?"
        : "Hãy thử với một người hoặc một trường hợp cụ thể. Câu thứ hai có áp dụng được cho trường hợp bạn vừa chọn không?";
    return lesson(
      first.startsWith("Either ")
        ? "Xét hai khả năng trong câu “" + first + "” Quy tắc thứ hai loại được khả năng nào?"
        : "Bắt đầu với “" + first + "” " + cue,
      q.e,
      "Thử lần lượt coi từng thông tin là một quy tắc bắt buộc. Khi đọc câu sau, giữ nguyên người hoặc sự việc đã chọn từ câu trước.|" +
        (/Some /i.test(v)
          ? "Chỉ cần một người thỏa điều kiện là đủ cho “some”. Muốn đổi thành “all”, bạn còn phải chứng minh với từng người khác."
          : /If /i.test(v)
            ? "Thử giữ nguyên điều kiện nhưng bỏ đi kết quả bắt buộc. Nếu cách đó mâu thuẫn với đề, bạn đã tìm được lý do để loại phương án ấy."
            : "Thử thêm một người ngoài nhóm ban đầu. Nếu mọi quy tắc vẫn đúng thì không thể tự kết luận rằng ai có cùng đặc điểm cũng thuộc nhóm đó."),
      compareRows(...lines.map((l, j) => ["Điều " + (j + 1), l]), ["Kết luận", a]),
    );
  }
  if (id < 40)
    return lesson(
      "Bắt đầu từ “" +
        facts.at(-1) +
        "” Hãy thử nối với quy tắc “" +
        facts[1] +
        "” Bạn đang đọc theo chiều nào?",
      q.e,
      "Hãy đọc từ dữ kiện chắc chắn trước khi ghép các quy tắc. Nếu kết quả bắt buộc không xảy ra thì nguyên nhân đòi hỏi kết quả đó cũng không thể đã xảy ra.|Thử thay kết luận bằng điều ngược lại. Nếu bạn buộc phải phủ nhận một dữ kiện đã cho, cách thay ấy không thể đúng.",
      compareRows(["Đã biết", facts.at(-1)], ["Cần kiểm tra", a]),
    );
  if (id < 60) {
    const order = q.e.match(/là ([^.]*)/)?.[1];
    const clues = v.split(". ").slice(1);
    return lesson(
      "Hãy đặt thử điều kiện “" +
        (clues.find((x) => x.includes("immediately")) || clues[0]) +
        "”. Giữ các vị trí còn lại trống để thử những điều kiện tiếp theo.",
      q.e,
      "Viết tên lên các mẩu giấy để có thể đổi chỗ. Nếu hai tên phải đứng sát nhau, hãy di chuyển cả cặp. Nếu chỉ yêu cầu đứng trước, vẫn có thể có tên ở giữa.|Dò từng điều kiện trên hàng đã xếp. Đọc lại chữ “left” hoặc “right” trong câu hỏi để chọn đúng đầu bắt đầu đếm.",
      compareRows(["Từ trái sang phải", order || q.e], ["Đề hỏi", q.q], ["Vị trí cần tìm", a]),
    );
  }
  if (id < 160) {
    const method = [
      "Đặt ranh giới cho kết luận. Ta đã biết chắc điều gì và còn thiếu phần nào?",
      "Hãy thử bỏ giả định mà đáp án nêu. Kế hoạch có thể vẫn diễn ra nhưng mục tiêu còn đạt được bằng cách đã nêu không?",
      "Thử giữ nguyên bằng chứng nhưng tưởng tượng một tình huống khiến kết luận sai.",
      "Hình dung hai nhóm giống nhau lúc bắt đầu. Bạn chỉ thay đổi yếu tố muốn kiểm tra ở một nhóm.",
      "Thử đặt mình vào vị trí người phải ra quyết định. Nếu biết thêm thông tin trong đáp án, bạn sẽ đánh giá mục tiêu ban đầu thế nào?",
    ][q.t - 4];
    return lesson(
      reasoningCues[id - 60],
      q.e,
      method +
        "|" +
        reasoningCues[id - 60] +
        " " +
        [
          "Đó là giới hạn của điều ta có thể suy ra từ dữ kiện này.",
          "Đây là chỗ lập luận cần một điều đúng dù người nói chưa nêu ra.",
          "Đó là bước mà lý do đưa ra chưa đủ để bảo đảm kết luận.",
          "Câu trả lời giúp bạn tách tác động cần đo khỏi những thay đổi khác.",
          "Hãy ưu tiên dữ kiện có thể làm thay đổi quyết định của bạn.",
        ][q.t - 4],
      compareRows(["Đang xét", v || q.q], ["Lựa chọn", a]),
    );
  }
  const text = blocks[0] || v;
  if (q.g === 1)
    return lesson(
      "Thử diễn đạt “" +
        text +
        "” bằng lời của bạn. Câu sau thêm bằng chứng, lặp lại ý này, phủ nhận nó hay chuyển chủ đề?",
      q.e,
      "Hãy thử xem hai câu có thể cùng đúng không. Nếu có, hãy tìm xem câu sau có bổ sung một quan sát mới về đúng điều câu đầu khẳng định không.|Hai câu có thể dùng cùng từ nhưng bàn về hai chuyện khác nhau. Nếu chỉ đổi cách nói thì lượng thông tin vẫn giữ nguyên.",
      compareRows(["Câu 1", text], ["Câu 2", blocks[1] || v]),
    );
  if (q.g === 3) {
    const action = blocks.at(-1) || v;
    return lesson(
      "Đọc lại yêu cầu “" +
        text.split(". ")[0] +
        "”. Che phần kết quả. Người trong ví dụ đã làm đủ những gì quy định yêu cầu chưa?",
      q.e,
      "Tạm che kết quả. Xét riêng hành động để quyết định người đó có tuân thủ không. Sau đó dự đoán điều mà quy định nói sẽ xảy ra và đối chiếu với sự việc thực tế.|Một người có thể làm sai quy định nhưng vẫn nhận đúng hậu quả đã được dự báo. Vì vậy hãy kiểm tra cả hai phần trước khi chọn.",
      compareRows(["Quy định", text], ["Thực tế", action]),
    );
  }
  const goal = /strengthen/i.test(q.q)
    ? "Chi tiết nào giúp bạn tin hơn vào chính lời giải thích này?"
    : /assum/i.test(q.q)
      ? "Nếu bỏ đi điều người nói đang ngầm tin, lý do nào sẽ không còn đứng vững?"
      : "Có cách giải thích nào khác cho cùng kết quả không?";
  return lesson(
    text.includes("specifically through")
      ? "Hãy xét cách khách hàng sử dụng điều được đề xuất trong câu “" +
          text.split(" specifically")[0] +
          "”. Nếu họ không dùng, dự đoán còn cơ sở nào?"
      : "Đọc lại “" + text.split(". ")[0] + "” " + goal,
    q.e,
    "Hãy thử đặt thêm thông tin của phương án đã chọn vào tình huống ban đầu.|" +
      goal +
      " Khi cân nhắc các phương án còn lại, hãy tìm chi tiết tác động trực tiếp đến mối liên hệ giữa lý do và kết luận.",
    compareRows(["Lập luận", text], ["Thông tin cần xét", a]),
  );
}
const numberPrompts = {
  200: "Bạn ấy được 100 điểm nhưng còn thiếu 20 điểm. Vậy vừa đủ đậu là bao nhiêu điểm? Mức đó chiếm bao nhiêu phần của cả bài?",
  201: "Giả sử cần nướng 40 chiếc bánh. Sau lượt đầu còn bao nhiêu chiếc? Alex tính 25% trên số nào?",
  202: "Thử hình dung có 36 việc bằng nhau. Lấy 75% số việc đó trước, rồi mới lấy 7 phần trong 9 phần.",
  203: "Thử nhân đôi 5 rồi so với 12. Khoảng còn thiếu ấy có lặp lại khi đi từ 12 đến 26 không?",
  204: "Hãy thử viết 8 thành 2 × 2 × 2. Nếu thay cả ba số 2 bằng 3 rồi 4, dãy có tiếp tục khớp không?",
  205: "Thử đọc ngược từ 2 về 10. Phải nhân với bao nhiêu? Lùi thêm một bước thì hệ số đó sẽ thay đổi thế nào?",
  206: "Khoanh riêng hàng cổ phiếu A. Bạn bỏ ra bao nhiêu để mua một cổ phiếu và thu về bao nhiêu khi bán?",
  207: "Thử cộng điểm theo từng học sinh trước. Hai học sinh nào cách nhau xa nhất về tổng điểm?",
  208: "Lương hai người có thể khác nhau. Thử quy về cùng 100 đồng lương, mỗi người nộp bao nhiêu đồng thuế?",
  209: "Tìm phần của Restaurants trên biểu đồ. Khoản tăng 20% áp dụng cho phần này hay cho cả công ty?",
  210: "Đọc từng cặp cột. Nếu nhân đôi phần nam thì phần nữ có còn cao hơn không? Đánh dấu từng nhóm đạt yêu cầu.",
  211: "Tìm công ty Y ở năm 1. Con số trên biểu đồ là số tiền cho một cổ phiếu hay toàn bộ số cổ phiếu?",
  212: "So lợi nhuận năm 2017 với năm 2020. Nếu cổ tức thay đổi cùng tỉ lệ thì mỗi cổ đông sẽ nhận phần nào của mức năm 2020?",
  214: "Nếu 15 người làm 5 giờ mỗi ngày, cả nhóm góp bao nhiêu giờ làm trong 10 ngày? Hãy đổi khối lượng công việc về cùng đơn vị ấy.",
  217: "Với mỗi nhóm tuổi, thử xem cột nam có cao hơn cột nữ không. Mỗi nhóm chỉ được đếm một lần.",
  219: "Thử nhân đôi 25 rồi so với 49. Khi nhân đôi 49, bạn có thấy cùng một độ lệch không?",
};
const numberCases = [
  [
    "After ",
    "Sau khi kiểm tra lượt đầu, còn bao nhiêu trong số @ món? Đội thứ hai lấy 40% của phần nào?",
    "Hãy tưởng tượng dời các món đã kiểm tra sang một thùng riêng. Khi đội thứ hai đến, họ chỉ thấy các món còn trong thùng cũ. Sau khi họ lấy 40%, trong thùng ấy còn 60% của số vừa thấy.",
  ],
  [
    "How much must",
    "Viết điểm cuối của mỗi đội ba lần. Tổng điểm mới của hai đội cách nhau bao nhiêu?",
    "Mỗi điểm tăng ở bài cuối được cộng ba lần. Muốn san bằng khoảng cách giữa hai tổng, đội A chỉ phải tăng một phần ba khoảng cách đó.",
  ],
  [
    "A driver",
    "Tính thời gian đi từng chặng @ km. Đồng hồ có dừng khi tài xế nghỉ không?",
    "Bạn có thể nghĩ đến số trên đồng hồ xe khi xuất phát và khi tới nơi. Muốn biết mỗi giờ cả chuyến đi được bao xa, hãy chia tổng quãng đường cho toàn bộ thời gian, kể cả nửa giờ nghỉ.",
  ],
  [
    "An event",
    "Từ giá một vé, thử trừ phí nền tảng và chi phí cho một khách. Phần còn lại phải bù cho những khoản nào?",
    "Mỗi vé bán thêm chỉ đóng góp phần tiền còn lại sau chi phí riêng của vé. Phải bù xong chi phí cố định rồi mới có lãi. Nếu thiếu dù chỉ một đô, bạn vẫn cần bán thêm một vé nguyên.",
  ],
  [
    "Two scanners",
    "Máy nhanh cần @ phút cho cả lô. Trong thời gian chạy chung, từng máy đã xử lý được phần nào?",
    "Coi cả lô là một chồng giấy. Hai máy cùng rút giấy khỏi chồng nên lượng đã quét được cộng lại. Sau khi máy chậm dừng, chỉ lấy phần giấy còn sót chia cho tốc độ máy nhanh.",
  ],
  [
    "The bars",
    "Nếu tháng nào cũng đạt mục tiêu @, cả bốn tháng sẽ có bao nhiêu người?",
    "Trừ ba tháng đầu khỏi tổng mục tiêu để biết tháng 4 cần bao nhiêu lượt. Câu hỏi đo mức tăng từ tháng 3, vì thế hãy so phần tăng thêm với chính tháng 3.",
  ],
  [
    "The ratio",
    "Gọi mỗi phần ban đầu là một nhóm bằng nhau. Khi @ người lớn vào và trẻ em ra, có thể giữ nguyên kích thước nhóm cũ cho tỉ lệ mới không?",
    "Ban đầu có 3 nhóm người lớn và 5 nhóm trẻ em. Hai nhóm người thay đổi theo hai hướng. Sau khi cộng người vào và trừ người ra, lấy số người lớn mới chia cho số trẻ em mới để kiểm tra tỉ lệ 5 trên 4.",
  ],
  [
    "The chart shows monthly costs",
    "Khoanh số tháng 4 rồi thử lấy đi 15%. Sau đó mới so với tháng 3.",
    "Mức giảm tính từ tháng 4. Tháng 3 chỉ đóng vai trò mốc so sánh ở câu hỏi cuối. Các cột đều tính theo nghìn đô nên giữ cùng đơn vị cho đến cuối.",
  ],
  [
    "Which number is incorrect",
    "Ghi khoảng cách giữa các số bắt đầu từ @. Bước nào làm cả hai khoảng kế bên bất thường?",
    "Sửa một số ở giữa sẽ làm thay đổi cả khoảng cách phía trước và phía sau nó. Nếu số thay thế đúng, cả hai khoảng cách đều trở lại đúng nhịp tăng.",
  ],
  [
    "Which pair completes",
    "Hãy lấy số thứ hai chia thử cho @. Sau khi chọn số nhân gần nhất, kiểm tra phần chênh còn lại ở từng bước.",
    "Sau phép nhân còn có một điều chỉnh nhỏ. Viết riêng các số cộng thêm hoặc trừ đi, bạn sẽ thấy chúng thay đổi đều. Dùng số mới vừa tìm làm đầu vào cho bước kế tiếp.",
  ],
  [
    "The table shows",
    "Đề hỏi hai cơ sở ngoài A. Ở mỗi nơi, bạn cần loại những sản phẩm nào trước khi cộng?",
    "Dùng hai thùng cho mỗi cơ sở, một thùng đạt và một thùng bị loại. Chỉ cộng hai thùng đạt của B và C. Số dư của A không làm thay đổi hai thùng này.",
  ],
  [
    "East refunds",
    "Với @ đơn ở East, có bao nhiêu đơn thực sự mang về tiền sau hoàn trả?",
    "Một đơn được hoàn tiền toàn bộ không đóng góp vào doanh thu ròng. Trong mỗi 100 đồng doanh thu ròng, 75 đồng dành cho chi phí, chỉ 25 đồng còn lại là lãi.",
  ],
  [
    "An investor",
    "Tưởng tượng nhìn vào sao kê của @ cổ phiếu. Phí xuất hiện ở một hay cả hai lần giao dịch?",
    "Khi mua, phí làm số tiền chi tăng lên. Khi bán, phí làm số tiền nhận giảm đi. Vì cả hai cùng làm giảm lãi, hãy tính từng khoản phí trên đúng giá của lần giao dịch đó.",
  ],
  [
    "If all returns",
    "Trước khi so East với West, hãy gạch những đơn đã trả ở mỗi nơi. Hai nơi có bán cùng giá không?",
    "Giữ riêng số đơn bán được của từng nơi vì mỗi nơi có một đơn giá. Đổi cả hai về tiền rồi mới lấy doanh thu của West trừ doanh thu của East.",
  ],
  [
    "A crew",
    "Chia số hộp cho @ người rồi chia tiếp cho số giờ. Trong một giờ, một người đóng được mấy hộp?",
    "Tăng năng suất 25% nghĩa là cứ mỗi 4 hộp đóng được trước kia, bây giờ cùng người đó đóng được 5 hộp trong cùng thời gian. Nhân với số người mới để biết cả nhóm làm được bao nhiêu hộp mỗi giờ.",
  ],
  [
    "A price",
    "Giá cuối là @. Khi cửa hàng giảm bao nhiêu phần trăm, giá trị nào được xem là 100%?",
    "Hãy tua ngược hai lần đổi giá. Trước hết khôi phục số tiền ngay trước lần giảm. Giá đó bằng 125% giá ban đầu, nên chia tiếp cho 1,25 để trở về lúc đầu.",
  ],
  [
    "A pump",
    "Trong một phút máy bơm đưa vào bao nhiêu phần của bể nếu mất @ phút để bơm đầy? Cống lấy đi bao nhiêu?",
    "Hãy đánh dấu mực nước ngay lúc đầu. Nước vừa vào vừa ra, nên mực nước chỉ tăng bằng phần chênh mỗi phút. Bể đã chứa một nửa, bạn chỉ cần tính thời gian cho nửa còn trống.",
  ],
  [
    "A quality",
    "Ở cơ sở C, 2% tổng sản lượng tương ứng với bao nhiêu sản phẩm?",
    "Mỗi lần sửa thành công, bạn chuyển một món từ nhóm lỗi sang nhóm đạt. Tổng sản lượng giữ nguyên. Chỉ cần sửa số lỗi vượt ngưỡng cho phép.",
  ],
  [
    "Which pair of",
    "Đánh dấu cách một số bắt đầu từ @, rồi đọc những vị trí còn lại. Hai ô trống cùng nằm trên dãy nào?",
    "Các số ở vị trí lẻ và chẵn giống hai hàng ghế xen kẽ. Cả hai ô trống nằm ở hàng chẵn, vì vậy hãy dùng các số ở hàng đó để dự đoán.",
  ],
  [
    "Which value",
    "Bắt đầu ở @, đọc cách một số rồi chuyển sang hàng còn lại. Dấu hỏi thuộc hàng nào?",
    "Tách hai dãy ra giúp bỏ qua khoảng nhảy lớn giữa hai số đứng sát nhau. Sau khi điền, hãy kiểm tra cả bước từ số vừa điền sang số đã biết phía sau.",
  ],
  [
    "A $",
    "Từ giá @, cửa hàng giảm trước rồi mới thu phí. Phí 10% tính trên hóa đơn ở bước nào?",
    "Hãy hình dung nhân viên in hai hóa đơn. Tờ đầu đã trừ tiền giảm giá. Phí dịch vụ chỉ được tính trên số tiền in trên tờ đó, nên không thể cộng trừ thẳng hai tỉ lệ.",
  ],
  [
    "The last assessment",
    "Thử chép thêm cột Last một lần. Khi đó mỗi đội có bao nhiêu cột điểm cùng trọng số?",
    "Bài cuối có sức nặng gấp đôi, tương đương việc nó xuất hiện hai lần. Mỗi đội có bốn phần điểm. Chia tổng cho bốn rồi so hai đội có kết quả xa nhau nhất.",
  ],
  [
    "The chart shows new",
    "Ghép tháng 1 với tháng 2, rồi tháng 3 với tháng 4. Hai cặp này chênh nhau bao nhiêu?",
    "Hãy tưởng tượng mỗi cột là một danh sách người mới. Đề muốn so hai giai đoạn dài bằng nhau, nên ghép các danh sách trong mỗi giai đoạn trước khi tìm chênh lệch.",
  ],
  [
    "The chart shows monthly expenses",
    "Muốn đạt trung bình @ trong năm tháng, cả năm tháng được chi tổng cộng bao nhiêu?",
    "Hãy coi đây là một phong bì ngân sách cho năm tháng. Lấy tổng tiền được chi trừ lần lượt bốn khoản đã biết. Phần còn lại chính là số tiền của tháng 5.",
  ],
];
function numberLesson(q, id) {
  const d = stripTags(q.v),
    n = q.q.match(/\$?\d+(?:\.\d+)?/g) || [],
    vals = d.match(/\d+(?:\.\d+)?/g) || [];
  const quick = q.e,
    ans = q.a;
  if (id === 200)
    return lesson(
      numberPrompts[id],
      "Bạn được 100 điểm và còn thiếu 20 điểm để đậu. Mức vừa đủ đậu là 120 điểm. Đó là một nửa tổng điểm, nên cả bài có 120 × 2 = 240 điểm.",
      "Hãy đặt điểm đậu vào đúng giữa thang điểm vì đề cho biết đạt 50% là đậu. Bạn đang đứng ở mốc 100, cách điểm giữa 20 điểm.|Nếu bạn ra 200, hãy thử kiểm tra ngược. Một nửa của 200 là 100, vậy bạn đã vừa đủ đậu. Điều này trái với chi tiết còn thiếu 20 điểm.",
      '<div class="halfMarks"><span>120 điểm đầu</span><span>120 điểm còn lại</span></div><div class="marksScale"><span>0</span><span>Đậu · 50%</span><span>240</span></div>',
    );
  if (id === 60)
    return lesson(
      "Thử gộp hai lớp thành một hàng 50 học sinh. Lớp đông hơn đóng góp bao nhiêu điểm vào tổng của hàng đó?",
      "Lớp 20 bạn góp 20 × 70 = 1.400 điểm. Lớp 30 bạn góp 30 × 80 = 2.400 điểm. Chia đều 3.800 điểm cho 50 bạn được 76 điểm mỗi bạn.",
      "Chia học sinh thành từng nhóm 10 bạn. Lớp đầu tương đương hai nhóm, lớp sau tương đương ba nhóm.|Nếu lấy trung bình 70 và 80, bạn đang cho hai lớp sức nặng bằng nhau. Lớp có điểm cao lại đông hơn nên kết quả phải nghiêng về 80 một chút.",
      compareRows(["20 học sinh", "70 · 70"], ["30 học sinh", "80 · 80 · 80"]),
    );
  if (id === 201)
    return lesson(
      numberPrompts[id],
      "Sau lượt đầu còn 9/10 số bánh. Alex làm một phần tư số còn lại nên vẫn còn ba phần tư của 9/10, tức 27/40.",
      "Thử với 40 chiếc để mỗi phần đều là số nguyên. Sau khi người đầu tiên làm 4 chiếc, Alex chỉ nhìn thấy danh sách 36 chiếc còn thiếu.|Nếu tính 25% của 40 bạn sẽ cho Alex làm 10 chiếc. Nhưng đề chỉ giao cho Alex một phần tư của 36 chiếc còn lại.",
      compareRows(
        ["Ban đầu", "40 chiếc"],
        ["Sau lượt đầu", "40 − 4 = 36 chiếc"],
        ["Alex làm", "36 ÷ 4 = 9 chiếc"],
        ["Chưa làm", "36 − 9 = 27 chiếc"],
      ),
    );
  let hint = numberPrompts[id] || q.h;
  let how,
    model = "";
  if (id >= 213 && !numberPrompts[id]) {
    const row = numberCases.find(([key]) => q.q.startsWith(key));
    if (row) {
      const value = q.q.startsWith("East")
        ? vals[0]
        : q.q.startsWith("The ratio")
          ? n[2]
          : q.q.startsWith("After")
            ? n.at(-1)
            : q.q.startsWith("A price")
              ? n.at(-1)
              : q.q.startsWith("The bars")
                ? n.at(-1)
                : q.t === 3 || !n.length
                  ? vals[0]
                  : n[0];
      hint = row[1]
        .replace("@", value)
        .replace("Khi cửa hàng giảm bao nhiêu phần trăm", "Khi cửa hàng giảm " + n[1] + "%");
      how = row[2];
      const extra = {
        "An event": "Thử so với khoản cố định " + n[0] + ".",
        "The last assessment":
          "Hãy bắt đầu với đội A, hai điểm đầu của đội là " + vals[0] + " và " + vals[1] + ".",
        "How much must": "Hãy so hai điểm cuối " + vals[2] + " và " + vals[5] + " trước.",
        "The chart shows monthly costs": "Tháng 4 có mức chi " + vals[3] + " nghìn.",
        "The chart shows new": "Bắt đầu bằng cặp " + vals[0] + " và " + vals[1] + ".",
        "The table shows": "Bắt đầu với " + vals[2] + " sản phẩm của B.",
        "If all returns": "Hãy xét " + vals[0] + " đơn ban đầu của East trước.",
        "A quality": "Cơ sở C có " + vals[4] + " sản phẩm.",
      };
      if (extra[row[0]]) hint += " " + extra[row[0]];
      if (row[0] === "Which pair of")
        hint =
          "Đọc cách một số bắt đầu từ " +
          vals[0] +
          ", rồi đọc lại từ " +
          vals[1] +
          ". Hai ô trống thuộc dãy nào?";
    }
  }
  if (q.t === 3) {
    const seq = d.replace(/\s*[,·]\s*/g, " · ");
    model = compareRows(["Đề cho", seq], ["Kết quả", ans]);
  }
  const custom = {
    85: "Hãy chia 640 thành mười phần bằng nhau. Một phần là 64, nửa phần là 32. Ghép hai lượng này thành 96, tức 10% cộng thêm 5%.",
    100: "Trên cân, ba phần bơ nặng 240 g nên mỗi phần nặng 80 g. Đường chiếm hai phần cùng cỡ, tức 160 g. Không cần tính cả lượng bột.",
    202: "Nếu có 36 việc, 75% là 27 việc. Tách 27 việc thành 9 nhóm, mỗi nhóm 3 việc. Bảy nhóm là 21 việc, nhiều hơn nửa nhưng ít hơn ba phần tư của 36.",
    203: "Từ 5 đến 12, nhân đôi được 10 rồi thêm 2. Từ 12 đến 26, nhân đôi được 24 rồi cũng thêm 2. Cứ dùng kết quả vừa tìm làm số bắt đầu của bước sau.",
    204: "Thử xếp các khối lập phương có mỗi cạnh dài 2, 3, 4, 5, 6 và 7 viên. Khối cuối phải có 7 × 7 × 7 = 343 viên. Con số 243 không khớp.",
    205: "Nhìn cả sau ô trống. Từ 10 xuống 2 là chia 5. Đi ngược một bước, số đứng trước 10 phải là 10 × 4, tức 40.",
    206: "Với mỗi cổ phiếu, bạn thu về 12 đô nhưng đã bỏ ra 5 đô để mua. Phần thực sự tăng trong ví chỉ là 7 đô. Lặp lại với 100 cổ phiếu.",
    207: "Cộng các môn của cùng một bạn rồi mới so giữa các bạn. Có thể có nhiều bạn cùng đứng cuối nhưng điểm thấp nhất vẫn chỉ cần lấy một lần.",
    208: "Một người nộp nhiều tiền hơn có thể vẫn chịu thuế suất thấp hơn nếu lương cao hơn nhiều. Chia thuế cho lương của chính người đó trong đúng năm đang xét.",
    209: "Tưởng tượng tách doanh số nhà hàng thành năm phần bằng nhau. Mức tăng 20% tương ứng thêm một phần. Câu hỏi cần tổng sau tăng, nên giữ cả năm phần ban đầu.",
    210: "Thử kiểm tra nhóm 40–44. Hai lần 33% là 66%, nhỏ hơn 67% nên nhóm này được tính. Nếu nữ chỉ vừa bằng hai lần nam thì chữ “more” sẽ loại nhóm ấy.",
    211: "Tưởng tượng mỗi cổ phiếu Y ở năm đầu có một phiếu nhận 2 đô. Với 10.000 phiếu, bạn nhận 20.000 đô. Không cộng thêm cổ tức của những công ty khác.",
    212: "Theo giả thiết tỉ lệ trong đề, khi lợi nhuận chỉ bằng 40% mức mốc thì phần cổ tức tương ứng cũng bằng 40% mức mốc. Chọn năm có số liệu dễ chia để hạn chế sai số.",
    214: "Nếu một người làm một giờ thì đó là một giờ công. Mười người cùng làm mười giờ tạo ra 100 giờ công mỗi ngày. So với 250 giờ công cần có, ta cần hai ngày rưỡi.",
    217: "Mỗi nhóm tuổi có đúng một phiếu, bất kể nhóm ấy đông hay ít người. Nam và nữ cộng lại bằng 100%, nên chỉ cần kiểm tra nhóm nào nam vượt 50%.",
    219: "Nhân đôi 25 cho 50, cao hơn số kế tiếp một đơn vị. Nhân đôi 49 cho 98, cũng cao hơn một đơn vị. Thử đúng thao tác ấy với 97.",
  };
  // Basic practice can regenerate quantities under the same ID.
  const amount = Number(quick.match(/\d+/)?.[0]);
  if (id === 0) {
    const sales = [...quick.matchAll(/bán (\d+)/g)].map((m) => Number(m[1]));
    custom[id] =
      "Hãy tưởng tượng xếp hàng đã bán trong Q1 vào một thùng. Q3 bán được " +
      sales[1] +
      " món. Để biết mức tăng, hãy để riêng " +
      sales[0] +
      " món đã tương ứng với thùng ban đầu và chỉ so phần thêm với thùng ấy.";
    model = compareRows(
      ["Mốc Q1", sales[0] + " món"],
      ["Phần thêm", sales[1] + " − " + sales[0] + " = " + (sales[1] - sales[0]) + " món"],
    );
  }
  if (id === 10)
    custom[id] =
      "Chia giá gốc thành 10 phần bằng nhau. Cửa hàng bỏ đi 2 phần nên " +
      amount +
      " đô chỉ trả cho 8 phần. Mỗi phần là " +
      amount / 8 +
      " đô. Ghép lại đủ 10 phần để biết giá gốc.";
  if (id === 11)
    custom[id] =
      "Chia " +
      amount +
      " đô vào 8 phong bì bằng nhau. Mỗi phong bì có " +
      amount / 8 +
      " đô. Nhóm nhận 5 phong bì được " +
      (amount / 8) * 5 +
      " đô.";
  if (id === 20)
    custom[id] =
      "Từ " +
      vals[0] +
      " đến " +
      vals[1] +
      " bạn nhảy 3, rồi nhảy 6, 9 và 12. Mỗi bước dài thêm 3 nên bước cuối dài 15.";
  if (id === 40)
    custom[id] =
      "Ba giờ của bốn máy tương đương 12 giờ của một máy. Chia " +
      amount +
      " sản phẩm cho 12 giờ đó, bạn sẽ biết sản lượng của một máy trong một giờ.";
  if (id === 42)
    custom[id] =
      "Sau khi đóng đầy " +
      amount +
      " hộp, bạn vẫn cầm 3 món trên tay. Dù không đầy, hộp cuối vẫn phải được tính.";
  const explain = custom[id] || how || mathInsights[id];
  const concise = /^[($0-9−]/.test(quick) && id < 200 ? hint + " " + quick : quick;
  if (!model && how) {
    const cols = vals.map(Number);
    const num = n.map((v) => Number(v.replace("$", "")));
    if (q.q.startsWith("After ")) {
      const left = (num[2] * (100 - num[0])) / 100;
      model = compareRows(
        ["Ban đầu", num[2] + " món"],
        ["Sau lượt đầu", left + " món chưa kiểm tra"],
        ["Sau lượt hai", left + " × 60% = " + ans + " món"],
      );
    } else if (q.q.startsWith("A driver")) {
      model = compareRows(
        ["Chặng đầu", num[0] + " ÷ " + num[1] + " = 3 giờ"],
        ["Chặng sau", num[2] + " ÷ " + num[3] + " = 1 giờ"],
        ["Tính cả nghỉ", "3 + 1 + 0,5 = 4,5 giờ"],
      );
    } else if (q.q.startsWith("A $")) {
      const price = (num[0] * (100 - num[1])) / 100;
      model = compareRows(
        ["Giá niêm yết", n[0]],
        ["Sau giảm giá", "$" + price.toFixed(2)],
        ["Thêm phí 10%", ans],
      );
    } else if (q.q.startsWith("The chart shows new")) {
      model = compareRows(
        ["Hai tháng đầu", cols[0] + " + " + cols[1] + " = " + (cols[0] + cols[1])],
        ["Hai tháng cuối", cols[2] + " + " + cols[3] + " = " + (cols[2] + cols[3])],
      );
    } else if (q.q.startsWith("A crew")) {
      model = compareRows(
        ["Một người trong 1 giờ", num[1] + " ÷ " + num[0] + " ÷ 6 = 4 hộp"],
        ["Khi tăng 25%", "4 + 1 = 5 hộp mỗi giờ"],
        ["Cả nhóm mới", num[4] + " × 5 = " + num[4] * 5 + " hộp mỗi giờ"],
      );
    } else if (q.q.startsWith("The last assessment") || q.q.startsWith("How much must")) {
      const w = q.q.startsWith("How") ? 3 : 2;
      model = compareRows(
        ...[0, 1, 2].map((j) => [
          "Đội " + ["A", "B", "C"][j],
          cols.slice(j * 3, j * 3 + 3).join(" + ") +
            " × " +
            w +
            " = " +
            (cols[j * 3] + cols[j * 3 + 1] + cols[j * 3 + 2] * w),
        ]),
      );
    }
  }
  if (id === 66) model = compareRows(["Từ −7 đến 0", "Tăng 7°C"], ["Từ 0 đến 13", "Tăng thêm 13°C"]);
  if (id === 167)
    model = compareRows(
      ["Đầu tàu qua sân ga", "250 m"],
      ["Đuôi tàu ra hẳn", "Thêm 150 m"],
      ["Tổng quãng đường", "400 m trong 20 giây"],
    );
  if (id === 159)
    model = compareRows(
      ["Ba tháng đầu", "Tháng 1 + tháng 2 + tháng 3"],
      ["Ba tháng sau", "Tháng 2 + tháng 3 + tháng 4"],
    );
  if (id === 99)
    model = compareRows(
      ["A đưa 24 đô", "Phần của A bớt 24 đô"],
      ["B nhận 24 đô", "Phần của B tăng 24 đô"],
      ["Khoảng cách", "Thu hẹp 48 đô"],
    );
  if (id === 10)
    model = compareRows(
      ["8 phần", amount + " đô"],
      ["1 phần", amount + " ÷ 8 = " + amount / 8 + " đô"],
      ["10 phần", amount / 8 + " × 10 = " + (amount / 8) * 10 + " đô"],
    );
  if (!model && how) {
    const c = vals.map(Number),
      x = n.map((v) => Number(v.replace("$", "")));
    const begins = (t) => q.q.startsWith(t);
    if (begins("An event"))
      model = compareRows(
        ["Mỗi vé", n[1] + " − " + n[2] + " − " + n[3] + " = $12"],
        ["Cần bù", n[0] + " + " + n[4] + " = $" + (x[0] + x[4])],
        [
          "Nếu bán ít hơn 1 vé",
          Number(ans) - 1 + " × $12 = $" + (Number(ans) - 1) * 12 + ", vẫn thiếu $1",
        ],
      );
    if (begins("Two scanners"))
      model = compareRows(
        ["Máy nhanh", x[2] + " / " + x[0] + " = 1/3 lô"],
        ["Máy chậm", x[2] + " / " + x[1] + " = 1/6 lô"],
        ["Chưa quét", "1 − 1/3 − 1/6 = 1/2 lô"],
      );
    if (begins("The bars"))
      model = compareRows(
        ["Mục tiêu 4 tháng", 4 * x[0] + " lượt"],
        ["Ba tháng đầu", c[0] + c[1] + c[2] + " lượt"],
        ["Tháng 4 cần", 4 * x[0] - c[0] - c[1] - c[2] + " lượt"],
      );
    if (begins("The ratio")) {
      const u = Number(ans) / 8;
      model = compareRows(
        ["Thử với " + ans + " người", "Mỗi phần có " + u + " người"],
        ["Người lớn", 3 * u + " + " + x[2] + " = " + 5 * u],
        ["Trẻ em", 5 * u + " − " + x[3] + " = " + 4 * u],
        ["Kiểm tra", 5 * u + " : " + 4 * u + " = 5 : 4"],
      );
    }
    if (begins("The chart shows monthly costs"))
      model = compareRows(
        ["Tháng 3", c[2] + " nghìn"],
        ["Tháng 5", c[3] + " × 85% = " + Math.round(c[3] * 0.85) + " nghìn"],
      );
    if (begins("The table shows"))
      model = compareRows(
        ["Cơ sở B", c[2] + " − " + c[3] + " = " + (c[2] - c[3])],
        ["Cơ sở C", c[4] + " − " + c[5] + " = " + (c[4] - c[5])],
      );
    if (begins("East refunds") || begins("If all returns")) {
      const net = (j) =>
        "(" + c[j] + " − " + c[j + 1] + ") × $" + c[j + 2] + " = $" + (c[j] - c[j + 1]) * c[j + 2];
      model = compareRows(
        ["East", net(0)],
        begins("East")
          ? ["Còn lại sau chi phí", "25% × $" + (c[0] - c[1]) * c[2] + " = $" + ans]
          : ["West", net(3)],
      );
    }
    if (begins("An investor"))
      model = compareRows(
        ["Chi khi mua", x[0] + " × " + n[1] + " × 102% = $" + Math.round(x[0] * x[1] * 1.02)],
        ["Thu khi bán", x[0] + " × " + n[2] + " × 98% = $" + Math.round(x[0] * x[2] * 0.98)],
      );
    if (begins("A price"))
      model = compareRows(
        [
          "Trước khi giảm",
          n[2] + " ÷ " + (100 - x[1]) + "% = $" + Math.round((x[2] * 100) / (100 - x[1])),
        ],
        ["Trước khi tăng", "$" + Math.round((x[2] * 100) / (100 - x[1])) + " ÷ 125% = " + ans],
      );
    if (begins("A pump"))
      model = compareRows(
        ["Trong " + x[0] + " phút", "Bơm vào 1 bể, thoát đi 1/3 bể"],
        ["Để tăng nửa bể", x[0] + " × 3/4 = " + ans + " phút"],
      );
    if (begins("A quality"))
      model = compareRows(
        ["Cho phép", c[4] + " × 2% = " + c[4] / 50 + " món lỗi"],
        ["Cần sửa", c[5] + " − " + c[4] / 50 + " = " + ans],
      );
    if (begins("The chart shows monthly expenses"))
      model = compareRows(
        ["Tổng 5 tháng", x[0] + " × 5 = " + 5 * x[0] + " nghìn"],
        ["Đã chi 4 tháng", c.join(" + ") + " = " + c.reduce((a, b) => a + b, 0) + " nghìn"],
      );
  }
  return lesson(hint, concise, explain, model);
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
const baseFigures = [
  [
    "Dùng đầu mũi tên làm kim đồng hồ. Đếm số nấc từ ô đầu sang ô sau rồi nhìn riêng phần tô.",
    "Chia mặt đồng hồ thành tám hướng. Một vòng đủ 360° nên mỗi nấc bằng 45°. Đặt ngón tay ở đầu mũi tên và đi cùng số nấc cho từng lượt.",
  ],
  [
    "Theo dõi chấm ở viền trước. Khi nó qua góc, chấm ở giữa làm gì?",
    "Đánh số tám ô ngoài theo vòng tròn. Đi qua một góc vẫn chỉ tính mỗi ô là một bước. Đọc lại riêng ô giữa để tránh nhầm sự xuất hiện của nó với chuyển động ở viền.",
  ],
  [
    "Đếm chấm đặc ở từng ô rồi che các chấm rỗng để so màu.",
    "Viết hai hàng, một hàng ghi số chấm đặc và một hàng ghi màu của chúng. Khi số lượng quay về đầu, hãy kiểm tra xem màu có quay về đầu cùng lúc không.",
  ],
  [
    "Che vòng trong và đếm bước của chấm ngoài. Sau đó đổi vòng.",
    "Hai chấm có thể đi ngược hướng. Đếm nấc trên từng vòng riêng vì cùng một góc quay sẽ đi được quãng đường dài hơn trên vòng ngoài.",
  ],
  [
    "Lượt sắp tới là ô chẵn. Hãy nhìn hướng mũi tên ở ô 2 và 4 trước.",
    "Khi đọc cách một ô, bạn thấy hai chuỗi riêng. Ô thứ sáu chỉ tiếp nối chuỗi 2, 4. Nếu lấy ô thứ năm làm mốc bạn sẽ theo nhầm mũi tên.",
  ],
  [
    "Mỗi lượt có một hình đứng yên. Hãy tìm hình đó trước.",
    "Đặt ba đồng xu khác nhau thành một hàng. Đổi chỗ đúng hai đồng ở mỗi bước. Đồng còn đứng yên giúp kiểm tra xem bạn có vô tình dịch cả ba hay không.",
  ],
  [
    "Ghi quãng đường của từng bước. Mỗi lượt sau có đi đúng bằng lượt trước không?",
    "Hãy đếm số nấc đi qua cả khi chấm vượt vị trí bắt đầu. Khoảng cách ngắn nhất giữa hai điểm có thể làm bạn tưởng chấm đã đổi chiều.",
  ],
  [
    "Tưởng tượng gấp tờ giấy qua tâm. Góc ngắn của hình sẽ nằm bên nào khi mở ra?",
    "Chọn một nét ngắn làm dấu. Khi lật qua một đường, điểm đánh dấu đổi sang phía đối diện và vẫn cách đường ấy một khoảng bằng trước. Thử lại với lần lật kế tiếp.",
  ],
  [
    "Chọn một ô nhỏ. Nếu chồng hai khung đầu, vị trí ấy có chấm ở một hay cả hai khung?",
    "Tưởng tượng vẽ lên hai tờ giấy trong. Đặt chồng lên nhau rồi xóa những chấm trùng. Kiểm tra xem có cần xoay phần còn lại mới khớp khung thứ ba không.",
  ],
  [
    "Nhìn đầu mũi tên, vị trí chấm và màu ở ba lượt quan sát riêng.",
    "Hãy thử lọc đáp án ba lần. Loại hướng mũi tên sai trước, rồi đến vị trí chấm, cuối cùng so cách tô. Đừng dừng khi mới khớp một đặc điểm.",
  ],
];
const advancedFigures = [
  [
    "So hình lớn ở ô 1 và 3. Màu ở ô 1 và 4 có lặp lại theo cùng nhịp đó không?",
    "Khi hình lặp sau hai bước và màu sau ba bước, bạn có thể mượn dáng của ô cách hai bước, rồi lấy màu từ ô cách ba bước.",
  ],
  [
    "Tạm che hai ô chẵn. Chỉ theo dõi biểu tượng ở ô 1 và 3.",
    "Ô cần tìm là ô lẻ. Hãy so vị trí và màu ở hai lần xuất hiện trước của chính biểu tượng đó.",
  ],
  [
    "Đếm các hình quanh viền rồi so riêng hình dạng của chúng.",
    "Dùng ngón tay chỉ từng hình để đếm. Sau khi lọc theo số lượng, nhìn kỹ đường viền của một hình nhỏ để kiểm tra loại hình.",
  ],
  [
    "Hãy tìm khoảng trống trên vòng. Nó đã đi bao nhiêu nấc?",
    "Vẽ lại riêng vị trí còn thiếu ở từng lượt. Coi khoảng trống là một vật đang đi trên đường tròn sẽ dễ hơn theo dõi cả bảy hình còn lại.",
  ],
  [
    "Đặt ngón tay lên đầu hình ở giữa và nhìn chấm bên ngoài riêng. Hai phần cùng đi về một phía không?",
    "Dùng tám hướng như trên la bàn. Mỗi nấc giữa hai hướng kề nhau là 45°. Sau khi xoay hình giữa, hãy dò lại chấm trên vành.",
  ],
  [
    "Đếm các ô viền mà hình lớn đi qua. Thử lần riêng đường đi của chấm nhỏ.",
    "Coi tám ô bao quanh tâm là một đường chạy khép kín. Hai vật có thể cùng tới một ô nên đừng bỏ qua dấu chấm nằm trong hình.",
  ],
  [
    "Chỉ đếm bước của chấm bên ngoài. Nó có đi xa hơn sau mỗi lần di chuyển không?",
    "Nếu chỉ nhìn vị trí đầu và cuối, bạn dễ bỏ sót việc bước nhảy tăng dần. Ghi độ dài từng bước trước rồi mới quay lại hình giữa.",
  ],
  [
    "Đếm riêng bên trái rồi bên phải. Tổng hai bên có đổi qua các lượt không?",
    "Cứ mỗi lần chuyển một vật từ phải sang trái, bên nhận tăng một và bên cho giảm một. Sau khi kiểm tra tổng, dùng màu để phân biệt các lựa chọn còn lại.",
  ],
];
function figureLesson(q, id) {
  const original = figureCues[id - 250] || otherCues[id];
  const [prompt, reason] = (id < 250 ? baseFigures : advancedFigures)[q.t];
  const frames = q.frames.match(/<svg[\s\S]*?<\/svg>/g);
  const n = frames.length;
  const hint = original || prompt;
  const pair =
    id < 250 && q.t === 4
      ? [1, 3]
      : id >= 300 && !original && q.t === 1
        ? [0, 2]
        : id < 250 && [5, 7, 8].includes(q.t)
          ? [0, 1, 2]
          : [0, 1];
  const deep =
    id === 250
      ? "Chọn “Nửa trên” và bấm “Bước sau” để xem ô vuông nhỏ đi về đâu. Chuyển sang “Nửa dưới” để kiểm tra hình nào đến lượt xuất hiện.|Ở trên, ô vuông đã đi hết cạnh ngang nên nó tiếp tục đi xuống bên phải. Ở dưới, tam giác xuất hiện ở các ô lẻ 1, 3 và 5. Bạn có thể loại mọi đáp án có hình vuông phía dưới trước khi kiểm tra vị trí phía trên."
      : (original ? hint : reason) +
        "|" +
        (original
          ? "Lùi lại một ô rồi thử dự đoán hình cuối trước khi xem đáp án. Kiểm tra thêm một đặc điểm như vị trí, cách tô hoặc số lượng để loại các hình gần giống."
          : "Thử dừng ở ô " + n + ". Tự dự đoán rồi bấm “Bước sau” để kiểm tra đặc điểm vừa theo dõi.");
  const steps = frames.concat(q.options[0]);
  const replay = `<div class="sequenceStudy">${id === 250 ? '<div class="parts" role="group" aria-label="Phần hình cần quan sát"><button type="button" onclick="revealPart(this,1)" aria-pressed="false">Nửa trên</button><button type="button" onclick="revealPart(this,2)" aria-pressed="false">Nửa dưới</button><button type="button" onclick="revealPart(this,0)" aria-pressed="true">Cả hai</button></div>' : ""}<div class="film">${steps.map((v, i) => `<button type="button" data-phase="${i}" aria-pressed="${i === 0}" onclick="showPhase(this,${i})">${v}<span>${i === n ? "Đáp án" : "Ô " + (i + 1)}</span></button>`).join("")}</div><div class="stepbar"><button type="button" disabled onclick="showPhase(this,-1,true)">← Trước</button><span aria-live="polite">Ô 1 / ${n + 1}</span><button type="button" onclick="showPhase(this,1,true)">Bước sau →</button></div></div>`;
  const result = lesson(
    hint,
    id === 250
      ? "Ô vuông nhỏ tiếp tục đi xuống bên phải và chạm đường ngang. Bên dưới, sau hình vuông lại đến tam giác."
      : q.ex
          .replace("theo chiều thuận chiều", "theo chiều")
          .replace("theo chiều ngược chiều", "ngược chiều"),
    deep,
    replay,
  );
  result.example =
    '<div class="lookPair">' +
    pair.map((i) => "<span>" + frames[i] + "Ô " + (i + 1) + "</span>").join("") +
    "</div>";
  return result;
}
function revealPart(btn, part) {
  const wrap = btn.closest(".sequenceStudy");
  wrap.dataset.part = part;
  wrap.querySelectorAll(".parts button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
  showPhase(btn, 0);
}
function showPhase(el, index, relative = false) {
  const wrap = el.closest(".sequenceStudy"),
    items = [...wrap.querySelectorAll("[data-phase]")],
    bar = wrap.querySelector(".stepbar");
  if (relative) index += items.findIndex((b) => b.getAttribute("aria-pressed") === "true");
  items.forEach((item, i) => item.setAttribute("aria-pressed", i === index));
  bar.firstChild.disabled = index === 0;
  bar.lastChild.disabled = index === items.length - 1;
  bar.querySelector("span").textContent =
    index === items.length - 1 ? "Đáp án" : "Ô " + (index + 1) + " / " + items.length;
}
function hintMarkup(q, id) {
  if (s.mode || s.test) return "";
  const item = coaching(q, id);
  return '<div id="hint" class="note" hidden>' + safeText(item.hint) + (item.example || "") + "</div>";
}
function showHint() {
  const h = $("hint");
  if (!h) return;
  if (h.dataset.message) {
    h.innerHTML = safeText(coaching(s.qs[s.i]).hint);
    delete h.dataset.message;
    h.hidden = true;
  }
  h.hidden = !h.hidden;
  if (!h.hidden) showFeedback();
}
const readingPrompts =
  `Trong 60 bưu kiện, những kiện phải kiểm tra lần hai có phải đều bị giữ lại đến hết đợt thử nghiệm không?
Khóa cho nhân viên điều phối thường kéo dài sáu tuần. Bài có cho biết bao nhiêu người chọn từng lộ trình không?
Phân biệt việc xem từng bưu kiện tháng Tư với việc xem số liệu tổng hợp. Công chúng được xem loại nào?
Vẽ hai mốc bắt đầu quét và công bố bộ sưu tập. Mốc nào đến trước?
Tách lê và mận thành hai giỏ. Hợp tác xã nhận giỏ nào?
16 bài viết phải kiểm tra lại. Trong đó có bài nào chưa được duyệt khi đợt thử nghiệm kết thúc không?
Khóa dành cho biên tập viên có lộ trình nhanh. Điều đó thay đổi thời gian học hay cả điều kiện thi cuối khóa?
Đọc phần nói về sổ theo dõi bài viết. Việc lưu hồ sơ ở hai nơi có cho biết tại sao người ta chuyển sang bản điện tử không?
Một khách sạn cho biết phòng có ban công. Bạn có biết đứng ở đó sẽ nhìn thấy gì không?
Hãy tìm chính xác nơi phục vụ bữa sáng Chủ nhật rồi so với địa điểm trong câu hỏi.
Đếm số trang trại đã tăng năng suất và số giữ nguyên. Còn trang trại nào chưa được tính không?
Thông báo lùi lịch xây dựng có nhắc tới số công nhân hay nguyên nhân nào khác không?
Ba mẫu được để sang tuần sau. Bạn đã đọc thấy kết quả của tuần sau chưa?
Hãy phân biệt học xong chương trình nghiên cứu và đủ tiêu chuẩn nhận chứng nhận. Còn bước kiểm tra nào nữa không?
Những con số thống kê về các mẫu khác thông tin của từng mẫu ở điểm nào? Ai được xem từng loại?
Hãy thử đặt mình vào vị trí người chưa từng tới phòng khám. Bạn có thuộc nhóm được phép đặt lịch trực tuyến không?
Ghi tên từng kim loại ở mỗi dòng sông. Câu hỏi đang hỏi về kẽm hay đồng?
Lớp học được tổ chức buổi tối. Bài có khảo sát học viên thích giờ nào nhất không?
Chia 12 con rùa thành hai nhóm có và không có thiết bị. Số 9 trong nhận định thuộc nhóm nào?
Có bao nhiêu hiện vật lúc bắt đầu? Chỉ trừ những hiện vật còn chưa được duyệt khi kết thúc.
Trong đoạn về người phụ trách bảo tàng, từ “normally” mô tả thời lượng khóa học hay số người chọn khóa đó?
Nếu xem được báo cáo quý của bảo tàng, bạn có chắc cũng xem được hồ sơ từng hiện vật tháng Tư không?
Nơi trưng bày các bản in có phải là nơi người ta làm ra chúng không? Đoạn văn cho biết địa điểm nào?
Phân biệt được mời khảo sát và thực sự trả lời. Nhân viên bán thời gian bị loại ở bước nào?
Tìm tháng công bố bộ sưu tập đầu tiên. Đừng nhầm với tháng bắt đầu quét.
Để so tiền bán mận và lê, bạn cần số lượng và giá bán. Bài đã cho đủ hai thông tin này chưa?
Trong 19 hóa đơn được chuyển đi kiểm tra lần hai, hãy tìm xem có ngoại lệ nào với chữ “all” không.
Nhân viên thu ngân học nhanh hơn. Hãy tìm xem họ có được miễn thi cuối khóa hay chỉ rút ngắn thời gian học.
Việc chuyển hóa đơn sang sổ điện tử có thể giúp tiết kiệm. Người viết có xác nhận đó là động cơ ban đầu không?
Quy định về ban công áp dụng cho một số phòng hay mọi phòng trên cả hai tầng được sửa?
Hãy kiểm tra từ “all” bằng cách xét riêng từng địa điểm phục vụ bữa sáng.
Năng suất thu hoạch và giá mua hạt giống là hai thông tin khác nhau. Bài đo điều nào?
Ghi năm phê duyệt và năm khởi công vào hai ô. Hai sự kiện có cùng năm không?
Ba trường hợp còn lại ở vườn được chuyển sang tuần sau. Chuyển lịch có bảo đảm được duyệt vào tuần đó không?
Nếu một người làm vườn hoàn tất giờ học nhưng trượt bài cuối khóa, quy định có cho họ nhận chứng nhận không?
Sổ theo dõi cây trồng có hai mức chi tiết. Hãy tìm dòng nói về số liệu đã ẩn thông tin nhận dạng.
Người lần đầu tới khám có thỏa chữ “existing” trong điều kiện đặt lịch không?
Tìm thấy đồng trong nước cho biết điều gì về nguồn phát sinh? Đoạn văn có nhắc tới mỏ không?
Đổi một giờ rưỡi thành phút để so với thời lượng trong đoạn văn.
Chữ “all” đòi hỏi mỗi con rùa có một thiết bị. Thử đếm số thiết bị thực sự được gắn.
Gạch khỏi tổng số thiết bị những món chưa được duyệt. Đừng trừ những món đã qua lần kiểm tra thứ hai.
Trong đoạn về kỹ thuật viên, thời lượng sáu tuần có cho biết lộ trình nào đông người hơn không?
Thử hình dung tra một thiết bị trong tháng Tư. Tài khoản nào được xem đúng mục đó?
Khoanh tổng số bản in, bỏ qua số đồ gốm. Một nửa số bản in là bao nhiêu?
Tìm điều kiện chọn người nhận lời mời. Câu hỏi có đưa thêm nhóm bị loại vào danh sách không?
Đoạn văn mô tả quá trình quét tài liệu. Có chi tiết nào cho biết ai trả chi phí không?
Đọc lại thỏa thuận mua lê của hợp tác xã, tạm bỏ qua phần nói về mận.
Đối chiếu 22 suất ăn phải kiểm tra lại với số suất ăn còn để sang tuần sau.
Khi đầu bếp đủ kinh nghiệm học theo lộ trình ngắn hơn, quy định áp dụng cho “every participant” còn tính cả họ không?
Sổ theo dõi suất ăn được đưa lên mạng. Đâu là thông tin về chi phí lưu trữ trong quyết định này?
Tìm một phòng không có ban công có phù hợp với chữ “every” trong đoạn về hai tầng cải tạo không?
Biết nơi phục vụ bữa sáng Chủ nhật có cho biết thực khách phải trả tiền hay không?
Trong sáu trang trại, thử tách nhóm có năng suất tăng ra. Nhóm còn lại được mô tả thế nào?
Hãy đặt tháng Bảy lên dòng thời gian. Nó nằm trong năm được phê duyệt hay năm công trình dự kiến bắt đầu?
Trong hồ sơ đăng ký, đâu là kế hoạch xử lý ba đơn còn lại và đâu là kết quả thực tế?
Nếu huấn luyện viên đã học xong nhưng chưa qua đánh giá cuối khóa thì điều kiện nào còn thiếu?
Câu hỏi nói về số liệu tổng hợp của các đơn đăng ký. Đừng dùng điều kiện truy cập từng hồ sơ riêng để trả lời.
Bài cho biết ai được đặt lịch trực tuyến. Có bảng giá để so với khám trực tiếp không?
Kiểm tra từng sông riêng. Tên kim loại nào xuất hiện trong kết quả ở cả hai nơi?
Một lớp dài 90 phút có thể có hoặc không có giờ nghỉ. Đề đã nêu cách chia thời gian chưa?
Mốc cuối đoạn văn là lúc thả rùa hay một tháng sau đó? Kết quả sống sót cần dữ kiện ở mốc nào?`.split(
    "\n",
  );
const advancedLogicPrompts = {
  161: "Đi từ kinh nghiệm của ứng viên đến cuộc phỏng vấn rồi đến cuộc gặp giám đốc. Đề có nói đây là cách duy nhất để gặp giám đốc không?",
  163: "Chọn một khách hàng ngoài nhóm kiểm thử. Nếu người ấy là người dùng, họ có bắt buộc phải thuộc nhóm kiểm thử không?",
  164: "Nếu một ứng viên không có kỹ năng lập kế hoạch, mỗi câu nói người đó có thể đảm nhiệm công việc hay không?",
  165: "Gạch dưới điều mà câu đầu lo ngại khi làm việc từ xa. Lợi nhuận và an ninh mạng ở câu sau có trực tiếp trả lời điều đó không?",
  166: "Tìm việc AI làm thay con người và việc con người có thêm thời gian để làm. Câu thứ hai có thêm bằng chứng mới nào không?",
  167: "Tóm tắt câu đầu thành hai ý. Ghép từng ý với câu sau rồi kiểm tra xem có ý mới nào còn dư.",
  168: "Nếu chỉ một phần ba doanh nghiệp làm việc này, bạn biết nó hiếm đến mức nào. Còn thiếu gì để nói nó đem lại lợi thế?",
  169: "Giả sử chưa thực hiện thay đổi gì. Khách hàng có thể vẫn mua nhiều hơn vào tháng Một vì lý do nào?",
  170: "Hãy chia học viên mới thành hai nhóm theo khóa họ chọn. Nhóm nào phải tăng để lời giải thích của trường thuyết phục?",
  171: "Nhu cầu cao ở khu vực này có còn để lại khách hàng cho một cửa hàng mới không? Hãy nhìn vào nguồn cung hiện có.",
  172: "Tách việc báo vắng với trưởng nhóm và nộp lý do cho HR. Quy định yêu cầu việc nào để tránh bị điều tra?",
  173: "Đặt thời điểm xin duyệt và thời điểm thực hiện lên một dòng thời gian. Việc nào phải xảy ra trước?",
  174: "Tách hai vai trò. Ai có quyền duyệt nội dung và ai có quyền gửi đi?",
  175: "Xét riêng hai việc. Nhân viên được mang thức ăn vào xưởng không? Khi vi phạm, người đó sẽ được chuyển đi đâu?",
};
