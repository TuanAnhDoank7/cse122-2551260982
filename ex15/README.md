# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản

## Mô tả
Ứng dụng máy tính bỏ túi với bàn phím lưới 4 cột × 5 hàng, màn hình monospace hiển thị biểu thức và kết quả, hỗ trợ phép toán `+`, `−`, `×`, `÷`, `%`, dấu ngoặc `( )` và thao tác qua chuột hoặc bàn phím.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt hoặc qua Live Server.
2. Nhấn các phím số/phép tính trên màn hình hoặc gõ từ bàn phím (`Enter` để tính, `Esc` để xóa).

## Công nghệ sử dụng
- **HTML5**: Semantic `<main>`, `<section>`, `aria-live`, `defer`.
- **CSS3**: CSS Grid 4 cột (`grid-column: span 2` cho phím `0`), biến CSS (`:root`), responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6)**: Bộ phân tích biểu thức an toàn (Tokenizer + Shunting-Yard + RPN, không dùng `eval`), xử lý lỗi chia `0`.
