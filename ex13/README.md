# Bài 13: Đồng hồ số điện tử thời gian thực

## Mô tả

Đồng hồ điện tử LED 7 thanh hiển thị giờ, phút, giây (`HH:MM:SS`) bằng các ảnh GIF số (`00.gif`–`09.gif`, `haicham.gif`), đồng bộ theo mốc giây thực của hệ thống và hiển thị lời chào theo buổi.

## Cấu trúc thư mục

```text
ex13/
├── index.html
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

1. Mở tệp `index.html` trực tiếp trong trình duyệt hoặc qua Live Server.
2. Đồng hồ tự động chạy theo thời gian thực và cập nhật lời chào (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`).

## Công nghệ sử dụng

- **HTML5**: Semantic tags, trợ năng `sr-only` + `aria-live`, `defer`.
- **CSS3**: Flexbox, `@keyframes blink`, responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6)**: `Date`, `setTimeout` căn mốc giây + `setInterval`, tách chữ số hàng chục và hàng đơn vị.

## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
