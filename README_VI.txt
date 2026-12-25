CHESS AI PRO — PWA starter cho Android (điện thoại בלבד)

Cấu hình mục tiêu: Android 15, RAM 6GB. Bản này là PWA, chưa phải APK gốc.
Có bàn cờ tương tác, nhập FEN, gọi Stockfish.js lite single-thread qua CDN.
Ảnh có thể chọn/xem trước nhưng CHƯA có nhận diện tự động quân cờ.

CÁCH ĐƯA LÊN MẠNG CHỈ BẰNG ĐIỆN THOẠI
1. Mở github.com trên Chrome, đăng nhập/tạo tài khoản.
2. Tạo repository mới tên chess-ai-pro, chọn Public.
3. Chọn Add file > Upload files.
4. Giải nén ZIP trên điện thoại, tải lên toàn bộ 5 file: index.html, app.js,
   style.css, manifest.webmanifest, sw.js. Có thể tải README_VI.txt tùy ý.
5. Commit changes.
6. Vào Settings > Pages.
7. Ở Build and deployment, chọn Deploy from a branch.
8. Chọn branch main, folder /(root), Save.
9. Chờ GitHub Pages xuất URL dạng https://TEN-TAI-KHOAN.github.io/chess-ai-pro/
10. Mở URL bằng Chrome Android > menu ⋮ > Add to Home screen / Install app.

LƯU Ý ENGINE
- Stockfish.js được nạp từ CDN nên lần đầu cần Internet.
- Mã đang dùng gói lite single-threaded để phù hợp điện thoại; bản full lớn hơn
  và cần cấu hình đa luồng/cross-origin isolation.
- Nếu engine không tải, đường dẫn package có thể thay đổi theo bản phát hành;
  xem hướng dẫn chính thức tại https://github.com/nmrugg/stockfish.js
- Đây là bộ khung thử nghiệm. Kiểm tra engine trên trình duyệt trước khi dùng.
- Chưa hỗ trợ nhận diện ảnh thành FEN. Ảnh bàn cờ thực tế cần thêm bước tìm bàn cờ,
  hiệu chỉnh phối cảnh, nhận diện 64 ô và yêu cầu người dùng xác nhận.

GHI CHÚ GIẤY PHÉP
Stockfish.js phát hành theo GPL-3.0. Nếu phân phối ứng dụng có kèm/sửa đổi engine,
hãy đọc và tuân thủ điều kiện GPL, giữ thông báo bản quyền và cung cấp mã nguồn
tương ứng theo yêu cầu giấy phép.
