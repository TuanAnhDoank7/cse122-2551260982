# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Mô tả
Trang **Admin Dashboard** hoàn chỉnh khép lại 30 bài thực hành CSE122, dựng bằng **Bootstrap 6** (`6.0.0-alpha.2`): Sidebar tối (`bg-inverse`, rộng `230px`), 4 thẻ thống kê KPI (`md:col-3` kèm thanh tiến độ `6px`) và khối **Tiến độ theo chương** dùng `list-group`.

## Cài đặt
```bash
git clone https://github.com/TuanAnhDoank7/cse122-2551260982.git
cd cse122-2551260982/ex30
```

## Hướng dẫn sử dụng
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua VS Code Live Server.
2. Nhấn các mục trên Sidebar để di chuyển nhanh đến từng khu vực (`Tổng quan`, `Sinh viên`, `Bài tập`, `Báo cáo`).
3. Thu hẹp màn hình xuống dưới `768px` để kiểm tra Sidebar tự động xếp lên trên và các thẻ KPI chuyển thành 1 cột.

## Công nghệ sử dụng
- **HTML5**: Semantic `<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`, `role="progressbar"`, `<meta name="description">`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `bg-inverse`, `fg-white`, `row g-0`, `md:col-3`, `.progress`, `.list-group-flush`, `.theme-*`, JS ES module (`type="module"`).
- **CSS3**: `--bs-progress-height: 6px`, `:hover`, `:active`, `:focus-visible`, `@media`, `prefers-color-scheme: dark`, `prefers-reduced-motion: reduce`.

## Minh họa / Demo
- Gồm 4 chỉ số KPI (**128** Sinh viên, **96** Đã nộp, **32** Chưa nộp, **7.8** Điểm TB) và danh sách tiến độ 4 chương.

## Tác giả & Liên hệ
- **Họ tên:** Đoàn Văn Tuấn Anh
- **MSSV:** `2551260982`
- **Repository:** [cse122-2551260982](https://github.com/TuanAnhDoank7/cse122-2551260982)
