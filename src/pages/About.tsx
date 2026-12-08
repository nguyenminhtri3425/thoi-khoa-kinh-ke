import { Link } from 'react-router-dom';
import { ContactEmail, Disclaimer } from '../components/Notices';
import { AUTHOR } from '../config';
import { DAI_BI, TAM_KINH } from '../data';

export default function About() {
  return (
    <div className="narrow stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">Giới thiệu</p>
        <h1 className="h2-lg">Thời khóa kinh kệ</h1>
        <p className="lead">
          Mỗi ngày học một câu kinh chú: 84 câu Chú Đại Bi (mỗi câu gắn một hình tướng) và 38 câu Bát Nhã Tâm Kinh (mỗi
          câu kèm chữ Hán). Hiểu nghĩa từng câu rồi dần dần thuộc cả bài. Hiểu trước rồi mới thuộc, tụng với tâm từ bi, và từ đó muốn tìm hiểu kinh điển tường tận hơn.
        </p>
      </div>

      {AUTHOR.name && (
      <section className="panel author-card" aria-labelledby="h-tac-gia">
        <div className="author-avatar" aria-hidden="true">
          {AUTHOR.name.trim().split(/\s+/).pop()!.charAt(0).toUpperCase()}
        </div>
        <div className="stack-sm">
          <p className="eyebrow">Người thực hiện</p>
          <h2 id="h-tac-gia" className="h3">
            {AUTHOR.name}
          </h2>
          <p className="muted">
            {AUTHOR.intro}
          </p>
          <p className="small">
            Liên hệ: <ContactEmail />
            {AUTHOR.link && (
              <>
                {' · '}
                <a href={AUTHOR.link} target="_blank" rel="noreferrer">
                  {AUTHOR.linkLabel || AUTHOR.link}
                </a>
              </>
            )}
          </p>
        </div>
      </section>
      )}

      <section className="panel stack-sm" aria-labelledby="h-cach">
        <h2 id="h-cach" className="h3">
          Thời khóa giữ những điều này
        </h2>
        <ul className="plain-list">
          <li>Miễn phí hoàn toàn: không bán hàng, không quảng cáo, không nhận cúng dường hay quyên góp.</li>
          <li>Không cạnh tranh, không xếp hạng, không nhắc nhở dồn dập. Bỏ một ngày thì không mất gì cả.</li>
          <li>"Câu hôm nay" là câu nhỏ nhất bạn chưa học, nên câu luôn chờ bạn.</li>
          <li>Mọi câu đều mở, bạn xem được bất kỳ câu nào.</li>
        </ul>
      </section>

      <section className="panel stack-sm" aria-labelledby="h-rieng-tu">
        <h2 id="h-rieng-tu" className="h3">
          Quyền riêng tư
        </h2>
        <p className="muted">
          Thời khóa không có tài khoản, không có máy chủ lưu dữ liệu và không dùng công cụ theo dõi. Tiến độ và lời hồi
          hướng chỉ lưu trong trình duyệt trên máy của bạn (localStorage). Bạn có thể xóa bất kỳ lúc nào bằng nút "Xóa
          tiến độ trên máy này" ở trang chủ. Phông chữ được đóng gói sẵn cùng trang, không tải từ dịch vụ bên ngoài.
        </p>
      </section>

      <section className="panel stack-sm" aria-labelledby="h-hinh-am">
        <h2 id="h-hinh-am" className="h3">
          Hình ảnh và âm thanh
        </h2>
        <p className="muted">
          Ảnh chánh điện ở trang chủ là ảnh minh họa tạo bằng AI. Nhạc nền là một bản nhạc không lời (chuông, đàn
          tranh, sáo trúc) tạo bằng AI, mặc định tắt; bạn bật hoặc tắt bằng nút ở góc dưới màn hình. Một số câu đã có
          tranh hình tướng minh họa tạo bằng AI; các câu còn lại sẽ được bổ sung dần. Tranh từ nguồn khác và file đọc mẫu
          chỉ được thêm khi có quyền sử dụng.
        </p>
      </section>

      <section className="panel stack-sm" aria-labelledby="h-nguon">
        <h2 id="h-nguon" className="h3">
          Về nguồn dữ liệu
        </h2>
        <p className="muted">
          Nguồn gốc và phần giải nghĩa từng câu: xem trang <Link to={DAI_BI.overview.path}>Về Chú Đại Bi</Link> và{' '}
          <Link to={TAM_KINH.overview.path}>Về Tâm Kinh</Link>.
        </p>
        {[DAI_BI, TAM_KINH].map((c) => (
          <div key={c.id} className="stack-sm">
            <h3 className="h4">{c.fullName}</h3>
            <ul className="plain-list">
              {c.notes
                .filter((t) => !t.startsWith('image'))
                .map((t) => (
                  <li key={t}>{t}</li>
                ))}
            </ul>
          </div>
        ))}
        <p className="muted">
          Góp ý, đính chính: <ContactEmail />
        </p>
      </section>

      <Disclaimer />
      <div>
        <Link to="/" className="btn btn-outline">
          Về trang chủ
        </Link>
      </div>
    </div>
  );
}
