# Cognia — Think better. Practice smarter.

Trang luyện tư duy bằng tiếng Việt với câu hỏi tiếng Anh. Bốn học phần gồm Numera (200 câu), Forma (250), Verba (150) và Prisma (160).

## Chạy và chia sẻ

Mở index.html trong Chrome để dùng thử. Giữ nguyên các thư mục bên cạnh. Để thử qua HTTP, chạy `python -m http.server 8080 --bind 127.0.0.1` từ thư mục này rồi mở http://127.0.0.1:8080.

Cognia là website tĩnh. Khi đưa lên Cloudflare Pages, dùng thư mục chứa index.html làm thư mục xuất bản, bỏ trống lệnh build. Nếu dùng ZIP, index.html nằm ngay ở gốc tệp. Không cần cài thư viện hay thiết lập máy chủ ứng dụng.

## Cấu trúc

- index.html là trang chính. js/app.js quản lý điều hướng và giao diện sáng tối.
- js/catalog.js mô tả học phần. js/module-shell.js nạp mã và dữ liệu của học phần được chọn trong iframe riêng.
- js/dashboard.js và js/assessment.js quản lý trang tổng quan, lịch sử và thi tổng hợp.
- js/question-ux.js và js/timer.js xử lý điều hướng câu hỏi và đếm giờ.
- data/ chứa câu hỏi và quy tắc sinh đề. Giữ nguyên mã câu cũ để lịch sử còn khớp. Với Forma, kiểm tra cả hình và đáp án khi sửa quy luật.
- modules/ chứa app.js và style.css riêng cho từng học phần. css/ chứa các kiểu dùng chung.
- assets/ chứa logo, phông chữ và giấy phép phông chữ.

## Tiến độ

js/storage.js dùng IndexedDB của trình duyệt. Lịch sử không đồng bộ giữa các thiết bị, hồ sơ trình duyệt hoặc tên miền. Khi chuyển từ tệp cục bộ sang web, lịch sử cũ vẫn thuộc môi trường cũ. Xóa dữ liệu trang có thể xóa tiến độ.
