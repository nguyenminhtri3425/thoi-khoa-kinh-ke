import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ContentReviewNotice, Disclaimer } from '../components/Notices';
import Roots from '../components/Roots';
import { stageLabel } from '../data';
import { useCourse } from '../data/course';
import { loadOverview } from '../lib/content';
import { renderMarkdown } from '../lib/markdown';

export default function Overview() {
  const c = useCourse();
  const [md, setMd] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    let alive = true;
    loadOverview(c).then((t) => alive && setMd(t));
    return () => {
      alive = false;
    };
  }, [c]);

  return (
    <article className="narrow stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">Tìm hiểu sâu</p>
        <h1 className="h2-lg">{c.overview.title}</h1>
        <p className="muted">
          {c.id === 'tam-kinh'
            ? 'Nguồn gốc bài kinh, mạch ý sáu chặng, và cách hiểu chữ "không" để đem vào đời sống. Phân tích từng câu nằm ở trang riêng của câu ấy.'
            : 'Nguồn gốc bài chú, bốn phần của bài, và những câu nên nhớ để đem vào đời sống. Phân tích từng câu nằm ở trang riêng của câu ấy.'}
        </p>
      </div>
      <ContentReviewNotice />
      <Roots />
      {md === undefined ? (
        <p className="muted">Đang mở nội dung…</p>
      ) : md ? (
        <div className="prose">{renderMarkdown(md)}</div>
      ) : (
        <p className="muted">Nội dung sẽ được bổ sung sau.</p>
      )}
      <nav aria-label="Các chặng" className="stack-sm">
        <h2 className="h3">Đi vào từng câu</h2>
        <ul className="plain-links">
          {c.stages.map((s) => (
            <li key={s.id}>
              <Link to={`${c.base}/cau/${s.from}`}>
                {stageLabel(s)} (câu {s.from}–{s.to})
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Disclaimer />
    </article>
  );
}
