/**
 * Danh sách câu tạm ẩn, đọc từ public/hidden.json lúc mở trang:
 * "lines" cho Chú Đại Bi, "tamKinh" cho Tâm Kinh.
 * Sửa file đó trên host là ẩn được ngay, không cần build lại.
 */
import type { Course, CourseId } from '../data';

const hidden: Record<CourseId, Set<number>> = { 'dai-bi': new Set(), 'tam-kinh': new Set() };

const ints = (v: unknown): number[] => (Array.isArray(v) ? v.filter((x): x is number => Number.isInteger(x)) : []);

export function setHidden(id: CourseId, lines: number[]): void {
  hidden[id] = new Set(ints(lines));
}

export async function loadHidden(): Promise<void> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3000);
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}hidden.json`, { cache: 'no-store', signal: ctrl.signal });
    if (res.ok) {
      const json = (await res.json()) as { lines?: unknown; tamKinh?: unknown } | null;
      setHidden('dai-bi', ints(json?.lines));
      setHidden('tam-kinh', ints(json?.tamKinh));
    }
  } catch {
    // Không đọc được thì coi như không ẩn câu nào.
  } finally {
    clearTimeout(timer);
  }
}

export function isHidden(c: Course, n: number): boolean {
  return hidden[c.id].has(n);
}
