import { useState } from 'react';
import { Link } from 'react-router-dom';
import { stageLabel } from '../data';
import { useCourse } from '../data/course';
import { isHidden } from '../lib/hidden';
import { useProgress } from '../lib/progress';
import { wordsOf } from '../lib/review';

const HIDE_STEPS = [0, 25, 50, 100] as const;

/** Chọn ổn định chữ nào bị ẩn ở mỗi mức, để chữ đã ẩn ở 25% vẫn ẩn ở 50%. */
function hash(n: number, i: number): number {
  let h = (n * 374761393 + i * 668265263) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return (h % 1000) / 10;
}

export default function FullRecite() {
  const c = useCourse();
  const { total: TOTAL, lines: LINES, stages: STAGES } = c;
  const { learned } = useProgress();
  const complete = learned.length >= TOTAL;
  const [preview, setPreview] = useState(false);
  const [hidePct, setHidePct] = useState<(typeof HIDE_STEPS)[number]>(0);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  if (!complete && !preview) {
    return (
      <div className="narrow stack">
        <p className="eyebrow">Tụng trọn bài</p>
        <h1 className="h2-lg">Khi học đủ {TOTAL} câu</h1>
        <p className="muted">
          Bạn đã học {learned.length} / {TOTAL} câu. Khi học đủ, chế độ này giúp bạn tự kiểm tra xem đã thuộc cả bài
          chưa: chữ sẽ ẩn dần 25%, 50% rồi toàn bộ.
        </p>
        <div className="btn-row">
          <Link to={c.base} className="btn btn-primary">
            Về trang chủ
          </Link>
          <button type="button" className="btn btn-outline" onClick={() => setPreview(true)}>
            Xem trước cả bài
          </button>
        </div>
      </div>
    );
  }

  const toggle = (n: number) => {
    const next = new Set(revealed);
    if (next.has(n)) next.delete(n);
    else next.add(n);
    setRevealed(next);
  };

  return (
    <div className="narrow stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">Tụng trọn bài · {TOTAL} câu</p>
        <h1 className="h2-lg">{c.fullName}</h1>
        <p className="muted">
          Chọn mức ẩn chữ để tự kiểm tra. Bấm vào một câu để hiện lại câu đó.
        </p>
      </div>
      <div className="options" role="group" aria-label="Mức ẩn chữ">
        {HIDE_STEPS.map((l) => (
          <button
            key={l}
            type="button"
            className="option"
            aria-pressed={hidePct === l}
            onClick={() => {
              setHidePct(l);
              setRevealed(new Set());
            }}
          >
            {l === 0 ? 'Hiện đủ' : `Ẩn ${l}%`}
          </button>
        ))}
      </div>
      {STAGES.map((st) => (
        <section key={st.id} className="panel stack-sm" aria-labelledby={`h-st-${st.id}`}>
          <h2 id={`h-st-${st.id}`} className="h3">
            {stageLabel(st)}
          </h2>
          <ol className="full-list">
            {LINES.filter((l) => l.stage === st.id).map((l) => {
              if (isHidden(c, l.n)) {
                return (
                  <li key={l.n} value={l.n} className="muted">
                    (Câu tạm ẩn)
                  </li>
                );
              }
              const show = hidePct === 0 || revealed.has(l.n);
              return (
                <li key={l.n} value={l.n}>
                  <button type="button" className="line-toggle" aria-pressed={revealed.has(l.n)} onClick={() => toggle(l.n)} disabled={hidePct === 0}>
                    {show ? (
                      l.hanViet
                    ) : (
                      <>
                        {wordsOf(l).map((w, i) =>
                          hash(l.n, i) < hidePct ? (
                            <span key={i} className="hidden-word" aria-hidden="true">
                              {'_'.repeat(Math.max(2, w.length))}
                            </span>
                          ) : (
                            <span key={i}>{w}</span>
                          ),
                        )}
                        <span className="sr-only"> (đã ẩn một phần, bấm để hiện)</span>
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
