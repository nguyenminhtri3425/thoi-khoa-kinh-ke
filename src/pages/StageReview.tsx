import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReviewExercise from '../components/ReviewExercise';
import { getStage, stageLabel } from '../data';
import { useCourse } from '../data/course';
import { isHidden } from '../lib/hidden';
import { useProgress } from '../lib/progress';
import { KIND_ORDER, buildReview, dayOfYear, kindForDate } from '../lib/review';
import NotFound from './NotFound';

export default function StageReview() {
  const { id } = useParams();
  const c = useCourse();
  const stage = getStage(c, Number(id));
  const { learned } = useProgress();
  const [round, setRound] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);

  const lines = stage ? c.lines.filter((l) => l.stage === stage.id && !isHidden(c, l.n)) : [];
  const learnedSet = new Set(learned);
  const pool = lines.filter((l) => learnedSet.has(l.n));

  const item = useMemo(() => {
    const start = KIND_ORDER.indexOf(kindForDate());
    return buildReview(pool, KIND_ORDER[(start + round) % 4], dayOfYear() * 1000 + round * 7 + (stage?.id ?? 0), c.lines);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, pool.length, stage?.id]);

  if (!stage) return <NotFound />;

  return (
    <div className="narrow stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">
          Ôn cả chặng · Câu {stage.from}–{stage.to}
        </p>
        <h1 className="h2-lg">{stageLabel(stage)}</h1>
        <p className="muted">{stage.desc}</p>
      </div>

      <section className="panel stack" aria-labelledby="h-tung-chang">
        <div className="section-head">
          <h2 id="h-tung-chang" className="h3">
            Tụng cả chặng
          </h2>
          <button type="button" className="btn btn-ghost btn-sm" aria-pressed={showMeaning} onClick={() => setShowMeaning(!showMeaning)}>
            {showMeaning ? 'Ẩn nghĩa' : 'Hiện nghĩa'}
          </button>
        </div>
        <ol className="recite-list">
          {lines.map((l) => (
            <li key={l.n} value={l.n}>
              {l.hanViet}
              {showMeaning && <span className="recite-meaning">{l.meaning}</span>}
            </li>
          ))}
        </ol>
      </section>

      <section className="panel stack" aria-labelledby="h-on-chang">
        <h2 id="h-on-chang" className="h3">
          Ôn lại
        </h2>
        {pool.length === 0 ? (
          <p className="muted">Bạn chưa học câu nào trong chặng này. Khi học, bài ôn sẽ lấy từ các câu đã học.</p>
        ) : (
          <>
            <ReviewExercise key={round} item={item} />
            <div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setRound(round + 1)}>
                Bài khác
              </button>
            </div>
          </>
        )}
      </section>

      <div className="btn-row">
        <Link to={c.base} className="btn btn-ghost">
          Về trang chủ
        </Link>
      </div>
    </div>
  );
}
