import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import OmGlyph from '../components/OmGlyph';
import { COURSES, type Course } from '../data';
import { todayLine, useProgress } from '../lib/progress';
import tranhDaiBi from '../assets/tranh/cau-19.webp';
import nenHero from '../assets/nen/chanh-dien-1280.webp';

const SANSKRIT: Record<Course['id'], string> = {
  'dai-bi': 'Nīlakaṇṭha Dhāraṇī',
  'tam-kinh': 'Prajñāpāramitā-hṛdaya',
};
const BLURB: Record<Course['id'], string> = {
  'dai-bi': '84 câu thần chú, mỗi câu gắn một hình tướng Quan Âm. Lòng từ bi.',
  'tam-kinh': '38 câu, khoảng 260 chữ Hán, cốt tủy trí tuệ Bát Nhã. Thấy rõ để buông.',
};

function Arrow() {
  return (
    <span className="pill-icon" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="14" height="14">
        <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function CardFace({ c }: { c: Course }) {
  return (
    <>
      {c.id === 'dai-bi' ? (
        <img src={tranhDaiBi} alt="" className="arc-img" draggable={false} />
      ) : (
        <span className="arc-han" lang="zh-Hant" aria-hidden="true">
          {[...'般若心經'].map((ch) => (
            <span key={ch}>{ch}</span>
          ))}
        </span>
      )}
      <span className="arc-label">
        <b>{c.num}</b> {c.name}
      </span>
    </>
  );
}

function CourseInfo({ c }: { c: Course }) {
  const { learned } = useProgress(c);
  const today = todayLine(c, learned);
  return (
    <div className="arc-info" aria-live="polite">
      <p className="chip">Bài {c.num}</p>
      <h2 className="arc-title">{c.fullName}</h2>
      <p lang="sa" className="sanskrit muted">
        {SANSKRIT[c.id]}
      </p>
      <p className="muted">{BLURB[c.id]}</p>
      <div className="btn-row arc-btns">
        <Link to={c.base} className="btn pill pill-dark">
          Vào thời khóa {c.name} <Arrow />
        </Link>
        {learned.length > 0 && today && (
          <Link to={`${c.base}/hoc/${today}`} className="btn pill pill-light">
            Học tiếp câu {today} <Arrow />
          </Link>
        )}
      </div>
      <p className="small muted">
        {learned.length > 0 ? `Đã học ${learned.length} / ${c.total} câu` : `${c.total} câu · mỗi ngày một câu`}
      </p>
    </div>
  );
}

const angleOf = (e: PointerEvent, el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
};

export default function Chooser() {
  const [idx, setIdx] = useState(0);
  const [rot, setRot] = useState(0);
  const [live, setLive] = useState(0); // phần vòng đang kéo dở, từ -1 đến 1
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ last: number; moved: number; turned: number } | null>(null);
  const count = COURSES.length;

  function go(i: number, dir: 1 | -1) {
    setRot((r) => Math.round(r / 360) * 360 + 360 * dir);
    setIdx(((i % count) + count) % count);
  }
  // Chạm: chữ Om xoay trọn một vòng rồi sang bài kế tiếp.
  const spin = (dir: 1 | -1) => go(idx + dir, dir);

  function onDown(e: PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { last: angleOf(e, e.currentTarget), moved: 0, turned: 0 };
    setDragging(true);
  }
  function onMove(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d) return;
    const a = angleOf(e, e.currentTarget);
    let delta = a - d.last;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    d.last = a;
    d.moved += Math.abs(delta);
    d.turned += delta;
    setRot((r) => r + delta);
    // Kéo xoay đủ một vòng thì sang bài kế (xuôi chiều kim đồng hồ) hoặc bài trước (ngược chiều).
    if (Math.abs(d.turned) >= 360) {
      const dir = d.turned > 0 ? 1 : -1;
      setIdx((i) => (i + dir + count) % count);
      d.turned -= 360 * dir;
    }
    setLive(d.turned / 360);
  }
  function onUp() {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    setLive(0);
    if (!d) return;
    if (d.moved < 8) spin(1);
    else setRot((r) => Math.round(r / 360) * 360);
  }
  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      spin(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      spin(-1);
    }
  }

  const c = COURSES[idx];
  const totalLines = COURSES.reduce((s, x) => s + x.total, 0);
  return (
    <div className="chooser">
      <section className="full-bleed hero-warm" style={{ ['--nen' as string]: `url(${nenHero})` }}>
        <div className="container hero-warm-inner">
          <p className="chip chip-dark">Thời khóa kinh kệ · miễn phí</p>
          <h1 className="hero-warm-title">Một chỗ lặng cho tâm, mỗi ngày một câu</h1>
          <p className="hero-warm-lead">
            Học thuộc và hiểu nghĩa từng câu kinh, chú. Chậm rãi, đều đặn, không vội.
          </p>
          <div className="btn-row">
            <Link to={c.base} className="btn pill pill-light">
              Vào {c.name} <Arrow />
            </Link>
            <Link to="/gioi-thieu" className="btn pill pill-ghost">
              Tìm hiểu thêm <Arrow />
            </Link>
          </div>
          <ul className="hero-feats">
            <li>
              <b>Miễn phí</b>
              <span>Không quảng cáo</span>
            </li>
            <li>
              <b>Riêng tư</b>
              <span>Tiến độ lưu trên máy</span>
            </li>
            <li>
              <b>Từng bước</b>
              <span>Gặp · Hiểu · Tụng · Nhớ</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="full-bleed arc-section">
        <div className="arc-stage">
          <div className="arc-ring" style={{ ['--k' as string]: idx - live } as CSSProperties}>
            {COURSES.map((x, i) => {
              const style = { ['--i' as string]: i } as CSSProperties;
              const cls = `arc-card${i === idx ? ' on' : ''}`;
              return i === idx ? (
                <Link key={x.id} to={x.base} className={cls} style={style} aria-label={`Vào thời khóa ${x.fullName}`}>
                  <CardFace c={x} />
                </Link>
              ) : (
                <button
                  key={x.id}
                  type="button"
                  className={cls}
                  style={style}
                  aria-label={`Chọn bài ${x.num}: ${x.fullName}`}
                  onClick={() => go(i, i > idx ? 1 : -1)}
                >
                  <CardFace c={x} />
                </button>
              );
            })}
          </div>
          <div className="arc-ticks" aria-hidden="true" />
          <button
            type="button"
            className={`dial${dragging ? ' dragging' : ''}`}
            aria-label={`Chữ Om. Đang chọn bài ${c.num}: ${c.fullName}. Bấm để chuyển sang bài kế tiếp.`}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
          >
            <span className="dial-om" style={{ transform: `rotate(${rot}deg)` }}>
              <OmGlyph />
            </span>
          </button>
        </div>
        <p className="small muted arc-hint">Chạm vào chữ Om, hoặc xoay một vòng, để sang bài kế tiếp.</p>

        <div className="container">
          <CourseInfo key={c.id} c={c} />
          <ul className="stats">
            <li>
              <b>{COURSES.length}</b>
              <span>Bài kinh, chú</span>
            </li>
            <li>
              <b>{totalLines}</b>
              <span>Câu để học</span>
            </li>
            <li>
              <b>0</b>
              <span>Quảng cáo</span>
            </li>
            <li>
              <b>1:1</b>
              <span>Mỗi ngày một câu</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
