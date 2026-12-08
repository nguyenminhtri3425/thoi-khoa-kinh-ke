import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Beads from '../components/Beads';
import ImageFrame from '../components/ImageFrame';
import { ContentReviewNotice, Disclaimer, GoDeeper } from '../components/Notices';
import { LINES, STAGES, TOTAL, getLine, pad2, stageLabel, stageOfLine } from '../data';
import { isHidden } from '../lib/hidden';
import { clearProgress, storageAvailable, todayLine, useProgress } from '../lib/progress';
import nenMobile from '../assets/nen/chanh-dien-mobile.webp';
import nen1280 from '../assets/nen/chanh-dien-1280.webp';
import nenLon from '@nen-lon';

const STEPS = ['Gặp', 'Hiểu', 'Tụng', 'Nhớ', 'Hồi hướng'];


export default function Home() {
  const { learned } = useProgress();
  const learnedSet = new Set(learned);
  const today = todayLine(learned);
  const [picked, setPicked] = useState<number | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const cur = picked ?? today ?? 1;
  const line = getLine(cur)!;
  const hidden = isHidden(cur);
  const heroRef = useRef<HTMLElement>(null);
  const canSave = storageAvailable();

  function pick(n: number) {
    setPicked(n);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    heroRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    heroRef.current?.focus({ preventScroll: true });
  }

  function onClear() {
    clearProgress();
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
            <p className="eyebrow">Mỗi ngày một câu · một hình tướng</p>
            <h1 id="h-cover">Hiểu từng câu, thuộc cả bài Chú Đại Bi</h1>
            <p className="lead">
              Năm đến mười phút mỗi ngày: gặp một hình tướng, hiểu nghĩa một câu chú, tụng theo, ôn lại, rồi hồi hướng
              một việc lành. Không chấm đúng sai, không xếp hạng, bỏ một ngày cũng không sao.
            </p>
            <div className="btn-row">
              {today ? (
                <Link to={`/hoc/${today}`} className="btn btn-primary">
                  Bắt đầu câu hôm nay
                </Link>
              ) : (
                <Link to="/tung-tron-bai" className="btn btn-primary">
                  Tụng trọn bài
                </Link>
              )}
              <Link to="/#84-vi" className="btn btn-outline btn-on-image">
                Xem cả 84 vị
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
                <span className="small muted">{stageLabel(stageOfLine(cur))}</span>
              </div>
              <p className="hv-lg">{line.hanViet}</p>
              <p className="muted">
                Hình tướng: <strong className="ink">{line.hoaThan}</strong>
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
                <Link to={`/hoc/${cur}`} className="btn btn-primary btn-sm">
                  {learnedSet.has(cur) ? 'Học lại câu này' : cur === today ? 'Học câu hôm nay' : 'Học câu này'}
                </Link>
                <Link to={`/cau/${cur}`} className="btn btn-outline btn-sm">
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
            <Link to="/tung-tron-bai" className="btn btn-outline btn-sm">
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

      <section id="84-vi" aria-labelledby="h-84" className="stack-lg">
        <div className="stack-sm">
          <h2 id="h-84" className="h2-lg">
            84 câu · 84 hình tướng
          </h2>
          <p className="muted measure">
            Theo truyền thống tranh "Đại Bi Tâm Đà La Ni xuất tượng", mỗi câu chú gắn với một hình tướng do Quan Âm hóa
            hiện. Đây là truyền thống minh họa về sau, không có trong kinh gốc. Chọn một thẻ để xem ở trên.
          </p>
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
                  <Link to={`/on-chang/${st.id}`} className="stage-link">
                    Ôn cả chặng
                  </Link>
                )}
              </div>
              <div className="card-grid">
                {LINES.filter((l) => l.stage === st.id).map((l) => {
                  const done = learnedSet.has(l.n);
                  const isToday = l.n === today;
                  const on = l.n === cur;
                  const hid = isHidden(l.n);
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
                          <span className="line-card-name">{l.hoaThan}</span>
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
