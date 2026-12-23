// Indexed by the stable IDs of the original numerical bank.
const mathInsights = `Lấy Q1 làm mốc. Hỏi số sản phẩm tăng thêm bằng bao nhiêu phần của Q1.
Dùng phần Research như một thước đo bằng tiền. Khi biết một phần trên biểu đồ đáng giá bao nhiêu đô, chênh lệch giữa hai phần khác cũng đổi ra tiền được.
Tưởng tượng mỗi quý chỉ có 100 đơn. Quý có nhiều đơn trực tuyến nhất chưa chắc có nhiều đơn trực tuyến nhất trên mỗi 100 đơn.
Gộp sản lượng vào một kho rồi chia đều cho bốn quý. Mức sau khi chia đều chính là sản lượng trung bình một quý.
Đo khoảng cách từ sản lượng thực tế đến vạch chỉ tiêu. Quý có sản lượng thấp vẫn có thể gần đích hơn nếu chỉ tiêu của nó cũng thấp.
Đổ hàng xuất khẩu của hai quý đầu vào một thùng, hàng nội địa vào một thùng khác. So hai thùng sau khi gộp, vì mỗi quý có thể bán số lượng khác nhau.
Coi toàn bộ ngân sách là một chiếc bánh. Cắt đi các phần đã biết trước, phần còn lại cho biết bạn được giữ bao nhiêu trong toàn bộ ngân sách.
Khách mới và khách quay lại trả hai giá khác nhau. Tách thành hai quầy, tính tiền từng quầy rồi mới cộng tiền.
Ghép hai cột của cùng một quý trước khi so với quý bên cạnh. Một cột giảm vẫn có thể đi kèm tổng tăng nếu cột kia tăng mạnh hơn.
Nếu tổng ngân sách là 100 đồng, Sales chỉ cầm 40 đồng. Chuyển một phần năm số tiền Sales đang giữ sẽ chuyển 8 đồng trên tổng 100.
Chia giá gốc thành mười phần rồi bỏ hai phần giảm giá.
Mỗi phần trong tỉ lệ tương ứng với một phong bì có cùng số tiền.
Hãy phát vé theo hai lượt. Sau lượt đầu chỉ giữ lại nhóm thỏa điều kiện thứ nhất. Ở lượt sau, chia chính nhóm nhỏ này thành bốn phần rồi chọn ba.
Thử giá gốc 100 đồng. Sau lần tăng giá, mỗi phần trăm được tính trên 120 đồng. Vì vậy cùng một tỉ lệ giảm sẽ lấy đi nhiều tiền hơn số vừa thêm.
Bạn đang hỏi cần giảm bao nhiêu để quay về mức cũ. Đứng ở giá mới và nhìn ngược lại, số tiền cần bớt phải so với mức đang trả.
Thử với 100 lượt truy cập. Từ 8 lên 12 lượt chuyển đổi là thêm 4 lượt. Nhưng so với 8 lượt ban đầu, thêm 4 lượt là thêm một nửa.
Hai tỉ lệ đều nhắc đến B. Hãy đổi cỡ các phần sao cho B được biểu diễn bởi cùng số phần ở cả hai dòng. Bây giờ mới so được A và C.
Chia vạch đo trên bể thành mười khoảng bằng nhau. Hai phần năm là bốn khoảng. Mức nước mới lên bảy khoảng nên lượng vừa thêm chỉ lấp ba khoảng.
Giữ nguyên số kỹ sư và thêm người vào nhóm khác. Muốn kỹ sư chiếm một nửa, tổng số người phải vừa bằng hai lần số kỹ sư.
Sau lần giảm thứ nhất, món hàng chỉ còn 90% giá cũ. Mỗi 100 đồng còn lại lại được giảm thêm 30 đồng. Khoản giảm thứ hai nhỏ hơn 30% của giá gốc.
Chỉ đọc các bước nhảy. Mỗi bước nhảy dài hơn bước trước.
Nếu chỉ nhân đôi, bạn luôn dừng ngay trước số cần đến một đơn vị. Thử bù đúng một đơn vị ở hai bước liền nhau.
Gộp mỗi hai bước thành một cặp. Đi tới 5 rồi lùi 2 thì sau mỗi cặp bạn tiến được 3. Kiểm tra xem chỗ trống nằm giữa hay cuối cặp.
Thử đi ngược từ một số nhỏ về số liền trước bằng cách nhân 3. Nếu khớp, đi xuôi chính là chia thành ba phần bằng nhau.
Xếp các chấm thành hình vuông có cạnh dài 2, 3 rồi 4 chấm. Khi cạnh tăng thêm một, cả số hàng và số cột cùng tăng.
Đặt một khung cửa sổ chỉ nhìn thấy hai số liền nhau. Cộng chúng lại rồi dịch khung một vị trí để kiểm tra số tiếp theo.
Thử dùng hai màu bút cho các vị trí lẻ và chẵn. Hai số đứng sát nhau thuộc hai dãy khác nhau, nên hãy so các số cùng màu.
Thử lấy từng số chia cho số ngay trước nó. Các số ban đầu tăng rất nhanh nhưng dãy số nhân lại tăng từng đơn vị.
Tách dấu ra khỏi độ lớn. Bỏ qua dấu, mỗi lượt được gấp đôi. Gắn lại dấu bằng cách đổi phía so với số 0 sau mỗi bước.
Đổi mỗi đơn vị thành bốn phần bằng nhau. Trừ 0,25 rồi 0,5 tương đương bỏ một phần rồi hai phần, nên bước kế phải bỏ ba phần.
Hãy coi mỗi chi nhánh có một ngăn thu và một ngăn chi. Tiền còn sau khi trả hết chi phí mới góp vào lợi nhuận chung.
So phần đạt được trên mỗi 100 trường hợp. Cùng thêm một trường hợp thành công sẽ có tác động lớn hơn ở nhóm ít người.
Hãy tưởng tượng toàn bộ hồ sơ được nộp vào cùng một nơi. Mẫu số phải gồm mọi hồ sơ, kể cả những hồ sơ không được tuyển.
Số còn trên kệ cuối ngày hôm trước chính là số có sẵn khi mở cửa hôm sau. Mỗi lượt nhập làm tăng số này, mỗi lượt bán làm giảm.
Chia chi phí mỗi nơi cho số đơn của chính nơi đó. Một nơi chi nhiều hơn vẫn có thể rẻ hơn trên từng đơn nếu xử lý nhiều đơn hơn.
Nếu bốn tháng đều vừa đúng trung bình mục tiêu thì tổng phải là bao nhiêu? Lấy tổng đó trừ ba tháng đã biết, phần thiếu thuộc tháng cuối.
Một món sinh lãi ít vẫn có thể mang về nhiều tiền nếu bán được nhiều. Hãy nhân lãi từng món với số món thật sự bán được rồi mới so.
Hình dung mỗi khu vực đều bắt đầu với 100 sản phẩm. So phần tăng trên mỗi 100 sản phẩm giúp loại ảnh hưởng của quy mô ban đầu.
Người được đếm phải vừa làm kỹ sư vừa làm từ xa. Khi tính tỉ lệ, đọc lại đề xem người đó được so với toàn công ty hay chỉ một phòng.
Hãy lập hóa đơn cho cả đơn hàng. Nếu chỉ giao một chuyến, bạn chỉ cộng một lần phí giao dù trong đơn có nhiều món.
Đổi số máy và số giờ thành tổng thời gian làm việc của tất cả máy.
Đồng hồ vẫn chạy qua cả hai chặng. Tốc độ trung bình là tổng số kilômét đi được trong toàn bộ thời gian ấy chia cho số giờ thực sự đã đi.
Đặt các món còn thừa cạnh những hộp đã đóng. Chúng vẫn cần chỗ để giao đi.
Thử lấy một nhóm 10 món theo đúng tỉ lệ bán. Tính tiền từng loại trong nhóm rồi chia tổng tiền cho 10 để biết bình quân mỗi món.
Hai vòi cùng góp nước vào một bể. Hãy tính phần bể mà mỗi vòi lấp đầy trong cùng một giờ rồi ghép hai phần ấy.
Tách khoảng thời gian ở nửa đêm. Đo từ lúc bắt đầu đến 24 giờ, rồi từ 0 giờ đến lúc kết thúc để không bị rối khi ngày thay đổi.
Vẽ một mét vuông sàn. Hãy đếm cả số viên theo chiều ngang và số hàng theo chiều dọc. Độ dài cạnh viên gạch chưa phải diện tích của nó.
Một giờ có 60 phút. Chia quãng đường một giờ cho 60 cho biết mỗi phút đi được bao xa. Ghép 25 phút như vậy thành quãng đường cần tìm.
Đổ thêm nước làm ly đầy hơn nhưng lượng nước ép nguyên chất vẫn còn nguyên. Cùng lượng nước ép đó giờ được chia cho thể tích lớn hơn.
Một ngày của ba người tương đương ba ngày của một người nếu năng suất bằng nhau. Chia số ngày công còn thiếu cho số người thực sự còn làm.
Một thừa số thấp hơn 50 một chút, thừa số kia cao hơn 20 một chút. Tích thật phải quanh mốc 50 nhân 20, đủ để loại các lựa chọn xa.
Tính trên 400 cho dễ rồi trả lại phần ứng với lượng đã làm tròn thêm. Khi số ban đầu được làm tròn lên, phần điều chỉnh phải trừ đi.
Đổi các lựa chọn về cùng thang đo. Ví dụ một phân số bằng 3/4 cũng có thể viết thành 0,75 hoặc 75%.
Làm tròn cả số bị chia và số chia để có một phép tính nhẩm. Khi hai lựa chọn quá gần nhau, quay lại số thật để kiểm tra.
Sau khi tính trong ngoặc, phép nhân và chia có cùng mức ưu tiên. Thực hiện lần lượt từ trái sang phải để biết số 4 nhân với kết quả nào.
Dấu phần trăm cho biết số phần trong 100. Nếu cả đơn vị là 100 phần thì 0,035 đơn vị tương ứng 3,5 phần.
Tưởng tượng cắt cùng một chiếc bánh thành 12 miếng. Một phần ba có 4 miếng, một phần tư có 3 miếng. Giờ bạn có thể trừ số miếng cùng cỡ.
Bắt đầu ở 20 nhóm, mỗi nhóm 12 món. Thêm một nhóm sẽ dời tổng đi 12. Xem mốc cần tìm nằm giữa hai tổng nào.
Cứ 1 triệu thì có 1.000 nhóm nghìn. Khi đổi sang đơn vị nhỏ hơn, con số đi kèm phải lớn lên để vẫn chỉ cùng một số tiền.
Hãy hình dung một hình vuông có diện tích đã cho. So với hình cạnh 25 và hình cạnh 26 xem diện tích nào gần hơn.
Mỗi học sinh đóng góp một điểm số vào trung bình chung.
Khi số phần tử chẵn, hai bên đều có một giá trị ở giữa. Lấy điểm nằm chính giữa hai giá trị đó sau khi đã sắp xếp.
Trước khi bỏ một điểm, khôi phục tổng điểm của cả năm lượt. Bỏ điểm 48 rồi chia tổng còn lại cho bốn lượt.
Nếu chia đều phần tăng của tổng cho mọi người thì mỗi người được thêm bao nhiêu? Đó cũng là mức thay đổi của trung bình.
Mỗi phần của bài chỉ đóng góp theo trọng số của nó. Trừ phần dự án đã đóng góp khỏi mục tiêu để biết phần thi còn phải mang về bao nhiêu điểm.
Mỗi lần một số xuất hiện, gạch một nét cạnh nó. Số có nhiều nét nhất có thể nhỏ hơn số lớn nhất trong dãy.
Trên nhiệt kế, từ âm 7 lên 0 là 7 độ. Từ 0 lên 13 thêm 13 độ. Ghép hai quãng bạn đã đi qua.
Bốn ngày đầu tạo ra một tổng. Mức bình quân năm ngày đòi hỏi một tổng mới. Phần chênh chỉ có thể đến từ ngày thứ năm.
Tính số sản phẩm lỗi thực tế ở từng lô trước. Lô lớn có nhiều sản phẩm hơn nên tỉ lệ của nó tác động mạnh hơn lên kết quả chung.
Đặt ba số chẵn cạnh nhau trên trục số. Hai số ngoài cách số giữa cùng hai đơn vị nên phần hơn và phần thiếu bù trừ nhau.
Bạn mua euro bằng đô la. Nếu một euro tốn 1,20 đô, hãy hỏi có thể lấy ra bao nhiêu nhóm 1,20 đô từ số tiền đang có.
Với mỗi 100 đồng thu về, phần vốn chiếm 80 đồng. Nếu đã biết số vốn thì phải tìm cả 100 phần từ 80 phần đó.
Khi bán một sản phẩm, bạn thu về giá bán nhưng phải trả chi phí làm ra nó. Chỉ số dư trên mỗi món mới giúp bù chi phí cố định.
Hãy đánh dấu mốc 5.000 trên trục doanh số. Hoa hồng chỉ tính cho đoạn vượt mốc nên phần bên dưới không tham gia phép nhân.
Nếu hàng có giá 100 đồng trước thuế thì hóa đơn là 110 đồng. Thuế là 10 trong 110 đồng trên hóa đơn, dù thuế suất bằng 10% giá hàng.
Thử bắt đầu với 100 đồng. Năm đầu thành 110. Sang năm sau, phần tăng thêm cũng được tính trên 10 đồng vừa có thêm.
Một gói đắt hơn lúc đăng ký nhưng tiết kiệm dần theo mỗi lần dùng. Đếm bao nhiêu lần tiết kiệm thì vừa bù hết chênh lệch ban đầu.
Chia giỏ hàng thành từng nhóm đủ điều kiện khuyến mãi. Chỉ áp dụng ưu đãi cho nhóm đủ số món rồi tính riêng số lẻ còn lại.
Nếu cả thị trường cũng lớn lên thì doanh số tăng chưa chắc kéo thị phần lên. So doanh số với tổng thị trường của đúng thời điểm.
Hãy hình dung hai cửa kiểm tra nối tiếp. Đơn đi qua cửa thứ nhất mới có cơ hội qua cửa thứ hai, nên lượt sau dùng số đơn còn lại.`.split(
  "\n",
);
mathInsights.push(
  ...`Nếu 100 người chỉ được chọn một trong hai phương án, chọn A xong thì tất cả người còn lại thuộc B. So hai nhóm trên 100 người trước khi chuyển về 480 người.
Hình dung có 120 ô việc cần đánh dấu. Đếm số ô còn trống rồi so với cả bảng ban đầu.
Từ 4% về 2% là giảm 2 điểm phần trăm nhưng số lỗi đã giảm một nửa nếu tổng số sản phẩm giữ nguyên. Hãy làm phép so tương tự với hai mốc trong đề.
Mỗi 100 đồng lương ban đầu đã thành 115 đồng. Chia lương mới cho 115 để tìm giá trị một phần rồi ghép lại 100 phần.
Sau hai lần biến động, hãy xem 84 là điểm xuất phát mới. Để trở lại 100 cần thêm 16 trên chính mức 84.
Tách 96 thành 64 và 32.
Nếu sau tăng trưởng mỗi 100 lượt ban đầu thành 125 lượt, hãy đếm có bao nhiêu nhóm 125 trong 15.000 lượt mới rồi đổi từng nhóm về 100.
Chỉ nhân viên tạm thời rời đi. Tưởng tượng 40 nhân viên chính thức trên mỗi 100 người ban đầu. Muốn 40 người này chiếm một nửa thì tổng mới chỉ còn 80.
Mức tăng là khoảng cách giữa hai điểm. Muốn biết khoảng cách ấy lớn đến đâu, so nó với mức lúc bắt đầu.
Hoàn thành 108% nghĩa là làm đủ mục tiêu gốc rồi thêm 8 phần trên mỗi 100 phần ban đầu. Đừng dừng ở số vượt mục tiêu.
Hãy tưởng tượng quỹ lương là một chiếc bánh chia đều cho nhân viên. Bánh lớn hơn mà số người lại ít hơn nên mỗi phần tăng vì cả hai thay đổi.
Chọn mốc cũ là 100 để thấy rõ khoảng cách từ 80 đến 108. Khi tính phần trăm cần tăng, đứng ở mức 80 vừa giảm xuống.
Hãy lập hai hóa đơn thu chi cho hai thời điểm. Thay đổi của tiền còn lại phụ thuộc cả phần thu lẫn phần chi.
Thử lấy 100 gói. Trong đó có 6 gói giao trễ. Chỉ một phần tư của chính 6 gói này vừa trễ vừa hỏng.
Cho mỗi bộ phận bắt đầu ở 100 đồng. Sau khi tính tổng mới cần đạt của cả hai, trừ phần của bộ phận tăng trưởng để tìm phần còn lại.
Xếp 180 mẫu vào chín khay bằng nhau. Nhóm nhỏ nhận bốn khay, nhóm lớn nhận năm khay.
Ghép bốn phần bút đỏ với bốn phần bút xanh. Ba phần đỏ còn thừa chính là 45 chiếc chênh lệch.
Viết số thập phân bằng số phần nghìn rồi chia cả hai số của phân số cho cùng một thừa số. Giá trị phần lấy ra không thay đổi.
Dùng một đoạn 1 cm trên bản vẽ để hình dung độ dài thật. Sau khi nhân theo tỉ lệ, bạn vẫn đang cầm một kết quả tính bằng centimet.
Mỗi đô A đưa sang B làm A ít đi một và B nhiều thêm một. Khoảng cách vì thế thu hẹp hai đô sau mỗi đô được chuyển.
Ba phần bơ là mốc để tìm một phần.
Số vật màu xanh không đổi nên có thể dùng nhóm này để nối hai tỉ lệ. Xem màu đỏ tăng hoặc giảm bao nhiêu phần so với cùng nhóm xanh.
Phần phải trả ở lần hai được lấy từ số tiền đang còn trong ví. Hãy vẽ phần còn lại sau tiền thuê rồi chia tiếp phần ấy.
Hãy xếp kiện hàng thành tám phần cùng khối lượng. Ba phần đã cân là 54 kg nên năm phần chưa cân có thể tính từ khối lượng một phần.
Mỗi lít dung dịch 10% thiếu 12 điểm so với đích 22%. Mỗi lít 40% lại dư 18 điểm. Cần nhiều dung dịch loãng hơn để cân bằng phần dư này.
Tường thật ngắn còn ba phần tư thì nét trên bản vẽ cũng ngắn còn ba phần tư. Đoạn vẽ vẫn tính bằng centimet.
Chia phần của B thành hai túi bằng nhau. Khi đó A nhận một túi, B hai túi và C ba túi. Có sáu túi để chia 780 đô.
Hãy coi năm vé là một bó. Tìm số bó trước rồi đếm loại vé đề hỏi trong từng bó.
Từ sáu phần tám còn ba phần tám, tức đã lấy ra ba phần tám hộp. Khi biết sức chứa, hãy đếm cả chỗ trống cũ và chỗ vừa giải phóng.
Bạn có thể tưởng tượng rót nhiên liệu thành từng chai một lít. Tính sản lượng của một chai rồi mới tính bảy chai.
Trên trục số, mỗi lần đi lùi cùng một đoạn. Thử đo hai đoạn liền nhau để kiểm tra trước khi lùi tiếp.
Nếu nhân đôi một số trong dãy, bạn vượt quá số kế tiếp đúng một đơn vị. Bớt phần dư đó sau mỗi lần nhân.
Ghi riêng các bước nhảy thứ 1, 3, 5 rồi đọc các bước thứ 2, 4. Một nhóm đứng yên trong khi nhóm kia thay đổi.
Hãy tưởng tượng các khối hộp có ba chiều bằng nhau. Số viên nhỏ để ghép một khối bằng độ dài cạnh nhân với chính nó ba lần.
Thử gấp đôi một số để trở lại số đứng trước. Nếu khớp, đi về phía sau dãy phải lấy một nửa.
Dãy ban đầu có vẻ tăng nhanh. Viết các khoảng cách xuống một hàng mới để thấy mỗi khoảng tiếp theo chỉ dài thêm hai đơn vị.
Đánh dấu ranh giới sau mỗi cặp thao tác. Nếu bước vừa rồi là cộng, đừng lặp lại nó khi lượt kế là nhân.
Tách dấu cộng trừ ra khỏi độ lớn. Đọc riêng độ lớn để nhận ra những số hình vuông rồi gắn lại dấu theo lượt.
Khoanh từng cặp số. Phép đi từ đầu đến cuối một cặp khác phép đưa bạn sang cặp mới.
Thay vì trừ hai số liền nhau, thử xem số sau chứa được bao nhiêu lần số trước. Cùng hệ số vẫn dùng được với số thập phân.
Đặt hai nơi bán hàng vào cùng một báo cáo. Chỉ cộng số đã bán, tránh cộng cả hàng còn trong kho.
Nếu mỗi đội đều nhận 100 trường hợp, đội nào giải quyết được nhiều nhất? Chia từng số đã xử lý cho số được giao của chính đội đó.
Cùng một đồng chi ra tạo được bao nhiêu đồng thu ròng? Trước khi chia cho chi phí, hãy lấy phần thu đã trừ chi phí.
Mỗi ghế có khách làm số ghế trống bớt đi một. Trừ riêng trên từng chuyến rồi mới gộp hai số chỗ còn trống.
Gạt các đơn hoàn trả ra trước khi nhân với đơn giá. Hai dòng sản phẩm có giá khác nhau nên phải tính tiền từng dòng.
Đọc xem một đơn vị ngoại tệ đổi được bao nhiêu USD. Chỉ sau khi đổi xong cả hai khoản mới có thể cộng chúng.
Vượt dự báo 10 và hụt 10 đều cách dự báo cùng một đoạn. So độ dài đoạn đó thay vì so dấu cộng hay trừ.
Hãy coi tất cả đơn hàng là một lô duy nhất. Đếm số đơn đúng giờ trong lô đó rồi chia cho tổng số đơn. Chỉ làm tròn ở cuối.
Hai nơi phải cùng hoạt động. Ngay khi một nơi cạn hàng thì điều kiện này chấm dứt, dù nơi kia vẫn còn hàng.
Tách từng máy ra và xem nó làm được bao nhiêu trong đúng một giờ. Gộp các tốc độ nếu máy cùng chạy.
Muốn biết một quý chiếm bao nhiêu phần của năm, hãy gom đủ bốn quý vào tổng. Đơn vị nghìn xuất hiện ở cả hai số nên tự triệt tiêu khi chia.
Tăng từ 200 lên 300 nghĩa là cứ hai phần ban đầu được thêm một phần. Khi lặp lại, dùng ba trăm làm mốc mới.
Đọc từ quý đầu tiên theo thời gian. Chạm đúng vạch mục tiêu chưa phải vượt qua vạch đó.
Chỉ so hai quý đứng cạnh nhau. Kẻ một đoạn nối từng cặp rồi đo mức thay đổi của mỗi đoạn.
Mỗi quý phải đạt 350 đơn vị. Gộp bốn chỉ tiêu rồi so với tổng thực tế để phần vượt của quý này bù được phần thiếu của quý khác.
Ghép Q1 và Q2 thành nửa đầu năm. Ghép Q3 và Q4 thành nửa sau. Cùng chia hai tổng cho một số để tỉ lệ dễ đọc hơn.
Giá bán đổi giữa năm. Hãy tính tiền hai quý đầu theo giá cũ rồi tính hai quý sau theo giá mới.
Từ 400 xuống 250 có ít đi 150. So số giảm với lúc còn 400 để biết phần đã mất.
Tìm hai đầu cao và thấp của biểu đồ. Khoảng cách giữa chúng không phụ thuộc hai quý nằm ở giữa.
Một ngày bất kỳ trong năm có thể thuộc quý dài hơn hoặc ngắn hơn. Lấy tổng cuộc gọi chia cho số ngày thực làm của cả năm.
Nhân cả hai số trong phép chia với 100 giống như đổi cả hai về cùng một đơn vị nhỏ hơn. Số lần số này chứa số kia không đổi.
Một phần năm của 2.000 là 400. Một số hơi lớn hơn 2.000 và một tỉ lệ hơi nhỏ hơn một phần năm khiến hai sai lệch bù nhau một phần.
Hãy hoàn tất từng phép chia ở hai bên dấu cộng. Cộng trước sẽ thay đổi số mà bạn đang chia.
Đổi các số gần tròn về số dễ tính để ước lượng. Chỉ dùng phép tính chi tiết hơn khi hai đáp án đều sát mốc này.
Đổ hết lượng nước vào các cốc 125 ml. Muốn đếm cốc, hãy đổi cả bình về mililit trước.
Cùng bỏ hai chữ số 0 tận cùng ở cả số bị chia và số chia. Bạn đang đếm cùng số nhóm nhưng mỗi nhóm được ghi bằng đơn vị lớn hơn.
Hai số đều cách 50 một đoạn bằng nhau về hai phía. Tích bằng 2.500 trừ đi bình phương của đoạn đó, nên cặp gần 50 nhất thắng.
Nếu làm tròn từng khoản, các phần lẻ có thể mất đi trước khi kịp cộng lại. Phải cộng đúng mọi khoản rồi mới so phần lẻ với 0,5.
Một món xấp xỉ 12,5 đô, tám món gần 100 đô. Dùng mười nhóm như thế để hình dung chi phí của khoảng 80 món.
Tua ngược chuỗi thao tác. Gỡ phép nhân cuối bằng phép chia trước, rồi mới gỡ phép chia ban đầu bằng phép nhân.
Nếu chia đều cho tám người rồi thêm người thứ chín thì tổng mới phải đủ cho cả chín người. Trừ tổng cũ để tìm phần người mới mang đến.
Khôi phục tổng của cả 12 người từ mức bình quân. Hai nhóm đã biết chiếm 11 người, vì vậy phần còn lại thuộc đúng một người.
Xếp năm số từ nhỏ tới lớn. Sau khi gạch số nhỏ nhất và lớn nhất hai lần, chỉ còn số chính giữa.
Thử gộp các hóa đơn vào một túi rồi chia tiền cho tổng số món. Nhóm mua nhiều đóng góp nhiều món hơn vào giá bình quân.
Mỗi người ở mức 80 đóng góp dư 8 so với mốc 72. Mỗi người ở mức 60 thiếu 12. Phần dư của 18 người phải vừa bù đủ phần thiếu.
Mức bình quân của năm lượt cho biết tổng thời gian cần đạt. Bốn lượt đã dùng 52 phút nên lượt cuối chỉ còn phần chênh.
Trung bình tăng 3 nghĩa là nếu chia đều, mỗi người trong sáu người đều tăng 3. Tổng cần tăng nhiều hơn mức tăng của riêng trung bình.
Dồn kết quả của ba ngày vào một rổ rồi chia đều lại. Ngày cao hơn trung bình sẽ bù cho ngày thấp hơn.
Thay đổi giá trị ở đầu dãy có thể làm tổng thay đổi. Hãy kiểm tra xem sau khi xếp lại, vị trí chính giữa có còn chứa cùng một số không.
Hai khoảng ba tháng đều có tháng Hai và tháng Ba. Trừ hai tổng cho nhau thì hai tháng chung biến mất, chỉ còn tháng Tư so với tháng Một.
Trên bản đồ hãy gạch phần đường đã đi. Trên đồng hồ cũng trừ phần thời gian đã dùng. Tốc độ cần đạt phụ thuộc hai phần còn lại.
Coi toàn bộ công việc là một thanh dài. Mỗi ngày mỗi người tô thêm phần của mình. Cộng các phần đã tô rồi mới tính phần còn trắng.
Ba phần tư giờ là 45 phút vì một giờ có 60 phút. Viết 1 giờ 45 thành 1,75 giờ để dùng cùng đơn vị với vận tốc.
Đổi tám phút thành giây rồi đếm trong từng ấy giây có bao nhiêu khoảng 45 giây. Mỗi khoảng tương ứng cùng số kiện.
Hai chặng dài bằng nhau nhưng chặng chậm chiếm nhiều giờ hơn. Cộng thời gian trước khi chia tổng quãng đường để tốc độ chậm có đúng sức nặng.
Trong một giờ hai xe cùng rút ngắn khoảng cách. Mỗi xe góp một đoạn nên hãy cộng hai đoạn đó.
Trong lúc nước vào, cống vẫn lấy nước đi. Sau một giờ chỉ phần chênh giữa lượng vào và ra còn trong bể.
Khi đầu tàu đi hết sân ga, đuôi tàu vẫn còn ở phía sau. Để đuôi tàu qua hết sân ga, đầu tàu phải đi thêm cả chiều dài tàu.
Sau mỗi giờ xe sau chỉ thu hẹp khoảng cách bằng phần chạy nhanh hơn xe trước. Dùng phần hơn này để bù quãng đường đi trước.
Gộp thời gian làm việc của từng máy thành số phút máy. Khi tăng số máy chạy song song, chia lượng phút đó cho số máy mới.
Lập giá niêm yết trước rồi mới tính giảm giá trên số vừa lập. Tiền còn sau giảm phải so với vốn để tìm lãi.
Lập riêng hai phép thu trừ chi cho hai thời điểm. So phần còn lại của hai phép tính thay vì chỉ so doanh thu.
Hãy chia toàn bộ hóa đơn thành các phần bằng nhau cho từng món. Mỗi phần cho biết chi phí thực của một món.
Lấy giá bán trừ khoản lãi để tìm số vốn bỏ ra. Tỉ lệ cộng thêm trên vốn dùng chính số vốn này làm mốc.
Mỗi món bán ra chỉ còn 10 đô sau khi trả chi phí riêng. Số dư phải bù đủ cả chi phí cố định lẫn phần lãi mục tiêu.
Lãi suất ghi theo cả năm. Khoản tiền chỉ được gửi chín trong mười hai tháng, nên lấy ba phần tư tiền lãi cả năm.
Đổi tiền trước rồi tính phí trên số vừa đổi. Nếu phí bằng 2 đồng trên mỗi 100 đồng, bạn giữ lại 98 đồng.
Tính phần đóng góp của tất cả khách rồi mới trừ tiền quảng cáo. Chi phí của chiến dịch chỉ phải trừ một lần.
Dù chưa bán món nào, bạn đã phải trả phần cố định. Sau đó mỗi món làm chi phí tăng thêm cùng một lượng.
Cứ bán được một món 50 đô, nền tảng thu 6 đô theo tỉ lệ và thêm 2 đô cố định. Còn phải trừ giá vốn trước khi tính phần lãi.
Hãy hình dung hai trạm liên tiếp. Chỉ những món qua được trạm chất lượng mới có mặt ở trạm giao hàng.
Thử bán cả 120 vé theo giá trẻ em. Mỗi lần đổi một vé thành vé người lớn, số tiền tăng đúng 6 đô. Số lần đổi phải bù vừa chênh lệch doanh thu.
Sau lần bán đầu, ghi lại số hàng còn trên kệ. Hàng mới nhập làm thay đổi số lượng dùng để tính ở lượt tiếp theo.
Đánh dấu lượng dữ liệu đã nằm trong gói. Chỉ đoạn vượt vạch đó bị tính phụ phí. Kiểm tra xem thuế đánh trên tổng nào.
Hãy thử với 100 đồng quyên góp. Trừ chi phí quản lý còn 92 đồng, trừ chi phí vận chuyển còn 69 đồng. Dùng tỉ lệ này để lần ngược từ số cuối về số đầu.
Một lô có 25 món nhưng trung bình chỉ 24 món đạt. Khi cần giao đủ hàng đạt, phải dựa trên 24 món sử dụng được của mỗi lô.
Một phòng dùng ba đêm tương đương ba đêm phòng. Hãy gom đủ tiền phòng và các khoản của cả đoàn rồi chia cho số người.
Cả hai chiếc xe bán cùng giá nhưng chiếc bán lỗ ban đầu đắt hơn. Tìm riêng giá vốn từng chiếc rồi cộng lại mới biết lãi hay lỗ.
Cộng trả lại mã giảm giá để khôi phục hóa đơn. Trừ phí cố định, phần còn lại mới là tiền tính theo quãng đường.
Không phải ai đăng ký cũng có mặt. Hãy đếm người đến trước rồi mới áp dụng tỉ lệ trả tiền trong nhóm đó.
Trừ các khoản phải chi trước khi mua hàng. Chia ngân sách còn lại cho giá một gói để biết mua trọn được bao nhiêu gói.
Chỗ trống không tạo ra doanh thu vé. Tìm số ghế có khách trước rồi mới tính tiền theo đầu người.
Ca thứ hai chạy chậm hơn nên có sản lượng riêng. Cộng đủ sản lượng hai ca rồi loại hàng lỗi một lần trên tổng.
Hãy hình dung số dư 900 là bốn trong mười phần bằng nhau. Một phần là 225 nên mười phần cho biết số ban đầu.
Sau khi tính đủ số quyển, chia thành từng gói. Nếu còn thiếu dù chỉ một quyển, vẫn phải mua nguyên một gói nữa.
Hình dung người mua lần lượt đi qua các cửa. Ở mỗi cửa chỉ một phần đi tiếp. Tỉ lệ của cửa sau áp dụng cho những người đã qua cửa trước.
Đổi số ngày hoàn tất thành phần công việc làm được trong một ngày. Dùng tốc độ mới cho phần còn lại sau khi cách làm thay đổi.
Đổi toàn bộ khối lượng về gam rồi bỏ phần hao hụt. Chỉ phần thực sự dùng được mới đem chia thành từng phần.
Sáu người chuyển nơi làm việc vẫn thuộc công ty. Bớt sáu bên tại chỗ thì phải thêm sáu bên từ xa, tổng vẫn bằng 60.
Dùng sức chứa cả bể làm mốc. Phần trăm còn thiếu cho biết đoạn cần đổ thêm, nên nhân đoạn ấy với 600 lít.`.split(
    "\n",
  ),
);

const numberStarts =
  `Chỉ nhìn sản phẩm A ở Q1 và Q3. Nếu gọi một thùng hàng Q1 là 100%, bạn cần so phần bán thêm với thùng nào?
Phần Research đã có giá tiền. Khoảng cách giữa Sales và Operations lớn bằng mấy phần của Research?
Hãy tưởng tượng mỗi quý đều có 100 đơn. Quý nào có nhiều đơn online nhất trên cùng 100 đơn ấy?
Nếu gom sản lượng cả năm rồi chia đều cho từng quý, mỗi quý nhận bao nhiêu?
So cột chỉ tiêu với cột thực tế từng quý. Khoảng hụt lớn nhất nằm ở cặp cột nào?
Hãy lập hai nhóm cho nửa đầu năm. Mỗi nhóm cần lấy những quý nào trước khi so tỉ lệ?
Tô kín phần của Sales và HR trên vòng tròn. Phần chưa tô chiếm bao nhiêu phần của cả vòng?
Ở Q2, nếu để tiền của khách mới và khách quay lại vào hai ngăn, mỗi ngăn thu theo mức giá nào?
Thử cộng hai loại trong cùng một quý rồi so với quý ngay sau. Tổng nào giảm mạnh nhất?
Khoản chuyển sang HR được lấy từ riêng Sales. Nếu chia Sales làm năm phần bằng nhau thì một phần lớn đến đâu so với cả vòng?
Hãy hình dung giá cũ là mười phần bằng nhau. Sau giảm giá, số tiền đang trả ứng với mấy phần?
Hãy phát tiền vào các phong bì bằng nhau theo tỉ lệ 3 và 5. Bạn cần bao nhiêu phong bì cho cả hai bên?
Khoanh riêng vé bán online. Khi hoàn một phần tư, người ta đang lấy một phần tư của nhóm nào?
Thử với món đồ giá 100 đồng. Hai lần thay đổi 20% có dùng cùng một mức giá ban đầu không?
Bạn đang đứng ở giá mới và muốn quay lại giá cũ. Phần phải bớt nên so với giá nào?
Hãy viết hai tỉ lệ như số lượt thành công trên 100 lần. Đề hỏi số lượt chênh nhau hay tốc độ tăng?
Hai dòng đều có B. Làm sao để số phần của B giống nhau ở cả hai dòng mà vẫn giữ đúng tỉ lệ?
Chia chiều cao của bể thành mười vạch. Mực nước đi qua mấy vạch sau khi thêm nước?
Chỉ nhóm thiết kế được thêm người. Khi mỗi nhóm chiếm một nửa, số người thiết kế phải bằng số người ở nhóm nào?
Hãy dùng hóa đơn 100 đồng. Sau lần giảm đầu, lần giảm thứ hai sẽ tính trên bao nhiêu đồng?
Ghi riêng quãng nhảy từ số đầu sang số thứ hai, rồi từ số thứ hai sang số thứ ba. Quãng nhảy thay đổi thế nào?
Thử nhân đôi số đầu. Cần thêm hoặc bớt bao nhiêu để tới số kế tiếp?
So bước thứ nhất với bước thứ ba, rồi bước thứ hai với bước thứ tư. Hai phép tính nào thay phiên nhau?
Thử chia số đứng trước cho số ngay sau. Kết quả có giữ nguyên khi sang cặp kế không?
Hãy thử xếp các số chấm thành những hình vuông. Độ dài mỗi cạnh tăng thế nào?
Thử dùng hai số liên tiếp để tạo số thứ ba. Cách làm đó có đúng với cặp kế tiếp không?
Tách các vị trí 1, 3, 5 ra một hàng. Ô trống sẽ tiếp nối hàng này hay hàng còn lại?
Muốn từ một số đến số kế tiếp, mỗi lần phải nhân với bao nhiêu? Viết các hệ số đó ra riêng.
Che dấu âm để tìm quy luật về độ lớn. Khi mở lại, ô sắp tới cần dấu gì?
Hãy đổi mỗi số thành số phần trăm của một đơn vị rồi so khoảng cách giữa hai số cạnh nhau.
Nếu mỗi chi nhánh tự trả chi phí từ doanh thu, phần tiền còn lại của cả ba là bao nhiêu?
Nếu mỗi chi nhánh cùng bán được 100 đồng, nơi nào giữ lại được nhiều tiền lãi nhất?
Gộp tất cả ứng viên vào một danh sách. Bạn sẽ đếm số người trúng tuyển trên tổng số người nào?
Hãy tưởng tượng kho có hai cửa, một cửa nhập và một cửa bán. Khoản nào làm tồn kho tăng, khoản nào làm nó giảm?
Đưa từng kênh về chi phí để có đúng một đơn bán thành công. Bạn cần chia cho cột nào?
Dùng mức trung bình để tìm tổng của bốn tháng. Nếu đã có ba tháng thì còn thiếu phần nào?
Một sản phẩm lãi ít mỗi món nhưng bán nhiều có thể thắng không? Hãy thử tính cho cả lô.
Nếu hai vùng cùng tăng 10 món nhưng quy mô ban đầu khác nhau, vùng nào có tốc độ tăng lớn hơn?
Từ “all staff” bao gồm những phòng nào? Khoanh riêng nhóm kỹ sư làm từ xa trong tổng ấy.
Với mỗi nhà cung cấp, lập hóa đơn cho 100 món. Phí giao hàng xuất hiện mấy lần trên một hóa đơn?
Bốn máy chạy ba giờ tương đương bao nhiêu giờ của một máy? Thử tìm số món làm ra sau một giờ máy chạy.
Xe đi hai đoạn xa bằng nhau. Nó có dành thời gian bằng nhau trên từng đoạn không?
Sau khi xếp đầy từng hộp 12 món, còn món nào chưa có chỗ không?
Hãy tách các cốc được bán theo từng mức giá. Chi phí mua vào áp dụng cho nhóm nào?
Trong cùng một giờ, mỗi máy bơm đầy bao nhiêu phần bể? Hai phần đó có cộng được với nhau không?
Đặt mốc 0 giờ giữa thời điểm đi và đến. Mỗi phía có bao nhiêu phút?
Hãy đo cạnh viên gạch và cạnh sàn bằng cùng một đơn vị. Mỗi hàng đặt vừa mấy viên?
Đồng hồ xe ghi tốc độ theo giờ. Khoảng 25 phút chiếm bao nhiêu phần của một giờ?
Khi chỉ thêm nước, lượng nước ép nguyên chất có thay đổi không?
Trong nửa đầu thời gian dự kiến, sáu người đã làm được phần nào của công việc? Ai sẽ chia nhau phần còn lại?
Đổi mỗi thừa số thành số tròn gần nhất. Kết quả ước tính nằm gần lựa chọn nào?
Thử với 400 thay cho 398. Bạn đang ước tính cao hơn hay thấp hơn kết quả thực?
Đổi mỗi phân số sang số thập phân. Những số nào vượt mốc ba phần tư?
Thay số bị chia bằng 6.000 và số chia bằng 30. Bạn có thể nhẩm nhanh thương gần đúng không?
Khoanh phần trong ngoặc và phần có số mũ. Sau khi tính chúng, phép chia và nhân còn lại được đọc theo thứ tự nào?
Nếu mỗi đơn vị gồm 100 phần, 0,035 đơn vị chiếm bao nhiêu phần?
Muốn lấy đi ba phần tư, bạn có thể chia cả phần ba và phần tư thành các miếng cùng cỡ nào?
Tìm bội của 12 gần 250 nhất ở phía dưới. Muốn vượt 250 cần thêm mấy nhóm 12?
Một triệu chứa bao nhiêu nghìn? Hãy đổi đơn vị của cả phần nguyên và phần thập phân.
Tìm hai số nguyên liên tiếp có bình phương nằm hai phía của 630. Bình phương nào gần hơn?
Nếu chia đều điểm cho từng học sinh, lớp đông hơn góp bao nhiêu vào tổng?
Xếp sáu số từ nhỏ đến lớn. Có một hay hai vị trí nằm chính giữa?
Năm số cùng có trung bình 32 thì tổng là bao nhiêu? Bỏ 48 đi còn mấy số để chia?
Việc ghi sai làm hụt bao nhiêu điểm trong tổng? Chia phần hụt ấy cho bao nhiêu bài?
Nếu điểm cuối có mười phần, dự án góp mấy phần và bài thi góp mấy phần?
Mỗi lần gặp một số, gạch một vạch cạnh số đó. Số nào có nhiều vạch nhất?
Từ nhiệt độ thấp nhất đi lên tới 0 độ, rồi tới mức cao nhất. Bạn đi qua tổng cộng bao nhiêu độ?
Ngày thứ năm phải bù mức tăng trung bình cho mấy ngày? So tổng cần có với tổng bốn ngày đầu.
Thử đếm số sản phẩm lỗi ở từng lô. Hai lô có cùng số sản phẩm để lấy trung bình hai tỉ lệ không?
Ba số chẵn liên tiếp cách đều nhau. Số nào đứng đúng ở mức trung bình?
Nếu mỗi euro tốn 1,20 đô, có bao nhiêu nhóm 1,20 đô trong khoản tiền đang có?
Hãy chia giá bán thành phần vốn và phần lãi. Đề lấy giá bán hay vốn làm mốc cho 20%?
Mỗi lần bán thêm một sản phẩm, sau khi trừ chi phí riêng còn bao nhiêu để bù chi phí cố định?
Gạch phần doanh số chưa vượt ngưỡng. Phần nào còn lại được hưởng hoa hồng?
Hóa đơn đã gồm thuế. Nếu trước thuế là 100 phần thì số đang trả tương ứng bao nhiêu phần?
Nếu năm đầu bắt đầu từ 100, năm thứ hai bắt đầu tính lãi trên số nào?
Gói có phí ban đầu cao hơn tiết kiệm bao nhiêu cho mỗi lượt? Khi nào bù hết chênh lệch ban đầu?
Tách các món thành từng nhóm ba. Những món còn lẻ có đủ điều kiện khuyến mãi không?
Giả sử thị trường lúc đầu có 100 đơn. Sau tăng trưởng, tổng thị trường và doanh số công ty là bao nhiêu?
Chỉ những món đã giao mới có thể bị trả. Lần giảm thứ hai tính trên nhóm nào?
Giả sử có 100 người. Nếu 35 người chọn A, nhóm còn lại hơn nhóm A bao nhiêu người?
Nếu gạch đi các việc đã xong, còn bao nhiêu việc trong danh sách ban đầu?
Hãy tưởng tượng lúc đầu cứ 100 món có 5 món lỗi. Sau cải thiện, bớt được bao nhiêu trong 5 lỗi cũ?
Nếu mức lương cũ là 100 phần, lương mới gồm bao nhiêu phần? Đề hỏi lương cũ hay khoản tăng?
Hãy thử giá 100 trước khi giảm. Sau cả hai lượt, bạn phải tính mức tăng mới từ mốc nào?
Nếu 10% là 64, phần còn lại để đạt 96 lớn bằng bao nhiêu so với 64?
Sau khi tăng 25%, con số hiện tại gồm bao nhiêu phần tư của số lượt cũ?
Khi nhân viên tạm thời rời đi, số nhân viên chính thức vẫn giữ nguyên. Nếu ban đầu có 100 người thì phải còn lại mấy người để nhóm này chiếm một nửa?
Công suất tối đa là một mốc, sản lượng đang làm là mốc khác. Đề hỏi tăng bao nhiêu so với mốc nào?
Nếu đạt đúng chỉ tiêu là 100 phần thì vượt 8% là bao nhiêu phần?
Nếu tổng tiền lương tăng nhưng số người giảm, bình quân mỗi người sẽ đổi theo hướng nào?
Thử bắt đầu với 100 đồng trước khi lỗ. Từ số còn lại cần thêm bao nhiêu để chạm mục tiêu?
Giả sử doanh thu cũ là 100. Hãy tăng riêng chi phí và doanh thu rồi so hai số mới.
Hãy khoanh các kiện giao muộn trước. Tỉ lệ hư hỏng trong đề chỉ áp dụng cho nhóm nào?
Cho mỗi phòng ban khởi đầu với 100 đồng. Tổng mới của cả hai phải bằng bao nhiêu?
Vẽ hai nhóm gồm 4 và 5 ô bằng nhau. Mỗi ô chứa bao nhiêu mẫu?
Ghép mỗi phần bút xanh với một phần bút đỏ. Có mấy phần bút đỏ không ghép được?
Viết số thập phân thành một phân số có mẫu 1.000. Có thể chia cả hai số cho cùng một số nào?
Đoạn 7,2 cm trên bản đồ tương ứng bao nhiêu cm ngoài thực tế trước khi đổi ra km?
Khi A chuyển tiền sang B, chênh lệch giảm ở một bên hay cả hai bên?
Tạm che phần bột. Nếu ba phần bơ nặng 240 g thì một phần nặng bao nhiêu?
Sau khi lấy bớt bi đỏ, hai màu bằng nhau. Mười viên đã lấy ứng với chênh lệch mấy phần ban đầu?
Sau khi trả tiền thuê, một phần ba được tính trên phần tiền nào?
Ba phần của kiện hàng đã biết khối lượng. Phần còn lại gồm mấy phần như vậy?
So mỗi nồng độ với 22%. Một lít loại đậm bù được phần thiếu của bao nhiêu lít loại loãng?
Một cm trên bản vẽ tương ứng mấy mét trên tường thật?
Thử chia khoản của B thành hai phần bằng nhau. A và C lần lượt nhận mấy phần như thế?
Mỗi nhóm vé đủ điều kiện có cả vé trả tiền lẫn vé tặng. Trong tổng vé phát ra, mỗi nhóm gồm mấy vé?
Đổi mức đầy ban đầu sang phần tám. Sau khi lấy đi 18 món, số phần còn trống là bao nhiêu?
Từ lượng dùng cho 36 món, hãy tìm một lít làm được bao nhiêu món.
Thử lấy số đầu trừ số thứ hai rồi so với khoảng giảm tiếp theo.
Nếu nhân đôi số đứng trước, kết quả cách số đứng sau bao nhiêu đơn vị?
Ghi riêng các bước nhảy thứ nhất, ba và năm. Các bước nằm giữa chúng thay đổi thế nào?
Thử xếp 8 viên thành khối có cạnh 2 và 27 viên thành khối có cạnh 3. Khối tiếp theo có cạnh bao nhiêu?
So mỗi số với số đứng ngay trước. Khi điền thử, quy luật có khớp cả số sau ô trống không?
Ghi các bước tăng từ đầu dãy. Bạn có thấy một dãy số lẻ không?
So phép tính ở bước đầu với bước thứ ba. Giữa chúng có một phép tính nào khác?
Bỏ dấu cộng trừ rồi nhìn độ lớn của các bước nhảy. Chúng là bình phương của những số nào?
Khoanh từng cặp số. Trong một cặp, hai số cách nhau bao nhiêu? Từ cặp này sang cặp khác thì sao?
Thử chia mỗi số thập phân cho số trước nó. Hệ số đó có lặp lại không?
Khoanh cột May. Trong cột này, những hàng nào thuộc hai cơ sở cần gộp?
Nếu mỗi nhóm đều nhận 100 yêu cầu, nhóm nào sẽ giải quyết được nhiều nhất?
Trừ chi phí trước khi so. Mỗi đồng chi ra đem về bao nhiêu tiền ròng?
Ở từng chuyến, ghế nào còn bán được? Hãy trừ số khách khỏi sức chứa.
Nếu hoàn đủ tiền, những món bị trả có còn góp doanh thu không?
Tỉ giá của bảng Anh và euro khác nhau. Mỗi khoản đổi riêng được bao nhiêu đô?
Nếu bỏ qua dấu âm dương, tháng nào có khoảng cách xa nhất giữa dự báo và thực tế?
Quy đổi từng tỉ lệ đúng giờ thành số lượt thật trước. Hai nhóm có đông bằng nhau không?
Tính riêng mỗi cơ sở đủ dùng mấy ngày. Khi một nơi cạn trước, cả hai có còn cùng hoạt động không?
Đưa hai dây chuyền về cùng một giờ hoạt động trước. Mỗi dây chuyền làm được bao nhiêu món?
Cột quý 4 là phần cần so. Bạn sẽ dùng những cột nào để tính tổng cả năm?
Từ quý 2 đến quý 3, sản lượng tăng gấp mấy lần? Hãy thử áp dụng cùng hệ số lần nữa.
Tìm cột đầu tiên cao hơn 300. Cột vừa chạm mốc có thỏa chữ “exceed” không?
Chỉ xét những cặp quý liền nhau mà cột sau thấp hơn. Cặp nào giảm nhiều nhất?
Nếu quý nào cũng đạt đúng 350, cả năm cần bao nhiêu? So với tổng bốn cột thực tế.
Gộp hai quý đầu và hai quý cuối thành hai nhóm. Có thể chia cả hai tổng cho cùng số nào?
Đánh dấu lúc đơn giá đổi từ 12 xuống 10 đô. Những quý nào dùng chung một giá?
Nhu cầu giảm từ quý 1 đến quý 4. Nếu coi lúc xuất phát là 100%, quý nào là mốc?
Tìm hai cột cao nhất và thấp nhất. Khoảng cách giữa chúng là bao nhiêu?
Nếu cộng số cuộc gọi cả năm, bạn phải chia cho bao nhiêu ngày làm việc thực tế?
Dịch dấu phẩy cùng số vị trí ở cả hai số. Khi nào số chia trở thành số nguyên?
20% của 2.000 là một mốc tính nhẩm. Hai số thật nằm gần mốc đó đến đâu?
Hãy tách biểu thức ở dấu cộng. Mỗi vế cần thực hiện phép tính nào trước?
Thử thay 298 bằng 300 và 19,8 bằng 20. Bạn ước lượng được kết quả gần bao nhiêu?
Đổi cả bình sang ml. Bạn rót được bao nhiêu cốc đủ 125 ml?
Viết 1,08 triệu thành số đầy đủ. Hai số có thể cùng bỏ mấy số 0 cuối?
Trong các tích gần 50 nhân 50, thừa số nào nằm hai bên 50 và cách đều nhau?
Đề yêu cầu làm tròn tổng. Nếu làm tròn từng số trước, phần lẻ nào có thể mất đi?
Lấy giá của 80 món làm mốc. Bạn cần trừ đi khoản nào để còn 79 món?
Lần cuối người ta nhân với 0,6. Bạn sẽ làm gì đầu tiên nếu muốn quay ngược về số xuất phát?
Tổng của 8 số cũ và tổng của 9 số mới chênh nhau đúng bằng khoản nào?
Biết trung bình của 12 lần đo thì tìm được tổng. Hai nhóm đã biết chiếm bao nhiêu trong tổng đó?
Xếp năm giá trị theo thứ tự. Vị trí nào có số lượng giá trị bên trái và bên phải bằng nhau?
Mỗi món bán ra có một phiếu ghi giá. Số phiếu mang hai mức giá có bằng nhau không?
So hai mức trung bình của từng nhóm với 72. Phần vượt của một nhóm cần bù cho phần hụt nào?
Muốn trung bình 5 lần là 13 phút, tổng thời gian phải là bao nhiêu?
Chỉ một giá trị bị thay. Tổng của sáu số tăng bao nhiêu sau khi thay?
Nếu phân đều tất cả món bán được trong ba ngày, mỗi ngày nhận mấy món?
Đổi 30 thành 100 có làm thay đổi phần tử đứng giữa sau khi sắp xếp không?
Hai giai đoạn có những tháng nào chung? Khi trừ hai tổng, những tháng ấy có còn ảnh hưởng không?
Gạch quãng đường đã chạy và thời gian đã dùng. Phần nào còn lại cho chặng cuối?
Trong ba ngày đầu, A và B mỗi người làm bao nhiêu phần việc? Ai làm tiếp sau đó?
Một giờ 45 phút ứng với bao nhiêu phần tư giờ?
Đổi 8 phút sang giây. Có bao nhiêu khoảng 45 giây trong đó, kể cả phần lẻ?
Thử chọn hai chặng đều dài 120 km. Chặng nào đòi hỏi nhiều thời gian hơn?
Sau một giờ, khoảng cách giữa hai tàu giảm nhờ một tàu hay cả hai tàu?
Trong một giờ, nước vào bao nhiêu phần bể và thoát ra bao nhiêu phần bể?
Từ lúc đầu tàu chạm sân ga đến lúc đuôi tàu ra hẳn, đầu tàu đi xa hơn chiều dài sân ga bao nhiêu?
Khi xe sau xuất phát thì xe trước đã đi được bao xa? Mỗi giờ khoảng cách giảm bao nhiêu?
Tổng số phút chạy của tất cả máy in có đổi khi bạn thêm máy giống hệt nhau không?
Mức tăng áp dụng cho giá vốn. Mức giảm ngay sau đó tính trên giá nào?
Tính lãi cũ và lãi mới riêng. Mức tăng lợi nhuận phải so với khoản nào của kỳ trước?
Hãy chia tổng tiền hóa đơn thành 45 khoản bằng nhau. Mỗi khoản là tiền của mấy món?
Khoản lãi trên mỗi món được so với giá bán hay với giá vốn?
Mỗi món bán ra còn lại bao nhiêu sau chi phí riêng? Khoản ấy phải bù những gì?
Lãi suất được ghi cho một năm. Kỳ gửi tiền kéo dài bao nhiêu phần của năm ấy?
Hãy đổi bảng Anh sang đô trước. Khoản phí được khấu trừ từ số tiền nào?
Từ 60 lượt mua, tính phần tiền thu được trước quảng cáo. Khoản nào chỉ trừ một lần?
Nếu chưa làm sản phẩm nào, cửa hàng vẫn phải trả khoản nào mỗi tháng?
Phí nền tảng tính trên giá bán. Sau phí còn bao nhiêu cho một món trước khi trừ vốn?
Hàng không qua kiểm tra có được đưa vào nhóm giao đi không? Tách từng lượt lọc hàng.
Thử coi mọi vé đều là vé giá thấp. Mỗi lần đổi sang vé người lớn, tổng thu tăng bao nhiêu?
Viết số tồn ngay sau mỗi lần bán hoặc nhập. Lượt bán cuối tính trên mốc nào?
Trong hóa đơn, bao nhiêu GB đã nằm trong gói? Phần vượt gói có chịu thuế cùng với phí gốc không?
Sau khi giữ lại chi phí quản lý, khoản còn lại bằng bao nhiêu phần trăm tiền quyên góp ban đầu?
Một lô có 25 món nhưng dùng được bao nhiêu món? Hãy tính bằng số đạt chuẩn.
Tính tổng số đêm của tất cả phòng. Phí dọn dẹp xuất hiện mấy lần trên hóa đơn?
Hai chiếc xe bán cùng giá nhưng có cùng giá vốn không? Thử suy ngược từng giá vốn.
Cộng lại khoản giảm giá để khôi phục hóa đơn. Phần nào của hóa đơn không phụ thuộc số km?
Từ người đăng ký đến người có mặt rồi đến người trả tiền, mỗi bước loại nhóm nào?
Gạt riêng khoản vận chuyển. Phần tiền còn lại mua được bao nhiêu gói trước khi đổi sang số món?
Có tất cả bao nhiêu chỗ trong năm chuyến? Hãy tính số chỗ thực sự có khách trước.
Tốc độ thay đổi ở thời điểm nào? Gộp sản lượng hai giai đoạn trước khi loại hàng lỗi.
Khoản đã biết là một phần của cửa hàng lớn nhất. Từ ngân sách cửa hàng đó, bạn tìm được mấy phần của tổng?
Sau khi tính đủ số vở cần mua, nếu còn thiếu vài quyển thì có thể mua lẻ hay phải mua thêm cả gói?
Chỉ một phần người thêm hàng vào giỏ mua thật. Yêu cầu hoàn tiền lại tính trên nhóm nào?
Tìm khối lượng công việc trong một ngày cũ. Sau khi tăng năng suất, mỗi ngày làm được thêm bao nhiêu?
Đổi cà phê sang gam. Trước khi chia theo mỗi cốc, có phần nào không sử dụng được?
Sáu người chỉ đổi nơi làm việc. Khi một nhóm bớt sáu, nhóm kia thay đổi thế nào?
Mỗi phút nước vừa vào vừa rò ra. Mực nước thực tăng bao nhiêu lít và cần lên thêm bao nhiêu phần bể?`.split(
    "\n",
  );
