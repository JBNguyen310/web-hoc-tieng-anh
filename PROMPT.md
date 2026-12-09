# Prompt tạo lại web học tiếng Anh

Sao chép toàn bộ phần bên dưới đường kẻ (từ "Hãy tạo cho tôi..." đến hết tệp) rồi dán vào Claude. Phần này mô tả đủ giao diện, màu sắc, tính năng và toàn bộ 48 từ vựng để tạo lại trang giống hệt.

---

Hãy tạo cho tôi một trang web học từ vựng tiếng Anh cho người Việt mới bắt đầu, đúng theo mô tả chi tiết dưới đây. Không thêm, không bớt tính năng.

## 1. Cấu trúc tệp

Chỉ dùng HTML, CSS, JavaScript thuần (không framework, không thư viện, không cần cài gì). Chia đúng 4 tệp:
- `index.html` — khung trang
- `style.css` — giao diện
- `data.js` — kho từ vựng, khai báo một hằng số `const TOPICS = [ { id, name, words: [ { en, ipa, vi, ex, exVi } ] } ]`
- `app.js` — toàn bộ xử lý, bọc trong một khối `{ ... }` để không làm bẩn biến toàn cục

`index.html` nạp `data.js` trước rồi mới nạp `app.js`, ở cuối `<body>`. Trang có `lang="vi"`, tiêu đề tab là "Học tiếng Anh".

Viết chú thích bằng tiếng Việt, dễ hiểu cho người mới học lập trình, ở đầu mỗi tệp và đầu mỗi phần (ví dụ: "app.js — BỘ NÃO CỦA TRANG WEB", "1. Công cụ nhỏ", "2. Ghi nhớ tiến độ"...). Đầu `data.js` giải thích cách thêm từ và thêm chủ đề, và ý nghĩa từng trường en / ipa / vi / ex / exVi.

## 2. Giao diện

- Ý tưởng: một xấp thẻ từ (flashcard) trên bàn học. Giọng văn vui vẻ, rõ ràng, khích lệ.
- Phông chữ Google Fonts có hỗ trợ tiếng Việt: **Lexend** (600, 700) cho tiêu đề, **Nunito** (400, 700, 800, 900) cho chữ thường.
- Màu (biến CSS, hỗ trợ cả chế độ sáng và tối bằng `light-dark()`, `color-scheme: light dark`):
  - nền `#f4f6fb` / `#0d1530`; giấy (thẻ, khung) `#ffffff` / `#18224a`
  - chữ `#14182b` / `#eef1fb`; chữ phụ `#5a6180` / `#a9b1d4`; đường viền `#dfe3f0` / `#2b376a`
  - xanh cobalt `#2546d8`; cobalt đậm `#1a33a6` / `#0a1440`
  - cam san hô `#ff5a3c` (nút chính); vàng dạ quang `#ffe14d` (điểm nhấn, nút Nghe, viền focus)
  - đúng `#13804a` / `#4ade80`; sai `#c0262d` / `#ff7b7b`
  - bo góc chung 18px; viền 2px; nút cao tối thiểu 44–48px.
- **Đầu trang**: dải nền cobalt đậm có vầng sáng tròn `#3a5cff` ở góc trên phải. Logo là ô vuông vàng 44px bo góc chữ "Aa" xoay -6°, cạnh đó chữ "Học tiếng Anh mỗi ngày". Tiêu đề lớn: "Mỗi ngày **8 từ mới**, nói tiếng Anh tự tin hơn" (cụm "8 từ mới" màu vàng). Dòng mô tả: "Lật thẻ để xem nghĩa, bấm loa để nghe phát âm, rồi tự kiểm tra. Trang tự ghi nhớ những từ bạn đã thuộc trên trình duyệt này."
- Dưới cùng của dải đầu trang là 4 tab dạng "tai hồ sơ" (bo 2 góc trên, tab đang chọn có màu nền trang): **Thẻ từ**, **Kiểm tra**, **Nghe & viết**, **Tiến độ**.
- Vùng chính rộng tối đa 1240px. Thanh "Chủ đề:" với các nút dạng viên thuốc: "Tất cả" + tên từng chủ đề; nút đang chọn nền cobalt chữ trắng. Thanh này ẩn khi ở tab Tiến độ.
- **Chân trang**: "Tự làm bằng HTML, CSS và JavaScript · Từ vựng nằm trong tệp data.js, bạn có thể tự thêm".
- Đáp ứng điện thoại: dưới 860px thẻ và danh sách xếp chồng; dưới 600px đáp án trắc nghiệm 1 cột, thống kê 1 cột, tab cuộn ngang. Tôn trọng `prefers-reduced-motion`.

## 3. Tab "Thẻ từ"

- Bên trái là thẻ lớn (cao 340px), phía sau có 2 thẻ giả nghiêng nhẹ (+2.5° và -1.5°) để trông như một xấp thẻ.
- Mặt trước (nền trắng): nhãn chủ đề màu vàng ở góc trên trái, "1 / 8" ở góc trên phải, từ tiếng Anh rất to, phiên âm IPA, gợi ý "Bấm vào thẻ hoặc phím Cách để lật".
- Mặt sau (nền cobalt, chữ trắng): nghĩa tiếng Việt to, câu ví dụ tiếng Anh và bên dưới là câu dịch in nghiêng, gợi ý "Bấm để lật lại".
- Bấm vào thẻ thì lật 3D (xoay trục Y 0.5 giây). Phím Cách = lật, mũi tên trái/phải = thẻ trước/sau (không áp dụng khi đang gõ trong ô nhập).
- Nút dưới thẻ: "← Trước" (mờ đi ở thẻ đầu), "Nghe" (nền vàng, có biểu tượng loa SVG), "Đã nhớ ✓" (nền xanh lá; nếu từ đã đánh dấu thì đổi thành "Bỏ đánh dấu"), "Tiếp →" (nền cam). Chuyển thẻ quay vòng. Bấm "Đã nhớ" thì lưu lại và tự sang thẻ tiếp (trừ thẻ cuối).
- Bên phải là khung "Danh sách từ (x/8 đã nhớ)": mỗi dòng có từ tiếng Anh bên trái, nghĩa bên phải; từ đã nhớ có dấu ✓ xanh; dòng đang xem được tô nền; bấm vào dòng để nhảy tới thẻ đó. Danh sách cuộn được, cao tối đa 420px.
- Phát âm dùng `speechSynthesis` của trình duyệt, giọng en-US, tốc độ 0.85.

## 4. Tab "Kiểm tra"

- Khung giữa trang rộng tối đa 720px. Mỗi lượt 10 câu, lấy ngẫu nhiên từ chủ đề đang chọn.
- Mỗi câu ngẫu nhiên một trong hai kiểu: "Từ này nghĩa là gì?" (hiện từ tiếng Anh + IPA, chọn nghĩa Việt, tự đọc to từ đó) hoặc "Chọn từ tiếng Anh đúng" (hiện nghĩa Việt, chọn từ Anh). 4 đáp án xếp lưới 2 cột (1 đáp án đúng + 3 sai lấy ngẫu nhiên).
- Trên cùng hiện "Câu x / 10" và "Đúng: n", thanh tiến độ màu cam.
- Chọn xong: đáp án đúng tô xanh, đáp án sai đã chọn tô đỏ, khoá các nút; hiện "Chính xác!" hoặc 'Chưa đúng. "hello" nghĩa là "xin chào".'; hiện nút "Câu tiếp →".
- Hết bài: điểm to "n/10", điểm cao nhất, lời nhận xét (≥8: "Xuất sắc! Bạn nhớ rất tốt."; ≥5: "Khá lắm! Ôn lại vài từ nữa nhé."; còn lại: "Đừng nản! Hãy lật thẻ ôn lại rồi thử lần nữa."), nút "Làm lại bài mới". Lưu điểm cao nhất (thang 10).

## 5. Tab "Nghe & viết"

- Chọn ngẫu nhiên một từ (không trùng từ vừa rồi). Tiêu đề "Bấm nút vàng để nghe".
- Nút: "Nghe từ" (vàng), "Xem nghĩa" (hiện "Nghĩa: … · Phiên âm: …"), "Gợi ý 1 chữ cái" (mỗi lần lộ thêm 1 chữ, phần còn lại là dấu gạch dưới).
- Ô nhập "Gõ từ bạn nghe được..." + nút "Kiểm tra". So sánh không phân biệt hoa thường. Đúng: 'Đúng rồi! "hello" = xin chào. Nhấn Enter để sang từ khác.'. Sai: "Chưa đúng, nghe lại và thử lần nữa nhé.". Nút "Từ khác →".
- Nếu trình duyệt không đọc to được thì đổi thành dịch nghĩa: hiện nghĩa tiếng Việt và yêu cầu gõ từ tiếng Anh.

## 6. Tab "Tiến độ"

- 3 ô thống kê (số to màu cam): "từ đã nhớ", "ngày học liên tiếp", "điểm kiểm tra cao nhất (/10)".
- Bên dưới là từng chủ đề với "x / 8" và thanh tiến độ màu cobalt.
- Nút "Xoá tiến độ và học lại từ đầu": bấm lần 1 đổi chữ thành "Bấm lần nữa để xác nhận xoá", bấm lần 2 mới xoá.
- Lưu mọi thứ trong `localStorage` với khoá `hoc-tieng-anh-v1` (từ đã nhớ, điểm cao nhất, ngày học gần nhất, chuỗi ngày). Mở trang vào ngày kế tiếp thì chuỗi +1, cách quãng thì về 1. Nếu localStorage bị chặn trang vẫn chạy bình thường.

## 7. Chủ đề

Đổi chủ đề thì: về thẻ đầu tiên, tạo bài kiểm tra mới, đổi từ nghe-viết mới. "Tất cả" gộp toàn bộ 48 từ.

## 8. Kho từ vựng (giữ nguyên đúng thứ tự)

Mỗi dòng: từ | phiên âm | nghĩa | câu ví dụ | dịch câu ví dụ

**Chào hỏi** (id: `greetings`)

- hello | /həˈloʊ/ | xin chào | Hello, my name is Lan. | Xin chào, tên tôi là Lan.
- goodbye | /ɡʊdˈbaɪ/ | tạm biệt | Goodbye, see you tomorrow. | Tạm biệt, hẹn gặp lại ngày mai.
- thank you | /ˈθæŋk juː/ | cảm ơn | Thank you for your help. | Cảm ơn bạn đã giúp đỡ.
- please | /pliːz/ | làm ơn | Please sit down. | Mời bạn ngồi xuống.
- sorry | /ˈsɑːri/ | xin lỗi | Sorry, I am late. | Xin lỗi, tôi đến muộn.
- welcome | /ˈwelkəm/ | chào mừng | Welcome to my house. | Chào mừng đến nhà tôi.
- morning | /ˈmɔːrnɪŋ/ | buổi sáng | Good morning, teacher. | Chào buổi sáng, thưa thầy/cô.
- friend | /frend/ | bạn bè | She is my best friend. | Cô ấy là bạn thân nhất của tôi.

**Gia đình** (id: `family`)

- mother | /ˈmʌðər/ | mẹ | My mother is a nurse. | Mẹ tôi là y tá.
- father | /ˈfɑːðər/ | bố | My father cooks dinner. | Bố tôi nấu bữa tối.
- sister | /ˈsɪstər/ | chị / em gái | I have one sister. | Tôi có một chị gái.
- brother | /ˈbrʌðər/ | anh / em trai | My brother plays football. | Anh trai tôi chơi bóng đá.
- grandmother | /ˈɡrænmʌðər/ | bà | My grandmother tells stories. | Bà tôi kể chuyện.
- baby | /ˈbeɪbi/ | em bé | The baby is sleeping. | Em bé đang ngủ.
- family | /ˈfæməli/ | gia đình | I love my family. | Tôi yêu gia đình tôi.
- son | /sʌn/ | con trai | Their son is five years old. | Con trai họ năm tuổi.

**Đồ ăn** (id: `food`)

- rice | /raɪs/ | cơm, gạo | We eat rice every day. | Chúng tôi ăn cơm mỗi ngày.
- water | /ˈwɔːtər/ | nước | Can I have some water? | Cho tôi xin chút nước được không?
- bread | /bred/ | bánh mì | I eat bread for breakfast. | Tôi ăn bánh mì vào bữa sáng.
- apple | /ˈæpl/ | quả táo | This apple is sweet. | Quả táo này ngọt.
- egg | /eɡ/ | quả trứng | She cooks two eggs. | Cô ấy nấu hai quả trứng.
- chicken | /ˈtʃɪkɪn/ | thịt gà, con gà | I like chicken soup. | Tôi thích súp gà.
- fish | /fɪʃ/ | cá | The fish is fresh. | Con cá còn tươi.
- milk | /mɪlk/ | sữa | Children drink milk. | Trẻ em uống sữa.

**Màu sắc** (id: `colors`)

- red | /red/ | màu đỏ | The apple is red. | Quả táo màu đỏ.
- blue | /bluː/ | màu xanh dương | The sky is blue. | Bầu trời màu xanh.
- green | /ɡriːn/ | màu xanh lá | The leaves are green. | Những chiếc lá màu xanh.
- yellow | /ˈjeloʊ/ | màu vàng | I have a yellow bag. | Tôi có một cái túi màu vàng.
- black | /blæk/ | màu đen | My cat is black. | Con mèo của tôi màu đen.
- white | /waɪt/ | màu trắng | Snow is white. | Tuyết màu trắng.
- orange | /ˈɔːrɪndʒ/ | màu cam, quả cam | She wears an orange hat. | Cô ấy đội một chiếc mũ màu cam.
- pink | /pɪŋk/ | màu hồng | The flowers are pink. | Những bông hoa màu hồng.

**Động vật** (id: `animals`)

- dog | /dɔːɡ/ | con chó | The dog runs fast. | Con chó chạy nhanh.
- cat | /kæt/ | con mèo | The cat is on the bed. | Con mèo ở trên giường.
- bird | /bɜːrd/ | con chim | A bird is singing. | Một con chim đang hót.
- horse | /hɔːrs/ | con ngựa | He rides a horse. | Anh ấy cưỡi ngựa.
- cow | /kaʊ/ | con bò | The cow gives milk. | Con bò cho sữa.
- duck | /dʌk/ | con vịt | Ducks swim in the pond. | Vịt bơi trong ao.
- elephant | /ˈelɪfənt/ | con voi | The elephant is very big. | Con voi rất to.
- monkey | /ˈmʌŋki/ | con khỉ | The monkey eats a banana. | Con khỉ ăn một quả chuối.

**Hoạt động** (id: `verbs`)

- eat | /iːt/ | ăn | We eat lunch at noon. | Chúng tôi ăn trưa lúc giữa trưa.
- drink | /drɪŋk/ | uống | I drink tea. | Tôi uống trà.
- sleep | /sliːp/ | ngủ | I sleep at ten o'clock. | Tôi ngủ lúc mười giờ.
- go | /ɡoʊ/ | đi | I go to school. | Tôi đi học.
- read | /riːd/ | đọc | She reads a book. | Cô ấy đọc một cuốn sách.
- write | /raɪt/ | viết | Write your name here. | Hãy viết tên bạn ở đây.
- speak | /spiːk/ | nói | Do you speak English? | Bạn có nói tiếng Anh không?
- listen | /ˈlɪsn/ | nghe | Listen to the teacher. | Hãy nghe thầy cô giảng.

## 9. Kèm theo

- `README.md` ngắn: giới thiệu, link GitHub Pages, bảng giải thích vai trò 4 tệp.
- `HUONG-DAN.md`: hướng dẫn người chưa biết gì cách mở trang trên máy, cách thêm từ mới vào `data.js`, và cách đưa lên GitHub Pages.
