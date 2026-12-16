# Bài tập 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu

Trang bài tập được xây dựng bằng HTML5, CSS3 và JavaScript thuần, mô phỏng tờ lịch vạn niên theo ngày, tháng, năm do người dùng nhập vào, kèm lời chào tự động cập nhật theo thời gian thực trong ngày.

## Chức năng chính

- Hiển thị mặc định tờ lịch của ngày hiện tại khi mở trang.
- Cho phép nhập Ngày, Tháng, Năm và in ra tờ lịch tương ứng kèm thứ trong tuần (theo tiếng Việt).
- Kiểm tra dữ liệu đầu vào chi tiết (tháng 1–12, năm 1–9999, số ngày tối đa theo từng tháng và năm nhuận), hiển thị lỗi trực tiếp trên giao diện với liên kết trợ năng `aria-describedby`.
- Hỗ trợ giao diện Sáng / Tối (`prefers-color-scheme` và nút chuyển đổi thủ công) nhưng vẫn giữ nguyên bảng màu đặc tả `#1565C0` và `#C62828`.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── package.json
├── .gitignore
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif          # Ảnh nền lặp của trang
    └── screenshot.png   # Ảnh chụp minh họa giao diện
```

*(Tệp `.gitignore` cũng được đặt ở thư mục gốc của repository.)*

## Cách chạy

1. Mở trực tiếp tệp `index.html` bằng trình duyệt, hoặc dùng Live Server trong Visual Studio Code.
2. Hoặc chạy bằng máy chủ tĩnh qua CLI:

```bash
npm start
# hoặc
npx serve .
```

## Công nghệ sử dụng

- HTML5 (Semantic HTML: `header`, `main`, `section`, `footer`, `aria-describedby`)
- CSS3 (CSS Variables, Grid, Flexbox, Responsive, `:focus-visible`, Dark Mode)
- JavaScript (ES6+, Arrow Functions, `Intl.DateTimeFormat`, DOM Validation)

## Ảnh mô tả bài 12

Ảnh chụp giao diện ứng dụng (sử dụng ảnh nền `images/Nen.gif` khai báo trong `css/style.css`):

![Ảnh mô tả giao diện ứng dụng In lịch vạn niên](images/screenshot.png)

## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
