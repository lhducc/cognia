// A witness, alternative scenario or consistency check, keyed by the original question ID.
const logicChecks =
  `Theo quy tắc đầu, mọi kiểm toán viên đều là người hướng dẫn. Vì mọi người hướng dẫn đều là người đào tạo, quy tắc này cũng đúng với mọi kiểm toán viên.
Nếu một người vừa phản biện vừa là tác giả, người đó sẽ là biên tập viên kiêm tác giả. Điều này trái với quy tắc thứ hai, nên không ai có thể kiêm cả hai vai trò ấy.
Đề xác nhận có ít nhất một tài xế kiêm giám sát viên. Người này cũng làm công việc kiểm tra, nên có ít nhất một người kiểm tra là tài xế.
Đề cho biết có người vừa là đại biểu vừa là diễn giả. Vì không đại biểu nào là tình nguyện viên, chính diễn giả đó nằm ngoài nhóm tình nguyện viên.
Trong nhóm giáo viên có người làm thiết kế. Mọi giáo viên đều là nghệ sĩ, nên ít nhất một người làm thiết kế cũng là nghệ sĩ.
Trong nhóm thực tập sinh có người làm phân tích. Theo quy tắc đầu, thực tập sinh này không thể đồng thời là quản lý.
Có một cầu thủ không làm trọng tài. Người này không thể là huấn luyện viên vì mọi huấn luyện viên đều phải làm trọng tài.
Có một phi công không làm giảng viên. Vì mọi phi công đều là kỹ sư, ta đã tìm được một kỹ sư ngoài nhóm giảng viên.
Đề xác nhận có người vừa đăng ký vừa là thành viên. Quy tắc dành cho thành viên loại người này khỏi nhóm nhà tài trợ.
Nếu một diễn viên cũng là ca sĩ thì người đó sẽ vừa là vũ công vừa là ca sĩ. Điều thứ hai loại trừ khả năng này.
Theo điều thứ ba, có người vừa lập kế hoạch vừa làm cố vấn. Điều thứ hai cho biết chính người ấy cũng thuộc nhóm điều phối viên.
Điều thứ ba xác nhận có ít nhất một giảng viên. Người đó làm nghiên cứu nên không thể đồng thời là kiến trúc sư.
Hai lần xuất hiện của “some” có thể chỉ hai nhà đầu tư khác nhau. Với nhà đầu tư là đối tác, quy tắc cuối cho biết người này không thể là nhà sáng lập.
Điều thứ hai xác nhận có người ký. Dù có làm chứng hay không, người ký này vẫn thuộc nhóm xác nhận theo điều thứ nhất.
Mọi người chạy bộ đều bơi và mọi người bơi đều đạp xe. Vì vậy, người chạy bộ nào cũng đạp xe, dù chiều ngược lại có thể không đúng.
Mỗi nhà sản xuất đều là người dẫn chương trình. Quy tắc thứ hai áp dụng cho mọi người dẫn chương trình, nên các nhà sản xuất cũng là khách mời.
Đề cho biết có người mua hàng nhưng không bán hàng. Nếu là môi giới, họ phải bán hàng theo điều thứ hai, nên người này không thể là môi giới.
Có người kiểm thử không có quyền quản trị. Người này không thể là lập trình viên vì mọi lập trình viên đều được cấp quyền đó.
Điều thứ ba xác nhận có phóng viên. Người này không thể là nhiếp ảnh gia, vì thế cũng không thể là dịch giả.
Câu đầu xác nhận có người vừa tư vấn vừa làm nhà thầu. Vì mọi nhà thầu đều biết đàm phán, người tư vấn này cũng vậy.
Đơn đã gửi nên thanh toán đã hoàn tất. Khoản thanh toán ấy khiến khách được báo. Hãy dùng điều 2 trước điều 1.
Nếu khách được báo thì hồ sơ phải được lưu. Hồ sơ chưa lưu nghĩa là khách chưa được báo. Vậy thanh toán cũng chưa thể hoàn tất.
Khách được báo nên hồ sơ không được lưu. Nếu đã gửi hàng thì hồ sơ phải được lưu, trái với điều vừa tìm.
Hồ sơ đã lưu nên hàng đã gửi. Thử giả sử chưa thanh toán, khi đó hàng không thể được gửi. Đó là lý do phải loại giả sử này.
Đèn chớp nên chuông báo không kêu. Nếu cổng mở, chuông phải kêu. Vậy cổng không mở.
Cổng mở nên còi không thể reo. Nếu đèn chớp thì còi phải reo, nên đèn không chớp. Vì thế chuông báo cũng không thể kêu.
Đèn chớp khiến còi im. Còi im thì cổng mở, và cổng mở thì chuông báo kêu. Còi và chuông là hai thiết bị khác nhau.
Chuông báo kêu nên đèn chớp. Nếu cổng mở, đèn sẽ không chớp. Cổng không mở cũng loại khả năng còi reo.
Công việc kết thúc khiến bản cập nhật bắt đầu, rồi quá trình dựng chạy. Nếu kiểm thử đạt, quá trình dựng lại không được chạy. Vậy kiểm thử không đạt.
Kiểm thử không đạt nên công việc chưa kết thúc. Nếu chưa cập nhật thì công việc phải kết thúc, điều vừa bị loại. Vì vậy cập nhật đã bắt đầu.
Cập nhật bắt đầu nên công việc kết thúc và kiểm thử không đạt. Nếu quá trình dựng không chạy thì kiểm thử phải đạt, trái với kết quả vừa có.
Cập nhật bắt đầu nên quá trình dựng không chạy. Nếu kiểm thử trượt thì quá trình dựng sẽ chạy. Vậy kiểm thử đã đạt.
Cửa hàng mở nên sự kiện diễn ra. Nếu đội không họp, sự kiện không thể diễn ra. Đội có họp nên giám đốc không thể tham dự theo điều 3.
Cửa hàng mở nên giám đốc vắng. Nếu đội không họp, giám đốc phải đến. Vậy đội có họp, loại khả năng sự kiện diễn ra.
Sự kiện không diễn ra nên cửa hàng không mở. Nếu đội không họp thì cửa hàng phải mở. Vậy đội họp và giám đốc tham dự.
Đội có họp nên sự kiện phải diễn ra. Điều đó đòi hỏi cửa hàng mở. Nếu giám đốc tới thì cửa hàng lại đóng, nên giám đốc vắng.
Lộ trình giữ nguyên nên phà không chạy. Nếu xe buýt không rời bến thì phà phải chạy, vậy xe buýt đã rời bến.
Xe buýt rời bến nên phà chạy. Thay đổi lộ trình sẽ khiến phà ngừng chạy, vậy lộ trình giữ nguyên. Do đó tàu phải dừng.
Xe buýt rời bến khiến lộ trình đổi. Nếu phà chạy thì lộ trình giữ nguyên, vậy phà không chạy. Lộ trình đổi cũng trực tiếp cho biết tàu không dừng.
Phà chạy nên xe buýt rời bến. Nếu tàu dừng thì xe buýt không rời bến, nên tàu không dừng. Vậy lộ trình không đổi.
`
    .trim()
    .split("\n");
const argumentChecks =
  `Ví dụ một cửa hàng lãi 100 triệu năm trước và 80 triệu năm nay. Lãi giảm 20 triệu nhưng cửa hàng vẫn có lãi.
Nina và Cal đã nhận hai giải. Nếu không trao thêm thì có hai người. Nếu giải thứ ba thuộc về người mới thì có ba người.
Sân ga có thể trống vì tàu vừa rời đi hoặc vì hôm nay không có chuyến nào. Một lần nhìn sân ga chưa phân biệt được hai chuyện ấy.
Thử 12 thẻ xanh cùng 12 thẻ đỏ. Hai màu mới bằng nhau. Thêm đúng một thẻ xanh thì xanh mới nhiều hơn nửa.
Xếp 32 cửa hàng nhận hàng tại chỗ trước. Chỉ còn 18 chỗ trống cho 29 cửa hàng giao hàng, nên ít nhất 11 cửa hàng phải có cả hai dịch vụ.
Giả sử bán trực tuyến 20 trên tổng 100. Sau tăng, con số là 26 trên 110, tức gần 24% thay vì 20%.
Thử giữ nguyên số tiền rồi chia cho ít lượt hơn. Mỗi lượt đã nhận phần lớn hơn. Khi tổng tiền còn tăng, mức bình quân càng cao.
Đếm từ 120 người được mời thì 60 người đậu là một nửa. Nếu chỉ xét 90 người làm xong, cùng 60 người ấy lại chiếm hai phần ba.
Nếu tháng Năm có 800 đơn và tháng Sáu có 2.000 đơn, tỉ lệ khiếu nại giảm từ 10% xuống 5% dù số khiếu nại tăng.
Với 1.000 món, ban đầu có 900 món ở nhóm lỗi 2% và 100 món ở nhóm lỗi 10%, tổng 28 lỗi. Đổi số lượng hai nhóm, dù tỉ lệ còn 1% và 9%, tổng lại thành 82 lỗi.
Vẽ một vòng gồm 70 khách gia hạn. Tô màu 20 khách nâng cấp bên trong vòng ấy. Những người còn lại trong vòng mới là nhóm cần đếm.
Nếu cả 101 lượt đều mất 8 phút thì trung vị vẫn là 8. Nếu 50 lượt nhanh hơn và 50 lượt chậm hơn thì trung vị cũng vậy.
Nếu tuyển 40 và đúng 40 người rời đi thì số nhân viên không đổi. Muốn tổng giảm phải có thêm ít nhất một người rời đi.
Mỗi phòng cử một nửa số người nên phòng đông nhất cử 15 trong 36 người. Chia cả hai số cho 3 để được tỉ lệ tối giản.
Hãy dùng hai tỉ lệ cách nhau 0,4 điểm phần trăm nhưng đều gần 46% hơn 45% hay 47%. Chữ số sau dấu phẩy đã bị mất khi làm tròn.
Nếu dồn 400 phút chậm vào 100 chuyến thì bình quân là 4. Nhưng 80 chuyến không dùng phút nào nên 20 chuyến còn lại phải gánh toàn bộ.
Bốn nhóm 14, 13, 12 và 1 người cộng lại đúng 40. Đếm lại từng công cụ sẽ được A có 28, B có 26 và C có 25. Không nhóm nào dùng cả ba.
Gạch 20 mục không đạt gì. Trong 180 mục còn lại, gạch tiếp toàn bộ 120 mục đạt Q, kể cả những mục đồng thời đạt P. Phần còn lại chỉ đạt P.
Chỉ xếp 50 bài đã qua phản biện lên bàn. Nhấc 35 bài được nhận ra. Còn 15 bài trên 50 bài ban đầu của nhóm này.
Cửa hàng mở thêm một giờ và bán được 10 món. Nếu cả 10 khách chỉ chuyển từ giờ cũ sang, cuối ngày vẫn bán đúng số món như trước.
Một kỹ thuật viên tới nơi không có mạng và cũng không tải sẵn tài liệu. Chỉ người ấy đã đủ khiến mục tiêu phục vụ tất cả không đạt.
Nếu năm trước có một sự kiện đặc biệt chỉ xảy ra một lần, số liệu cũ có thể đánh lạc hướng dự báo. Cần lý do để tin hai kỳ còn so được với nhau.
Đặt cả hai máy mới cạnh quầy nhưng mọi khách vẫn xếp hàng chờ nhân viên. Lúc này số máy tăng mà hàng chờ vẫn nguyên.
Mức phí giảm từ 100 xuống 80 vẫn vô ích với người chỉ có 50. Cần có người chuyển từ không trả nổi sang trả nổi.
Nếu mọi người bỏ dở do hệ thống gặp lỗi ở trang đầu, rút ngắn phần cuối sẽ không thay đổi quyết định của họ.
Một hành khách không có điện thoại vẫn đặt được nếu có người hỗ trợ. Điều cần giữ là khả năng đặt chuyến cho từng người.
Mua rẻ hơn 10 triệu nhưng tốn thêm 3 triệu bảo trì mỗi năm. Sau 5 năm chi thêm 15 triệu, vượt khoản tiết kiệm ban đầu.
Nếu chỉ hỏi độc giả thích một thể loại, bạn có thể nhận kết quả nhất trí mà vẫn hiểu sai phần đông độc giả.
Bản ghi chỉ mở được trong đúng giờ học vẫn khiến người trùng lịch bỏ lỡ bài. Họ cần truy cập được sau giờ đó.
Nếu một phương án ít phát thải mỗi chuyến nhưng cần gấp đôi số chuyến, hãy cộng các chuyến để giao đủ cùng một lô.
Một khóa học có thể dạy đúng kỹ năng nhưng toàn người đã thành thạo đăng ký. Khoảng thiếu kỹ năng của nhóm còn lại vẫn y nguyên.
Nếu trước đây có 10 lần bỏ sót và biện pháp mới ngăn được 2 lần thì đã có cải thiện. Không nhất thiết phải ngăn cả 10.
Bán bánh cũ thu thêm 50 nhưng khách bỏ mua bánh mới làm mất 60 tiền lãi. Doanh thu mới chưa bảo đảm lợi nhuận tăng.
Nếu tiết kiệm được một phút mà chẳng tài xế nào đổi lựa chọn thì thói quen đi lại vẫn như cũ.
Nếu mọi lần tra cứu đều buộc phải cầm bản gốc, bạn có thêm bản quét nhưng tài liệu gốc vẫn bị dùng nhiều như trước.
Một người mua vội lúc chờ chuyến bay có thể quyết định khác khi đi mua sắm ở nhà. Cần kiểm tra sự khác biệt đó trước khi áp dụng kết quả.
Nếu nhà tài trợ vẫn cho đúng 100 và quỹ góp thêm 100 thì tổng tăng, nhưng người tài trợ chưa hề thay đổi hành vi.
Dù đóng gói xong lúc 8 giờ hay 9 giờ, nếu cả hai kiện đều lên xe lúc 10 giờ thì khâu sau vẫn bắt đầu cùng lúc.
Thêm 20 lượt hôm nay nhưng mất 20 lượt ngày mai thì cả tuần không tăng. Hãy đếm số lượt thực sự mới.
Thử thêm một đồng nghiệp thích phần mềm. Ý kiến của hai người đầu không đổi nhưng kết luận về toàn công ty đã sai.
Giữ nguyên bảng tính và đổi bộ quần áo của người trình bày. Kết quả phép tính vẫn như cũ.
Thử một kế hoạch thứ ba, chẳng hạn chỉnh sửa một phần kế hoạch cũ. Chưa ai chứng minh lựa chọn này chắc chắn thất bại.
Che đi câu kết luận rồi đọc phần lý do. Nếu chỉ còn cùng một ý viết bằng từ khác thì bạn chưa có dữ kiện để kiểm tra ý đó.
Hai sự việc vẫn có thể nối tiếp nhau theo đúng thứ tự dù một thay đổi khác mới tạo ra kết quả. Cần biết nếu bỏ việc đầu thì việc sau có xảy ra không.
Cả phòng có thể cùng xem một bảng số liệu sai. Mức đồng thuận tăng lên nhưng chất lượng dữ liệu không đổi.
Giảm năm cuộc họp còn hai vẫn cho phép trao đổi qua những cuộc họp còn lại và qua tin nhắn. Phản bác việc ngừng giao tiếp đã đi xa hơn đề xuất.
Một sản phẩm chưa được thử có thể chưa có bằng chứng thất bại. Nó vẫn có thể thất bại ngay lần thử đầu tiên.
Hãy thử bỏ tên vận động viên ra và tìm số liệu về cơ sở dữ liệu. Thành tích trên sân không thay được phép đo này.
Một tệp nguyên vẹn vẫn có thể trượt vì sai định dạng. Biết một nguyên nhân gây lỗi chưa cho biết nguyên nhân duy nhất.
Bạn có thể nghỉ buổi gặp rồi được đồng nghiệp gửi lại tài liệu. Vẫn nhận được tài liệu dù không tham gia.
Dù giữ hay thay website, những năm đã bỏ ra cũng không lấy lại được. Hãy thử so hai phương án chỉ với chi phí và lợi ích tương lai.
Ba việc mỗi việc mất một ngày. Nếu việc sau phải đợi việc trước, bạn cần ba ngày dù không việc nào dài hơn một ngày.
Thử thêm một cửa hàng có bán cà phê nhưng đã đóng cửa. Chỉ một trường hợp như vậy đã đủ bác bỏ lời hứa bảo đảm tồn tại.
Thay từ “light” đầu bằng “không nặng”, từ sau bằng “phát sáng”. Một đồ vật nhẹ vẫn có thể tối đen.
Công ty có thể cho một người đổi giờ và vẫn yêu cầu mọi người theo lịch đã đăng ký. Kết cục sụp đổ chưa hề được chứng minh.
Một chi nhánh tăng 20 còn một nơi giảm 5. Tổng vẫn tăng 15, nên tổng tăng chưa cho biết từng nơi đều tăng.
Một cách làm cũ có thể dùng được nhiều năm dù cách mới nhanh hơn. Muốn biết cách nào tốt hơn, hãy thử cùng một việc với cả hai.
Từ 10 khiếu nại trên 100 đơn thành 15 trên 300 đơn. Số khiếu nại tăng nhưng cứ 100 đơn thì còn 5 khiếu nại.
Nếu loại mọi cửa hàng có doanh số giảm, ta sẽ không bao giờ tìm thấy ngoại lệ để kiểm tra dự báo. Hãy cố định danh sách cửa hàng trước khi xem kết quả.
Hãy giữ mọi thay đổi khác như nhau ở hai cửa hàng, chỉ bật nhạc ở một nơi. Chênh lệch lúc này mới giúp đánh giá riêng âm nhạc.
Thử so điểm ngay trước khóa học. Nếu nhóm tự đăng ký đã có điểm cao hơn từ trước, chênh lệch sau lớp có thể chỉ là chênh lệch cũ.
Bốc thăm trong các văn phòng tương tự để chọn nơi đặt cây. Như vậy người thích cây không thể tự chọn mình vào nhóm có cây.
Một đám cháy lớn vừa cần nhiều người ứng cứu vừa gây thiệt hại nặng. So các đám cháy lớn nhỏ lẫn lộn dễ gán nhầm thiệt hại cho lực lượng ứng cứu.
Hãy so những ngày mưa với nhau rồi những ngày nắng với nhau. Mưa có thể khiến cả người mua ô lẫn người gọi xe cùng tăng.
Nếu cả trang cũ và trang mới đều giảm bỏ giỏ hàng 5 điểm phần trăm thì mức giảm riêng của trang mới có thể bằng 0.
Viết giờ khách đặt chỗ lên giấy trước giờ hệ thống cập nhật. Một email gửi giữa hai mốc không thể thay đổi quyết định đã có.
Khách cần hỗ trợ nhiều có thể chủ động mua gói ưu tiên. Hãy xem số lần họ cần giúp đỡ trước khi nâng gói.
Nếu cùng một giờ làm nhưng đơn hôm nay chỉ cần nửa số thao tác, số đơn hoàn thành có thể tăng mà không cần đổi lịch.
So tháng này với cùng tháng các năm trước. Nếu năm nào cũng tăng vào tháng ấy thì mùa vụ có thể giải thích phần tăng vừa thấy.
Nếu toàn bộ người dùng máy cũ vào cùng một nhóm thì chia đôi số người vẫn lệch. Bốc thăm giúp giảm nguy cơ đó.
Dùng kính lúp tốt hơn có thể thấy nhiều vết xước hơn trên cùng một sản phẩm. Hãy giữ cách kiểm tra cố định trước khi so hai kỳ.
Một cửa hàng vừa gặp tuần xấu bất thường có thể tự bán tốt hơn tuần sau. Cần xem cửa hàng khởi điểm tương tự nhưng chưa được hướng dẫn.
Chia ngẫu nhiên những người đủ điều kiện thành nhóm nhận thư sớm và nhóm nhận thư muộn. So kết quả trước khi nhóm muộn nhận thư.
Nhân viên có thể được thưởng ngay cả khi không chuyển văn phòng. Ánh sáng tại nơi mới lại là một phần của chính sự thay đổi địa điểm.
Nếu biểu mẫu khó điền hơn thì ít người báo lỗi dù số lỗi thực không giảm. Kết quả kiểm tra độc lập giúp phân biệt hai khả năng.
Cho hai nhóm cùng mức giảm giá. Chỉ một nhóm được đổi phí giao hàng. Lúc đó phần chênh mới giúp đánh giá phí giao.
Người đi xe đạp có thể muốn ra ga mới. Hãy tìm đường có làn xe đạp mà không có ga mới để so riêng tác động của làn đường.
Thử bỏ những điểm thấp nhất khỏi một lớp rồi tính lại trung bình. Điểm tăng dù từng em còn lại không tiến bộ.
Tuyến cũ vắng xe hơn cũng giúp giao nhanh hơn. Hãy kiểm tra số kilômét trước khi đồng ý với lý do rút ngắn đường.
Nếu thu thêm 100 nhưng tốn thêm 120 thì doanh thu tăng mà lợi nhuận giảm. Hãy so phần tiền còn lại.
Một sản phẩm thay thế tạo nhiều rác hơn sau mỗi lần vứt bỏ sẽ làm mục tiêu giảm rác khó đạt nếu tần suất vứt vẫn giữ nguyên.
Dùng cùng bộ dữ liệu gần với công việc hằng ngày và giấu tên nguồn. Người chấm sẽ khó thiên vị vì biết ai tạo kết quả.
Đổi tên đường nhưng giữ nguyên quãng đường, phí và thời gian. Chi phí vận chuyển vẫn không đổi.
Mười chỗ trống lúc trưa không giúp mười người thiếu chỗ vào buổi sáng. Cần ghép cả vị trí và giờ cần dùng.
Câu dùng chữ “luôn luôn” phải đúng trong mọi trường hợp. Một ngoại lệ đáng tin là đủ để bác bỏ, dù còn hàng trăm ví dụ đúng.
Một vật dùng tốt ngày đầu vẫn có thể hỏng vào tháng sau. Theo dõi đủ lâu trong môi trường sử dụng thực mới trả lời được câu hỏi về độ bền.
Lập hai cột chi phí và chất lượng. Quy trình đã thử vừa giảm 8% chi phí vừa đạt mọi chuẩn dịch vụ nên vượt qua cả hai cột.
Giả sử chi nhánh ít doanh số nhưng vẫn góp 30 sau chi phí riêng. Nếu đóng cửa mà tiền thuê vẫn phải trả, công ty có thể mất khoản đóng góp ấy.
Một bộ lọc chặn mọi email sẽ bắt được toàn bộ thư rác. Nó cũng chặn hết thư thật, nên phải kiểm tra cả hai loại.
Nếu lỗi do hệ thống tự chuyển sai định dạng sau lúc nhập, người nhập có làm đúng hơn cũng không ngăn được lỗi ấy.
Cùng một dịch vụ, khu dân cư thưa có thể cần di chuyển xa hơn để phục vụ từng người. Kết quả ở khu đông dân chưa chắc giữ nguyên.
Hỏi thêm một nghìn người trong cùng một nhóm vẫn bỏ sót người ngoài nhóm. Hãy xem ai có cơ hội được chọn.
Cho một nhóm mới làm bài hôm nay rồi so điểm với đánh giá công việc độc lập về sau. Như vậy bạn thực sự kiểm tra khả năng dự báo.
Đổi tên dự án mà giữ nguyên các bước giao hàng thì thời gian giao không đổi. Tên gọi có thể loại khỏi danh sách cần điều tra trước.
So tổng số tiền phải trả trong cùng năm năm. Khoản rẻ lúc mua có thể tốn thêm mỗi tháng và đảo ngược kết quả.
Nhóm A tăng 10 điểm còn nhóm B giảm 2. Nếu hai nhóm đông bằng nhau, trung bình vẫn tăng 4. Hãy đọc từng nhóm trước khi kết luận mọi người đều có lợi.
Xếp 100 lượt từ nhanh đến chậm. Nhìn gần lượt thứ 99 giúp thấy người chờ rất lâu, dù phần lớn khách vẫn được phục vụ nhanh như cũ.
Khách đăng ký hôm nay vẫn có thể rời đi tháng sau. Theo dõi cùng nhóm khách qua nhiều kỳ để xem bao nhiêu người ở lại.
Một quy trình nhanh hơn có thể bỏ qua lỗi hiếm. Hãy kiểm tra cả số phút tiết kiệm và khả năng phát hiện trên bộ mẫu có sẵn những lỗi đó.`.split(
    "\n",
  );
