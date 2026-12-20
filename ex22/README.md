# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả
Trang minh họa kỹ thuật chuyển đổi Dark / Light Theme bằng CSS Variables (`:root` và `body.toi`), nút gạt viên thuốc (`64px × 32px`), hiệu ứng chuyển màu mượt `transition` và lưu lựa chọn người dùng.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt hoặc qua Live Server.
2. Nhấn vào nút gạt ở góc phải thanh tiêu đề để chuyển qua lại giữa chế độ Sáng và Tối.

## Công nghệ sử dụng
- **HTML5**: Semantic `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `role="switch"`, `defer`.
- **CSS3**: CSS Variables (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`), `body.toi`, `transition`, `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6)**: `DOMContentLoaded`, `classList.toggle`, `localStorage`, `matchMedia`.


## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
