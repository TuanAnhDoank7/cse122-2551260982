# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Mô tả
Trang **Khám phá điểm đến** xây dựng bằng **Bootstrap 6** (`6.0.0-alpha.2`): Carousel trượt ảnh tự động (`scroll-snap` + `data-bs-autoplay="true"`) kèm chú thích bán trong suốt và 3 tab chuyển đổi (**Giới thiệu**, **Lịch trình**, **Chi phí**).

## Cài đặt
```bash
git clone https://github.com/TuanAnhDoank7/cse122-2551260982.git
cd cse122-2551260982/ex28
```

## Hướng dẫn sử dụng
1. Mở tệp `index.html` trực tiếp trong trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6) hoặc chạy qua VS Code Live Server.
2. Nhấn nút `<` / `>` hoặc các chấm chỉ báo để chuyển giữa 3 ảnh danh thắng.
3. Nhấn chuyển giữa 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí** để xem thông tin chi tiết.

## Công nghệ sử dụng
- **HTML5**: Semantic `<main>`, `<header>`, `<section>`, `role="tablist"`, `role="tabpanel"`, `<meta name="description">`, `decoding="async"`, `loading="lazy"`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `.carousel-overlay`, `data-bs-autoplay="true"`, `.nav-pills`, `data-bs-toggle="tab"`, JS ES module (`type="module"`).
- **CSS3**: Giới hạn `max-width: 900px`, ảnh cao `360px` (`object-fit: cover`), `:hover`, `:active`, `:focus-visible`, `@media`, `prefers-color-scheme: dark`, `prefers-reduced-motion: reduce`.

## Minh họa / Demo
![Vịnh Hạ Long](images/1-vinh-ha-long.jpg)

## Tác giả & Liên hệ
- **Họ tên:** Đoàn Văn Tuấn Anh
- **MSSV:** `2551260982`
- **Repository:** [cse122-2551260982](https://github.com/TuanAnhDoank7/cse122-2551260982)
