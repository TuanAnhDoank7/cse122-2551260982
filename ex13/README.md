# Bài 13: Đồng hồ số điện tử thời gian thực

## Mô tả

Đồng hồ điện tử LED 7 thanh hiển thị giờ, phút, giây (`HH:MM:SS`) bằng các ảnh GIF số (`00.gif`–`09.gif`, `haicham.gif`), đồng bộ theo mốc giây thực của hệ thống và hiển thị lời chào theo buổi.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    └── haicham.gif
```

## Cách chạy

1. Mở tệp `index.html` trực tiếp trong trình duyệt hoặc qua Live Server trong VS Code.
2. Hoặc chạy bằng máy chủ tĩnh qua CLI:

```bash
npm start
# hoặc
npx serve .
```

3. Kiểm tra cú pháp JavaScript:

```bash
node --check js/script.js
```

## Công nghệ sử dụng

- **HTML5**: Semantic tags (`header`, `main`, `section`), trợ năng `sr-only` + `aria-live`, `defer`.
- **CSS3**: CSS Variables, Flexbox, `@keyframes blink`, responsive `@media`, `@media (prefers-color-scheme: dark)` giữ nguyên hộp lời chào nền trắng chữ `#C62828`.
- **JavaScript (ES6)**: `Date`, `setTimeout` căn mốc giây + `setInterval`, tách chữ số hàng chục và hàng đơn vị.

## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
