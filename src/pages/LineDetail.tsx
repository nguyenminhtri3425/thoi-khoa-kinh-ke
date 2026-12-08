import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ImageFrame from '../components/ImageFrame';
import { ContentReviewNotice } from '../components/Notices';
import Roots from '../components/Roots';
import { TOTAL, getLine, stageLabel, stageOfLine } from '../data';
import { loadLineContent } from '../lib/content';
import { isHidden } from '../lib/hidden';
import { renderMarkdown } from '../lib/markdown';
import NotFound from './NotFound';

export default function LineDetail() {
  const { n: nParam } = useParams();
  const n = Number(nParam);
  const line = Number.isInteger(n) ? getLine(n) : undefined;
  const [content, setContent] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    setContent(undefined);
    if (line) loadLineContent(line.n).then((c) => alive && setContent(c));
    return () => {
      alive = false;
    };
  }, [line]);

  if (!line) return <NotFound />;

  const nav = (
    <nav aria-label="Câu trước và câu sau" className="btn-row between">
      {line.n > 1 ? (
        <Link to={`/cau/${line.n - 1}`} className="btn btn-ghost">
          ← Câu {line.n - 1}
        </Link>
      ) : (
        <span />
      )}
      {line.n < TOTAL && (
        <Link to={`/cau/${line.n + 1}`} className="btn btn-ghost">
          Câu {line.n + 1} →
        </Link>
      )}
    </nav>
  );

  if (isHidden(line.n)) {
    return (
      <div className="narrow stack">
        <h1 className="h2-lg">Câu {line.n} đang tạm ẩn</h1>
        <p className="muted">Câu này đang được xem lại nội dung. Xin bạn quay lại sau.</p>
        {nav}
      </div>
    );
  }

  return (
    <article className="narrow stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">
          Câu {line.n} / {TOTAL} · {stageLabel(stageOfLine(line.n))}
        </p>
        <h1 className="hv-xl">{line.hanViet}</h1>
      </div>
      <ImageFrame line={line} />
      <dl className="meaning-list panel">
        <div>
          <dt>Phạn ngữ (bản phục dựng)</dt>
          <dd lang="sa" className="sanskrit">
            {line.sanskrit}
          </dd>
        </div>
        <div>
          <dt>Nghĩa</dt>
          <dd>{line.meaning}</dd>
        </div>
        <div>
          <dt>Hình tướng</dt>
          <dd>{line.hoaThan}</dd>
        </div>
      </dl>
      <ContentReviewNotice />

      <section className="prose" aria-labelledby="h-phan-tich">
        <h2 id="h-phan-tich">Phân tích từng lời</h2>
        {content === undefined && <p className="muted">Đang tải…</p>}
        {content === null && (
          <p className="muted">Phần phân tích chi tiết của câu này sẽ được bổ sung sau.</p>
        )}
        {content && renderMarkdown(content)}
      </section>

      <Roots />

      <div className="btn-row">
        <Link to={`/hoc/${line.n}`} className="btn btn-primary">
          Học câu này
        </Link>
      </div>
      {nav}
    </article>
  );
}
