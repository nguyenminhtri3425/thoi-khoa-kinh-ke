import { useCourse } from '../data/course';

export default function Beads({ learned, today }: { learned: number[]; today: number | null }) {
  const { total } = useCourse();
  const set = new Set(learned);
  const label = `${learned.length} / ${total} câu đã học`;
  return (
    <div className="beads" role="img" aria-label={`Tràng hạt: ${label}`}>
      {Array.from({ length: total }, (_, i) => {
        const n = i + 1;
        const cls = set.has(n) ? 'bead done' : n === today ? 'bead today' : 'bead';
        return <span key={n} className={cls} />;
      })}
    </div>
  );
}
