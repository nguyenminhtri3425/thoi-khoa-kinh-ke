import { Link } from 'react-router-dom';
import { useCourse } from '../data/course';
import { CONTACT_EMAIL, CONTENT_REVIEWED, FEEDBACK_URL } from '../config';

export function ContentReviewNotice() {
  if (CONTENT_REVIEWED) return null;
  return <p className="review-notice">Nội dung đang chờ chư Tăng xem lại</p>;
}

export function ContactEmail() {
  if (!CONTACT_EMAIL)
    return (
      <a href={FEEDBACK_URL} target="_blank" rel="noreferrer">
        trang Góp ý (GitHub)
      </a>
    );
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}

export function Disclaimer({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <section className="disclaimer" aria-labelledby="h-mien-tru">
      <H id="h-mien-tru">Tuyên bố miễn trừ trách nhiệm</H>
      <p>
        <em>Thời khóa kinh kệ</em> (gồm thời khóa Chú Đại Bi và Tâm Kinh) là một dự án cá nhân, phi lợi nhuận, giúp người
        học hiểu nghĩa và học thuộc kinh chú. Thời khóa không thuộc, không đại diện và không phát ngôn thay cho Giáo hội Phật giáo Việt Nam
        hay bất kỳ tổ chức tôn giáo nào, trừ khi có ghi rõ sự chứng minh của một cơ sở tôn giáo cụ thể.
      </p>
      <p>
        <strong>Về nội dung giải nghĩa.</strong> Phần giải nghĩa dựa trên bản phiên âm Hán Việt thông dụng, các bản phục
        dựng tiếng Phạn của học giả và tài liệu Phật học phổ thông. Các bản phục dựng có chỗ khác nhau, và theo truyền
        thống thần chú thuộc loại giữ nguyên âm, không dịch. Nội dung chỉ để tham khảo và học hiểu, không thay thế kinh
        điển hay lời giảng của chư Tôn đức Tăng Ni. Muốn tìm hiểu tường tận, xin tìm đến kinh điển và hỏi chư Tăng Ni
        tại chùa.
      </p>
      <p>
        <strong>Về 84 hình tướng.</strong> Việc gắn mỗi câu chú với một hình tướng theo truyền thống tranh "Đại Bi Tâm
        Đà La Ni xuất tượng" là truyền thống minh họa về sau, không có trong kinh gốc.
      </p>
      <p>
        <strong>Không hứa hẹn linh ứng.</strong> Thời khóa không hứa hẹn và không bảo đảm bất kỳ kết quả nào về sức
        khỏe, tài lộc, tâm linh hay đời sống. Nội dung không phải lời khuyên y tế, tâm lý, pháp lý hay tài chính. Người
        đang gặp vấn đề sức khỏe hoặc khủng hoảng xin tìm đến chuyên gia phù hợp.
      </p>
      <p>
        <strong>Miễn phí, không kinh doanh.</strong> Thời khóa không bán hàng, không thu phí, không quảng cáo, không nhận
        cúng dường hay quyên góp. Mọi trang, tài khoản hay cá nhân nhân danh thời khóa để xin tiền đều không phải của
        chúng tôi.
      </p>
      <p>
        <strong>Hình ảnh và âm thanh.</strong> Hình ảnh và file đọc mẫu được dùng khi có quyền hoặc được phép của tác
        giả. Nếu bạn là chủ sở hữu và thấy nội dung nào chưa đúng, xin liên hệ <ContactEmail /> để chúng tôi gỡ hoặc
        sửa ngay.
      </p>
      <p>
        <strong>Lời nhắn của người dùng.</strong> Lời nguyện trong "Vườn hồi hướng" là của người viết,
        không phải quan điểm của thời khóa. Chúng tôi có quyền gỡ lời nhắn trái pháp luật, xúc phạm tín ngưỡng, tôn giáo hoặc không
        phù hợp.
      </p>
      <p>
        <strong>Giới hạn trách nhiệm.</strong> Chúng tôi cố gắng giữ nội dung chính xác nhưng không bảo đảm không có
        sai sót. Người dùng tự chịu trách nhiệm về việc áp dụng nội dung vào đời sống và thực hành của mình. Mọi góp ý,
        đính chính xin gửi về <ContactEmail />.
      </p>
    </section>
  );
}

export function GoDeeper() {
  const c = useCourse();
  const read =
    c.id === 'tam-kinh'
      ? 'Hãy đọc thêm các kinh Bát Nhã, sách giảng Tâm Kinh của các bậc thầy, và hỏi chư Tăng Ni tại ngôi chùa gần bạn.'
      : 'Hãy đọc Kinh Đại Bi Tâm Đà La Ni, Phẩm Phổ Môn, và hỏi chư Tăng Ni tại ngôi chùa gần bạn.';
  return (
    <section id="tim-hieu" className="go-deeper" aria-labelledby="h-tim">
      <div>
        <h2 id="h-tim">Muốn hiểu tường tận?</h2>
        <p>
          Thời khóa này chỉ là cánh cổng. {read}
        </p>
        <p>
          <Link to={c.overview.path} className="go-deeper-link">
            Đọc về nguồn gốc và ý nghĩa {c.name} →
          </Link>
        </p>
      </div>
      <div className="go-deeper-side">
        <p>Phần giải nghĩa dựa trên các bản Phạn, Hán thông dụng, chỉ để học hiểu, không thay lời giảng của người thầy.</p>
        <p>Miễn phí, không quảng cáo, không bán vật phẩm, không hứa hẹn linh ứng.</p>
      </div>
    </section>
  );
}
