import { useState } from 'react';
import { KIND_LABEL, norm, type ReviewItem } from '../lib/review';

function Feedback({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <div className={`feedback ${ok ? 'ok' : 'gentle'}`} role="status">
      <p className="feedback-title">{ok ? 'Đúng rồi.' : 'Chưa đúng, không sao cả. Câu đúng là:'}</p>
      {children}
    </div>
  );
}

function Fill({ item }: { item: Extract<ReviewItem, { kind: 'fill' }> }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const ok = chosen !== null && norm(chosen) === norm(item.answer);
  return (
    <div className="exercise">
      <p className="exercise-prompt">Chọn chữ còn thiếu trong câu {item.line.n}:</p>
      <p className="exercise-line" aria-live="polite">
        {item.words.map((w, i) =>
          i === item.blank ? (
            <span key={i} className="blank">
              {chosen ?? '   '}
              <span className="sr-only">{chosen ? '' : '(chỗ trống)'}</span>
            </span>
          ) : (
            <span key={i}>{w}</span>
          ),
        )}
      </p>
      <div className="options" role="group" aria-label="Các lựa chọn">
        {item.options.map((o) => (
          <button
            key={o}
            type="button"
            className="option"
            aria-pressed={chosen === o}
            disabled={chosen !== null}
            onClick={() => setChosen(o)}
          >
            {o}
          </button>
        ))}
      </div>
      {chosen !== null && (
        <Feedback ok={ok}>
          <p className="hv">{item.line.hanViet}</p>
          <p className="muted">{item.line.meaning}</p>
        </Feedback>
      )}
    </div>
  );
}

function Order({ item }: { item: Extract<ReviewItem, { kind: 'order' }> }) {
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const byId = new Map(item.tokens.map((t) => [t.id, t]));
  const remaining = item.tokens.filter((t) => !picked.includes(t.id));
  const attempt = picked.map((id) => norm(byId.get(id)!.text)).join(' ');
  const ok = attempt === item.answer.map(norm).join(' ');
  return (
    <div className="exercise">
      <p className="exercise-prompt">Bấm lần lượt các chữ để xếp lại câu {item.line.n}. Bấm một chữ đã xếp để bỏ ra.</p>
      <div className="order-answer" aria-label="Câu bạn đang xếp" role="group">
        {picked.length === 0 && <span className="muted small">Chưa có chữ nào</span>}
        {picked.map((id) => (
          <button
            key={id}
            type="button"
            className="chip chip-picked"
            disabled={checked}
            onClick={() => setPicked(picked.filter((x) => x !== id))}
          >
            {byId.get(id)!.text}
          </button>
        ))}
      </div>
      <div className="options" role="group" aria-label="Các chữ còn lại">
        {remaining.map((t) => (
          <button key={t.id} type="button" className="chip" disabled={checked} onClick={() => setPicked([...picked, t.id])}>
            {t.text}
          </button>
        ))}
      </div>
      {!checked && (
        <button type="button" className="btn btn-outline" disabled={remaining.length > 0} onClick={() => setChecked(true)}>
          Xem lại
        </button>
      )}
      {checked && (
        <Feedback ok={ok}>
          <p className="hv">{item.line.hanViet}</p>
          <p className="muted">{item.line.meaning}</p>
        </Feedback>
      )}
    </div>
  );
}

function Match({ item }: { item: Extract<ReviewItem, { kind: 'match' }> }) {
  const [active, setActive] = useState<number | null>(item.lines[0]?.n ?? null);
  const [pairs, setPairs] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const meaningText = new Map(item.meanings.map((m) => [m.n, m.text]));
  const assign = (meaningN: number) => {
    if (active === null) return;
    const next: Record<number, number> = {};
    for (const [k, v] of Object.entries(pairs)) if (v !== meaningN) next[Number(k)] = v;
    next[active] = meaningN;
    setPairs(next);
    const nextActive = item.lines.find((l) => next[l.n] === undefined);
    setActive(nextActive ? nextActive.n : null);
  };
  const allPaired = item.lines.every((l) => pairs[l.n] !== undefined);
  const allOk = item.lines.every((l) => pairs[l.n] === l.n);
  return (
    <div className="exercise">
      <p className="exercise-prompt">Chọn một câu, rồi chọn nghĩa của câu đó.</p>
      <div className="match-grid">
        <div role="group" aria-label="Các câu" className="match-col">
          {item.lines.map((l) => (
            <button
              key={l.n}
              type="button"
              className="option match-item"
              aria-pressed={active === l.n}
              disabled={checked}
              onClick={() => setActive(l.n)}
            >
              <span className="hv-sm">{l.hanViet}</span>
              <span className="small muted">
                {pairs[l.n] !== undefined ? `→ ${meaningText.get(pairs[l.n])}` : 'Chưa nối'}
              </span>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Các nghĩa" className="match-col">
          {item.meanings.map((m) => (
            <button
              key={m.n}
              type="button"
              className="option"
              disabled={checked || active === null}
              aria-pressed={Object.values(pairs).includes(m.n)}
              onClick={() => assign(m.n)}
            >
              {m.text}
            </button>
          ))}
        </div>
      </div>
      {!checked && (
        <button type="button" className="btn btn-outline" disabled={!allPaired} onClick={() => setChecked(true)}>
          Xem lại
        </button>
      )}
      {checked && (
        <div className={`feedback ${allOk ? 'ok' : 'gentle'}`} role="status">
          <p className="feedback-title">{allOk ? 'Đúng rồi.' : 'Có chỗ chưa khớp, không sao cả. Các cặp đúng là:'}</p>
          <ul className="plain">
            {item.lines.map((l) => (
              <li key={l.n}>
                <span className="hv-sm">{l.hanViet}</span> · <span className="muted">{l.meaning}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Next({ item }: { item: Extract<ReviewItem, { kind: 'next' }> }) {
  const [chosen, setChosen] = useState<number | null>(null);
  return (
    <div className="exercise">
      <p className="exercise-prompt">Câu nào đứng ngay sau câu {item.prompt.n}?</p>
      <p className="exercise-line">{item.prompt.hanViet}</p>
      <div className="options options-col" role="group" aria-label="Các lựa chọn">
        {item.options.map((o) => (
          <button
            key={o.n}
            type="button"
            className="option"
            aria-pressed={chosen === o.n}
            disabled={chosen !== null}
            onClick={() => setChosen(o.n)}
          >
            {o.hanViet}
          </button>
        ))}
      </div>
      {chosen !== null && (
        <Feedback ok={chosen === item.answer.n}>
          <p className="hv">
            {item.answer.n}. {item.answer.hanViet}
          </p>
          <p className="muted">{item.answer.meaning}</p>
        </Feedback>
      )}
    </div>
  );
}

export default function ReviewExercise({ item }: { item: ReviewItem }) {
  if (item.kind === 'none') {
    return (
      <div className="exercise">
        <p className="exercise-prompt">Hôm nay chỉ cần đọc lại câu vừa học, chậm rãi, ba lần.</p>
        {item.line && (
          <>
            <p className="exercise-line">{item.line.hanViet}</p>
            <p className="muted">{item.line.meaning}</p>
          </>
        )}
      </div>
    );
  }
  return (
    <div>
      <p className="eyebrow">{KIND_LABEL[item.kind]}</p>
      {item.kind === 'fill' && <Fill item={item} />}
      {item.kind === 'order' && <Order item={item} />}
      {item.kind === 'match' && <Match item={item} />}
      {item.kind === 'next' && <Next item={item} />}
    </div>
  );
}
