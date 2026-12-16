# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Mô tả
Biểu mẫu đăng ký tài khoản gồm 4 trường (`Họ và tên`, `Email`, `Mật khẩu`, `Xác nhận mật khẩu`) thực hiện kiểm tra dữ liệu phía trình duyệt theo thời gian thực và khi gửi form.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt hoặc qua Live Server.
2. Nhập thông tin vào các ô để xem phản hồi trực quan viền xanh (`✓ Hợp lệ`) hoặc viền đỏ (`✗ ...`), sau đó nhấn **Đăng ký**.

## Công nghệ sử dụng
- **HTML5**: Semantic `<form novalidate>`, `<label for>` khớp `id`, `aria-describedby`, `aria-invalid`, `defer`.
- **CSS3**: Biến CSS (`:root`), trạng thái `.is-valid` / `.is-invalid`, responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6)**: RegEx kiểm tra Email, đối chiếu mật khẩu nhập lại, lắng nghe sự kiện `input` và `submit`.
