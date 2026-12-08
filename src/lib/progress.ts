import { useSyncExternalStore } from 'react';
import type { Course } from '../data';
import { useCourse } from '../data/course';
import { isHidden } from './hidden';

export interface Dedication {
  n: number;
  text: string;
  date: string;
}

export interface Progress {
  learned: number[];
  lastVisit: string | null;
  dedications: Dedication[];
}

const empty = (): Progress => ({ learned: [], lastVisit: null, dedications: [] });

function sanitize(input: unknown, total: number): Progress {
  const p = (input ?? {}) as Partial<Record<keyof Progress, unknown>>;
  const learned = Array.isArray(p.learned)
    ? [...new Set(p.learned.filter((x): x is number => Number.isInteger(x) && x >= 1 && x <= total))].sort(
        (a, b) => a - b,
      )
    : [];
  const dedications = Array.isArray(p.dedications)
    ? p.dedications
        .filter(
          (d): d is Dedication =>
            !!d &&
            typeof d === 'object' &&
            Number.isInteger((d as Dedication).n) &&
            typeof (d as Dedication).text === 'string' &&
            typeof (d as Dedication).date === 'string',
        )
        .map((d) => ({ n: d.n, text: d.text, date: d.date }))
    : [];
  return { learned, lastVisit: typeof p.lastVisit === 'string' ? p.lastVisit : null, dedications };
}

/** Mỗi bài một kho tiến độ riêng trong localStorage. */
class Store {
  state: Progress;
  listeners = new Set<() => void>();
  constructor(
    readonly key: string,
    readonly total: number,
  ) {
    this.state = this.read();
  }
  read(): Progress {
    try {
      const s = window.localStorage.getItem(this.key);
      return s ? sanitize(JSON.parse(s), this.total) : empty();
    } catch {
      return empty();
    }
  }
  emit() {
    this.listeners.forEach((l) => l());
  }
  commit(next: Progress) {
    this.state = next;
    try {
      window.localStorage.setItem(this.key, JSON.stringify(next));
    } catch {
      // Không có localStorage: vẫn dùng bình thường, chỉ là không lưu.
    }
    this.emit();
  }
  subscribe = (cb: () => void) => {
    this.listeners.add(cb);
    const onStorage = (e: StorageEvent) => {
      if (e.key === this.key) {
        this.state = this.read();
        this.emit();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      this.listeners.delete(cb);
      window.removeEventListener('storage', onStorage);
    };
  };
  get = () => this.state;
}

const stores = new Map<string, Store>();
function storeOf(c: Course): Store {
  let s = stores.get(c.storageKey);
  if (!s) {
    s = new Store(c.storageKey, c.total);
    stores.set(c.storageKey, s);
  }
  return s;
}

export function useProgress(course?: Course): Progress {
  const current = useCourse();
  const s = storeOf(course ?? current);
  return useSyncExternalStore(s.subscribe, s.get, s.get);
}

export function markLearned(c: Course, n: number, dedicationText?: string) {
  const s = storeOf(c);
  const now = new Date().toISOString();
  const learned = s.state.learned.includes(n) ? s.state.learned : [...s.state.learned, n].sort((a, b) => a - b);
  const text = dedicationText?.trim();
  const dedications = text ? [...s.state.dedications, { n, text, date: now }] : s.state.dedications;
  s.commit({ learned, lastVisit: now, dedications });
}

export function clearProgress(c: Course) {
  const s = storeOf(c);
  s.state = empty();
  try {
    window.localStorage.removeItem(s.key);
  } catch {
    // bỏ qua
  }
  s.emit();
}

export function storageAvailable(): boolean {
  try {
    const k = 'thoikhoa:test';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

/**
 * "Câu hôm nay" = câu nhỏ nhất chưa học (bỏ qua câu đang tạm ẩn).
 * Không tính theo lịch: bỏ ngày thì câu vẫn chờ người học.
 */
export function todayLine(c: Course, learned: number[]): number | null {
  const set = new Set(learned);
  for (let n = 1; n <= c.total; n++) {
    if (!set.has(n) && !isHidden(c, n)) return n;
  }
  return null;
}
