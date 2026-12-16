# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản

## Giới thiệu

Ứng dụng máy tính bỏ túi với bàn phím lưới chuẩn 4 cột × 5 hàng (20 ô, nút `0` chiếm 2 cột để cân đối hàng cuối), màn hình monospace hiển thị biểu thức và kết quả, tách riêng module tính toán an toàn (`js/calculator.js`, không dùng `eval`).

## Chức năng chính

- Phép tính cơ bản: cộng (`+`), trừ (`−`), nhân (`×`), chia (`÷`).
- Hỗ trợ ngoặc đơn `( )` tự động đóng/mở và phần trăm `%`.
- Nút `C` xóa toàn bộ biểu thức và đặt lại màn hình về `0`.
- Xử lý chia cho `0` (hiển thị `Lỗi chia 0`) và lỗi cú pháp biểu thức (`Lỗi`).
- Hỗ trợ bàn phím vật lý: phím số `0–9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`/`=`, `Backspace`, `Escape`.

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── package.json
├── .gitignore
├── README.md
├── css/
│   └── style.css
└── js/
    ├── calculator.js
    └── script.js
```

## Cách chạy

1. Mở bằng Live Server trong Visual Studio Code (khuyên dùng vì dự án sử dụng ES Module `type="module"`).
2. Hoặc chạy máy chủ tĩnh qua CLI:

```bash
npm start
# hoặc
npx serve .
```

## Công nghệ sử dụng

- **HTML5**: Semantic `<main>`, `<section>`, `<footer>`, `role="group"`, `aria-live`, `meta description`.
- **CSS3**: CSS Grid 4 cột × 5 hàng, biến CSS (`:root`), `:focus-visible`, responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+ Modules)**: Tách module thuần `js/calculator.js` (Tokenizer + Shunting-Yard + RPN), arrow function, xử lý `keydown`.

## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
