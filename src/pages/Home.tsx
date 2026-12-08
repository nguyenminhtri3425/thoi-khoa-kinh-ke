import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Beads from '../components/Beads';
import ImageFrame from '../components/ImageFrame';
import { ContentReviewNotice, Disclaimer, GoDeeper } from '../components/Notices';
import { getLine, pad2, stageLabel, stageOfLine } from '../data';
import { useCourse } from '../data/course';
import { isHidden } from '../lib/hidden';
import { clearProgress, storageAvailable, todayLine, useProgress } from '../lib/progress';
import nenMobile from '../assets/nen/chanh-dien-mobile.webp';
import nen1280 from '../assets/nen/chanh-dien-1280.webp';
import nenLon from '@nen-lon';

const STEPS = ['Gặp', 'Hiểu', 'Tụng', 'Nhớ', 'Hồi hướng'];


export default function Home() {
  const c = useCourse();
  const { total: TOTAL, lines: LINES, stages: STAGES, base, grid, cover } = c;
  const { learned } = useProgress();
  const learnedSet = new Set(learned);
  const today = todayLine(c, learned);
  const [picked, setPicked] = useState<number | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const cur = picked ?? today ?? 1;
  const line = getLine(c, cur)!;
  const hidden = isHidden(c, cur);
  const heroRef = useRef<HTMLElement>(null);
  const canSave = storageAvailable();

  function pick(n: number) {
    setPicked(n);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    heroRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    heroRef.current?.focus({ preventScroll: true });
  }

  function onClear() {
    clearProgress(c);
    setPicked(null);
    setConfirmClear(false);
  }

  return (
    <div className="stack-xl">
      <section id="hom-nay" className="cover" aria-labelledby="h-cover">
        <picture className="cover-img">
          <source media="(max-width: 720px)" srcSet={nenMobile} />
          <img
            src={nen1280}
            srcSet={nenLon === nen1280 ? undefined : `${nen1280} 1280w, ${nenLon} 1920w`}
            sizes="100vw"
            alt="Chánh điện chùa, tượng Đức Phật Thích Ca ngồi thiền trên tòa sen"
            fetchPriority="high"
          />
        </picture>
        <div className="cover-inner">
          <div className="cover-text">
            <p className="eyebrow">{cover.eyebrow}</p>
            <h1 id="h-cover">{cover.title}</h1>
            <p className="lead">{cover.lead}</p>
            <div className="btn-row">
              {today ? (
                <Link to={`${base}/hoc/${today}`} className="btn btn-primary">
                  Bắt đầu câu hôm nay
                </Link>
              ) : (
                <Link to={`${base}/tung-tron-bai`} className="btn btn-primary">
                  Tụng trọn bài
                </Link>
              )}
              <Link to={`${base}#${grid.id}`} className="btn btn-outline btn-on-image">
                {grid.button}
              </Link>
            </div>
          </div>
        </div>
        <p className="cover-credit">Ảnh minh họa tạo bằng AI</p>
      </section>

      <article ref={heroRef} tabIndex={-1} aria-label={`Câu đang chọn: câu ${cur}`} className="pick-card">
        {hidden ? (
          <div className="pick-body">
            <span className="card-num">
              Câu {cur} / {TOTAL}
            </span>
            <p className="muted">Câu này đang tạm ẩn để xem lại nội dung.</p>
          </div>
        ) : (
          <>
            <ImageFrame line={line} />
            <div className="pick-body">
              <div className="card-top">
                <span className="card-num">
                  Câu {cur} / {TOTAL}
                </span>
                <span className="small muted">{stageLabel(stageOfLine(c, cur))}</span>
              </div>
              <p className="hv-lg">{line.hanViet}</p>
              <p className="muted">
                {c.extraLabel}:{' '}
                <strong className="ink" lang={line.han ? 'zh-Hant' : undefined}>
                  {c.extraOf(line)}
                </strong>
              </p>
              <p>{line.meaning}</p>
              <ContentReviewNotice />
              <ol className="step-chips" aria-label="Năm bước mỗi ngày">
                {STEPS.map((s, i) => (
                  <li key={s}>
                    <b>{i + 1}</b> {s}
                  </li>
                ))}
              </ol>
              <div className="btn-row">
                <Link to={`${base}/hoc/${cur}`} className="btn btn-primary btn-sm">
                  {learnedSet.has(cur) ? 'Học lại câu này' : cur === today ? 'Học câu hôm nay' : 'Học câu này'}
                </Link>
                <Link to={`${base}/cau/${cur}`} className="btn btn-outline btn-sm">
                  Tìm hiểu sâu
                </Link>
              </div>
            </div>
          </>
        )}
      </article>

      <section id="trang-hat" aria-labelledby="h-trang" className="stack">
        <div className="section-head">
          <h2 id="h-trang">Tràng hạt của bạn</h2>
          <span className="muted">
            {learned.length} / {TOTAL} câu đã học
          </span>
        </div>
        <Beads learned={learned} today={today} />
        <p className="small muted">Mỗi câu học xong thêm một hạt. Bỏ ngày nào, hạt vẫn chờ bạn.</p>
        <div className="btn-row">
          {learned.length === TOTAL && (
            <Link to={`${base}/tung-tron-bai`} className="btn btn-outline btn-sm">
              Tụng trọn bài
            </Link>
          )}
          {learned.length > 0 && !confirmClear && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmClear(true)}>
              Xóa tiến độ trên máy này
            </button>
          )}
        </div>
        {confirmClear && (
          <div className="confirm-box" role="alertdialog" aria-labelledby="xoa-hoi">
            <p id="xoa-hoi">Xóa toàn bộ tiến độ và lời hồi hướng đã lưu trên máy này? Việc này không hoàn tác được.</p>
            <div className="btn-row">
              <button type="button" className="btn btn-primary btn-sm" onClick={onClear} autoFocus>
                Xóa
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setConfirmClear(false)}>
                Giữ lại
              </button>
            </div>
          </div>
        )}
        {!canSave && (
          <p className="small muted">
            Trình duyệt này không cho lưu dữ liệu, nên tiến độ sẽ mất khi đóng trang. Bạn vẫn học bình thường được.
          </p>
        )}
      </section>

      <section id={grid.id} aria-labelledby="h-84" className="stack-lg">
        <div className="stack-sm">
          <h2 id="h-84" className="h2-lg">
            {grid.title}
          </h2>
          <p className="muted measure">{grid.desc}</p>
        </div>
        {STAGES.map((st) => {
          const stageDone = learnedSet.has(st.to);
          return (
            <div key={st.id} className="stack">
              <div className="stage-head">
                <h3>{stageLabel(st)}</h3>
                <span className="small muted">
                  Câu {st.from}–{st.to} · {st.desc}
                </span>
                {stageDone && (
                  <Link to={`${base}/on-chang/${st.id}`} className="stage-link">
                    Ôn cả chặng
                  </Link>
                )}
              </div>
              <div className="card-grid">
                {LINES.filter((l) => l.stage === st.id).map((l) => {
                  const done = learnedSet.has(l.n);
                  const isToday = l.n === today;
                  const on = l.n === cur;
                  const hid = isHidden(c, l.n);
                  return (
                    <button
                      key={l.n}
                      type="button"
                      className={`line-card${on ? ' on' : done ? ' done' : ''}`}
                      aria-pressed={on}
                      onClick={() => pick(l.n)}
                    >
                      <span className="line-card-top">
                        <span>{pad2(l.n)}</span>
                        <span className="tag">{isToday ? 'Hôm nay' : done ? 'Đã học' : ''}</span>
                      </span>
                      {hid ? (
                        <span className="line-card-name">Tạm ẩn</span>
                      ) : (
                        <>
                          <span className="line-card-hv">{l.hanViet}</span>
                          <span className="line-card-name" lang={l.han ? 'zh-Hant' : undefined}>
                            {c.extraOf(l)}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      <GoDeeper />
      <Disclaimer />
    </div>
  );
}
