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
      .map(
        ([k, v]) => "<div><strong>" + safeText(k) + "</strong><span>" + safeText(v) + "</span></div>",
      )
      .join("") +
    "</div>"
  );
}
function lesson(hint, quick, deep, visual = "") {
  return { hint, quick, deep, visual };
}
function coaching(q, id = q.id) {
  if (ctx.i === 0) return numberLesson(q, id);
  if (ctx.i === 1) return figureLesson(q, id);
  if (ctx.i === 2) return wordLesson(q, id);
  const result = logicLesson(q, id);
  if (advancedLogicPrompts[id]) result.hint = advancedLogicPrompts[id];
  return result;
}
function explanation(q, id = q.id, attempt = s, position = attempt.i) {
  const { quick, deep, visual } = coaching(q, id);
  return `<div class="mmf"><h4>Giải thích nhanh</h4><div>${safeText(quick)}</div><details class="deeper"><summary>Hiểu sâu hơn</summary><div class="inside">${deep
    .split("|")
    .map((line, i) => (i === 1 ? visual : "") + "<p>" + safeText(line) + "</p>")
    .join(
      "",
    )}${deep.includes("|") ? "" : visual}</div></details>${reportLink(q, id, attempt, position)}</div>`;
}
const wordPrompts = `Cuộc bỏ phiếu sẽ diễn ra vào một ngày khác hay bị hủy hẳn?
Hãy nghĩ đến những người đang làm ở đây. Công ty muốn họ ở lại hay muốn tuyển thêm người?
Một bản tóm tắt có thể đúng từng chi tiết mà vẫn dài tới 20 trang. Nó đã “concise” chưa?
Nếu phải dựa vào một người nhiều lần, điều gì khiến bạn yên tâm giao việc?
Giả sử 9 người đồng ý và 1 người phản đối. Bạn còn gọi quyết định đó là “unanimous” được không?
Sau khi thắt dây an toàn, rủi ro vẫn còn. Vậy hành động này đã làm gì với rủi ro?
Nếu ngày hẹn vẫn có thể thay đổi, bạn có ghi nó vào lịch bằng bút chì hay bút mực?
Khi đối chiếu một con số với hóa đơn, bạn có nhất thiết phải sửa con số đó không?
Sau tháng Sáu, hợp đồng thuê còn hiệu lực không?
Hai báo cáo ghi hai con số khác nhau cho cùng một mục. Từ nào mô tả vấn đề giữa chúng?
Nếu bạn không muốn làm thì có được phép bỏ qua yêu cầu này không?
Cụm “into one database” cho biết dữ liệu sẽ được lưu ở bao nhiêu nơi sau thay đổi này?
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
Leo cần xuất trình thứ gì trước khi được phép vào?
Nếu tệp đã mã hóa, bạn sẽ phải làm gì khi mở nó?
Hãy nghĩ xem ngoài lý do được nêu, trận đấu còn có thể bị hủy vì lý do khác không.
Đối chiếu từng giấy tờ của Ria với cả hai yêu cầu vào cửa.
Sau khi nhận thông báo trễ hạn, biên tập viên phải làm gì tiếp?
Lần ngược từ giấy phép về khóa học rồi về thủ tục trước khóa học.
Đúng 100 có thỏa từ “exceeds” không?
Đề có khẳng định đây là cách duy nhất để dẫn đến kết quả đó không?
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
Quy tắc đảo chữ áp dụng cho từng từ RED và MAP hay cho cả cụm từ?
Nhấc riêng chữ T ra. Phần còn lại có phải đổi thứ tự không?
Che ba chữ Coa giống nhau và so ký tự tiếp theo.
Gạch dưới nguyên âm trong NOTE rồi thực hiện thao tác thay chữ trước.
Viết riêng chữ đầu của từng từ rồi mới xếp theo bảng chữ cái.
Tách nhóm khẩn ra trước khi so giờ trong từng nhóm.
Sau khi hoán đổi chữ số đầu và chữ số cuối, chữ số nào nằm ở giữa?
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
      "Khi bạn vẫy chào một người ở xa, bạn dùng bộ phận nào để thực hiện động tác đó? Hai từ trong cặp mẫu được xếp theo thứ tự nào?",
      "Bạn dùng tay để vẫy, cũng như dùng chân để đá. Vì thế “Kick : Foot” giữ đúng vai trò của hai từ.",
      "Cặp mẫu nêu động tác trước, rồi mới đến bộ phận cơ thể thực hiện động tác ấy. Đó là điểm giúp bạn phân biệt hai lựa chọn dễ nhầm.|“Rub : Back” dễ gây nhầm vì ta vẫn nói “xoa lưng”. Khi bạn xoa lưng cho bạn mình, bàn tay thực hiện động tác, còn lưng là nơi được xoa.",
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
    const [left, right] = a.split(" : ");
    const gloss = q.e.match(/Ở cặp đầu, (.*?)\. Với “.*?”, (.*?)\./);
    const relation = (l, r) => l + " " + rule + " " + r;
    const detail = [
      "Hai từ gần nghĩa có thể thay nhau trong tình huống đang xét mà vẫn giữ được ý chính. Ở ngữ cảnh khác, sắc thái của chúng có thể khác nhau.",
      "Mỗi cặp diễn tả hai phía đối lập của cùng một đặc điểm. Đặc điểm ở cặp thứ hai có thể khác cặp đầu.",
      "Thứ tự ở đây rất quan trọng. Nếu đảo hai từ, bạn sẽ nói cả vật là một bộ phận của chính chi tiết cấu tạo nên nó.",
      "Bạn có thể kiểm tra bằng câu “Mình dùng … để …”. Cả hai cặp phải điền được vào câu này theo cùng thứ tự.",
      "Từ bên phải diễn tả mức độ mạnh hơn. Thử đi từ nhẹ đến mạnh ở cả hai cặp, kể cả khi chúng nói về hai cảm giác khác nhau.",
      "Từ bên phải gọi tên cả nhóm. Bạn có thể kể thêm những ví dụ khác thuộc nhóm đó để kiểm tra xem mình đã xác định đúng chiều quan hệ chưa.",
      id === 155
        ? "Dược sĩ không nhất thiết sản xuất thuốc, cũng như nhà môi giới không tạo ra cổ phiếu. Họ giúp khách có được sản phẩm ấy."
        : "Người đứng trước có thể tạo ra thứ đứng sau. Hãy phân biệt tác phẩm với dụng cụ người ấy dùng để làm việc.",
    ][q.g];
    const quick = gloss
      ? [
          "Trong cặp “" +
            q.q +
            "”, cả hai từ đều có nghĩa là " +
            gloss[1] +
            ". Cặp “" +
            a +
            "” cũng gồm hai từ gần nghĩa, cùng chỉ ý “" +
            gloss[2] +
            "”.",
          "Hai từ trong cặp đầu mang nghĩa đối lập (" +
            gloss[1] +
            "). Cặp “" +
            a +
            "” cũng diễn tả hai ý trái ngược nhau (" +
            gloss[2] +
            ").",
          "Ở cặp đầu, " +
            gloss[1] +
            ". Cặp “" +
            a +
            "” cũng đi từ bộ phận đến tổng thể vì " +
            gloss[2] +
            ".",
          "Cặp đầu cho biết công dụng của một dụng cụ (" +
            gloss[1] +
            "). Cặp “" +
            a +
            "” giữ đúng thứ tự dụng cụ rồi đến công dụng (" +
            gloss[2] +
            ").",
          "Cặp đầu diễn tả mức độ tăng dần, từ " +
            gloss[1] +
            ". Cặp “" +
            a +
            "” cũng đi từ " +
            gloss[2] +
            ".",
          "Trong cặp đầu, " +
            gloss[1] +
            ". Cặp “" +
            a +
            "” cũng đi từ một ví dụ đến nhóm chứa nó vì " +
            gloss[2] +
            ".",
          "Ở cặp đầu, " +
            gloss[1] +
            ". Tương tự, " +
            gloss[2] +
            ". Cả hai cặp đều nêu người sáng tạo trước rồi mới đến sản phẩm.",
        ][q.g]
      : q.e;
    return lesson(
      "Với cặp “" + q.q + "”, " + tests[q.g].replace(/^./, (s) => s.toLowerCase()),
      quick,
      detail,
      compareRows(["Cặp mẫu", relation(x, y)], ["Cặp phù hợp", relation(left, right)]),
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
    const passage = q.v
      .split('<div class="passage">')
      .pop()
      .replace(/^<b>Text<\/b>/, "");
    const excerpt = stripTags(passage);
    const evidence =
      id === 173
        ? excerpt.split(". ").slice(0, 3).join(". ")
        : excerpt.length <= 330
          ? excerpt
          : stripTags(witness);
    const verdict =
      a === "True"
        ? "Đoạn văn xác nhận điều này."
        : a === "False"
          ? "Có chi tiết bác bỏ nhận định."
          : "Bài chưa đủ dữ kiện để kết luận.";
    return lesson(
      cue,
      q.e
        .replace("Nhận định diễn đạt đúng hệ quả này.", verdict)
        .replace("Nhận định trái với thông tin này.", verdict),
      readingCheck(id, bits),
      compareRows(["Bằng chứng", evidence], ["Nhận định", bits]),
    );
  }
  const cue = id < 75 ? wordPrompts[id] : readingCues[id - 75],
    check = wordInsights[id];
  if (q.t <= 2) {
    const opposite = q.t === 2;
    const replaced =
      id === 4
        ? "Everyone on the committee agreed on the decision."
        : v.replace(mark, a).replace("a insignificant", "an insignificant");
    return lesson(
      cue,
      wordMeanings[id],
      check,
      compareRows(["Câu gốc", v], [opposite ? "Nghĩa ngược lại" : "Cùng ý", replaced]),
    );
  }
  const rows =
    q.t === 3
      ? [
          ["Cặp mẫu", v.split(" :: ")[0]],
          ["Cặp cần tìm", v.split(" :: ")[1].replace("?", a)],
        ]
      : q.t === 4
        ? [["Điền từ", v.replace(/_+/, a)]]
        : q.t === 6
          ? [
              ["Đoạn văn", v],
              ["Nhận định", question.replace(/^Statement:\s*/, "")],
            ]
          : q.t === 10
            ? [
                ["Yêu cầu", v],
                ["Đề hỏi", question],
                ["Kết quả", a],
              ]
            : [
                [q.t === 5 ? "Câu gốc" : "Đề cho", v],
                [q.t === 5 ? "Cùng ý" : "Đề hỏi", q.t === 5 ? a : question],
              ];
  const explanations = {
    61: "Văn phòng đóng cửa cả ngày thứ Sáu. Vì thế “does not open” giữ đúng nghĩa, còn “closes early” vẫn cho phép mở cửa một lúc.",
    63: "Cụm “not all” cho biết có ít nhất một ứng viên chưa được phỏng vấn. Ta chưa biết chính xác có bao nhiêu người như vậy.",
    64: "Từ “through” tính cả ngày cuối của khoảng thời gian. Vậy đến hết thứ Hai, bạn vẫn dùng được ưu đãi.",
    65: "Từ “may” cho biết người được nhắc đến có quyền lựa chọn. Họ có thể làm điều đó nếu muốn.",
    71: "Muốn được thanh toán thì cần có phê duyệt. Ngay cả khi đã được duyệt, vẫn có thể còn điều kiện khác phải đáp ứng.",
    75: "Thư viện mở cửa lúc 9 giờ vào ngày thường và 10 giờ vào thứ Bảy. Như vậy ngày thường thư viện mở sớm hơn một giờ.",
    79: "Văn phòng phía Nam tuyển nhiều người hơn, nhưng ta chưa biết chênh lệch nhân sự ban đầu và số người đã nghỉ. Vì thế chưa thể xác định văn phòng nào đông hơn hiện nay.",
    88: "Cả hai chuyến tàu đều đến trễ. Nếu chưa biết mỗi chuyến trễ bao lâu thì lịch dự kiến chưa đủ để xác định chuyến nào đến trước.",
    110: "Vì báo cáo bị trễ nên biên tập viên nhận được thông báo. Theo quy định thứ hai, khi nhận thông báo họ phải ghi lại sự việc.",
    115: "Chỉ có một đội dẫn đầu. Khi đội xanh đã bị loại, khả năng duy nhất còn lại là đội đỏ.",
    121: "Tia là thực tập sinh. Quy tắc loại tất cả thực tập sinh khỏi nhóm quản lý, nên Tia không thể là quản lý.",
    128: "Mọi cây sồi trong vườn đều cao. Vì không cây cao nào trong vườn mới được trồng, ta biết điều đó cũng đúng với mọi cây sồi ở đây.",
    135: "Quy tắc chỉ đảo chữ cái bên trong từng từ. RED thành DER và MAP thành PAM, nên kết quả là DER PAM.",
    136: "Chữ T đứng đầu TRAIN sẽ chuyển xuống cuối. Bốn chữ còn lại vẫn theo thứ tự RAIN, nên kết quả là RAINT.",
    137: "Bốn từ đều bắt đầu bằng “Coa”. Chữ tiếp theo theo thứ tự bảng chữ cái là c, l, r, s nên Coarse đứng thứ ba.",
    138: "Trong NOTE, hai nguyên âm O và E được thay bằng X. Khi đảo chuỗi NXTX vừa tạo, ta được XTXN.",
    141: "Sau thao tác đầu, 583 trở thành 385. Chữ số giữa giảm một đơn vị từ 8 xuống 7, nên kết quả là 375.",
    143: "Các chữ được giữ lại từ MARKET lần lượt là M, R và E. Khi đọc ngược lại, ta được ERM.",
    149: "A đã được xử lý, còn B bị trùng. Vì thế chỉ còn yêu cầu C cần chuyển lên cấp trên.",
  };
  return lesson(cue, wordMeanings[id] || explanations[id] || q.e, check, compareRows(...rows));
}
const reasoningCues =
  `210 người là đa số trong nhóm nào? Thử so với cả số người đã trả lời lẫn toàn công ty.
Một cửa hàng lãi ít hơn trước có nhất thiết đang thua lỗ không?
Một người có được nhận nhiều giải không? Hãy tách số giải khỏi số người.
Bạn nhìn thấy sân ga trống vào một thời điểm. Bạn có nhìn thấy lúc tàu rời ga không?
Nếu số màu xanh vừa bằng nửa tổng số thì đã được gọi là đa số chưa?
Thử phát 61 lượt cho 50 cửa hàng, mỗi cửa hàng nhận một lượt trước.
Đặt mức tăng của phần đang xét cạnh mức tăng của tổng. Phần nào tăng nhanh hơn?
Doanh thu mỗi lượt bằng tổng doanh thu chia cho số lượt. Nếu tử số tăng mà mẫu số lại giảm, kết quả sẽ thay đổi thế nào?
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
Nếu công ty bớt họp, nhân viên có còn cách nào khác để liên lạc với nhau không?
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
Khách đã đặt chỗ khi nào? Thời điểm đó có trùng với lúc hệ thống ghi nhận giao dịch không?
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
      "Phòng Marketing có thể có cả nhân viên thiết kế làm toàn thời gian. Dù bạn ấy không viết SEO, cả hai thông tin đề cho vẫn đúng.|Vậy một người làm toàn thời gian vẫn có thể làm công việc khác. Chỉ cần tìm được một trường hợp như thế là bạn đã bác bỏ được kết luận ngược.",
      compareRows(
        ["Bạn", "Viết SEO · Thuộc Marketing · Toàn thời gian"],
        ["Bạn thiết kế", "Không viết SEO · Thuộc Marketing · Toàn thời gian"],
      ),
    );
  if (id === 60)
    return lesson(
      reasoningCues[0],
      "Trong 300 người trả lời có 210 người ủng hộ, tức hơn một nửa. Ta chưa biết đa số trong cả công ty nghĩ gì.",
      "Điểm còn thiếu là ý kiến của 700 người chưa trả lời. Hai trường hợp dưới đây cho thấy họ có thể thay đổi kết quả đến mức nào.|Cả hai kịch bản đều khớp với khảo sát nhưng kết luận cho toàn công ty lại trái ngược. Chỉ nhóm 300 người đã phản hồi cho ta câu trả lời chắc chắn.",
      compareRows(
        ["Nếu 700 người đều phản đối", "210 / 1.000 người ủng hộ"],
        ["Nếu 700 người đều ủng hộ", "910 / 1.000 người ủng hộ"],
      ),
    );
  if (id === 162)
    return lesson(
      "Hãy thử giả sử phần mềm có lỗi. Theo quy tắc trong đề, bạn buộc phải nhìn thấy điều gì?",
      "Theo đề, nếu phần mềm có lỗi thì nó chắc chắn bị sập. Chương trình này vẫn chạy, nên ta loại được khả năng nó có lỗi. Chỉ kết luận 1 đúng.",
      "Điểm quyết định là quy tắc trong đề nói mọi lỗi đều khiến phần mềm bị sập. Điều gì sẽ mâu thuẫn nếu ta giả sử chương trình vẫn có lỗi?|Chỉ riêng chương trình này đã đủ bác bỏ câu “Không có phần mềm nào sạch lỗi”. Khi làm dạng này, tạm gác kinh nghiệm thực tế và dùng đúng quy tắc đề cho.",
      compareRows(
        ["Giả sử có lỗi", "Phải bị sập, trái với quan sát."],
        ["Không có lỗi", "Phù hợp với việc chương trình vẫn chạy."],
      ),
    );
  if (id < 20) {
    const first = facts.find((x) => x.startsWith("Some ")) || facts[0];
    const hint = first.startsWith("Some")
      ? "Trong câu “" +
        first +
        "” có ít nhất một người thuộc nhóm được nhắc đến. Các điều kiện khác cho ta biết thêm gì về người ấy?"
      : "Quy tắc “" + first + "” áp dụng cho những ai? Trong số đó, ai cũng chịu quy tắc tiếp theo?";
    const why = /Some/i.test(a)
      ? "Từ “some” chỉ cần một trường hợp thỏa mãn. Khi đã tìm được người đáp ứng cả hai điều kiện, ta có đủ căn cứ cho kết luận này, dù chưa biết gì thêm về những người khác."
      : id === 0
        ? "Ngay cả khi công ty chưa có kiểm toán viên nào, hai quy tắc vẫn đúng. Chúng cho biết một kiểm toán viên sẽ có vai trò gì, nhưng chưa cho biết công ty có bao nhiêu kiểm toán viên."
        : a.startsWith("No ")
          ? "Bạn có thể kiểm tra bằng cách giả sử một người thuộc cả hai nhóm trong kết luận. Nếu người đó buộc phải thỏa hai điều kiện loại trừ nhau, hai nhóm không thể có thành viên chung."
          : "Quy tắc áp dụng cho cả một nhóm cũng áp dụng cho từng nhóm nhỏ nằm trong đó. Chiều ngược lại cần thêm dữ kiện vì nhóm lớn có thể còn những thành viên khác.";
    return lesson(
      hint,
      logicChecks[id],
      why,
      compareRows(...facts.map((x, i) => ["Điều " + (i + 1), x]), ["Suy ra", a]),
    );
  }
  if (id < 40) {
    const chain = q.e.match(/Chuỗi suy ra là ([^.]+)/)[1].split(" → ");
    const start = facts.at(-1);
    const subject = start.toLowerCase().split(" ").slice(0, 2).join(" ");
    const linked = facts.slice(0, -1).find((f) => f.toLowerCase().includes(subject)) || facts[0];
    return lesson(
      "Ta đã biết “" +
        start +
        "” Quy tắc liên quan là “" +
        linked +
        "” Từ đó, điều gì chắc chắn xảy ra và khả năng nào bị loại?",
      logicChecks[id],
      "Với quy tắc “nếu A thì B”, biết A xảy ra là đủ để kết luận B. Nếu B không xảy ra, ta cũng loại được A.|Bạn có thể kiểm tra từng dòng bên trên bằng cách tìm quy tắc nối nó với dữ kiện trước đó. Chỉ biết B xảy ra thì chưa đủ để kết luận A.",
      compareRows(["Đã biết", start], ...chain.map((part, i) => ["Bước " + (i + 1), part])),
    );
  }
  if (id < 60) {
    const order = q.e.match(/là ([^.]*)/)[1].split(" → ");
    const clues = v
      .split(". ")
      .slice(1)
      .map((c) => c.replace(/\.$/, ""));
    const anchor =
      clues.find((x) => x.includes("immediately")) ||
      clues.find((x) => x.includes("exactly")) ||
      clues[0];
    const trace = clues.map((clue) => {
      const names = order.filter((x) => clue.split(" ").includes(x));
      return [clue, names.map((x) => x + " ở vị trí " + (order.indexOf(x) + 1)).join(", ")];
    });
    const position = order.indexOf(a);
    return lesson(
      "Trong điều kiện “" +
        anchor +
        "”, hai vị trí phải cách nhau bao xa? Điều này giúp bạn loại được những cách xếp nào?",
      position < 0
        ? "Thứ tự duy nhất thỏa tất cả điều kiện là " +
            order.join(" → ") +
            ". Chẳng hạn, với điều kiện “" +
            anchor +
            "”, " +
            trace[clues.indexOf(anchor)][1] +
            "."
        : a + " ở vị trí thứ " + (position + 1) + " từ trái sang. Thứ tự là " + order.join(" → ") + ".",
      "Bảng dưới đây đánh số vị trí từ trái sang phải để bạn có thể đối chiếu từng điều kiện với thứ tự vừa tìm được.|" +
        (anchor.includes("immediately")
          ? "“Immediately before” yêu cầu hai vị trí liền nhau. Nếu giữa hai tên còn chỗ trống, dù thứ tự đúng thì vẫn phải xếp lại."
          : anchor.includes("exactly")
            ? "Muốn có đúng một tên ở giữa, hai số vị trí phải cách nhau 2. Hai số liên tiếp sẽ không có tên nào ở giữa."
            : "“Before” chỉ yêu cầu đứng trước. Chỉ khi đề còn yêu cầu đứng sát nhau mới cần hai số vị trí liên tiếp."),
      compareRows(["Đã xếp", order.map((x, i) => i + 1 + ". " + x).join(" · ")], ...trace),
    );
  }
  if (id < 160) {
    const clearer = {
      61: "Hai cửa hàng có lợi nhuận giảm và hai cửa hàng giữ nguyên mức lãi. Vậy không cửa hàng nào tăng lợi nhuận, dù chưa chắc có cửa hàng bị lỗ.",
      71: "Trong 70 khách gia hạn đã có 20 người nâng cấp. Vì vậy còn 70 − 20 = 50 người gia hạn mà không nâng cấp.",
      100: "Ý kiến của hai người chỉ cho biết họ nghĩ gì. Mẫu này quá nhỏ để suy ra quan điểm của cả công ty.",
      101: "Cách ăn mặc của người làm phép tính không cho biết kết quả đúng hay sai. Muốn bác bỏ kết quả, ta cần tìm lỗi trong chính phép tính.",
      102: "Lập luận coi hai lựa chọn đã nêu là tất cả khả năng, dù chưa có dữ kiện nào loại trừ một phương án khác.",
      104: "Việc này xảy ra trước việc kia chỉ cho biết thứ tự thời gian. Vẫn có thể có nguyên nhân khác dẫn đến kết quả ấy.",
      105: "Nhiều người cùng tin vào một dự báo vẫn có thể cùng dựa trên một giả định sai. Mức độ đồng thuận chưa đủ để xác nhận dự báo.",
      106: "Đề xuất ban đầu chỉ muốn giảm số cuộc họp. Phản bác việc ngừng mọi giao tiếp là phản bác một đề xuất khác hẳn.",
      107: "Khi chưa thấy bằng chứng thất bại, ta vẫn có thể chưa có đủ dữ liệu. Vì vậy chưa thể kết luận kế hoạch chắc chắn thành công.",
      123: "Đám cháy lớn thường cần nhiều lính cứu hỏa hơn và cũng gây thiệt hại lớn hơn. Quy mô đám cháy có thể giải thích vì sao hai con số cùng tăng.",
      136: "Nếu hai nhóm được giảm giá như nhau và chỉ khác phí giao hàng, ta sẽ dễ xác định tác động riêng của phí giao hàng hơn.",
      143: "Tên đường dễ đọc hơn chưa cho biết chi phí vận chuyển có giảm hay không. Vì vậy đây là lý do yếu nhất để chuyển kho.",
      145: "Một mệnh đề dùng từ “luôn luôn” phải đúng trong mọi trường hợp. Chỉ cần một ngoại lệ đáng tin cậy là đủ để bác bỏ nó.",
      157: "Phân vị 99 cho biết ngưỡng thời gian chờ mà khoảng 99% người dùng không vượt quá. Chỉ số này giúp phát hiện những lần chờ rất lâu mà số trung bình có thể che khuất.",
    };
    return lesson(
      reasoningCues[id - 60],
      clearer[id] || q.e,
      argumentChecks[id - 61],
      compareRows([v ? "Tình huống" : "Đề hỏi", v || q.q], ["Cần xét", a]),
    );
  }
  const text = blocks[0] || v,
    second = blocks[1];
  if (q.g === 0) {
    const checks = {
      161: "Thử hình dung một ứng viên gặp giám đốc tại một hội thảo nhưng chưa được mời phỏng vấn. Hai điều kiện ban đầu vẫn đúng, còn kết luận 2 thì sai.",
      163: "Chọn đúng khách hàng nằm ngoài nhóm kiểm thử. Nếu họ là người dùng thì họ bắt buộc phải kiểm thử. Điều đó trái với cách ta vừa chọn người.",
      179: "Chọn một trưởng nhóm và kiểm tra quyền xem tài liệu. Người này đã là quản lý nên cũng có quyền xem. Một quản lý có thể không phải trưởng nhóm.",
    };
    const check =
      checks[id] ||
      (text.startsWith("Either")
        ? "Câu thứ hai đã loại khả năng thuê ngoài. Trong hai cách kiểm tra chỉ còn cách tại chỗ."
        : text.startsWith("Some")
          ? "Đề xác nhận có ít nhất một nhân viên thuộc cả hai nhóm. Quyền xem tài liệu áp dụng cho tất cả người thuộc nhóm thứ hai, nên nhân viên này cũng có quyền ấy."
          : text.startsWith("Only")
            ? second.startsWith("None")
              ? "Giả sử một người trong cuộc họp có thể đổi trạng thái. Người ấy phải thuộc nhóm được cấp quyền. Câu thứ hai lại loại toàn bộ người dự họp khỏi nhóm này."
              : "Thử cho Avery đứng ngoài nhóm được cấp quyền. Khi ấy Avery sẽ không thể tải dữ liệu, trái với điều thứ hai."
            : text.startsWith("If")
              ? second.startsWith("No")
                ? "Nếu yêu cầu được duyệt thì ta phải tìm thấy biên nhận. Vì không có biên nhận, giả sử đã duyệt dẫn đến mâu thuẫn."
                : "Một đồng nghiệp khác có thể cập nhật bản tóm tắt. Ta vẫn thấy bản mới mà chưa biết ai đã rà soát. Muốn khẳng định người thực hiện phải có thêm bằng chứng."
              : second.startsWith("No ")
                ? "Giả sử một người thuộc cả nhóm đầu lẫn nhóm bị loại ở điều 2. Điều 1 đưa họ vào nhóm thứ hai, nơi điều 2 cấm chính sự kết hợp ấy."
                : "Người này có làm ca tối. Nếu họ thuộc nhóm được nhắc ở đầu quy tắc, họ phải được nhận phụ cấp. Thực tế họ không nhận phụ cấp.");
    const cue = text.startsWith("Either")
      ? "Trong hai khả năng ở câu “" + text + "”, câu sau loại trừ khả năng nào?"
      : text.startsWith("If")
        ? "Trong câu “" + text + "”, điều gì phải xảy ra trước? Câu sau cho biết điều gì về kết quả?"
        : "Đọc “" + second + "” rồi quay lại câu đầu. Ai trong câu này phải tuân theo quy tắc ấy?";
    return lesson(
      cue,
      q.e,
      check,
      compareRows(...blocks.map((x, i) => [i < 2 ? "Điều " + (i + 1) : "Kết luận " + (i - 1), x]), [
        "Suy ra",
        a,
      ]),
    );
  }
  if (q.g === 1) {
    const note = a.includes("contradicts")
      ? "Giả sử câu đầu đúng. Câu sau có cho phép một ngoại lệ mà câu đầu đã cấm không? Nếu có, hai câu mâu thuẫn."
      : a.includes("irrelevant")
        ? "Thử đổi chi tiết ở câu 2 thành điều ngược lại. Nếu việc đó không giúp kiểm tra câu 1 thì hai câu chỉ tình cờ nói về cùng người hoặc chủ đề."
        : a.includes("supports")
          ? "Câu thứ hai cung cấp kết quả thử nghiệm mà câu đầu chưa nêu. Đây là dữ liệu mới để kiểm tra nhận định, nên câu sau củng cố câu đầu."
          : "Dù đọc riêng câu nào, bạn vẫn nhận được cùng một thông tin. Không có thêm phép đo hay quan sát mới.";
    return lesson(
      "Ở câu “" +
        text +
        "”, người viết muốn khẳng định điều gì? Câu 2 có làm bạn tin điều ấy hơn, bác bỏ nó hay chỉ đổi cách nói?",
      q.e,
      note,
      compareRows(["Câu 1", text], ["Câu 2", second], ["Quan hệ", a]),
    );
  }
  if (q.g === 3) {
    const valid = a.includes(" correctly"),
      expected = a.includes(" is expected");
    const time = text.match(/\d+:\d+/)?.[0],
      limit = text.match(/\b\d+\b/)?.[0];
    const cue = time
      ? "Đánh dấu hạn " +
        time +
        ". Đúng phút đó có bị coi là trễ không? Sau khi xét giờ nộp, hãy kiểm tra riêng việc cảnh báo."
      : limit
        ? "Hãy so giới hạn " +
          limit +
          " với tình huống “" +
          second.split(". ")[0] +
          "”. Khi nào hệ thống phải phát cảnh báo?"
        : "Đọc “" +
          text.split(". ")[0] +
          "”. Hãy che kết quả và dự đoán chuyện gì phải xảy ra sau hành động trong ví dụ.";
    const act = valid ? "Tuân thủ" : "Vi phạm",
      out = expected ? "Đúng dự kiến" : "Trái dự kiến";
    return lesson(
      cue,
      q.e,
      "Câu hỏi này có hai ý riêng. Hành động có tuân thủ quy định không? Sau hành động ấy, hệ thống có phản ứng đúng như quy định dự báo không?|" +
        (valid
          ? expected
            ? "Ở đây người thực hiện đã làm đúng và kết quả cũng khớp quy định."
            : "Việc xử lý khác dự kiến không biến hành động đúng ban đầu thành vi phạm."
          : expected
            ? "Một vi phạm vẫn có thể dẫn đến đúng hậu quả mà quy định dự báo. Vì thế hãy chọn “incorrectly” cùng với “expected”."
            : "Người thực hiện đã vi phạm. Hậu quả lẽ ra phải xảy ra lại không khớp với những gì đề kể."),
      compareRows(["Quy định", text], ["Thực tế", second], ["Hành động", act], ["Kết quả", out]),
    );
  }
  const dependencies = {
    184: "Nếu khách quen không quan tâm đến phần thưởng, dù có ứng dụng họ cũng chẳng có thêm lý do quay lại quán.",
    201: "Nếu khách qua đường không nhìn thấy tủ trưng bày, việc thay đổi tủ khó khiến họ bước vào mua sách.",
    218: "Tin nhắc có thể đã được gửi nhưng không đến được người bệnh. Khi đó họ không có thêm thông tin để nhớ lịch khám.",
    235: "Khách có thể thích buổi học miễn phí nhưng không đăng ký được lớp trả phí. Số lượt học thử khi ấy chưa chuyển thành doanh số.",
    248: "Nếu người có thể mua vé không xem được đoạn giới thiệu, nội dung hấp dẫn đến đâu cũng không ảnh hưởng quyết định của họ.",
    266: "Nếu mọi hội viên vẫn tập trong khung giờ cũ, thời gian mở thêm chưa tạo ra lý do mới để họ gia hạn.",
    280: "Nếu khách không truy cập được phần thuyết minh, chất lượng bài thuyết minh chưa thể cải thiện trải nghiệm của họ.",
    299: "Nếu gợi ý nằm ở chỗ người mua không nhìn thấy, họ không thể dựa vào gợi ý ấy để quyết định mua hàng.",
    314: "Nếu khách chưa biết có xe đưa đón, dịch vụ ấy khó ảnh hưởng tới quyết định đặt phòng.",
  };
  const contrasts = {
    168: "Hãy tưởng tượng chỉ một công ty làm việc đó nhưng chẳng thu được gì. Việc hiếm gặp tự nó chưa mang lại lợi thế.",
    169: "Nếu không gửi email mà tháng Một vẫn luôn bán tốt hơn tháng Ba, phần chênh lệch có thể xuất hiện ngay cả khi bỏ chiến dịch.",
    170: "Thử đếm riêng học viên mới chọn khóa cũ. Nếu phần lớn người mới nằm ở đó, việc thêm khóa chưa giải thích được vì sao họ đến.",
    171: "Một thành phố có rất nhiều người mua nhưng cũng có đủ cửa hàng đáp ứng họ. Hãy hỏi còn bao nhiêu khách chưa được phục vụ.",
  };
  const survey = text.includes("95%"),
    pilot = a.includes("randomized");
  const check =
    dependencies[id] ||
    contrasts[id] ||
    (survey
      ? "Giả sử chỉ những người đang vận động cho tính năng này nhận được thư. Khi 95 trong 100 người ấy tán thành, ta vẫn chưa biết ý kiến của các khách hàng khác."
      : pilot
        ? "Hãy so hai nhóm được chọn ngẫu nhiên. Nếu nhóm được dùng tính năng tăng đúng chỉ số cần đo trong thời gian dài, ta có cơ sở tin vào dự đoán hơn."
        : "Giả sử không triển khai tính năng mới nhưng thay đổi trong đáp án vẫn xảy ra. Nếu kết quả vẫn có thể tăng, ta chưa thể quy toàn bộ mức tăng cho tính năng.");
  return lesson(
    "Đọc lại “" +
      text.split(". ")[0] +
      "”. " +
      (dependencies[id]
        ? "Khách hàng phải làm được gì để thay đổi này có tác dụng?"
        : survey
          ? "Ai thực sự nhận được khảo sát?"
          : pilot
            ? "Bằng chứng nào đo đúng kết quả được dự báo?"
            : "Còn điều gì có thể giải thích cùng kết quả?"),
    dependencies[id] ? check : q.e,
    dependencies[id]
      ? "Chỉ cần giả định này mất đi, cách tạo ra kết quả mà đề nêu đã thiếu một bước. Ngay cả khi điều kiện này có thật, ta vẫn cần số liệu để biết kết quả có tăng hay không."
      : check,
    compareRows(["Lập luận", text], ["Điều cần xét", a]),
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
    "Đội thứ hai chỉ kiểm tra những món chưa được đội đầu xem qua. Vì họ kiểm tra 40% số này, phần còn lại sau hai lượt bằng số món ban đầu × tỉ lệ còn sau lượt đầu × 60%.",
  ],
  [
    "How much must",
    "Viết điểm cuối của mỗi đội ba lần. Tổng điểm mới của hai đội cách nhau bao nhiêu?",
    "Mỗi điểm tăng ở bài cuối được cộng ba lần. Muốn san bằng khoảng cách giữa hai tổng, đội A chỉ phải tăng một phần ba khoảng cách đó.",
  ],
  [
    "A driver",
    "Tính thời gian đi từng chặng @ km. Đồng hồ có dừng khi tài xế nghỉ không?",
    "Vận tốc trung bình cho cả chuyến bằng tổng quãng đường chia cho thời gian từ lúc khởi hành đến lúc tới nơi. Nửa giờ nghỉ vẫn tính vào thời gian đó.",
  ],
  [
    "An event",
    "Từ giá một vé, thử trừ phí nền tảng và chi phí cho một khách. Phần còn lại phải bù cho những khoản nào?",
    "Mỗi vé bán thêm chỉ đóng góp phần tiền còn lại sau chi phí riêng của vé. Phải bù xong chi phí cố định rồi mới có lãi. Nếu thiếu dù chỉ một đô, bạn vẫn cần bán thêm một vé nguyên.",
  ],
  [
    "Two scanners",
    "Máy nhanh cần @ phút cho cả lô. Trong thời gian chạy chung, từng máy đã xử lý được phần nào?",
    "Khi hai máy cùng chạy, số tài liệu đã quét bằng tổng phần việc của cả hai máy. Từ lúc máy chậm dừng, thời gian còn lại chỉ phụ thuộc vào số tài liệu chưa quét và tốc độ của máy nhanh.",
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
    "Đề chỉ hỏi sản phẩm đạt chuẩn của B và C. Ở mỗi cơ sở, số đạt chuẩn bằng tổng sản lượng trừ số bị loại. Dữ liệu của A sẽ không ảnh hưởng đến tổng này.",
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
    "Giá cuối đã trải qua hai lần điều chỉnh. Muốn tìm lại giá ban đầu, ta lần lượt đảo hai phép tính, bắt đầu từ lần giảm gần nhất.|Giá gốc = Giá cuối ÷ (100% − Tỉ lệ giảm) ÷ (100% + Tỉ lệ tăng).",
  ],
  [
    "A pump",
    "Trong một phút máy bơm đưa vào bao nhiêu phần của bể nếu mất @ phút để bơm đầy? Cống lấy đi bao nhiêu?",
    "Bể đã đầy một nửa, nên ta chỉ cần tính thời gian cho nửa bể còn lại. Lượng nước thực tăng mỗi phút bằng lượng bơm vào trừ lượng thoát ra.",
  ],
  [
    "A quality",
    "Ở cơ sở C, 2% tổng sản lượng tương ứng với bao nhiêu sản phẩm?",
    "Mỗi lần sửa thành công, bạn chuyển một món từ nhóm lỗi sang nhóm đạt. Tổng sản lượng giữ nguyên. Chỉ cần sửa số lỗi vượt ngưỡng cho phép.",
  ],
  [
    "Which pair of",
    "Đánh dấu cách một số bắt đầu từ @, rồi đọc những vị trí còn lại. Hai ô trống cùng nằm trên dãy nào?",
    "Cả hai ô trống đều ở vị trí chẵn. Dãy ở vị trí lẻ tăng bằng phép cộng, còn các số ở vị trí chẵn gấp đôi sau mỗi lượt. Vì vậy ta chỉ cần tiếp tục nhân đôi để điền hai ô này.",
  ],
  [
    "Which value",
    "Nếu chỉ đọc các số ở vị trí lẻ, bắt đầu từ @, bạn thấy chúng tăng thế nào? Các vị trí chẵn có theo cùng quy luật đó không?",
    "Tách hai dãy ra giúp bỏ qua khoảng nhảy lớn giữa hai số đứng sát nhau. Sau khi điền, hãy kiểm tra cả bước từ số vừa điền sang số đã biết phía sau.",
  ],
  [
    "A $",
    "Từ giá @, cửa hàng giảm trước rồi mới thu phí. Phí 10% tính trên hóa đơn ở bước nào?",
    "Khi tính phí dịch vụ, cửa hàng lấy giá đã giảm làm mốc. Tổng phải trả bằng giá niêm yết nhân với tỉ lệ giá còn lại rồi nhân với 110%.",
  ],
  [
    "The last assessment",
    "Thử chép thêm cột Last một lần. Khi đó mỗi đội có bao nhiêu cột điểm cùng trọng số?",
    "Bài cuối có sức nặng gấp đôi, tương đương việc nó xuất hiện hai lần. Mỗi đội có bốn phần điểm. Chia tổng cho bốn rồi so hai đội có kết quả xa nhau nhất.",
  ],
  [
    "The chart shows new",
    "Ghép tháng 1 với tháng 2, rồi tháng 3 với tháng 4. Hai cặp này chênh nhau bao nhiêu?",
    "Đề so tổng số người mới của hai giai đoạn dài bằng nhau. Vì vậy ta cộng số người trong từng cặp tháng trước khi tìm chênh lệch.",
  ],
  [
    "The chart shows monthly expenses",
    "Muốn đạt trung bình @ trong năm tháng, cả năm tháng được chi tổng cộng bao nhiêu?",
    "Để đạt mức trung bình yêu cầu, tổng chi trong năm tháng phải bằng mức đó nhân với 5. Sau khi trừ chi phí bốn tháng đầu, ta biết tháng cuối còn được chi bao nhiêu.",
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
      "Mốc đậu là 50% tổng điểm. Vì 100 điểm vẫn còn thiếu 20 điểm nên mốc giữa thang điểm phải là 120.|Nếu tổng điểm chỉ là 200 thì 100 điểm đã đủ đậu, trái với dữ kiện còn thiếu 20 điểm.",
      '<div class="halfMarks"><span>120 điểm đầu</span><span>120 điểm còn lại</span></div><div class="marksScale"><span>0</span><span>Đậu · 50%</span><span>240</span></div>',
    );
  if (id === 201)
    return lesson(
      numberPrompts[id],
      "Sau lượt đầu còn 9/10 số bánh. Alex làm một phần tư số còn lại nên vẫn còn ba phần tư của 9/10, tức 27/40.",
      "Với 40 chiếc bánh, lượt đầu hoàn thành 4 chiếc. Alex chỉ cần tính một phần tư của 36 chiếc còn lại.|Vậy vẫn còn 27 trong số 40 chiếc ban đầu, đúng bằng phân số vừa tìm được.",
      compareRows(
        ["Ban đầu", "40 chiếc"],
        ["Sau lượt đầu", "40 − 4 = 36 chiếc"],
        ["Alex làm", "36 ÷ 4 = 9 chiếc"],
        ["Chưa làm", "36 − 9 = 27 chiếc"],
      ),
    );
  let hint = numberStarts[id] || numberPrompts[id] || q.h;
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
          "Nếu dãy thứ nhất bắt đầu từ " +
          vals[0] +
          " và dãy thứ hai bắt đầu từ " +
          vals[1] +
          ", hai ô trống thuộc dãy nào?";
    }
  }

  const custom = {
    202: "Nếu có 36 việc, 75% là 27 việc. Tách 27 việc thành 9 nhóm, mỗi nhóm 3 việc. Bảy nhóm là 21 việc, nhiều hơn nửa nhưng ít hơn ba phần tư của 36.",
    203: "Từ 5 đến 12, nhân đôi được 10 rồi thêm 2. Từ 12 đến 26, nhân đôi được 24 rồi cũng thêm 2. Cứ dùng kết quả vừa tìm làm số bắt đầu của bước sau.",
    204: "Thử xếp các khối lập phương có mỗi cạnh dài 2, 3, 4, 5, 6 và 7 viên. Khối cuối phải có 7 × 7 × 7 = 343 viên. Con số 243 không khớp.",
    205: "Số sau ô trống cũng giúp ta kiểm tra đáp án. Từ 10 xuống 2 là chia cho 5. Bước ngay trước đó chia cho 4 nên số cần tìm bằng 10 × 4 = 40.",
    206: "Với mỗi cổ phiếu, bạn thu về 12 đô nhưng đã bỏ ra 5 đô để mua. Phần thực sự tăng trong ví chỉ là 7 đô. Lặp lại với 100 cổ phiếu.",
    207: "Điểm cần so sánh là tổng điểm của từng học sinh. Nhiều bạn có thể cùng đứng cuối nhưng khi tính chênh lệch ta chỉ dùng mức điểm thấp nhất một lần.",
    208: "Một người nộp nhiều tiền hơn có thể vẫn chịu thuế suất thấp hơn nếu lương cao hơn nhiều. Chia thuế cho lương của chính người đó trong đúng năm đang xét.",
    209: "Doanh số mới gồm toàn bộ doanh số cũ và 20% tăng thêm. Vì vậy, ta có thể tính trực tiếp bằng cách lấy doanh số cũ nhân với 120%.",
    210: "Thử kiểm tra nhóm 40–44. Hai lần 33% là 66%, nhỏ hơn 67% nên nhóm này được tính. Nếu nữ chỉ vừa bằng hai lần nam thì chữ “more” sẽ loại nhóm ấy.",
    211: "Cổ tức trên biểu đồ được tính cho một cổ phiếu. Khoản thực nhận bằng số cổ phiếu Y đang giữ nhân với cổ tức của Y trong đúng năm được hỏi.",
    212: "Theo giả thiết tỉ lệ trong đề, khi lợi nhuận chỉ bằng 40% mức mốc thì phần cổ tức tương ứng cũng bằng 40% mức mốc. Chọn năm có số liệu dễ chia để hạn chế sai số.",
    214: "Nếu một người làm một giờ thì đó là một giờ công. Mười người cùng làm mười giờ tạo ra 100 giờ công mỗi ngày. So với 250 giờ công cần có, ta cần hai ngày rưỡi.",
    217: "Mỗi nhóm tuổi có đúng một phiếu, bất kể nhóm ấy đông hay ít người. Nam và nữ cộng lại bằng 100%, nên chỉ cần kiểm tra nhóm nào nam vượt 50%.",
    219: "Nhân đôi 25 cho 50, cao hơn số kế tiếp một đơn vị. Nhân đôi 49 cho 98, cũng cao hơn một đơn vị. Thử đúng thao tác ấy với 97.",
  };

  let explain = custom[id] || how || mathInsights[id];
  let concise = quick;
  if (id < 200) {
    const lead = {
      3: "Mức trung bình mỗi quý bằng tổng sản lượng năm chia cho bốn.",
      6: "Phần ngân sách còn lại chiếm",
      7: "Doanh thu quý này bằng tổng tiền thu của hai nhóm khách.",
      11: "Bên nhận nhiều được 5 trong tổng số 3 + 5 = 8 phần, nên số tiền là",
      12: "Trong số vé bán trực tuyến, chỉ 3/4 được giữ lại. Số vé này là",
      15: "Chênh lệch giữa hai tỉ lệ là",
      17: "Lượng nước thêm chiếm phần dung tích bằng",
      31: "Khi so biên lợi nhuận của từng chi nhánh, ta thấy",
      40: "Bốn máy chạy ba giờ tương đương 12 giờ máy. Năng suất là",
      44: "Khi cả hai cùng hoạt động, lượng nước vào bể là",
      47: "Xe đi trong 25/60 giờ nên quãng đường là",
      50: "Khi làm tròn hai thừa số, ta được",
      51: "Vì 398 = 400 − 2, ta có 17,5% × 398 =",
      53: "Với hai số tròn gần nhất, ta có",
      54: "Theo thứ tự từ trái sang phải, ta được",
      55: "Khi đổi sang phần trăm, ta có",
      56: "Sau khi đổi hỗn số và quy đồng, ta được",
      57: "Vì 21 = 20 + 1 nên ta có thể tính",
      58: "Khi đổi từ triệu sang nghìn USD, ta được",
      60: "Hai lớp có tổng cộng 20 + 30 = 50 học sinh. Điểm trung bình chung là",
      62: "Sau khi bỏ số 48, trung bình của bốn số còn lại là",
      66: "Chênh lệch giữa nhiệt độ cao nhất và thấp nhất là",
      67: "Để đạt mức trung bình mới, ngày thứ năm cửa hàng cần bán được",
      73: "Hoa hồng chỉ tính trên doanh số vượt ngưỡng nên số tiền nhận được là",
      83: "Lương mới bằng 115% lương cũ, nên lương cũ là",
      86: "Mức mới bằng 125% mức ban đầu, nên giá trị ban đầu là",
      89: "Khoản cộng thêm là",
      98: "Theo tỉ lệ bản đồ, khoảng cách thực tế là",
      107: "Cứ năm vé tạo thành một nhóm, nên ta có",
      109: "Năng suất tính theo một lít là",
      125: "Khi quy đổi riêng bảng Anh và euro sang USD, ta được tổng cộng",
      136: "Hai nửa năm áp dụng hai mức giá khác nhau nên doanh thu cả năm là",
      142: "Vì nhân với 0,25 tương đương với chia cho 4 nên số hạng đầu bằng",
      143: "Nếu làm tròn 298 thành 300 và 19,8 thành 20, ta được",
      144: "Vì 3,5 lít bằng 3.500 ml nên số phần 125 ml là",
      145: "Rút gọn cả hai số cho 100, ta có",
      149: "Trước khi nhân với 0,6, giá trị là",
      150: "Số mới bằng tổng của chín số trừ tổng tám số ban đầu, tức là",
      151: "Sau khi trừ hai nhóm đã biết khỏi tổng chung, giá trị còn thiếu là",
      153: "Tổng chi phí chia cho số sản phẩm cho ta mức giá bình quân là",
      157: "Trung bình của ba giá trị là",
      162: "Thời gian di chuyển là",
      163: "Tám phút bằng 480 giây nên băng chuyền chuyển được",
      170: "Sau khi tăng giá rồi giảm giá, món hàng được bán với giá",
      172: "Mỗi sản phẩm có giá",
      175: "Tiền lãi trong chín tháng là",
      176: "Trước khi trừ phí, số tiền quy đổi là",
      177: "Sau khi trừ tiền quảng cáo, khoản đóng góp ròng là",
      178: "Tổng chi phí gồm tiền thuê và chi phí sản xuất, tức là",
      180: "Sau khi loại hàng lỗi, số món đạt chuẩn là",
      192: "Tổng sản lượng trước khi kiểm tra là",
      197: "Sau khi trừ hao hụt, lượng cà phê pha được là",
    };
    if (lead[id]) concise = lead[id] + " " + quick;
    const worked = {
      71:
        "Vì lãi chiếm 20% giá bán, chi phí sản xuất chiếm 80% còn lại. Giá bán cần đặt là " +
        n[0] +
        " ÷ 80% = " +
        ans +
        ".",
      97: "Ta có thể viết 0,625 thành 625/1.000. Khi chia cả tử và mẫu cho 125, ta được 5/8.",
      106: "Nếu B nhận một phần thì A nhận nửa phần và C nhận một phần rưỡi. Tổng cộng có ba phần, nên C nhận 780 ÷ 3 × 1,5 = 390 USD.",
      121: "Blue xử lý được 90% số vụ được giao, cao hơn Gold với 85% và Red với 80%.",
      161: "Mỗi ngày hai người làm được 1/12 + 1/18 = 5/36 công việc. Sau ba ngày còn 7/12 công việc, nên B cần thêm 18 × 7/12 = 10,5 ngày.",
      187: "Hai xe có giá vốn lần lượt là 240 ÷ 1,2 = 200 USD và 240 ÷ 0,8 = 300 USD. Cửa hàng thu 480 USD trên tổng vốn 500 USD nên lỗ 20 ÷ 500 = 4%.",
      190: "Sau khi trả phí vận chuyển, cửa hàng còn 2.400 × 75% = 1.800 USD, đủ mua 40 gói. Mỗi gói có 16 món nên tổng cộng có 40 × 16 = 640 món.",
      199: "Để tăng từ 70% lên 95%, bể cần thêm 25% × 600 = 150 lít. Mỗi phút bể thực tăng 24 − 9 = 15 lít, nên cần 150 ÷ 15 = 10 phút.",
    };
    if (worked[id]) concise = worked[id];
    if (id === 10) {
      const amount = n[1].slice(1);
      concise = `Sau khi giảm 20%, bạn chỉ trả 100% − 20% = 80% giá gốc. Vậy giá gốc của chiếc bàn là $${amount} ÷ 80% = ${ans}.`;
      explain += `|Bạn có thể kiểm tra lại bằng cách tính giá sau giảm. ${ans} × 80% = $${amount}, đúng với giá đề bài cho.`;
    }
    if (id === 85)
      concise =
        "Để biết 96 chiếm bao nhiêu phần trăm của 640, ta lấy 96 chia cho 640 rồi nhân với 100. Ta được 96 ÷ 640 × 100 = 15%.";
    if (id === 37)
      concise = "East có tốc độ tăng cao nhất với 30%, so với 20% của North và 25% của West.";
    if (id === 29)
      concise =
        "Lượng trừ đi ở mỗi bước tăng thêm 0,25. Sau khi trừ 1, bước tiếp theo là 2,5 − 1,25 = 1,25.";
    if (id === 87)
      concise =
        "Gọi số nhân viên ban đầu là x. Vì số nhân viên chính thức vẫn như cũ, ta có 40% × x = 50% × (x − 12). Rút gọn được 0,1 × x = 6, nên ban đầu có 60 người.";
    if (id === 82)
      concise =
        "Tỉ lệ lỗi từ 5% xuống 3%, tức giảm 2 điểm phần trăm. So với mức 5% ban đầu, mức giảm là 2 ÷ 5 × 100 = 40%.";
    if (id === 93)
      concise =
        "Có 6% số kiện đến muộn. Trong số đó, 25% bị hỏng nên tỉ lệ kiện vừa muộn vừa hỏng là 6% × 25% = 1,5%.";
    if (id === 120)
      concise =
        "Trong tháng 5, North bán 170 sản phẩm và South bán 220 sản phẩm. Cả hai nơi bán được 170 + 220 = 390 sản phẩm.";
    if (id === 90)
      concise =
        "Quỹ lương tăng 14% trong khi số nhân viên giảm 5%. Mức lương bình quân mới bằng 1,14 ÷ 0,95 = 1,20 lần mức cũ, tức tăng 20%.";
  }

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
  const nums = n.map((x) => Number(x.replace("$", ""))),
    cols = vals.map(Number);
  if (id === 214)
    model = compareRows(
      ["30 sản phẩm", "15 × 5 × 10 = 750 giờ công"],
      ["10 sản phẩm", "750 ÷ 3 = 250 giờ công"],
      ["Nhóm mới", "10 × 10 = 100 giờ công mỗi ngày"],
    );
  if (how) {
    if (q.q.startsWith("The ratio")) {
      const u = nums[3];
      const before = 8 * u;
      return lesson(
        "Số người lớn tăng " +
          nums[2] +
          ", còn số trẻ em giảm " +
          u +
          ". Nếu ban đầu một phần có x người thì sau thay đổi, mỗi nhóm có bao nhiêu người?",
        "Ban đầu có 3x người lớn và 5x trẻ em. Khi " +
          nums[2] +
          " người lớn vào và " +
          u +
          " trẻ em ra, tỉ lệ mới là (3x + " +
          nums[2] +
          ") ÷ (5x − " +
          u +
          ") = 5/4. Giải ra x = " +
          u +
          ", nên ban đầu có 8 × " +
          u +
          " = " +
          before +
          " người.",
        "Vì ban đầu tỉ lệ là 3 : 5, ta dùng x để chỉ số người trong một phần. Nhân chéo tỉ lệ mới, ta được 12x + " +
          4 * nums[2] +
          " = 25x − " +
          5 * u +
          ". Vậy 13x = " +
          (4 * nums[2] + 5 * u) +
          ".|Sau khi thay đổi, ta có " +
          5 * u +
          " người lớn và " +
          4 * u +
          " trẻ em, đúng tỉ lệ 5 : 4.",
        model,
      );
    }
    if (q.q.startsWith("Which value"))
      concise =
        "Ở các vị trí chẵn, ta có " +
        cols[1] +
        ", " +
        cols[3] +
        ", ? và " +
        cols.at(-1) +
        ". Mỗi bước tăng 2 nên số cần điền là " +
        cols[3] +
        " + 2 = " +
        ans +
        ".";
    if (q.q.startsWith("After "))
      concise =
        "Sau lượt đầu, " +
        (100 - nums[0]) +
        "% số hàng vẫn chưa được kiểm tra. Đội thứ hai kiểm tra 40% số đó, nên số món còn lại là " +
        nums[2] +
        " × " +
        (100 - nums[0]) +
        "% × 60% = " +
        ans +
        ".";
    if (q.q.startsWith("A price"))
      concise =
        "Sau khi giảm " +
        nums[1] +
        "%, giá còn " +
        (100 - nums[1]) +
        "% mức vừa tăng. Vì vậy, giá gốc là " +
        n[2] +
        " ÷ " +
        (100 - nums[1]) +
        "% ÷ 125% = " +
        ans +
        ".";
    if (q.q.startsWith("A $"))
      concise =
        "Phí dịch vụ 10% được tính sau khi giảm " +
        nums[1] +
        "%. Vậy số tiền cần trả là " +
        n[0] +
        " × " +
        (100 - nums[1]) +
        "% × 110% = " +
        ans +
        ".";
    if (q.q.startsWith("A crew"))
      concise =
        "Khi năng suất tăng 25%, mỗi người đóng được 5 hộp mỗi giờ. Với " +
        nums[4] +
        " người, thời gian cần để đóng " +
        nums[5] +
        " hộp là " +
        nums[5] +
        " ÷ (" +
        nums[4] +
        " × 5) = " +
        parseFloat(ans) +
        " giờ.";
    if (q.q.startsWith("East refunds"))
      concise =
        "Sau khi trừ các đơn hoàn tiền, East còn " +
        (cols[0] - cols[1]) +
        " đơn đem lại doanh thu. Chi phí chiếm 75%, nên lãi bằng " +
        (cols[0] - cols[1]) +
        " × $" +
        cols[2] +
        " × 25% = $" +
        ans +
        ".";
    if (q.q.startsWith("An investor"))
      concise =
        "Mỗi cổ phiếu bán cao hơn giá mua " +
        (nums[2] - nums[1]) +
        " đô. " +
        quick +
        " Trừ cả hai khoản phí còn lãi " +
        ans +
        ".";
    if (q.q.startsWith("The last assessment")) {
      const results = [0, 3, 6].map((i) => (cols[i] + cols[i + 1] + 2 * cols[i + 2]) / 4);
      concise =
        "Bài cuối có trọng số gấp đôi, nên tổng trọng số của mỗi đội là 4. Điểm trung bình cao nhất trừ thấp nhất là " +
        Math.max(...results) +
        " − " +
        Math.min(...results) +
        " = " +
        ans +
        ".";
    }
    if (q.q.startsWith("How much must"))
      concise =
        quick
          .replace(
            "So sánh tổng có trọng số trước khi chia. B hơn A đúng",
            "Khi tính theo trọng số, đội B hơn đội A",
          )
          .replace(/\.$/, "") +
        " = " +
        ans +
        " điểm.";
    if (q.q.startsWith("A driver"))
      concise =
        "Chặng đầu mất 3 giờ, chặng sau 1 giờ. Xe nghỉ thêm nửa giờ nên cả chuyến mất 4,5 giờ. Vận tốc trung bình là " +
        (nums[0] + nums[2]) +
        " ÷ 4,5 = " +
        ans +
        " km/h.";
    if (q.q.startsWith("If all returns")) concise = quick.replace(/\.$/, "") + " = " + ans + ".";
    if (q.q.startsWith("Which number is incorrect")) {
      const correction = cols[0] + 36;
      concise =
        "Mỗi bước cộng thêm một đơn vị so với bước trước. Sau " +
        cols[7] +
        " phải cộng 8, được " +
        correction +
        ". Vậy số sai là " +
        ans +
        ".";
      model = compareRows(
        ["Dãy đã cho", d],
        ["Sửa vị trí 9", cols[7] + " + 8 = " + correction],
        ["Kiểm tra tiếp", correction + " + 9 = " + cols[9]],
      );
    }
    if (q.q.startsWith("Which pair of") || q.q.startsWith("Which value")) {
      const series = d.split(/\s*·\s*/);
      model = compareRows(
        ["Vị trí lẻ", series.filter((_, j) => j % 2 === 0).join(" → ")],
        ["Vị trí chẵn", series.filter((_, j) => j % 2).join(" → ")],
        ["Điền vào dãy chẵn", ans],
      );
    }
  }
  if (id === 164)
    concise =
      "Giả sử mỗi chặng dài 120 km. Chặng chậm mất 3 giờ, chặng nhanh mất 2 giờ. Cả 240 km mất 5 giờ, nên tốc độ trung bình là 240 ÷ 5 = 48 km/h.";
  if (id === 126)
    concise =
      "Tháng Ba lệch 35 đơn vị giữa dự báo và thực tế, lớn hơn ba tháng còn lại dù số thực tế thấp hơn dự báo.";
  return lesson(hint, concise, explain, model);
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
  174: "Việc duyệt và gửi nội dung có thuộc quyền của cùng một người không?",
  175: "Xét riêng hai việc. Nhân viên được mang thức ăn vào xưởng không? Khi vi phạm, người đó sẽ được chuyển đi đâu?",
};
