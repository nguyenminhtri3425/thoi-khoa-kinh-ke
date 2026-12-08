import { Link } from 'react-router-dom';

/** "Tìm về gốc": câu chuyện và lời kinh, kể lại bằng lời dễ hiểu. Cần thầy xem lại trước khi phát hành. */
export default function Roots() {
  return (
    <aside className="panel roots stack" aria-labelledby="h-goc">
      <h2 id="h-goc" className="h3">
        Tìm về gốc
      </h2>

      <section className="stack-sm">
        <h3 className="h4">Bài chú từ đâu mà có</h3>
        <p>
          Trong <em>Kinh Thiên Thủ Thiên Nhãn Quán Thế Âm Bồ Tát Quảng Đại Viên Mãn Vô Ngại Đại Bi Tâm Đà La Ni</em> (ngài
          Già Phạm Đạt Ma dịch, đời Đường), Bồ Tát Quán Thế Âm kể lại: vô lượng kiếp về trước, có Đức Thiên Quang Vương
          Tĩnh Trụ Như Lai ra đời. Vì thương xót chúng sinh, Đức Phật ấy nói bài Đại Bi Tâm Đà La Ni, rồi xoa đầu Bồ Tát
          mà dặn hãy giữ gìn bài chú này để làm lợi ích cho chúng sinh đời sau.
        </p>
        <p>
          Khi ấy Bồ Tát mới ở bậc Sơ Địa. Vừa nghe xong, Ngài vượt lên bậc Bát Địa, liền phát nguyện:{' '}
          <q>Nếu đời sau con có thể làm lợi ích, an vui cho tất cả chúng sinh, xin cho thân con liền đủ nghìn tay nghìn mắt.</q>{' '}
          Phát nguyện xong, thân Ngài liền đủ nghìn tay nghìn mắt. Vì vậy mới có hình tượng Thiên Thủ Thiên Nhãn: nghìn tay
          để cứu giúp, nghìn mắt để thấy nỗi khổ của mọi người.
        </p>
      </section>

      <section className="stack-sm">
        <h3 className="h4">Tướng mạo của bài chú là tâm người tụng</h3>
        <p>Cũng trong kinh ấy, Phạm Thiên hỏi bài chú có hình tướng thế nào. Bồ Tát đáp, đại ý:</p>
        <blockquote>
          <p>
            Tâm đại từ bi, tâm bình đẳng, tâm vô vi, tâm không nhiễm trước, tâm quán không, tâm cung kính, tâm khiêm hạ,
            tâm không tạp loạn, tâm không chấp giữ kiến giải, tâm vô thượng Bồ Đề. Đó chính là tướng mạo của đà la ni
            này.
          </p>
        </blockquote>
        <p className="muted">
          Nghĩa là: chú không nằm ở âm thanh. Tụng với mười tâm ấy thì chữ nào cũng là chú; tụng mà lòng còn đầy giận
          hờn thì tụng nhiều cũng chưa gần được ý Bồ Tát.
        </p>
      </section>

      <section className="stack-sm">
        <h3 className="h4">Vì sao có 84 hình tướng</h3>
        <p>Phẩm Phổ Môn trong Kinh Pháp Hoa nói về Bồ Tát Quán Thế Âm:</p>
        <blockquote>
          <p>Nên dùng thân nào để độ được, Bồ Tát liền hiện thân ấy mà nói pháp.</p>
        </blockquote>
        <p className="muted">
          Các hình tướng gắn với từng câu là cách truyền thống giúp người tụng dễ nhớ và dễ quán tưởng, nói lên ý ấy: Bồ
          Tát không có một hình dạng cố định, gặp ai thì hiện thân phù hợp với người ấy.
        </p>
      </section>

      <section className="stack-sm">
        <h3 className="h4">Tâm trước, số biến sau</h3>
        <p>
          Kinh khuyên người tụng trước hết phát tâm từ bi với hết thảy chúng sinh. Một biến tụng chậm, rõ từng chữ, lòng
          nghĩ đến người đang khổ, quý hơn nhiều biến tụng vội cho đủ số.
        </p>
      </section>

      <p className="small muted">
        Phần trên kể lại ý kinh bằng lời dễ hiểu, không phải bản dịch nguyên văn; nội dung đang chờ chư Tăng Ni xem lại.
        Xin đọc thêm <Link to="/ve-chu-dai-bi">Về Chú Đại Bi</Link>, đọc chính kinh, và hỏi chư Tăng Ni tại ngôi chùa gần
        bạn.
      </p>
    </aside>
  );
}
