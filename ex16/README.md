# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu

Ứng dụng To-do List cho phép thêm công việc mới, đánh dấu hoàn thành hoặc bỏ đánh dấu, xoá công việc và tự động thống kê số việc chưa hoàn thành theo thời gian thực.

## Chức năng chính

- Thêm công việc mới, kiểm tra rỗng và hiển thị thông báo lỗi trực tiếp (`role="alert"`, `aria-describedby`).
- Đánh dấu hoàn thành / chưa hoàn thành với hiệu ứng gạch ngang và `aria-pressed`.
- Xoá từng công việc và tự động đếm lại số việc còn lại.
- Hỗ trợ giao diện Sáng / Tối (`prefers-color-scheme: dark`) và điều hướng bàn phím (`:focus-visible`).

## Cấu trúc thư mục

```text
ex16/
├── index.html
├── package.json
├── .gitignore
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

1. Mở tệp `index.html` trực tiếp trong trình duyệt hoặc qua Live Server trong VS Code.
2. Hoặc chạy máy chủ tĩnh qua CLI:

```bash
npm start
# hoặc
npx serve .
```

## Công nghệ sử dụng

- **HTML5**: Semantic `<main>`, `<article>`, `<header>`, `<footer>`, `aria-live`, `aria-describedby`, `defer`.
- **CSS3**: Flexbox, biến CSS (`:root`), `:focus-visible`, hiệu ứng `.done`, responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+)**: Arrow function, `map`/`filter`, spread operator, kết xuất DOM an toàn bằng `DocumentFragment`.

## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
