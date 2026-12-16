# Bài tập 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu

Trang bài tập được xây dựng bằng HTML5, CSS3 và JavaScript thuần, mô phỏng tờ lịch vạn niên theo ngày, tháng, năm do người dùng nhập vào, kèm lời chào theo thời gian thực trong ngày.

## Chức năng chính

- Hiển thị mặc định tờ lịch của ngày hiện tại khi mở trang.
- Cho phép nhập Ngày, Tháng, Năm và in ra tờ lịch tương ứng kèm thứ trong tuần (theo tiếng Việt).
- Kiểm tra dữ liệu đầu vào chi tiết (tháng 1–12, năm 1–9999, số ngày tối đa theo từng tháng và năm nhuận), hiển thị lỗi trực tiếp trên giao diện.
- Hỗ trợ giao diện Sáng / Tối (`prefers-color-scheme` và nút chuyển đổi thủ công).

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
    ├── Nen.gif
    └── screenshot.png
```

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt, hoặc dùng Live Server trong Visual Studio Code.

## Công nghệ sử dụng

- HTML5 (Semantic HTML: `header`, `main`, `section`, `footer`)
- CSS3 (CSS Variables, Grid, Flexbox, Responsive, Dark Mode)
- JavaScript (ES6+, `Intl.DateTimeFormat`, DOM Validation)

## Ảnh mô tả bài 12

![Ảnh mô tả bài 12](images/screenshot.png)

## Tác giả

- Mã sinh viên: `2551260982`
- Họ tên: Đoàn Văn Tuấn Anh
