# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu

Biểu mẫu đăng ký tài khoản gồm 4 trường (`Họ và tên`, `Email`, `Mật khẩu`, `Xác nhận mật khẩu`) thực hiện kiểm tra dữ liệu phía trình duyệt theo thời gian thực (`input`) và khi gửi form (`submit`).

## Chức năng chính

- Kiểm tra **Họ và tên** (không rỗng, tối thiểu 2 ký tự).
- Kiểm tra **Email** theo biểu thức chính quy (`RegEx`), phân biệt lỗi thiếu tên miền hoặc sai định dạng.
- Kiểm tra **Mật khẩu** (tối thiểu 6 ký tự) và **Xác nhận mật khẩu** (tự động kiểm tra lại khi mật khẩu gốc thay đổi).
- Phản hồi trực quan bằng viền xanh (`✓ Hợp lệ`) / viền đỏ (`✗ ...`) kèm `aria-describedby` và `aria-invalid`.

## Cấu trúc thư mục

```text
ex17/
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

- **HTML5**: Semantic `<main>`, `<header>`, `<form novalidate>`, `<footer>`, `aria-describedby`, `aria-invalid`, `defer`.
- **CSS3**: Biến CSS (`:root`), trạng thái `.is-valid` / `.is-invalid`, `:focus-visible`, responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+)**: Arrow function, `RegEx`, đối chiếu mật khẩu nhập lại, `find()`.

## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
