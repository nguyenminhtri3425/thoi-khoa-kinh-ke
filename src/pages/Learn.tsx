import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import ImageFrame from '../components/ImageFrame';
import { ContentReviewNotice } from '../components/Notices';
import ReviewExercise from '../components/ReviewExercise';
import ShareButton from '../components/ShareButton';
import { getLine, isStageEnd, stageLabel, stageOfLine, type Line } from '../data';
import { useCourse } from '../data/course';
import { isHidden } from '../lib/hidden';
import { markLearned, todayLine, useProgress } from '../lib/progress';
import { buildReview, dayOfYear, kindForDate } from '../lib/review';
import NotFound from './NotFound';

const STEPS = ['Gặp', 'Hiểu', 'Tụng', 'Nhớ', 'Hồi hướng'];

const SUGGESTIONS = [
  'Nói một lời tử tế với người thân',
  'Lắng nghe trọn vẹn một người mà không ngắt lời',
  'Giúp một việc nhỏ mà không cần ai biết',
  'Thăm hỏi một người đang ốm hoặc đang cô đơn',
  'Ăn chay một bữa',
  'Nhặt một mẩu rác nơi công cộng',
  'Tiết kiệm nước, tiết kiệm điện hôm nay',
];

function AudioButton({ src }: { src: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button
        type="button"
        className="btn btn-outline"
        onClick={() => {
          const a = ref.current;
          if (!a) return;
          if (a.paused) void a.play();
          else a.pause();
        }}
      >
        {playing ? 'Tạm dừng' : 'Nghe đọc mẫu'}
      </button>
      <audio
        ref={ref}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </>
  );
}

export default function Learn() {
  const { n: nParam } = useParams();
  const c = useCourse();
  const { total: TOTAL, base } = c;
  const n = Number(nParam);
  const line = Number.isInteger(n) ? getLine(c, n) : undefined;
  const [params, setParams] = useSearchParams();
  const step = Math.min(5, Math.max(1, Number(params.get('buoc')) || 1));
  const { learned } = useProgress();
  const [finished, setFinished] = useState(false);
  const [choice, setChoice] = useState<string>(SUGGESTIONS[0]);
  const [own, setOwn] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    setFinished(false);
  }, [n]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, finished]);

  // Bài ôn: chỉ dùng các câu đã học, cộng câu vừa học hôm nay (để ngày đầu vẫn có bài).
  const review = useMemo(() => {
    if (!line) return null;
    const ns = [...new Set([...learned, line.n])].filter((x) => !isHidden(c, x)).sort((a, b) => a - b);
    const pool = ns.map((x) => getLine(c, x)).filter((l): l is Line => !!l);
    return buildReview(pool, kindForDate(), dayOfYear() * 100 + line.n, c.lines);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [line?.n, c.id]);

  if (!line) return <NotFound />;

  if (isHidden(c, line.n)) {
    const next = todayLine(c, learned);
    return (
      <div className="narrow stack">
        <h1 className="h2-lg">Câu {line.n} đang tạm ẩn</h1>
        <p className="muted">Câu này đang được xem lại nội dung. Xin bạn quay lại sau.</p>
        <div className="btn-row">
          {next && next !== line.n && (
            <Link to={`${base}/hoc/${next}`} className="btn btn-primary">
              Sang câu {next}
            </Link>
          )}
          <Link to={base} className="btn btn-outline">
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const stage = stageOfLine(c, line.n);
  const go = (s: number) => setParams(s === 1 ? {} : { buoc: String(s) }, { replace: true });
  const recite = [...new Set([...learned, line.n])]
    .filter((x) => !isHidden(c, x))
    .sort((a, b) => a - b)
    .map((x) => getLine(c, x)!);

  function finish() {
    const text = choice === '__own' ? own : choice;
    markLearned(c, line!.n, text);
    setFinished(true);
  }

  if (finished) {
    const allDone = new Set(learned).size >= TOTAL;
    const nextN = todayLine(c, learned);
    return (
      <div className="narrow stack-lg">
        <div className="stack-sm">
          <p className="eyebrow">Câu {line.n} / {TOTAL}</p>
          <h1 ref={headingRef} tabIndex={-1} className="h2-lg">
            Đã thêm một hạt vào tràng hạt
          </h1>
          <p className="muted">
            Cảm ơn bạn đã dành thời gian cho câu hôm nay. {learned.length} / {TOTAL} câu đã học.
          </p>
        </div>
        <div className="panel stack-sm">
          <p className="hv-lg">{line.hanViet}</p>
          <p className="muted">{line.meaning}</p>
        </div>
        <div className="btn-row">
          {isStageEnd(c, line.n) && (
            <Link to={`${base}/on-chang/${stage.id}`} className="btn btn-primary">
              Ôn cả chặng {stage.id}
            </Link>
          )}
          {allDone && (
            <Link to={`${base}/tung-tron-bai`} className="btn btn-primary">
              Tụng trọn bài
            </Link>
          )}
          <ShareButton line={line} />
          {nextN && !isStageEnd(c, line.n) && (
            <Link to={`${base}/hoc/${nextN}`} className="btn btn-ghost">
              Xem trước câu {nextN}
            </Link>
          )}
          <Link to={base} className="btn btn-ghost">
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="narrow stack-lg">
      <div className="stack-sm">
        <p className="eyebrow">
          Câu {line.n} / {TOTAL} · {stageLabel(stage)}
        </p>
        <nav aria-label="Các bước" className="steps">
          <ol>
            {STEPS.map((s, i) => (
              <li key={s}>
                <button
                  type="button"
                  className={`step${i + 1 === step ? ' current' : i + 1 < step ? ' past' : ''}`}
                  aria-current={i + 1 === step ? 'step' : undefined}
                  onClick={() => go(i + 1)}
                >
                  <span className="step-num">{i + 1}</span> {s}
                </button>
              </li>
            ))}
          </ol>
          <div className="progress" aria-hidden="true">
            <span style={{ width: `${(step / 5) * 100}%` }} />
          </div>
        </nav>
      </div>

      <section className="panel stack" aria-labelledby="h-step">
        <h1 id="h-step" ref={headingRef} tabIndex={-1} className="step-title">
          {step}. {STEPS[step - 1]}
        </h1>

        {step === 1 && (
          <>
            <ImageFrame line={line} />
            {line.han ? (
              <p className="lead">
                Hôm nay bạn gặp câu {line.n} trong chặng "{stage.name}", đọc là{' '}
                <strong className="ink">{line.hanViet}</strong>. Hãy dừng lại vài hơi thở, nhìn từng chữ Hán với tâm
                nhẹ nhàng.
              </p>
            ) : (
              <p className="lead">
                Hôm nay bạn gặp hình tướng <strong className="ink">{line.hoaThan}</strong>, gắn với câu {line.n} trong
                chặng "{stage.name}". Hãy dừng lại vài hơi thở, nhìn hình tướng với tâm nhẹ nhàng.
              </p>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <dl className="meaning-list">
              <div>
                <dt>Âm Hán Việt</dt>
                <dd className="hv-lg">{line.hanViet}</dd>
              </div>
              {line.han && (
                <div>
                  <dt>Chữ Hán</dt>
                  <dd lang="zh-Hant" className="han-inline">
                    {line.han}
                  </dd>
                </div>
              )}
              <div>
                <dt>{c.sanskritLabel}</dt>
                <dd lang="sa" className="sanskrit">
                  {line.sanskrit}
                </dd>
              </div>
              <div>
                <dt>Nghĩa</dt>
                <dd>{line.meaning}</dd>
              </div>
            </dl>
            <ContentReviewNotice />
            <p className="small muted">
              {c.reciteNote}
            </p>
            <div>
              <Link to={`${base}/cau/${line.n}`} className="btn btn-outline btn-sm">
                Tìm hiểu sâu
              </Link>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            {line.audio && (
              <div>
                <AudioButton src={line.audio} />
              </div>
            )}
            <p className="muted">
              Tụng chậm rãi {recite.length > 1 ? 'từ câu đầu đến câu hôm nay' : 'câu hôm nay'}, mỗi chữ rõ ràng.
            </p>
            <ol className="recite-list">
              {recite.map((l) => (
                <li key={l.n} value={l.n} className={l.n === line.n ? 'today' : ''}>
                  {l.hanViet}
                  {l.n === line.n && <span className="sr-only"> (câu hôm nay)</span>}
                </li>
              ))}
            </ol>
          </>
        )}

        {step === 4 && review && <ReviewExercise item={review} />}

        {step === 5 && (
          <fieldset className="dedicate">
            <legend className="muted">
              Chọn một việc thiện nhỏ cho hôm nay, hoặc tự viết. Lời hồi hướng chỉ lưu trên máy của bạn.
            </legend>
            {SUGGESTIONS.map((s) => (
              <label key={s} className="radio">
                <input type="radio" name="dedicate" value={s} checked={choice === s} onChange={() => setChoice(s)} />
                <span>{s}</span>
              </label>
            ))}
            <label className="radio">
              <input type="radio" name="dedicate" value="__own" checked={choice === '__own'} onChange={() => setChoice('__own')} />
              <span>Tự viết</span>
            </label>
            {choice === '__own' && (
              <label className="stack-sm">
                <span className="small muted">Việc thiện của bạn hôm nay</span>
                <textarea value={own} onChange={(e) => setOwn(e.target.value)} rows={3} maxLength={280} />
              </label>
            )}
          </fieldset>
        )}
      </section>

      <div className="btn-row between">
        {step > 1 ? (
          <button type="button" className="btn btn-ghost" onClick={() => go(step - 1)}>
            Quay lại
          </button>
        ) : (
          <Link to={base} className="btn btn-ghost">
            Về trang chủ
          </Link>
        )}
        {step < 5 ? (
          <button type="button" className="btn btn-primary" onClick={() => go(step + 1)}>
            Tiếp tục
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            disabled={choice === '__own' && !own.trim()}
            onClick={finish}
          >
            Hồi hướng và hoàn thành
          </button>
        )}
      </div>
    </div>
  );
}
