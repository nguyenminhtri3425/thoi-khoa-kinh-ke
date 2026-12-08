import { Link } from 'react-router-dom';
import { DAI_BI, TAM_KINH } from '../data';
import { useCourse } from '../data/course';

/** "Tìm về gốc": câu chuyện và lời kinh, kể lại bằng lời dễ hiểu. Cần thầy xem lại trước khi phát hành. */
function RootsDaiBi() {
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
        Xin đọc thêm <Link to={DAI_BI.overview.path}>Về Chú Đại Bi</Link>, đọc chính kinh, và hỏi chư Tăng Ni tại ngôi chùa gần
        bạn.
      </p>
    </aside>
  );
}

/** "Tìm về gốc" cho Tâm Kinh. Kể lại bằng lời dễ hiểu, cần thầy xem lại trước khi phát hành. */
function RootsTamKinh() {
  return (
    <aside className="panel roots stack" aria-labelledby="h-goc">
      <h2 id="h-goc" className="h3">
        Tìm về gốc
      </h2>

      <section className="stack-sm">
        <h3 className="h4">Bài kinh từ đâu mà có</h3>
        <p>
          Tâm Kinh là phần cốt tủy của cả hệ kinh Bát Nhã. Riêng bộ <em>Đại Bát Nhã Ba La Mật Đa Kinh</em> do ngài Huyền
          Trang dịch đã dài 600 quyển; Tâm Kinh gom ý ấy lại trong khoảng 260 chữ Hán. Bản được tụng ở chùa Việt là bản
          ngài Huyền Trang dịch năm 649, đọc theo âm Hán Việt. Chữ <em>Tâm</em> ở đây nghĩa là trái tim, cốt lõi.
        </p>
      </section>

      <section className="stack-sm">
        <h3 className="h4">Ngài Huyền Trang và bài kinh trên đường đi</h3>
        <p>
          Theo truyện kể trong tiểu sử ngài Huyền Trang, trước khi sang Ấn Độ thỉnh kinh, ngài gặp một người bệnh nặng,
          thân thể dơ bẩn, áo quần rách nát. Ngài thương xót, đưa người ấy về chùa, cho áo mặc và thức ăn. Người bệnh
          cảm động, đọc tặng ngài bài Tâm Kinh.
        </p>
        <p>
          Về sau, khi một mình băng qua sa mạc mênh mông, không người, không nước, gặp những cảnh hãi hùng, ngài tụng
          bài kinh ấy và lòng trở lại vững vàng. Câu chuyện nhắc rằng bài kinh đến với ngài nhờ một việc làm từ bi, và
          giúp ngài vượt qua sợ hãi, đúng như câu: <q>vô quái ngại cố, vô hữu khủng bố</q>.
        </p>
      </section>

      <section className="stack-sm">
        <h3 className="h4">"Không" không có nghĩa là không có gì</h3>
        <p>
          Chữ <em>không</em> (Phạn: <em lang="sa">śūnyatā</em>) trong kinh không phải là hư vô. Nó nói rằng mọi thứ đều
          không có một cái "tự tính" đứng riêng một mình: tất cả do nhiều duyên hợp lại mà có.
        </p>
        <p className="muted">
          Như một chén trà: có nước, có lá trà, có lửa, có người trồng, người hái. Bỏ hết những thứ ấy đi thì không còn
          chén trà nào riêng biệt. Chén trà vẫn đó, uống vẫn thơm, nhưng nó "không" có tự tính. Thấy được như vậy thì bớt
          bám chặt, bớt khổ.
        </p>
      </section>

      <section className="stack-sm">
        <h3 className="h4">Quán Tự Tại cũng là Quán Thế Âm</h3>
        <p>
          Vị Bồ Tát mở đầu Tâm Kinh là Quán Tự Tại, tức Quán Thế Âm trong Chú Đại Bi. Ngài được tự tại vì quán chiếu sâu
          xa; và từ trí tuệ ấy, Ngài thương chúng sinh không ngăn ngại. Hai bài trong thời khóa này như hai mặt của một
          bàn tay: trí tuệ và từ bi.
        </p>
      </section>

      <p className="small muted">
        Phần trên kể lại ý kinh và truyện bằng lời dễ hiểu, không phải bản dịch nguyên văn; nội dung đang chờ chư Tăng Ni
        xem lại. Xin đọc thêm <Link to={TAM_KINH.overview.path}>Về Tâm Kinh</Link>, và hỏi chư Tăng Ni tại ngôi chùa gần
        bạn.
      </p>
    </aside>
  );
}

export default function Roots() {
  return useCourse().id === 'tam-kinh' ? <RootsTamKinh /> : <RootsDaiBi />;
}
