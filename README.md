# Dê Con đi hội

Mười lăm trò chơi hội làng giúp học sinh lớp 1 ôn Toán và Tiếng Việt: Đấu Chằn Tinh, Đàn dê bay, Đập niêu, Câu cá, Đua thuyền, Kéo co, Ếch qua ao, Tháp bánh chưng, Lật thẻ, Rung chuông, Hứng khế, Ném còn, Đuổi chuột, Tranh bí mật, Thang và rắn.
Trang web tĩnh, không cần cài đặt hay cơ sở dữ liệu.

## Đưa lên Vercel

**Kéo thả:** mở https://vercel.com/drop, kéo tệp `.zip` vào trang, đặt tên dự án rồi chọn **Deploy**.
Mỗi lần kéo thả tạo một dự án mới với địa chỉ mới.

**Dòng lệnh (giữ nguyên địa chỉ khi cập nhật):** giải nén, mở thư mục và chạy `npx vercel --prod`.

## Chơi trong lớp

- Trang chủ mở sẵn bài Toán của tuần này. Chạm thẻ **Toán**, **Tiếng Việt** hoặc **Tìm bài khác** để đổi bài, rồi chạm một chiếc đèn là chơi ngay.
- Trong **Tìm bài khác** có ô tìm kiếm: gõ số bài (`31`, `toán 5`), vần (`ươn`), từ (`con mèo`) hoặc nội dung (`đồng hồ`, `phép trừ`). Gõ không dấu cũng tìm được.
- Bấm **Chọn trò hộ** để máy bốc một trò bất kì.
- Chọn **Cả lớp** để chơi theo tổ. Phần lớn trò chơi cho các tổ lần lượt trả lời.
- **Rung chuông:** cả lớp viết đáp án vào bảng con trong 20 giây. Chạm vào chuông để hiện đáp án sớm, rồi cộng điểm cho từng tổ.
- **Thang và rắn:** trả lời đúng thì gieo xúc xắc. Đúng ngay lần đầu được gieo, phải thử lại thì đi một ô. Chọn 8 hoặc 10 câu mỗi tổ để có bàn cờ dài 30 ô.
- **Tranh bí mật:** mỗi câu đúng được mở một ô. Cho cả lớp đoán xem tranh vẽ gì.
- **Lật thẻ:** tìm cặp câu hỏi và đáp án. Lật sai thì đến lượt tổ khác.
- **Kéo co:** hai đội trả lời cùng lúc trên bảng tương tác. Dùng bàn phím: đội Đỏ phím 1 2 3 4, đội Xanh phím 7 8 9 0.
- **Đàn dê bay:** một bạn lên bảng lái Dê Con bằng tay, chuột hoặc phím mũi tên.
- **Góc giáo viên:** tên lớp, số tổ, gọi tên ngẫu nhiên, tắt nhạc, tự soạn câu hỏi, chép đường link giao bài.

Chỉ chép link giao bài sau khi đã đưa trang lên Vercel.

## Bài theo sách giáo khoa

Bài học theo bộ **Kết nối tri thức với cuộc sống**, bộ sách dùng chung toàn quốc từ năm học 2026–2027:

- **Toán 1:** đủ 41 bài.
- **Tiếng Việt 1, tập một:** đủ 83 bài (âm, vần, ôn tập). Từ trong mỗi bài chỉ dùng chữ, vần và dấu thanh đã học.
- **Tiếng Việt 1, tập hai:** 8 chủ điểm, có đoạn đọc hiểu ngắn, xếp câu và chính tả. Đoạn đọc do trò chơi tự soạn, không chép từ sách.

Trò chơi tự ước tính tuần học từ ngày khai giảng 5/9. Bấm nút **Tuần** ở trang chủ để chỉnh tuần, hoặc chọn đúng bài lớp đang học.
Khi giao bài, link **Ôn Toán đến bài…** giữ nguyên mức học đó trên máy của học sinh.

Danh sách bài, từ và đoạn đọc nằm trong `sach-data.js`. Cách tạo câu hỏi nằm trong `sach.js`. Thẻ bài, hình minh hoạ và ô tìm kiếm nằm trong `chonbai.js`.

## Giải thích đáp án

Sau mỗi câu đúng, trò chơi hiện bảng **Vì sao đúng?** có hình và lời giải thích. Bấm **Bỏ qua** hoặc phím Esc để qua ngay. Trong **Góc giáo viên** có thể chọn luôn giải thích, chỉ giải thích khi đã chọn sai, hoặc tắt. Câu hỏi tự soạn có ô riêng để viết lời giải thích. Lời giải thích nằm trong `giaithich.js`.

## Dữ liệu

Tên học sinh, câu hỏi và số kẹo chỉ lưu trong trình duyệt của máy đang dùng, không gửi đi đâu.

## Sửa nội dung

Từ vựng, câu và bài toán nằm trong `data.js`. Phông chữ Andika và Baloo 2 dùng giấy phép SIL Open Font License.
