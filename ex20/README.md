# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Mô tả
Ứng dụng thử nghiệm 13 hiệu ứng ảnh nâng cấp từ IE Filter cũ sang CSS3 `filter`, `transform` và SVG `<filter id="song">`, kèm chữ nghệ thuật ánh kim `Special For You` và thanh nút chuyển đổi mượt mà.

## Cách chạy
1. Mở tệp `index.html` trực tiếp trong trình duyệt web hoặc qua Live Server.
2. Nhấn lần lượt vào 13 nút hiệu ứng (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) để xem hiệu ứng trên ảnh.

## Công nghệ sử dụng
- **HTML5**: Semantic tags, SVG `<filter id="song">` (`feTurbulence`, `feDisplacementMap`), `defer`.
- **CSS3**: `filter`, `transform`, `background-clip: text`, biến CSS (`:root`), responsive `@media`, `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6)**: `DOMContentLoaded`, ủy quyền sự kiện `click` đổi class hiệu ứng và trạng thái nút.


## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
