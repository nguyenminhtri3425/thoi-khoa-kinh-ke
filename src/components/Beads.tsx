import { TOTAL } from '../data';

export default function Beads({ learned, today }: { learned: number[]; today: number | null }) {
  const set = new Set(learned);
  const label = `${learned.length} / ${TOTAL} câu đã học`;
  return (
    <div className="beads" role="img" aria-label={`Tràng hạt: ${label}`}>
      {Array.from({ length: TOTAL }, (_, i) => {
        const n = i + 1;
        const cls = set.has(n) ? 'bead done' : n === today ? 'bead today' : 'bead';
        return <span key={n} className={cls} />;
      })}
    </div>
  );
}
