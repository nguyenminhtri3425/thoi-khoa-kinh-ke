# Thời khóa 84 ngày cùng Đại Bi — Đặc tả để bắt đầu code

> Gửi file này kèm `data/chu-dai-bi.json` cho người code (hoặc Claude Code).
> Ngôn ngữ giao diện: **tiếng Việt**. Mọi chữ hiển thị viết bằng tiếng Việt có dấu.

---

## 1. Dự án là gì

Một **thời khóa** (không phải game) trên web giúp người dùng mỗi ngày học **một câu** trong 84 câu Chú Đại Bi, gặp **một hình tướng** tương ứng, hiểu nghĩa câu đó và dần dần thuộc cả bài. Mỗi ngày dùng khoảng 5–10 phút.

**Mục tiêu:** hiểu trước rồi mới thuộc, tụng với tâm từ bi, và từ đó muốn tìm hiểu kinh điển tường tận hơn.

## 2. Nguyên tắc bắt buộc (không được vi phạm khi code)

1. **Là thời khóa, không phải game.** Không dùng chữ "game", "chơi", "điểm", "level", "thắng/thua" ở bất kỳ đâu trên giao diện, trong metadata hay tên file công khai.
2. **Miễn phí hoàn toàn.** Không bán hàng, không thu phí, không nạp tiền, không vật phẩm ảo, không quảng cáo, không nhận cúng dường hay quyên góp, không gắn link affiliate.
3. **Không gắn hình Bồ Tát với** bán hàng, quảng cáo, hứa hẹn linh ứng, hoặc giảng giải không đúng kinh điển.
4. **Không cạnh tranh, không gây áp lực:** không bảng xếp hạng, không đếm chuỗi ngày rồi phạt khi mất chuỗi, không thông báo đẩy dồn dập. Bỏ một ngày thì không mất gì cả.
5. **Trang nghiêm:** không pháo hoa, không nhạc game, không hiệu ứng ồn ào, không hoạt hình hóa hình Bồ Tát.
6. **Dẫn về gốc:** mỗi câu đều có lối mở để "Tìm hiểu sâu". Luôn nhắc người dùng tìm đến kinh điển và chư Tăng Ni.
7. **Chỉ dùng hình ảnh và âm thanh hợp pháp:** tranh tự đặt vẽ hoặc có giấy phép bằng văn bản. Khi chưa có thì dùng khung trống ghi chú (xem phần 7).

## 3. Dữ liệu

File `data/chu-dai-bi.json`:

```json
{
  "stages": [{ "id": 1, "name": "Quy kính", "from": 1, "to": 17, "desc": "…" }, …],
  "lines": [
    {
      "n": 27,
      "stage": 2,
      "hanViet": "Cu lô cu lô yết mông",
      "sanskrit": "kuru kuru karmaṃ",
      "meaning": "Hãy làm, hãy làm việc lành",
      "hoaThan": "Bồ Tát Không Thân",
      "image": null,
      "audio": null
    }
  ]
}
```

- Có đúng 84 câu, chia 4 chặng: **1–17 Quy kính**, **18–51 Thanh lọc và giác ngộ**, **52–75 Xưng tụng**, **76–84 Ấn chứng**.
- Trường `image` và `audio` đang là `null`. Giao diện phải hiển thị khung trống khi trường đó chưa có dữ liệu.
- Phần phân tích sâu từng câu nằm trong tài liệu "Chú Đại Bi – Phân tích từng câu, từng lời". Ở bản v1, nút "Tìm hiểu sâu" mở trang chi tiết của câu đó. Nội dung dài sẽ bổ sung sau, dưới dạng file markdown cho từng câu: `content/cau-XX.md`.
- Nội dung giải nghĩa **phải được một vị thầy chứng minh trước khi ra mắt**. Trong code, đánh dấu bằng hằng số `CONTENT_REVIEWED = false`. Khi hằng số này là `false`, hiển thị dòng "Nội dung đang chờ chư Tăng xem lại".

## 4. Tính năng bản v1 (MVP)

### 4.1 Trang chủ
Bố cục theo bản thiết kế (link ở phần 9):
- **Header:** logo hoa sen + tên "84 ngày cùng Đại Bi"; menu gồm Hôm nay · 84 vị · Tràng hạt · Tìm hiểu sâu.
- **Hero:** tiêu đề "Hiểu từng câu, thuộc cả bài Chú Đại Bi", đoạn giới thiệu, hai nút "Bắt đầu câu hôm nay" và "Xem cả 84 vị". Bên phải là thẻ câu đang chọn (số câu, chặng, khung hình, âm Hán Việt, tên hình tướng, 5 bước).
- **Tràng hạt:** 84 hạt. Hạt đã học tô màu đậm, hạt hôm nay có viền vàng, hạt chưa học màu nhạt. Kèm nhãn "X / 84 câu đã học".
- **Lưới 84 thẻ** chia theo 4 chặng. Mỗi thẻ hiện số câu, âm Hán Việt, tên hình tướng, nhãn "Hôm nay" hoặc "Đã học". Bấm vào thẻ thì thẻ đó hiện lên ô hero. **Không khóa thẻ nào**: người dùng xem được mọi câu.
- **Khối "Muốn hiểu tường tận?"** và **tuyên bố miễn trừ trách nhiệm** (phần 6) ở cuối trang.

### 4.2 Lượt học mỗi ngày (5 bước)
Trang `/hoc/[n]`, chia thành 5 bước, có thanh tiến độ nhẹ nhàng:
1. **Gặp:** hình tướng (hoặc khung trống) và một dòng giới thiệu.
2. **Hiểu:** âm Hán Việt, Phạn ngữ, nghĩa, nút "Tìm hiểu sâu".
3. **Tụng:** nút nghe đọc mẫu (ẩn nút khi `audio = null`). Hiện câu hôm nay cùng các câu đã học để tụng nối tiếp.
4. **Nhớ:** một bài ôn nhỏ, đổi kiểu theo ngày (xem 4.3).
5. **Hồi hướng:** chọn một việc thiện nhỏ cho hôm nay từ danh sách gợi ý, hoặc tự viết. Ở v1 chỉ lưu trên máy người dùng, không gửi đi đâu.

Hoàn thành bước 5 thì đánh dấu câu `n` là đã học và thêm một hạt vào tràng hạt.

### 4.3 Bài ôn (bước Nhớ)
Có 4 kiểu, chọn theo `(ngày trong năm) % 4`. Chỉ dùng các câu người dùng đã học:
- **Điền chữ còn thiếu:** ẩn 1–2 chữ trong câu, cho chọn từ 3 đáp án.
- **Sắp xếp:** xáo trộn các chữ trong câu, người dùng kéo hoặc bấm để xếp lại.
- **Nối nghĩa:** nối 3 câu với 3 nghĩa tương ứng.
- **Câu tiếp theo:** cho một câu, chọn câu đứng ngay sau nó.

Làm sai thì nhẹ nhàng hiện đáp án đúng kèm nghĩa. Không trừ điểm, không có điểm số.

### 4.4 Ôn cả chặng và tụng trọn bài
- Học xong câu cuối của một chặng (17, 51, 75, 84) thì có một buổi "Ôn cả chặng".
- Học đủ 84 câu thì mở chế độ "Tụng trọn bài": hiện cả 84 câu, có nút cho chữ dần ẩn đi (25% → 50% → 100%) để tự kiểm tra xem đã thuộc chưa.

### 4.5 Thiệp chia sẻ
Nút "Gửi câu hôm nay" tạo một ảnh PNG kích thước 1080×1350, vẽ bằng canvas, gồm âm Hán Việt, nghĩa, tên thời khóa và một dòng nhỏ "Miễn phí · không quảng cáo". Dùng Web Share API, hoặc cho tải về nếu trình duyệt không hỗ trợ.

### 4.6 Lưu tiến độ
- v1 **không có tài khoản, không có backend**. Lưu bằng `localStorage`, key `thoikhoa84:v1`: `{ learned: number[], lastVisit: ISODate, dedications: {n, text, date}[] }`.
- Bọc mọi thao tác đọc/ghi trong `try/catch`. Nếu không có `localStorage` thì vẫn dùng được bình thường, chỉ là không lưu.
- Có nút "Xóa tiến độ trên máy này".

## 5. Ngoài phạm vi v1 (để sau)
- **Vườn hồi hướng chung:** nơi mọi người để lại lời nguyện ẩn danh cho nhau. Cần backend, duyệt lời nhắn, nút báo cáo, đầu mối liên hệ để gỡ nội dung khi cơ quan nhà nước yêu cầu. Phải xin ý kiến pháp lý trước (xem phần 8).
- Tụng chung theo nhóm, tài khoản, đồng bộ nhiều thiết bị.
- Ứng dụng di động. Khi làm sẽ phải xem lại các quy định có liên quan.

## 6. Tuyên bố miễn trừ trách nhiệm (đặt ở cuối trang chủ và trang /gioi-thieu)

> **Tuyên bố miễn trừ trách nhiệm**
>
> *Thời khóa 84 ngày cùng Đại Bi* là một dự án cá nhân, phi lợi nhuận, giúp người học hiểu nghĩa và học thuộc Chú Đại Bi. Thời khóa không thuộc, không đại diện và không phát ngôn thay cho Giáo hội Phật giáo Việt Nam hay bất kỳ tổ chức tôn giáo nào, trừ khi có ghi rõ sự chứng minh của một cơ sở tôn giáo cụ thể.
>
> **Về nội dung giải nghĩa.** Phần giải nghĩa dựa trên bản phiên âm Hán Việt thông dụng, các bản phục dựng tiếng Phạn của học giả và tài liệu Phật học phổ thông. Các bản phục dựng có chỗ khác nhau, và theo truyền thống thần chú thuộc loại giữ nguyên âm, không dịch. Nội dung chỉ để tham khảo và học hiểu, không thay thế kinh điển hay lời giảng của chư Tôn đức Tăng Ni. Muốn tìm hiểu tường tận, xin tìm đến kinh điển và hỏi chư Tăng Ni tại chùa.
>
> **Về 84 hình tướng.** Việc gắn mỗi câu chú với một hình tướng theo truyền thống tranh "Đại Bi Tâm Đà La Ni xuất tượng" là truyền thống minh họa về sau, không có trong kinh gốc.
>
> **Không hứa hẹn linh ứng.** Thời khóa không hứa hẹn và không bảo đảm bất kỳ kết quả nào về sức khỏe, tài lộc, tâm linh hay đời sống. Nội dung không phải lời khuyên y tế, tâm lý, pháp lý hay tài chính. Người đang gặp vấn đề sức khỏe hoặc khủng hoảng xin tìm đến chuyên gia phù hợp.
>
> **Miễn phí, không kinh doanh.** Thời khóa không bán hàng, không thu phí, không quảng cáo, không nhận cúng dường hay quyên góp. Mọi trang, tài khoản hay cá nhân nhân danh thời khóa để xin tiền đều không phải của chúng tôi.
>
> **Hình ảnh và âm thanh.** Hình ảnh và file đọc mẫu được dùng khi có quyền hoặc được phép của tác giả. Nếu bạn là chủ sở hữu và thấy nội dung nào chưa đúng, xin liên hệ [EMAIL LIÊN HỆ] để chúng tôi gỡ hoặc sửa ngay.
>
> **Lời nhắn của người dùng.** Lời nguyện trong "Vườn hồi hướng" là của người viết, không phải quan điểm của thời khóa. Chúng tôi có quyền gỡ lời nhắn trái pháp luật, xúc phạm tín ngưỡng, tôn giáo hoặc không phù hợp.
>
> **Giới hạn trách nhiệm.** Chúng tôi cố gắng giữ nội dung chính xác nhưng không bảo đảm không có sai sót. Người dùng tự chịu trách nhiệm về việc áp dụng nội dung vào đời sống và thực hành của mình. Mọi góp ý, đính chính xin gửi về [EMAIL LIÊN HỆ].

`[EMAIL LIÊN HỆ]` lấy từ biến cấu hình `CONTACT_EMAIL`.

## 7. Thiết kế

**Phong cách:** trang nghiêm, ấm áp, nhiều khoảng trắng, như trang kinh in trên giấy dó.

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--bg` | `#F7F2E8` | Nền trang |
| `--surface` | `#FFFCF6` | Thẻ, khối |
| `--surface-2` | `#EFE6D5` / `#F3EADB` | Khung hình trống, chip |
| `--line` | `#E4D9C4` | Viền |
| `--ink` | `#2B2118` | Chữ chính |
| `--muted` | `#5C4D3E` / `#6B5B4B` | Chữ phụ (đều đạt tương phản ≥ 4.5:1 trên nền) |
| `--primary` | `#8A3B24` | Nút chính, liên kết, hạt đã học |
| `--gold` | `#B0812F` | Chỉ để trang trí (viền hạt hôm nay, nét vẽ); không dùng cho chữ nhỏ |
| `--dark` | `#2B2118` | Nền khối "Tìm hiểu sâu" |

- **Font:** tiêu đề dùng *Noto Serif* (600), chữ thường dùng *Be Vietnam Pro* (400/500/600). Cả hai đều từ Google Fonts và hỗ trợ đầy đủ tiếng Việt.
- **Cỡ chữ:** H1 52px, H2 28–36px, âm Hán Việt trên thẻ lớn 30px, chữ thường 16–18px, nhãn 13–14px.
- **Bo góc:** thẻ 14px, khối lớn 20px, nút dạng viên thuốc. Vùng bấm tối thiểu 44px.
- **Biểu tượng:** nét SVG mảnh (hoa sen), không dùng emoji.
- **Khung hình trống:** nền `--surface-2`, viền nét đứt, biểu tượng hoa sen, chữ "Hình tướng: {hoaThan}" và "[Chỗ đặt tranh có bản quyền hoặc được phép sử dụng]".
- **Responsive:** trên điện thoại menu xuống dòng, hero chuyển thành một cột, lưới thẻ dùng `repeat(auto-fill, minmax(168px, 1fr))`.
- **Trợ năng:** dùng thẻ `<button>` và `<a>` thật, có `aria-pressed` cho thẻ đang chọn, `aria-label` cho tràng hạt, `lang="vi"`.

## 8. Pháp lý và quy định (tóm tắt, chi tiết trong tài liệu pháp lý)

- **Luật Tín ngưỡng, tôn giáo 07/2026/QH16** có hiệu lực từ **01/01/2027**. Điều 8 yêu cầu ai hoạt động tín ngưỡng, tôn giáo trên không gian mạng phải thông báo hoặc đăng ký. Chưa rõ một trang học do cư sĩ làm có thuộc diện này không, nên **phải hỏi Sở Dân tộc và Tôn giáo trước khi ra mắt.**
- **Nghị định 414/2026/NĐ-CP:** bên vận hành phải có đầu mối liên hệ, tự gỡ nội dung vi phạm và gỡ ngay khi cơ quan nhà nước yêu cầu. Code cần có sẵn cách ẩn hoặc gỡ một câu, một lời nhắn nhanh chóng: v1 dùng file cấu hình `hidden.json`.
- **Nghị định 147/2024 (trò chơi điện tử):** không áp dụng vì đây không phải kinh doanh trò chơi. Phải giữ đúng như vậy: không thu phí, không vật phẩm ảo, không chơi trực tuyến nhiều người.
- **Bản quyền:** không dùng bộ 84 tranh đang lưu hành trên mạng vì không rõ tác giả. Chỉ dùng tranh tự đặt vẽ hoặc có giấy phép.
- **Quyền riêng tư:** v1 không thu thập dữ liệu nào. Không dùng analytics có cookie theo dõi. Nếu cần thống kê, chỉ dùng loại không cookie, không định danh người dùng.

## 9. Tài liệu liên quan
- Bản thiết kế trang chủ: https://claude.ai/artifact/YLQw1HmDVDxvxcp5iim5G2
- Phân tích từng câu, từng lời: https://claude.ai/artifact/Ez2YR7tKikHT1oMHn1c9Jz
- Lưu ý pháp lý và quy định Phật giáo: https://claude.ai/artifact/CHypye3VJWH6trAVWxYSQF

## 10. Gợi ý kỹ thuật
- **Web tĩnh** (ví dụ Vite + React + TypeScript, hoặc Astro). Không cần server ở v1. Có thể triển khai lên bất kỳ dịch vụ host trang tĩnh nào.
- **Cấu trúc gợi ý:** `src/data/chu-dai-bi.json`, `src/pages/` (trang chủ, `/hoc/[n]`, `/cau/[n]`, `/tung-tron-bai`, `/gioi-thieu`), `src/lib/progress.ts` (lưu tiến độ), `src/lib/review.ts` (4 kiểu bài ôn), `src/lib/shareCard.ts` (vẽ thiệp).
- **"Câu hôm nay"** = câu nhỏ nhất chưa học. Không tính theo ngày lịch, để bỏ ngày thì câu vẫn chờ người học.
- **Kiểm thử:** mọi trang dùng được bằng bàn phím; hiển thị đúng ở 360px và 1440px; không có chữ "game" nào trong mã nguồn hiển thị (có thể thêm bước grep vào CI).

## 11. Tiêu chí hoàn thành v1
- [ ] Trang chủ giống bản thiết kế, có đủ 84 thẻ từ file dữ liệu
- [ ] Học trọn 5 bước một câu thì tràng hạt tăng một hạt, tải lại trang vẫn còn
- [ ] Bốn kiểu bài ôn hoạt động và chỉ lấy từ các câu đã học
- [ ] Có "Ôn cả chặng" ở các câu 17, 51, 75, 84 và "Tụng trọn bài" khi học đủ 84 câu
- [ ] Thiệp chia sẻ tạo được ảnh PNG
- [ ] Tuyên bố miễn trừ trách nhiệm hiển thị ở trang chủ và /gioi-thieu
- [ ] Không có quảng cáo, thanh toán, theo dõi người dùng hay chữ "game"
- [ ] Còn `CONTENT_REVIEWED = false` thì hiện dòng "Nội dung đang chờ chư Tăng xem lại"
