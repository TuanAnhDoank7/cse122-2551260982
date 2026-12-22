# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Mô tả
Trang **Bảng kết quả học tập** xây dựng bằng **Bootstrap 6** (`6.0.0-alpha.2`): bảng responsive (`table-responsive`, `table-striped`, `table-hover`, `align-middle`), header tối (`thead data-bs-theme="dark"`), huy hiệu trạng thái (`theme-success`, `theme-warning`) và thanh phân trang tương tác.

## Cài đặt
```bash
git clone https://github.com/TuanAnhDoank7/cse122-2551260982.git
cd cse122-2551260982/ex29
```

## Hướng dẫn sử dụng
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua VS Code Live Server.
2. Nhấn **Trước**, **1**, **2**, **3** hoặc **Sau** để chuyển trạng thái trang đang chọn và theo dõi dòng trạng thái bên dưới.
3. Thu hẹp màn hình xuống `375px` để kiểm tra thanh cuộn ngang của `.table-responsive`.

## Công nghệ sử dụng
- **HTML5**: Semantic `<main>`, `<article>`, `<header>`, `<table>`, `<caption>`, `<nav>`, `<meta name="description">`, `defer`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `data-bs-theme="dark"`, `.badge.badge-lg.theme-primary`, `.theme-success`, `.theme-warning`, `.pagination`.
- **CSS3 & JavaScript ES6+**: Xử lý phân trang bằng arrow functions + `addEventListener`, `:active`, `:focus-visible`, `@media`, `prefers-color-scheme: dark`, `prefers-reduced-motion: reduce`.

## Minh họa / Demo
- Bảng gồm 5 dòng sinh viên mẫu (`64KTPM1`, `64KTPM2`, `64CNTT1`) với trạng thái **Đạt** (xanh lá) và **Thi lại** (vàng).

## Tác giả & Liên hệ
- **Họ tên:** Đoàn Văn Tuấn Anh
- **MSSV:** `2551260982`
- **Repository:** [cse122-2551260982](https://github.com/TuanAnhDoank7/cse122-2551260982)
