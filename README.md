<p align="center">
  <a href="https://cognia-bgz.pages.dev/">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/cover.png" />
      <img src="assets/readme/cover.gif" width="100%" alt="Cognia — Luyện tư duy, tự tin ứng tuyển. Bốn biểu tượng học phần lần lượt đổi vị trí theo chiều kim đồng hồ." />
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://cognia-bgz.pages.dev/#study"><strong>Bắt đầu luyện tập</strong></a> &nbsp; · &nbsp;
  <a href="https://cognia-bgz.pages.dev/#clock">Thi thử</a> &nbsp; · &nbsp;
  <a href="#chạy-trên-máy">Chạy trên máy</a>
</p>

**Cognia** giúp bạn làm quen với bài đánh giá tư duy khi ứng tuyển. Đề bài bằng tiếng Anh, gợi ý và lời giải bằng tiếng Việt. Bạn có thể luyện miễn phí ngay trên trình duyệt mà không cần tạo tài khoản.

## Bạn có nhận ra quy luật trên ảnh bìa?

Thử một câu theo kiểu **Forma**. Mỗi lượt, cả bốn biểu tượng cùng dịch chuyển một góc theo chiều kim đồng hồ.

> The blue icon starts in the top-left corner. Where will it be after 17 moves?
>
> **A.** Top left　 **B.** Top right　 **C.** Bottom right　 **D.** Bottom left

<details>
<summary>Gợi ý</summary>

Sau bao nhiêu lượt thì biểu tượng màu xanh dương quay về góc ban đầu?

</details>

<details>
<summary>Xem đáp án và cách suy luận</summary>

**B. Top right** — góc trên bên phải.

Sau 4 lượt, biểu tượng đi hết một vòng. Sau 16 lượt, nó đã đi đúng 4 vòng và trở về góc trên bên trái. Lượt thứ 17 đưa nó sang góc trên bên phải.

Nếu đề đổi thành 101 lượt, bạn vẫn chỉ cần xét số dư khi chia cho 4. Cả 17 và 101 đều dư 1, nên đáp án giống nhau.

</details>

## Bạn muốn luyện kỹ năng nào?

Chọn một học phần để mở danh sách dạng bài. Mỗi học phần có 10 bộ đề nâng cao và tùy chọn trộn đề.

| Học phần | Dạng bài tiêu biểu | Cơ bản | Nâng cao | Mỗi đề |
| --- | --- | ---: | ---: | --- |
| <img src="assets/logos/numera.svg" width="22" alt="" align="absmiddle" /> [**Numera**](https://cognia-bgz.pages.dev/#learn0) | Tính phần trăm, đọc bảng và biểu đồ | 200 | 120 | 12 câu · 10 phút |
| <img src="assets/logos/forma.svg" width="22" alt="" align="absmiddle" /> [**Forma**](https://cognia-bgz.pages.dev/#learn1) | Xoay hình, đổi vị trí, tìm quy luật | 250 | 500 | 50 câu · 10 phút |
| <img src="assets/logos/verba.svg" width="22" alt="" align="absmiddle" /> [**Verba**](https://cognia-bgz.pages.dev/#learn2) | Đọc hiểu, tìm từ đồng nghĩa, suy luận từ văn bản | 150 | 150 | 15 câu · 10 phút |
| <img src="assets/logos/prisma.svg" width="22" alt="" align="absmiddle" /> [**Prisma**](https://cognia-bgz.pages.dev/#learn3) | Tìm giả định, nhận diện ngụy biện, đánh giá lập luận | 160 | 160 | 16 câu · 12 phút |

## Từ một câu khó đến bài thi 42 phút

1. **Luyện tập** theo từng dạng bài. Khi bí, mở *Gợi ý*. Sau khi kiểm tra đáp án, đọc *Giải thích nhanh* hoặc chọn *Hiểu sâu hơn* để theo dõi từng bước.
2. **Thi thử** với đồng hồ đếm ngược. Bạn có thể quay lại sửa đáp án trước khi nộp. Bài tổng hợp gồm **93 câu trong 42 phút**.
3. **Thử thách** khi muốn tập ra quyết định dưới áp lực thời gian. Mỗi câu sẽ khóa ngay khi bạn chuyển sang câu tiếp theo, kể cả khi bỏ trống.

Mở [Thống kê](https://cognia-bgz.pages.dev/#stats) để xem lại kết quả. Trình duyệt lưu tiến độ và lịch sử trên thiết bị bạn đang dùng. Nếu xóa dữ liệu trang, bạn sẽ mất lịch sử này.

## Chạy trên máy

Cognia dùng HTML, CSS và JavaScript thuần. Bạn chỉ cần Python 3 để chạy máy chủ tĩnh từ thư mục gốc của repo.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Mở [127.0.0.1:8000](http://127.0.0.1:8000/). Bạn có thể luyện tập và thi thử ngay. Máy chủ tĩnh không chạy chức năng gửi báo lỗi.

<details>
<summary>Tìm hiểu mã nguồn</summary>

- [Danh mục học phần](js/catalog.js) quy định các dạng bài, số câu và thời lượng mỗi đề.
- [Dữ liệu câu hỏi](data/) và [giao diện từng học phần](modules/) được tổ chức theo tên Numera, Forma, Verba và Prisma.
- [Bài thi](js/assessment.js) quản lý phiên làm bài. [Bộ lưu trữ](js/storage.js) quản lý dữ liệu trên trình duyệt.
- [Cloudflare Pages Function](functions/api/feedback.js) xử lý yêu cầu gửi đến `/api/feedback`. Khi triển khai chức năng này, cấu hình `FEEDBACK_URL` và `FEEDBACK_SECRET` ở phía máy chủ.

</details>

## Góp ý về câu hỏi

Khi xem lời giải, chọn **Báo lỗi câu hỏi** và đánh dấu vấn đề bạn gặp. Cognia tự đính kèm mã câu và thông tin đáp án, nên bạn không cần chụp màn hình. Góp ý được lưu trong bảng tính riêng của dự án. Vui lòng không gửi thông tin cá nhân.

---

Cognia là dự án cá nhân độc lập. Kết quả luyện tập chỉ dùng để tự đánh giá. TestGorilla và các đơn vị tuyển dụng không bảo trợ hay xác nhận nội dung của dự án.
