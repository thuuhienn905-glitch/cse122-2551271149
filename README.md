# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)**, được tổ chức theo quy chuẩn cấu trúc thư mục và quy tắc mã nguồn sạch (HTML5 ngữ nghĩa, CSS3 hiện đại với biến `:root` và Responsive `@media`, JavaScript ES6+).

## Thông tin sinh viên

- **Mã sinh viên:** `2551271149`
- **GitHub:** [thuuhienn905-glitch/cse122-2551271149](https://github.com/thuuhienn905-glitch/cse122-2551271149)

## Cấu trúc thư mục

```text
cse122-2551271149/
├── README.md
├── .gitignore
├── ex01/ ... ex11/   # Các bài tập HTML/CSS cơ bản & bố cục (đã hoàn thành)
├── ex12/             # Ứng dụng In lịch tờ theo Ngày – Tháng – Năm (JS Date)
├── ex13/             # Đồng hồ số điện tử thời gian thực (setInterval)
├── ex14/             # Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” (Grid 3x2)
├── ex15/             # Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
├── ex16/             # Ứng dụng Quản lý danh sách việc cần làm (To-do List)
├── ex17/             # Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
├── ex18/             # Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột
├── ex19/             # Trang địa danh “Mũi Né – Huyền bí và quyến rũ”
├── ex20/             # Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter
├── ex21/             # Bố cục cổng thông tin 4 vùng với CSS Grid Areas
├── ex22/             # Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
├── ex23/             # Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom
└── ex24/             # Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)
```

Mỗi thư mục `exNN/` tuân thủ quy chuẩn:
- `index.html`: Trang chính HTML5 chuẩn ngữ nghĩa, đầy đủ `lang="vi"`, `charset`, `viewport`, `description`.
- `css/style.css`: Toàn bộ định dạng CSS3 tách riêng, sử dụng `:root` CSS Custom Properties và `@media` responsive.
- `js/script.js`: Mã nguồn JavaScript xử lý tương tác (cho các bài có logic JS).
- `images/`: Tài nguyên hình ảnh với đường dẫn tương đối.

## Công nghệ sử dụng

- **HTML5**: Semantic tags (`<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<nav>`, `<figure>`).
- **CSS3**: Flexbox, CSS Grid, Grid Template Areas, CSS Variables (`:root`), CSS Filters & SVG Filters, Transitions & Transforms, Responsive Web Design (`@media`).
- **JavaScript (ES6+)**: DOM Manipulation, Event Handling, `Date` & `Intl.DateTimeFormat`, `setInterval`, Form Validation.

## Hướng dẫn chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/thuuhienn905-glitch/cse122-2551271149.git
   ```
2. Mở thư mục trong VS Code (hoặc trình duyệt) và mở tệp `exNN/index.html` tương ứng (khuyên dùng Live Server để trải nghiệm đầy đủ hiệu ứng).
