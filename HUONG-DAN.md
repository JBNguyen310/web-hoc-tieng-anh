# Hướng dẫn cho người mới bắt đầu

## 1. Trang web gồm những tệp nào?

| Tệp | Vai trò | Ví von |
|---|---|---|
| `index.html` | Nội dung và bố cục: tiêu đề, nút bấm, thẻ từ | Bộ xương |
| `style.css` | Màu sắc, phông chữ, kích thước | Quần áo |
| `app.js` | Hành động: lật thẻ, chấm điểm, ghi nhớ tiến độ | Bộ não |
| `data.js` | Danh sách từ vựng | Cuốn sổ từ |

## 2. Xem trang trên máy của bạn

1. Tải mã về: vào trang GitHub của kho, bấm nút xanh **Code**, chọn **Download ZIP**.
2. Giải nén thư mục vừa tải.
3. Bấm đúp vào `index.html`. Trang sẽ mở trong trình duyệt.

## 3. Giáo viên tự thêm thẻ từ (không cần sửa code)

1. Mở trang, bấm tab **Giáo viên**.
2. Ở ô **Chủ đề**, chọn chủ đề có sẵn hoặc gõ tên chủ đề mới (ví dụ: Trường học).
3. Điền từ tiếng Anh và nghĩa tiếng Việt. Phiên âm và câu ví dụ có thể bỏ trống.
4. Bấm **Thêm thẻ**. Từ mới hiện ngay trong Thẻ từ, Kiểm tra và Nghe & viết.

Từ thêm kiểu này chỉ lưu trên trình duyệt của máy đó. Để học sinh có cùng bộ từ:

1. Giáo viên bấm **Tải tệp từ vựng** để tải tệp `tu-vung-them.json`, rồi gửi tệp cho học sinh (qua Zalo, email...).
2. Học sinh mở trang, vào tab **Giáo viên**, bấm **Nhập tệp từ vựng** và chọn tệp đó.

## 4. Sửa thử lần đầu

Cài **Visual Studio Code** (miễn phí, tại code.visualstudio.com), rồi mở thư mục vừa giải nén bằng nó.

- **Thêm từ mới:** mở `data.js` và sao chép một dòng, ví dụ:
  `{ en: "book", ipa: "/bʊk/", vi: "quyển sách", ex: "I read a book.", exVi: "Tôi đọc một quyển sách." },`
- **Đổi màu chính:** mở `style.css`, tìm dòng `--cobalt: #2546d8;` và đổi mã màu.
- **Đổi tiêu đề:** mở `index.html`, tìm dòng có `<h1>`.

Lưu tệp (Ctrl+S), rồi tải lại trang trong trình duyệt (F5) để xem thay đổi.

## 5. Đưa trang lên mạng miễn phí (GitHub Pages)

Việc này chỉ cần làm một lần:

1. Mở kho trên GitHub, bấm **Settings** (Cài đặt).
2. Ở cột bên trái, chọn **Pages**.
3. Ở mục **Source**, chọn **Deploy from a branch**.
4. Ở mục **Branch**, chọn nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.
5. Đợi khoảng 1–2 phút. Trang của bạn sẽ có tại:
   `https://jbnguyen310.github.io/web-hoc-tieng-anh/`

Từ giờ, mỗi lần bạn lưu thay đổi lên nhánh này, trang web sẽ tự cập nhật sau khoảng một phút.

## 6. Sửa trực tiếp trên GitHub (không cần cài gì)

1. Mở tệp trên GitHub (ví dụ `data.js`).
2. Bấm biểu tượng cây bút (**Edit**).
3. Sửa xong, bấm **Commit changes**. Trang web sẽ tự cập nhật.

## 7. Bước tiếp theo nên học

- HTML và CSS cơ bản: developer.mozilla.org (có tiếng Việt)
- JavaScript cơ bản: javascript.info
- Ý tưởng để luyện tập: thêm chủ đề "Trường học", thêm ảnh cho thẻ từ, thêm chế độ học câu.
