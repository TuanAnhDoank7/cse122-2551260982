# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Mô tả
Ứng dụng To-do List cho phép thêm công việc mới, đánh dấu hoàn thành hoặc bỏ đánh dấu, xoá công việc và tự động thống kê số việc chưa hoàn thành.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt hoặc qua Live Server.
2. Nhập tên công việc rồi nhấn **Thêm**, bấm vào dòng công việc để đổi trạng thái hoàn thành hoặc nhấn **Xoá**.

## Công nghệ sử dụng
- **HTML5**: Semantic `<article>`, `<header>`, `<footer>`, `aria-live`, `defer`.
- **CSS3**: Flexbox, biến CSS (`:root`), hiệu ứng gạch ngang `.done`, responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6)**: Quản lý mảng trạng thái `{ id, text, done }`, sự kiện `submit`/`click`, kết xuất DOM an toàn.
