# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu

Trang giới thiệu 6 kỳ quan thiên nhiên nổi bật của Việt Nam theo bố cục lưới thẻ 3 cột, kết xuất danh sách từ tệp dữ liệu JavaScript riêng (`js/data.js`) kết hợp dải tiêu đề xanh lá (`#2E7D32`) – chữ vàng (`#FFEB3B`).

## Chức năng chính

- Hiển thị danh sách 6 kỳ quan thiên nhiên Việt Nam kèm ảnh minh họa và mô tả ngắn.
- Tự động điều chỉnh bố cục responsive: 3 cột trên màn hình lớn, 2 cột trên tablet và 1 cột trên điện thoại.
- Hỗ trợ giao diện tối (`prefers-color-scheme: dark`) và hiệu ứng nâng thẻ khi di chuột.

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── package.json
├── .gitignore
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

1. Mở tệp `index.html` trực tiếp bằng trình duyệt web hoặc qua Live Server trong VS Code.
2. Hoặc chạy bằng máy chủ tĩnh qua CLI:

```bash
npm start
# hoặc
npx serve .
```

## Công nghệ sử dụng

- **HTML5**: Semantic `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `meta description`, `defer`.
- **CSS3**: CSS Grid 3 cột, biến CSS (`:root`), responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+)**: Tách dữ liệu `js/data.js`, arrow function, kết xuất DOM an toàn bằng `createElement` và `DocumentFragment` kèm `width`/`height` và `loading="lazy"`.

## Ảnh minh họa

![Vịnh Hạ Long — 1 trong 6 kỳ quan thiên nhiên Việt Nam](images/1-vinh-ha-long.jpg)

## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
