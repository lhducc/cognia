const wordMeanings = [
  "Hội đồng vẫn định tổ chức bỏ phiếu, chỉ dời sang thời điểm muộn hơn. Đó là nghĩa chung của “postpone” và “delay”.",
  "Công ty muốn nhân viên hiện tại tiếp tục ở lại. Trong câu này, cả “retain” và “keep” đều có nghĩa là giữ lại.",
  "Yêu cầu “concise” là viết ngắn gọn, đủ ý. Từ gần nghĩa nhất là “brief”, còn “precise” nhấn mạnh độ chính xác.",
  "Nhóm cần một nhà cung cấp mà họ có thể tin cậy. Cả “reliable” và “dependable” đều diễn tả phẩm chất này.",
  "Một quyết định “unanimous” có sự đồng ý của tất cả thành viên. Cụm “agreed by everyone” giữ nguyên ý đó.",
  "Các biện pháp mới giúp giảm bớt rủi ro, dù rủi ro vẫn có thể còn. Vì thế “reduce” gần nghĩa với “mitigate”.",
  "Ước tính này vẫn có thể được điều chỉnh. Cả “tentative” và “provisional” đều cho biết con số mới chỉ là tạm tính.",
  "Trước khi công bố, người viết cần kiểm tra xem các số liệu có đúng hay không. Đó là lý do “check” có thể thay cho “verify”.",
  "Hợp đồng thuê sẽ hết hiệu lực vào tháng Sáu. Ở đây “expire” và “end” cùng chỉ thời điểm hợp đồng kết thúc.",
  "Hai báo cáo có một chi tiết không khớp nhau. Cả “discrepancy” và “mismatch” đều diễn tả sự khác biệt ấy.",
  "Quy trình mới là yêu cầu bắt buộc. Từ “required” giữ đúng mức độ bắt buộc của “mandatory”.",
  "Cụm “into one database” cho thấy hai phòng ban sẽ gộp hồ sơ vào cùng một nơi. Vì vậy “combine” phù hợp với nghĩa của “consolidate”.",
  "Giám đốc còn ngần ngại khi ký. Từ “hesitant” diễn tả đúng sự do dự trong “reluctant”.",
  "Ảnh hưởng của thay đổi này nhỏ đến mức có thể bỏ qua. Đó là nghĩa của cả “negligible” và “insignificant”.",
  "Chính sách nhằm hạn chế các chuyến đi không cần thiết. Ở đây “curb” có thể thay bằng “limit”.",
  "Nhu cầu “stable” là nhu cầu ổn định. Nếu nhu cầu biến động mạnh, ta dùng từ mang nghĩa ngược lại là “volatile”.",
  "Ưu đãi “temporary” chỉ có trong thời gian ngắn. Từ “permanent” diễn tả điều ngược lại, tức có hiệu lực lâu dài.",
  "Một tuyến đường “efficient” giúp sử dụng tốt các nguồn lực. Nếu tuyến đường gây lãng phí, từ phù hợp là “wasteful”.",
  "Với cuộc họp “optional”, bạn được quyền chọn có tham dự hay không. “Compulsory” đảo nghĩa đó thành bắt buộc tham dự.",
  "Báo cáo nói doanh số giảm. Khi doanh số đi theo chiều ngược lại, ta dùng “rise” thay cho “decline”.",
  "Công ty định mở rộng mạng lưới. Hành động ngược với “expand” là “shrink”, nghĩa là thu hẹp.",
  "Bằng chứng “ambiguous” có thể được hiểu theo nhiều cách. “Unambiguous” cho biết ý nghĩa đã rõ ràng và chỉ có một cách hiểu.",
  "Lịch “rigid” rất khó điều chỉnh. Nếu có thể linh hoạt thay đổi lịch, ta dùng từ trái nghĩa là “flexible”.",
  "“Surplus” nghĩa là có nhiều hơn mức cần thiết. Tình trạng thiếu hụt được gọi là “deficit”.",
  "Vật liệu “scarce” có số lượng ít và khó kiếm. Từ trái nghĩa là “abundant”, chỉ nguồn cung dồi dào.",
  "Một báo cáo “impartial” đánh giá các bên công bằng. Nếu báo cáo thiên về một bên, ta gọi đó là “biased”.",
  "“Disclose” nghĩa là công bố kết quả. Nếu ban quản lý quyết định giữ kín kết quả, động từ phù hợp là “conceal”.",
  "“Endorse” thể hiện sự ủng hộ đề xuất. Lập trường ngược lại là phản đối, tức “oppose”.",
  "Thỏa thuận “binding” buộc các bên thực hiện cam kết. “Nonbinding” có nghĩa là thỏa thuận không có tính ràng buộc.",
  "“Reversible” cho biết có thể đảo ngược tác động. Khi không thể đưa mọi thứ về trạng thái ban đầu, ta dùng “irreversible”.",
  "Tác giả viết tiểu thuyết, còn nhà soạn nhạc viết giao hưởng. Vì vậy tác phẩm cần tìm là “Symphony”.",
  "Nhiệt kế đo nhiệt độ, còn cân đo trọng lượng. Đại lượng tương ứng với “Scale” là “Weight”.",
  "Một chương là một phần của cuốn sách. Tương tự, một cảnh là một phần của vở kịch, tức “Play”.",
  "Cây non lớn lên thành cây trưởng thành. Theo cùng quá trình đó, ngựa con sẽ lớn thành ngựa trưởng thành, tức “Horse”.",
  "Găng tay bao lấy bàn tay, còn tất bao lấy bàn chân. Vì vậy từ đi cùng “Sock” là “Foot”.",
  "Biên tập viên chỉnh sửa bản thảo, còn thợ máy sửa động cơ. “Engine” chính là đối tượng mà người thợ làm việc với.",
  "Từ thì thầm đến hét lớn, cường độ tăng lên. Tương tự, từ đi dạo chuyển sang chạy nước rút, tức “Sprint”.",
  "Bản thiết kế hướng dẫn cách xây một công trình. Công thức nấu ăn hướng dẫn cách làm một món ăn, tức “Dish”.",
  "Chìa khóa giúp mở ổ khóa. Với tài khoản, thứ giúp bạn truy cập là mật khẩu, tức “Password”.",
  "La bàn cho biết phương hướng. Đồng hồ cũng cung cấp thông tin, nhưng thông tin đó là thời gian, tức “Time”.",
  "“Transparent” và “Opaque” mang nghĩa trái ngược. Vì “Expand” là mở rộng, từ cần tìm là “Contract”, nghĩa là thu hẹp.",
  "Hạn hán gắn với tình trạng thiếu nước. Nạn đói cũng gắn với sự thiếu hụt, ở đây là thiếu lương thực, tức “Food”.",
  "Lời mở đầu nằm ở đầu tác phẩm. Lời kết nằm ở cuối tác phẩm, nên từ tương ứng là “End”.",
  "Sự hoài nghi thường đi cùng cảm giác ngờ vực. Tương tự, thái độ lạc quan thường đi cùng hy vọng, tức “Hope”.",
  "Một vườn cây gồm nhiều cây. Một hạm đội cũng gồm nhiều thành viên cùng loại, đó là những con tàu, tức “Ships”.",
  "Kế hoạch tốn kém trước mắt nhưng lại tiết kiệm về lâu dài. “However” báo hiệu sự đối lập giữa hai ý này.",
  "“By” cho biết hạn chót. Nếu bạn nộp đúng vào thời điểm được nêu thì vẫn còn trong hạn.",
  "Mất điện là nguyên nhân khiến nơi này đóng cửa. “Because” nối sự việc với lý do của nó.",
  "Sau chỗ trống là một cụm danh từ. “Despite” có thể đứng trước cụm đó để diễn đạt ý “mặc dù”.",
  "“Unless” có nghĩa là “nếu không”. Từ này cho biết chuyện gì sẽ xảy ra khi điều kiện trong câu không được đáp ứng.",
  "Hai chỉ số thay đổi theo hai chiều ngược nhau. “Whereas” giúp người đọc thấy rõ sự tương phản ấy.",
  "Trước khi chọn, người ra quyết định cần đối chiếu hai phương án. Động từ diễn tả việc đó là “compare”.",
  "Việc giao hàng trễ dẫn đến hủy đơn. “Consequently” cho biết câu sau là hệ quả của câu trước.",
  "Việc thử nghiệm chỉ tiếp tục khi điều kiện trong câu còn được đáp ứng. Cụm “as long as” diễn tả đúng ý “miễn là”.",
  "Câu cho biết chưa thể ra quyết định trước khi hoàn tất việc rà soát. Cấu trúc “no … until” đặt ra mốc sớm nhất có thể quyết định.",
  "Mục đích của việc sửa cách diễn đạt là tránh để người đọc hiểu sai. Động từ tương ứng với “hiểu sai” là “misinterpret”.",
  "Câu chuyển từ lý thuyết sang việc áp dụng trong thực tế. Động từ “implement” diễn tả việc đưa kế hoạch vào thực hiện.",
  "Hai chi nhánh mới mở là ngoại lệ của nhận định chung. Từ “except” giúp loại riêng hai chi nhánh này ra.",
  "Thử nghiệm được kéo dài để xem liệu kết quả có lặp lại được hay không. “Whether” mở đầu cho điều cần kiểm chứng.",
  "Phần sau giải thích mục đích lắp hệ thống dự phòng. Cụm “so that” nối hành động với mục đích này.",
];

// A concrete check or counterexample for each foundation question, in stable ID order.
const wordInsights =
  `Nếu cuộc bỏ phiếu dời từ thứ Hai sang thứ Sáu, bạn vẫn được bỏ phiếu. Chọn “cancel” thì cuộc bỏ phiếu bị hủy hẳn.
Sau quyết định này, những nhân viên hiện tại vẫn ở công ty. Tuyển thêm người chưa cho biết điều gì sẽ xảy ra với nhóm cũ.
Bạn có thể viết đúng từng chi tiết mà vẫn dài dòng. Ở đây người đọc cần hướng dẫn ngắn gọn, đủ ý.
Một nhà cung cấp giao đúng hẹn hết lần này đến lần khác khiến đội yên tâm đặt tiếp. Đó là điều cả hai từ cùng diễn tả.
Nếu chỉ một thành viên phản đối thì đa số vẫn có thể đồng ý, nhưng quyết định ấy đã mất tính nhất trí.
Giả sử có 10 sự cố mỗi tháng, sau khi thêm biện pháp kiểm soát chỉ còn 3. Rủi ro đã giảm dù vẫn còn.
Bạn có thể dùng con số này để lên kế hoạch hôm nay rồi sửa khi nhận thêm dữ liệu. Nó vẫn chỉ là ước tính tạm thời.
Trước khi đăng con số 500, bạn mở sổ đối chiếu xem có đúng 500 không. Thao tác đó là kiểm tra tính chính xác.
Nếu hợp đồng hết hạn vào tháng Sáu, sau mốc ấy phải gia hạn mới tiếp tục được. Hai từ đều chỉ lúc hiệu lực kết thúc.
Một báo cáo ghi 50 đơn, báo cáo kia ghi 52 đơn cho cùng kỳ. Chênh lệch hai đơn là điểm không khớp cần tìm.
Nếu bỏ qua bước này là vi phạm quy trình thì nhân viên bắt buộc phải làm. Một lời khuyên sẽ cho phép họ tự chọn.
Đích đến là một cơ sở dữ liệu duy nhất. Hãy hình dung hai phòng đưa hồ sơ của mình vào cùng một nơi.
Giám đốc còn chần chừ trước khi đặt bút. Người đó có thể ký sau, nên chưa thể nói họ đã từ chối.
Chênh lệch một giây trên cả chuyến đi dài có thể nhỏ đến mức bỏ qua. Tác động vẫn có, chỉ là rất nhỏ.
Công ty muốn cắt bớt các chuyến đi không cần thiết. Họ vẫn có thể cho phép những chuyến đi quan trọng.
Nếu nhu cầu quanh mức 100 mỗi ngày thì khá ổn định. Nếu hôm nay 50, mai 150, hôm sau lại 40 thì nó biến động mạnh.
Hình dung ưu đãi chỉ có trong tuần này. Đổi sang nghĩa đối lập thì ưu đãi sẽ được duy trì lâu dài.
Một tuyến đường giúp tiết kiệm xăng và thời gian. Đổi nghĩa thì cùng chuyến đi ấy lại tiêu tốn nguồn lực một cách lãng phí.
Thử hỏi xem bạn có quyền vắng mặt không. Với từ gốc bạn được chọn, với từ thay thế bạn buộc phải dự.
Nếu tháng trước bán 100 món, bán 80 là giảm. Bán 120 mới thể hiện chiều ngược lại.
Mạng lưới từ 10 điểm lên 12 là mở rộng. Giảm từ 10 xuống 8 là thu hẹp.
Nếu bằng chứng có thể hiểu theo hai cách thì còn mơ hồ. Từ cần chọn cho biết chỉ còn một cách hiểu rõ ràng.
Khi lịch họp trùng giờ, một lịch cứng nhắc không cho đổi. Lịch linh hoạt cho phép dời buổi họp.
Thu 110 và chi 100 thì dư 10. Đổi hai số cho nhau thì thiếu 10. Đây là hai phía của cùng một phép so sánh.
Hãy nghĩ đến việc tìm mua vật liệu. Một bên rất khó kiếm vì ít, bên kia có sẵn với số lượng lớn.
Báo cáo công tâm cân nhắc bằng chứng từ cả hai phía. Báo cáo thiên lệch chỉ ưu ái một phía.
Sau khi công bố, người khác biết được kết quả. Khi che giấu, người quản lý chủ động giữ lại thông tin ấy.
Nếu hội đồng lên tiếng ủng hộ một đề xuất thì hành động ngược lại là công khai phản đối nó.
Hãy hỏi liệu các bên có bắt buộc thực hiện điều đã thỏa thuận hay không. Tiền tố “non” loại bỏ tính ràng buộc đó.
Nếu có thể đưa mọi thứ về trạng thái cũ thì tác động còn đảo ngược được. Thêm “ir” thì khả năng ấy mất đi.
Nhà văn viết tiểu thuyết. Nhà soạn nhạc viết bản giao hưởng. Ở cả hai vế, từ sau là tác phẩm do người đứng trước sáng tạo.
Bạn đọc nhiệt độ trên nhiệt kế và đọc cân nặng trên cân. Hãy tìm đại lượng đo được bằng dụng cụ thứ hai.
Ghép nhiều chương thành sách. Tương tự, các cảnh tạo nên một vở kịch.
Cây non lớn thành cây trưởng thành. Ngựa con lớn thành ngựa. Hãy giữ chiều từ nhỏ đến lớn.
Bạn đeo găng vào tay và mang tất vào chân. Từ thứ hai chỉ bộ phận cơ thể được bao lại.
Biên tập viên sửa bản thảo. Thợ máy sửa động cơ. Cả hai đều tác động lên vật đứng sau.
Thì thầm chuyển thành hét lớn khi tăng âm lượng. Tương tự, từ đi dạo sang chạy nước rút là tăng tốc độ.
Thợ xây nhìn bản thiết kế để xây nhà. Đầu bếp nhìn công thức để làm ra món ăn.
Chìa khóa mở ổ khóa. Mật khẩu giúp mở tài khoản. Hãy giữ vật cần mở đứng trước.
Nhìn la bàn để biết hướng, nhìn đồng hồ để biết giờ. Cả hai vế đều nối dụng cụ với thông tin bạn đọc được.
Trong suốt và đục là hai trạng thái đối lập. Hành động ngược với mở rộng là thu hẹp.
Khi hạn hán người ta thiếu nước. Khi có nạn đói người ta thiếu thức ăn.
Lời mở đầu ở đầu tác phẩm, lời kết ở cuối tác phẩm. Hãy tìm vị trí của phần được nêu trước.
Người hoài nghi thường đặt câu hỏi vì còn nghi ngờ. Người lạc quan thường nhìn về tương lai với hy vọng.
Nhiều cây tạo thành vườn cây. Nhiều con tàu tạo thành một đội tàu. Tên tập hợp đứng trước ở cả hai vế.
Kế hoạch tốn kém khiến bạn chờ đợi một bất lợi. Vế sau lại nói tiết kiệm được tiền, nên cần từ chuyển ý “tuy nhiên”.
Nộp thứ Năm vẫn đúng hạn, thứ Sáu cũng được. Cụm “at the latest” cho biết đây là ngày muộn nhất.
Đặt câu hỏi “Vì sao phải đóng cửa?”. Phần mất điện trả lời trực tiếp câu hỏi ấy.
Đọc “the delay” như một cụm danh từ. Sau “although” bạn còn cần một mệnh đề có chủ ngữ và động từ, chẳng hạn “although it was delayed”.
Thử thay bằng “if you do not have a valid pass”. Người thiếu thẻ hợp lệ sẽ không được vào.
Doanh thu tăng trong khi lợi nhuận giảm. Chi phí tăng giải thích vì sao hai con số có thể đi ngược chiều.
Trước khi chọn, bạn đặt hai lời đề nghị cạnh nhau để xem giá và quyền lợi khác nhau ở đâu. Đó là thao tác cần điền.
Giao trễ xảy ra trước, hủy đơn xảy ra sau vì sự chậm trễ đó. Vế sau cần từ mang nghĩa “do đó”.
Đọc lại thành “thử nghiệm sẽ tiếp tục miễn là kết quả còn tích cực”. Vế sau đặt điều kiện để duy trì việc ở vế trước.
Nếu vẫn đang rà soát thì chưa ra quyết định. Hoàn tất rà soát là mốc sớm nhất có thể quyết định, chứ chưa hẹn chính xác ngày ra quyết định.
Người viết sửa câu vì cùng một cách diễn đạt có thể khiến độc giả hiểu sai ý. Tiền tố “mis” diễn tả việc làm sai.
Một ý tưởng có thể hợp lý trên giấy nhưng gặp khó khi đưa vào thực tế. Chỗ trống chỉ hành động biến đề xuất thành việc làm.
Hãy lấy toàn bộ danh sách chi nhánh rồi gạch hai chi nhánh vừa mở. Từ cần điền báo trước phần bị loại ra.
Kết quả có lặp lại được hay không vẫn là câu hỏi mở. Thử nghiệm kéo dài để kiểm tra cả hai khả năng.
Hỏi “Lắp hệ thống dự phòng để làm gì?”. Vế sau cho biết mục tiêu là duy trì dịch vụ khi có sự cố.
Một quản lý chưa từng duyệt hoàn tiền vẫn phù hợp với câu gốc. Một nhân viên thường được phép duyệt thì trái với câu gốc.
Nếu văn phòng mở buổi sáng rồi đóng lúc trưa, nó vẫn mở cửa một phần ngày thứ Sáu. Câu gốc loại cả trường hợp này.
Thử lần lượt 2, 3 và 4 thư giới thiệu. Chỉ 2 là thiếu. Đáp án phải giữ được cả trường hợp vừa đủ lẫn nhiều hơn.
Nếu 9 trong 10 ứng viên được phỏng vấn, câu gốc vẫn đúng. Chỉ cần tìm được một người bị bỏ sót.
Hãy thử mua vào chính thứ Hai. Ưu đãi vẫn áp dụng ngày hôm đó, nên cách diễn đạt loại thứ Hai sẽ làm ngắn thời hạn.
Một người có thể được phép làm từ xa hai ngày nhưng chọn đến văn phòng cả tuần. Quyền lựa chọn vẫn còn.
Nếu lịch cũ là ngày 15 thì lịch mới là ngày 8 cùng tháng. Đưa lên sớm hơn nghĩa là trừ đi một tuần.
Thử 9 ghế và 10 ghế. Chỉ 9 còn dưới mốc 10, và giữa hai số đó không có số ghế nguyên nào khác.
Nếu một bên hủy thì điều kiện tự gia hạn mất đi. Để hợp đồng tự tiếp tục, cả hai bên đều phải không hủy.
Thử gửi đúng 12 giờ trưa. Câu mới phải chấp nhận mốc này nên “before noon” sẽ quá chặt.
Với 10 đơn, 8 đơn đã gửi và 2 đơn chưa gửi. Dù thay tổng số đơn, phần ngoại lệ vẫn là đúng hai.
Thử hình dung hồ sơ đã duyệt nhưng còn thiếu thông tin ngân hàng. Việc chưa được trả tiền vẫn phù hợp với câu ban đầu.
Giả sử tháng Năm là 10%. Gấp đôi thành 20%. Phần tăng thêm bằng đúng mức ban đầu.
Bạn có thể phê bình rất gay gắt rồi vẫn dừng lại trước khi bác bỏ kế hoạch. Cụm này nhấn vào việc chưa đi đến bước cuối.
Cả hai đề xuất vẫn nằm trên bàn. Người ra quyết định hoàn toàn có thể chưa chọn cái nào.
Đặt 9 giờ và 10 giờ trên cùng một buổi sáng. Khi thư viện mở vào ngày thường thì thứ Bảy vẫn phải chờ một giờ nữa.
Đơn của Leo đặt lúc 11 giờ, thuộc nhóm trước 12 giờ. Chữ “every” bảo đảm quy tắc gửi trong ngày áp dụng cho đơn này.
Bốn người còn lại có thể vào phòng tài chính hoặc phòng khác. Cả hai cách chia đều khớp với sáu người ở đội bán lẻ.
Nếu chỉ một phòng khám nông thôn tham gia thì câu “No rural clinic participated” đã sai. Đoạn văn loại hẳn khả năng này.
Nếu ban đầu hai bên cách nhau 100 người, tuyển thêm vài người khó đảo thứ tự. Nếu chỉ cách nhau một người thì có thể. Ta chưa biết khoảng cách ấy.
Chiếc đèn đáp ứng cả hai điều kiện vì bị lỗi và được trả sau 12 ngày, sớm hơn hạn 30 ngày. Nói khách chưa được hoàn tiền sẽ trái quy định.
Một nửa của 200 là 100. Có 150 người đồng ý trong nhóm trả lời nên đã vượt mốc đó.
Khách có thể mua vì giá thấp hơn hoặc vì quảng cáo mới. Không có nhóm cửa hàng giữ giá cũ để tách riêng hai tác động.
Cả năm người được chứng nhận nhưng chỉ hai người được hỗ trợ đi lại. Ba người còn lại là ngoại lệ đủ bác bỏ chữ “every”.
Trên lịch, tháng Hai là lúc đào tạo, tháng Ba mới bắt đầu thử nghiệm. Thời điểm lấy phản hồi không ảnh hưởng thứ tự này.
Có người có thể xin ba ngày nhưng chỉ được duyệt một ngày. Cũng có thể tất cả đều được duyệt ba ngày. Báo cáo chỉ đếm đơn xin.
Hãy đứng ở cửa bảo tàng trong đêm khai mạc. Người được cho vào phải là thành viên. Kai đã ở trong đó với tư cách khách tham quan.
Nếu 28 món đạt thì chỉ 2 món phải sửa. Đề nêu 3 món phải sửa, nên hai thông tin không thể cùng đúng.
Tàu nhanh có thể đến lúc 8 giờ 10 hoặc 8 giờ 40. Nếu tàu thường đến lúc 8 giờ 30 thì cả hai đều trễ, nhưng thứ tự thay đổi.
Giả sử chi nhánh miền Tây trượt mục tiêu. Khi đó họ không thể nhận thưởng, trái với điều đã xảy ra. Mốc so sánh năm trước là chuyện khác.
Từ 7 giờ sáng tới trưa là 5 giờ. Cộng thêm một giờ nữa là 1 giờ chiều.
Ben nộp sau Mila và trước Jia. Đặt Ben ở giữa thì chỉ còn Jia ở cuối hàng.
Nếu bỏ hết suy đoán về nguyên nhân, bạn vẫn quan sát được thời gian chờ đã ngắn lại.
Thử đặt ghế ở kho Đông. Kho này chỉ chứa thực phẩm nên bị loại. Chỉ còn kho Tây.
Chuyến đầu tính là mốc xuất phát. Chuyến hai sau 20 phút, chuyến ba sau 40 phút.
Phát mỗi người một thẻ cho mỗi ngôn ngữ họ biết. Có 75 thẻ cho 60 người. Mỗi người biết hai thứ tiếng nhận thừa đúng một thẻ.
Một kênh tăng 10 và kênh kia giảm 3 thì tổng tăng. Đổi thành tăng 3 và giảm 10 thì tổng giảm. Cả hai vẫn khớp mô tả.
Đặt Oak bên dưới Elm và bên trên Pine. Hai vị trí đó buộc Oak ở giữa.
Dù kiện vàng hay xanh lá đến trước nhau, cả hai vẫn đến sau kiện đỏ. Kiện xanh dương lại đến trước kiện đỏ.
Thử tưởng tượng những khách chưa được hỏi đều không thích thiết kế. Ý kiến của nhóm được phỏng vấn vẫn giữ nguyên.
Cùng 20.000 đô, nếu tổng ngân sách tăng gấp đôi thì phần dành cho đi lại chỉ chiếm một nửa tỉ trọng cũ.
Nếu chỉ đào tạo mà giữ máy cũ, sản lượng có tăng như vậy không? Đề không có nhóm này để so.
Lần nhắc thứ hai là dấu hiệu quan trọng. Muốn nhận lần nhắc này, hóa đơn đã phải quá hạn.
Một món giảm giá trên mạng có thể chưa từng nằm trên kệ thanh lý. Ta chỉ chắc chắn về những món thực sự trên kệ.
Ba người trên 90 điểm đều được mời. Nếu công ty mời thêm người thứ tư thì mọi dữ kiện vẫn đúng.
Đặt K vào vế “overheats”. Vì K đã quá nóng, quy tắc buộc thiết bị tắt.
Đứng ở cửa kho, Leo thiếu thẻ mà mọi người được phép vào đều phải có. Chỉ riêng điều đó đã đủ để loại Leo.
Giả sử tệp đã mã hóa. Khi ấy bạn phải nhập mật khẩu, trái với chi tiết có thể mở tệp mà không cần mật khẩu.
Trận đấu có thể bị hủy vì mưa hoặc vì sân hỏng. Cả hai tình huống đều phù hợp với quy tắc mưa thì hủy.
Ria đưa được cả giấy mời lẫn giấy tờ tùy thân. Từ “both” yêu cầu đủ hai thứ và Ria đã có đủ.
Báo cáo trễ khiến biên tập viên nhận thông báo. Chính thông báo ấy kích hoạt bước ghi nhận sự cố.
Lần ngược từ giấy phép Sol đang có. Muốn có giấy phép phải học, muốn học phải đăng ký.
Đơn 100 đô chạm mốc nhưng chưa vượt mốc. Nếu đổi thành 101 đô thì điều kiện về giá mới được đáp ứng.
Thanh toán còn chờ nên ta chưa dùng được quy tắc bảo đảm giao hôm nay. Đề cũng chưa nói rằng mọi đơn chờ thanh toán đều phải hoãn.
Giả sử thiết bị hoạt động. Có khói thì còi phải kêu. Vì đã có khói mà còi im, giả sử đó không thể đúng.
Chỉ một trong hai đội dẫn đầu. Gạch đội xanh đi thì chỉ còn đội đỏ.
Thiếu chữ ký là ngoại lệ. X đã ký nên thuộc những yêu cầu được duyệt theo quy tắc.
Nếu máy chủ hỏng thì cả hai cổng phải đóng. Chỉ cần thấy cổng A mở là đủ loại khả năng đó.
Nếu gia hạn hợp đồng, phí tăng và khách sẽ nhận thông báo. Khách chưa được báo nên chuỗi ấy không thể đã bắt đầu.
Giấy tờ tùy thân là yêu cầu riêng. Sam không có thẻ vào cửa nên muốn được phép vào phải có người đi cùng.
Pip là chim cổ đỏ nên là chim. Pip còn ở đúng công viên mà quy tắc gắn thẻ áp dụng.
Thử cho Tia làm quản lý. Tia sẽ vừa là thực tập sinh vừa là quản lý, điều bị câu đầu loại trừ.
Chọn một nhà thiết kế cũng viết văn. Vì mọi người viết văn đều đọc sách nên chính người ấy làm cả hai việc.
Cầm một phong bì xanh thuộc nhóm đã niêm phong. Dù gọi là phong bì xanh đã niêm phong hay phong bì đã niêm phong màu xanh, bạn vẫn cầm cùng một chiếc.
Chọn một xe điện trong nhóm xe cho thuê. Xe này không dùng xăng, đủ để kết luận về ít nhất một xe cho thuê.
Một chiếc thẻ có thể được phát cho cả khách mời. Đề chỉ bảo đảm thành viên có thẻ, chưa giới hạn ai được cầm thẻ.
Chọn một nghệ sĩ cũng là phi công. Vì phi công không lặn nên ta đã tìm được một nghệ sĩ không lặn.
Thử miễn đánh giá cho một biên tập viên. Người này đã qua đào tạo nên việc miễn sẽ trái quy tắc thứ hai.
Nếu một cây sồi trong vườn vừa mới được trồng, nó sẽ vừa cao vừa mới trồng. Điều này trái câu thứ hai.
Một người viết mã và một người khác dạy học là đủ để thỏa cả hai câu. Không cần có ai làm cả hai.
Những nhà cung cấp có bảo hiểm ở nơi khác có thể đều chưa được duyệt. Khi đó hai dữ kiện vẫn đúng, còn nhận định được chọn lại sai.
Đội Z phải có ít nhất một người hướng dẫn. Người này không thể là học viên nên đội có ít nhất một người ngoài nhóm học viên.
Nếu P đã lưu trữ thì P phải có chữ ký. Mọi mẫu đã ký đều đầy đủ, trong khi P còn thiếu thông tin.
Xếp 11 người nói tiếng Tây Ban Nha trước. Chỉ còn 9 chỗ khác cho 11 người nói tiếng Pháp nên ít nhất 2 người phải nằm trong cả hai nhóm.
Nếu X dễ vỡ, mọi nhãn đều đỏ. Chỉ một nhãn xanh đã đủ bác bỏ điều đó dù các nhãn khác có thể màu đỏ.
Giữ nguyên hai vị trí của từ. Đọc RED từ phải qua trái, rồi làm tương tự với MAP. Đổi cả thứ tự từ sẽ đưa PAM lên trước.
Tách TRAIN thành T và RAIN. Giữ nguyên bốn chữ sau rồi gắn T vào cuối.
Bốn từ đều bắt đầu bằng Coa. So tiếp chữ thứ tư ta được Coach, Coal, Coarse, Coast.
Thay hai nguyên âm O và E trong NOTE trước. Kết quả trung gian là NXTX. Bây giờ mới đọc từ cuối lên.
Viết bốn chữ đầu S, T, B, A ra riêng. Sắp xếp bốn chữ này theo bảng chữ cái, bỏ qua phần còn lại của mỗi từ.
Hãy lập hàng chờ cho nhóm khẩn trước. C đến trước B trong nhóm này nên lượt thứ hai thuộc về B dù A có thể đến sớm hơn.
Giữ 8 ở giữa khi đổi chỗ 5 và 3. Chỉ sau đó mới trừ 1 ở vị trí giữa, còn hai đầu giữ nguyên.
Hãy đánh số ba chữ cái đầu của bảng chữ cái. CAB lấy số thứ ba, thứ nhất rồi thứ hai. Đề yêu cầu cộng ba số ấy.
Đánh số MARKET từ 1 đến 6. Gạch A, K, T ở các vị trí chẵn. Đọc ba chữ còn lại từ cuối về đầu.
OPEN bắt đầu bằng nguyên âm nên viết ZOPEN. Bỏ chữ cuối ở chuỗi vừa tạo, tức chữ N.
Đơn 500 đô vẫn ở nhóm còn lại vì chưa vượt 500. Bây giờ mới xét địa chỉ quốc tế để chọn đội xử lý.
Gộp K và L thành một khối vì L phải đứng sát sau K. Đặt J trước khối này, sau đó chèn M trước J.
Sau Z quay về A nên Y tiến hai bước thành A. Đổi cả ba chữ ta được ACR. Cuối cùng mới đổi hai đầu.
Lọc theo độ dài trước, vẫn giữ thứ tự gốc. Trong ba từ Each, idea và help, từ đứng cuối là help.
Gạch A vì đã xử lý xong. B đủ hai điều kiện đầu nhưng bị loại ở bước kiểm tra trùng lặp. C vượt qua cả ba bước.`.split(
    "\n",
  );

function readingCheck(id, statement) {
  const known = {
    158: "Chữ “normally” cho phép có ngoại lệ. Muốn kiểm tra xu hướng chung, chỉ cần so phía bên trái trong câu hỏi với vị trí nhóm kim loại trong bài.",
    159: "Hãy xét hai khó khăn khi sống ở sa mạc. Giữ hơi nước giúp hạn chế mất nước, còn khép mũi giúp ngăn cát lọt vào.",
    160: "Thử bỏ độc tố ra khỏi câu chuyện. Cá vẫn có thể phồng lên để tự vệ, nên chỉ một ví dụ này đã đủ bác bỏ chữ “only”.",
    161: "An ninh nghiêm ngặt vẫn có thể đi kèm một vụ vượt ngục thành công. Cũng có thể chưa ai thoát được. Muốn phân biệt hai khả năng cần biết kết quả thực tế.",
    162: "Chi phí có thể tăng mạnh trong cả thập kỷ dù có một năm đứng yên. Muốn kiểm tra “every year”, bạn cần so từng năm với năm trước.",
    163: "Một bộ phim có thể ghi lại chuyến leo của Alex dù trước đó đã có người leo được. Cần có thông tin về những lần leo trước mới xác định được ai đầu tiên.",
    164: "Hãy tách hai phía của đập. Nhận định đòi hỏi cả hai phía đều ngập. Chỉ cần tìm được một phía có kết quả ngược lại là đủ bác bỏ.",
    173: "Thử thay “such” bằng tên nhóm chó vừa nhắc đến. Câu sau khi thay vẫn đang nói về chó săn đánh hơi và đưa bloodhound làm ví dụ.",
    174: "Nếu chỉ một phụ gia độc hại thì câu nói mọi phụ gia đều an toàn đã sai. Bài đọc còn cho biết có nhiều trường hợp như vậy.",
    178: "Trên cùng một dòng thời gian, tháng Năm là lúc bắt đầu quét và tháng Mười là lúc công bố. Đọc từ trái sang phải, việc quét diễn ra trước.",
    179: "Hãy chia trái cây thành hai giỏ. Hợp tác xã mua hết lê, còn trong giỏ mận họ lấy đúng 0 quả. Chữ “some” cần ít nhất một quả.",
    191: "Ban công có thể nhìn ra biển hoặc nhìn ra phố. Cả hai căn phòng đều có ban công nên đều khớp mô tả.",
    192: "Tìm nơi thực sự phục vụ vào Chủ nhật. Việc giới hạn dịch vụ ở cơ sở phía tây xác nhận khách có thể ăn sáng ở đó.",
    193: "Bốn trang trại tăng và hai trang trại giữ nguyên đã chiếm đủ sáu chỗ. Muốn có thêm một nơi giảm thì phải thay đổi ít nhất một con số.",
    194: "Thiếu nhân công hay thiếu vật liệu đều có thể khiến lịch xây dựng dời đi. Đề chỉ cho biết lịch mới.",
    206: "Khách mới chưa từng đến khám nên không thuộc nhóm được phép đặt lịch trực tuyến. Hãy phân biệt cách đặt lịch với quyền đến khám.",
    207: "Đặt tên hai con sông cạnh nhau. Muốn dùng chữ “both” phải đánh dấu kẽm hai lần. Chỉ đồng mới xuất hiện ở cả hai.",
    208: "Lớp buổi tối vẫn có thể mở dù đa số học viên thích học sáng hơn. Ta cần kết quả khảo sát sở thích.",
    209: "Tách 3 con có thiết bị khỏi nhóm 12 con. Chín con còn lại chính là nhóm câu hỏi nhắc đến.",
    221: "Một bảo tàng có thể trưng bày bản in mua từ nơi khác hoặc bản in làm tại địa phương. Số hiện vật trưng bày vẫn như nhau.",
    222: "Một người bị loại khỏi danh sách mời sẽ không nhận lời mời. Con số 400 chỉ cho biết số phản hồi.",
    223: "Tháng Tư và tháng Mười không thể cùng là tháng công bố đầu tiên trong năm ấy. Mốc tháng Năm chỉ nói về lúc bắt đầu quét.",
    224: "Biết ai mua lê chưa cho biết giá mỗi quả hay doanh số bán mận. Thử tăng giá mận lên, rồi hạ xuống. Cả hai đều không làm thay đổi người mua lê.",
    236: "Mỗi phòng trên hai tầng đã sửa đều có ban công. Chọn một phòng ở mỗi tầng là đủ tìm thấy ban công ở cả hai.",
    237: "Nếu cả ba nơi đều phục vụ thì hai nơi ngoài phía tây cũng phải phục vụ. Chữ “only” đã loại hai nơi đó.",
    238: "Năng suất tăng vẫn có thể đi kèm hạt giống đắt hơn. Muốn kết luận về giá cần so hai hóa đơn.",
    239: "Đặt năm phê duyệt và năm kế tiếp cạnh nhau. Khi việc xây dựng bị dời sang năm kế tiếp, năm phê duyệt vẫn chưa khởi công.",
    251: "Thử đặt lịch cho người chưa từng khám. Họ chưa đáp ứng điều kiện dành cho người đã đến khám trước đó.",
    252: "Có thể tìm thấy đồng trong nước mà chưa biết nguồn phát thải. Để xác nhận mỏ gần đó, cần thêm bằng chứng truy nguồn.",
    253: "Đổi 90 phút thành 60 phút cộng 30 phút. Đó là một giờ cộng nửa giờ, đúng bằng thời lượng nêu trong nhận định.",
    254: "Nếu cả 12 con mang thiết bị thì phải có 12 thiết bị gắn trên rùa. Đoạn văn chỉ xác nhận 3 con được gắn.",
    266: "Có 30 bản in và một nửa được trưng bày, tức 15 bản. Đồ gốm là nhóm riêng nên không cộng vào.",
    267: "Hãy xét một nhân viên bán thời gian. Người đó bị loại khỏi danh sách, trái với câu nói cả nhóm được mời.",
    268: "Dù dùng ngân sách sẵn có hay khoản tài trợ, thư viện vẫn có thể quét và công bố đúng các tháng đã nêu. Lịch làm việc không cho biết nguồn tiền.",
    269: "Nếu toàn bộ lê của vườn đều bán cho hợp tác xã thì lê là mặt hàng họ mua. Việc họ không mua mận không thay đổi điều này.",
    281: "Thử tìm một phòng thiếu ban công trên một trong hai tầng đã sửa. Chỉ một phòng như vậy cũng trái với chữ “all” trong bài.",
    282: "Một nơi có thể phục vụ bữa sáng miễn phí hoặc tính tiền riêng. Biết nơi phục vụ chưa cho biết giá.",
    283: "Sau khi tách bốn trang trại tăng năng suất, còn hai nơi. Cụm “unchanged yields” nói rõ hai nơi này giữ nguyên năng suất.",
    284: "Tháng Bảy của năm phê duyệt vẫn nằm trong năm cũ. Công trình đã dời sang năm sau nên mốc này quá sớm.",
    296: "Phòng khám có thể thu cùng mức phí cho mọi cách đặt lịch. Muốn kết luận cách nào rẻ hơn, ta cần bảng giá.",
    297: "Đọc riêng kết quả đo đồng ở từng con sông. Cả hai đều có đồng. Sự khác nhau giữa hai sông nằm ở kẽm.",
    298: "Lớp học kéo dài liên tục 90 phút. Chỉ cần có một lần nghỉ theo lịch là đã trái với “no breaks”.",
    299: "Tình trạng khi thả rùa và số con còn sống sau một tháng là hai lần quan sát khác nhau. Bài chỉ mô tả lần đầu.",
  };
  if (known[id]) return known[id];
  const n = Number(statement.match(/\d+/)?.[0]);
  if (statement.startsWith("Exactly"))
    return `Ba trường hợp phải chờ sang tuần sau. Trong ${n + 3} trường hợp ban đầu, số đã duyệt ngay trong đợt là ${n + 3} − 3 = ${n}.`;
  if (statement.startsWith("All "))
    return `Trong ${n} trường hợp phải kiểm tra lại, có 3 trường hợp còn chờ. Vậy chỉ ${n - 3} trường hợp được duyệt trong đợt. Chữ “all” đòi hỏi đủ cả ${n}.`;
  if (statement.startsWith("The three"))
    return "Hẹn xử lý vào tuần sau vẫn có thể dẫn đến hai kết quả, được duyệt hoặc bị từ chối. Đề chưa kể chuyện gì đã xảy ra tuần sau.";
  if (statement.startsWith("Most"))
    return "Giả sử có 10 học viên. Dù 2 hay 8 người chọn khóa sáu tuần, quy định về thi cuối khóa vẫn giữ nguyên. Chỉ trường hợp thứ hai mới là đa số.";
  if (statement.startsWith("Even"))
    return "Đặt một học viên học nhanh vào nhóm “every participant”. Thời gian học ngắn hơn nhưng yêu cầu vượt qua kỳ đánh giá cuối khóa vẫn áp dụng.";
  if (statement.startsWith("Completing"))
    return "Một người đã học hết khóa vẫn có thể trượt bài đánh giá. Người này chưa đủ điều kiện nhận chứng nhận dù đã hoàn tất chương trình.";
  if (statement.startsWith("The public"))
    return "Biết tổng số hồ sơ trong tháng không giúp bạn mở một hồ sơ cụ thể. Quyền xem từng mục được giới hạn cho người có thẩm quyền.";
  if (statement.startsWith("Members"))
    return "Nếu bạn chỉ muốn biết tổng của cả tháng, bảng tổng hợp công khai đã đủ. Bạn không cần quyền xem từng hồ sơ.";
  return "Cùng một sổ điện tử có thể giúp tiết kiệm chỗ lưu hoặc tìm hồ sơ nhanh hơn. Muốn biết lý do triển khai, cần phát biểu về mục tiêu của văn phòng.";
}
