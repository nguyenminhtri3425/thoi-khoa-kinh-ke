# Thời khóa 84 ngày cùng Chú Đại Bi

Trang web: https://nguyenminhtri3425.github.io/thoi-khoa-kinh-ke/

Hai thời khóa, chọn ở trang đầu bằng vòng chữ Om (chạm hoặc xoay một vòng để sang bài kế):

1. **Chú Đại Bi**, 84 câu, mỗi câu một hình tướng: `/dai-bi`
2. **Bát Nhã Ba La Mật Đa Tâm Kinh**, 38 câu, kèm chữ Hán và Phạn ngữ: `/tam-kinh`

Thêm một bài mới: tạo file dữ liệu trong `src/data/`, khai báo trong `src/data/index.ts` (mảng `COURSES`),
viết phần giải nghĩa trong `content/`.

Web tĩnh (Vite + React + TypeScript), không backend, không tài khoản, không theo dõi.
Đặc tả đầy đủ: [`SPEC.md`](SPEC.md).

## Chạy

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # kiểm tra + build ra dist/
npm run check      # chỉ kiểm tra dữ liệu và chữ bị cấm
VITE_ROUTER=hash VITE_BASE=./ npx vite build   # bản chạy thử trong khung nhúng (định tuyến bằng #)
```

Đặt email liên hệ khi build: `VITE_CONTACT_EMAIL=ten@vidu.vn npm run build`
(chưa đặt thì trang hiện `[EMAIL LIÊN HỆ]`).

## Triển khai

`dist/` là trang tĩnh, đưa lên bất kỳ host nào. Trang dùng đường dẫn thật (`/hoc/12`), nên host cần
trả `index.html` cho mọi đường dẫn:

- Netlify / Cloudflare Pages: đã có `public/_redirects`.
- GitHub Pages: build đã chép `index.html` thành `404.html`. Nếu trang nằm trong thư mục con, build với
  `VITE_BASE=/ten-repo/`.
- Vercel: thêm rewrite `/(.*) → /index.html`.

## Những chỗ cần biết

| Việc | Ở đâu |
| --- | --- |
| Dữ liệu 84 câu | `src/data/chu-dai-bi.json` |
| Đánh dấu nội dung đã được chứng minh | `CONTENT_REVIEWED` trong `src/config.ts` (đang `false`) |
| Ẩn nhanh một câu (không cần build lại) | `public/hidden.json` → `dist/hidden.json` trên host |
| Bài phân tích sâu từng câu | `content/cau-01.md` … `content/cau-84.md` (xem `content/README.md`) |
| Tranh, file đọc mẫu | trường `image`, `audio` trong file dữ liệu (đường dẫn, ví dụ `/tranh/cau-01.webp` đặt trong `public/`) |
| Lưu tiến độ | `src/lib/progress.ts`, key `thoikhoa84:v1` trong localStorage |
| 4 kiểu bài ôn | `src/lib/review.ts` |
| Thiệp chia sẻ 1080×1350 | `src/lib/shareCard.ts` |

## Các trang

`/` trang chủ · `/hoc/:n` học 5 bước · `/cau/:n` tìm hiểu sâu · `/on-chang/:id` ôn cả chặng ·
`/tung-tron-bai` tụng trọn bài · `/gioi-thieu` giới thiệu và miễn trừ trách nhiệm.

## Quyết định nhỏ khi làm (so với đặc tả)

- **Bài ôn ngày đầu:** đặc tả nói chỉ lấy câu đã học; ngày đầu chưa có câu nào, nên bài ôn lấy các câu đã học
  *cộng câu vừa học hôm nay*. Kiểu bài nào chưa làm được với số câu hiện có thì tự chuyển sang kiểu sau;
  không kiểu nào làm được thì chỉ mời đọc lại câu ba lần.
- **Phông chữ** đóng gói sẵn (`@fontsource`) thay vì tải từ Google Fonts, để trang không gửi yêu cầu nào ra
  bên ngoài (đúng tinh thần "không thu thập dữ liệu").
- **"Tụng trọn bài"** mở khi đủ 84 câu; trước đó vẫn có nút "Xem trước cả bài" (không khóa nội dung).
- **Câu tạm ẩn** được bỏ qua khi tính "câu hôm nay", để người học không bị kẹt.
- Câu trong bản thiết kế "Trò chơi chỉ là cánh cổng" đổi thành "Thời khóa này chỉ là cánh cổng" (nguyên tắc 1).

## Chạy trên Google Apps Script

`npm run build:gas` đóng gói cả trang (tranh, phông, nhạc nền bản nhẹ) thành một file `apps-script/index.html`.

1. Vào script.google.com → Dự án mới. Dán `apps-script/Code.js` vào `Code.gs`; thêm file HTML tên `index` rồi dán `apps-script/index.html`.
2. Triển khai → Tùy chọn triển khai mới → Ứng dụng web. Thực thi: Tôi. Truy cập: Bất kỳ ai.
3. Thông tin người thực hiện và câu tạm ẩn đọc từ Google Sheet có ID ở `SHEET_ID` trong `Code.js`.
   Sửa Sheet rồi tải lại trang là có hiệu lực (trễ tối đa 1 phút).

Mỗi lần sửa code: build lại, dán lại `index.html`, rồi Triển khai → Quản lý triển khai → sửa → Phiên bản mới.

## Đăng trang bằng GitHub Pages

Mỗi lần đẩy code lên nhánh `main`, workflow `.github/workflows/pages.yml` build và đăng trang.
Lần đầu cần bật: Settings → Pages → Source: **GitHub Actions**.
Muốn hiện email liên hệ: Settings → Secrets and variables → Actions → Variables → thêm `CONTACT_EMAIL`.

## Giấy phép

Mã nguồn: MIT (`LICENSE`). Nội dung giải nghĩa: CC BY-NC 4.0. Tranh, ảnh, nhạc: xem `LICENSE-NOI-DUNG.md`.
