import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ImageFrame from '../components/ImageFrame';
import { ContentReviewNotice } from '../components/Notices';
import Roots from '../components/Roots';
import { getLine, stageLabel, stageOfLine } from '../data';
import { useCourse } from '../data/course';
import { loadLineContent } from '../lib/content';
import { isHidden } from '../lib/hidden';
import { renderMarkdown } from '../lib/markdown';
import NotFound from './NotFound';

export default function LineDetail() {
  const { n: nParam } = useParams();
  const n = Number(nParam);
  const course = useCourse();
  const { total: TOTAL, base } = course;
  const line = Number.isInteger(n) ? getLine(course, n) : undefined;
  const [content, setContent] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    setContent(undefined);
    if (line) loadLineContent(course, line.n).then((c) => alive && setContent(c));
    return () => {
      alive = false;
    };
  }, [line]);

  if (!line) return <NotFound />;

  const nav = (
    <nav aria-label="Câu trước và câu sau" className="btn-row between">
      {line.n > 1 ? (
        <Link to={`${base}/cau/${line.n - 1}`} className="btn btn-ghost">
          ← Câu {line.n - 1}
        </Link>
      ) : (
        <span />
      )}
      {line.n < TOTAL && (
        <Link to={`${base}/cau/${line.n + 1}`} className="btn btn-ghost">
          Câu {line.n + 1} →
        </Link>
      )}
    </nav>
  );

  if (isHidden(course, line.n)) {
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
          Câu {line.n} / {TOTAL} · {stageLabel(stageOfLine(course, line.n))}
        </p>
        <h1 className="hv-xl">{line.hanViet}</h1>
      </div>
      <ImageFrame line={line} />
      <dl className="meaning-list panel">
        <div>
          <dt>{course.sanskritLabel}</dt>
          <dd lang="sa" className="sanskrit">
            {line.sanskrit}
          </dd>
        </div>
        <div>
          <dt>Nghĩa</dt>
          <dd>{line.meaning}</dd>
        </div>
        <div>
          <dt>{course.extraLabel}</dt>
          <dd lang={line.han ? 'zh-Hant' : undefined} className={line.han ? 'han-inline' : undefined}>
            {course.extraOf(line)}
          </dd>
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
        <Link to={`${base}/hoc/${line.n}`} className="btn btn-primary">
          Học câu này
        </Link>
      </div>
      {nav}
    </article>
  );
}
