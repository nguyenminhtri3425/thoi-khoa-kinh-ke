import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import OmGlyph from '../components/OmGlyph';
import { COURSES, type Course } from '../data';
import { todayLine, useProgress } from '../lib/progress';

const SANSKRIT: Record<Course['id'], string> = {
  'dai-bi': 'Nīlakaṇṭha Dhāraṇī',
  'tam-kinh': 'Prajñāpāramitā-hṛdaya',
};
const BLURB: Record<Course['id'], string> = {
  'dai-bi': '84 câu thần chú, mỗi câu gắn một hình tướng Quan Âm. Lòng từ bi.',
  'tam-kinh': '38 câu, khoảng 260 chữ Hán, cốt tủy trí tuệ Bát Nhã. Thấy rõ để buông.',
};

function CourseCard({ c }: { c: Course }) {
  const { learned } = useProgress(c);
  const today = todayLine(c, learned);
  return (
    <div className="chooser-card" aria-live="polite">
      <p className="chooser-num" aria-hidden="true">
        {c.num}
      </p>
      <div className="stack-sm">
        <p className="eyebrow">Bài {c.num}</p>
        <h2 className="h2-lg">{c.fullName}</h2>
        <p lang="sa" className="sanskrit muted">
          {SANSKRIT[c.id]}
        </p>
        <p>{BLURB[c.id]}</p>
        <p className="small muted">
          {learned.length > 0 ? `Đã học ${learned.length} / ${c.total} câu` : `${c.total} câu · mỗi ngày một câu`}
        </p>
        <div className="btn-row">
          <Link to={c.base} className="btn btn-primary">
            Vào thời khóa {c.name}
          </Link>
          {learned.length > 0 && today && (
            <Link to={`${c.base}/hoc/${today}`} className="btn btn-outline">
              Học tiếp câu {today}
            </Link>
          )}
        </div>
      </div>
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
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ last: number; moved: number; turned: number } | null>(null);
  const dialRef = useRef<HTMLButtonElement>(null);
  const count = COURSES.length;
  const step = (dir: 1 | -1) => setIdx((i) => (i + dir + count) % count);

  // Chạm: chữ Om xoay trọn một vòng rồi sang bài kế tiếp.
  function spin(dir: 1 | -1) {
    setRot((r) => Math.round(r / 360) * 360 + 360 * dir);
    step(dir);
  }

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
      step(d.turned > 0 ? 1 : -1);
      d.turned -= 360 * Math.sign(d.turned);
    }
  }
  function onUp() {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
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
  return (
    <div className="chooser stack-lg">
      <div className="stack-sm chooser-head">
        <p className="eyebrow">Thời khóa kinh kệ</p>
        <h1 className="h2-lg">Hôm nay bạn tụng bài nào?</h1>
        <p className="muted">Chạm vào chữ Om, hoặc xoay một vòng, để chuyển sang bài kế tiếp.</p>
      </div>

      <div className="dial-wrap">
        <ol className="dial-marks" aria-hidden="true">
          {COURSES.map((x, i) => (
            <li key={x.id} className={i === idx ? 'on' : ''} style={{ ['--i' as string]: i, ['--n' as string]: count }}>
              <span>{x.num}</span>
            </li>
          ))}
        </ol>
        <button
          ref={dialRef}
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

      <div className="chooser-pick" role="group" aria-label="Chọn bài">
        {COURSES.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className="option"
            aria-pressed={i === idx}
            onClick={() => {
              if (i === idx) return;
              setRot((r) => Math.round(r / 360) * 360 + 360 * (i > idx ? 1 : -1));
              setIdx(i);
            }}
          >
            {x.num} · {x.name}
          </button>
        ))}
      </div>

      <CourseCard key={c.id} c={c} />
    </div>
  );
}
