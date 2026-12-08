import { useSyncExternalStore } from 'react';
import { STORAGE_KEY } from '../config';
import { TOTAL } from '../data';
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

function sanitize(input: unknown): Progress {
  const p = (input ?? {}) as Partial<Record<keyof Progress, unknown>>;
  const learned = Array.isArray(p.learned)
    ? [...new Set(p.learned.filter((x): x is number => Number.isInteger(x) && x >= 1 && x <= TOTAL))].sort(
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

function readStorage(): Progress {
  try {
    const s = window.localStorage.getItem(STORAGE_KEY);
    return s ? sanitize(JSON.parse(s)) : empty();
  } catch {
    return empty();
  }
}

let state: Progress = readStorage();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function commit(next: Progress) {
  state = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Không có localStorage: vẫn dùng bình thường, chỉ là không lưu.
  }
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      state = readStorage();
      emit();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

export function markLearned(n: number, dedicationText?: string) {
  const now = new Date().toISOString();
  const learned = state.learned.includes(n) ? state.learned : [...state.learned, n].sort((a, b) => a - b);
  const text = dedicationText?.trim();
  const dedications = text ? [...state.dedications, { n, text, date: now }] : state.dedications;
  commit({ learned, lastVisit: now, dedications });
}

export function touchVisit() {
  commit({ ...state, lastVisit: new Date().toISOString() });
}

export function clearProgress() {
  state = empty();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // bỏ qua
  }
  emit();
}

export function storageAvailable(): boolean {
  try {
    const k = `${STORAGE_KEY}:test`;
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
export function todayLine(learned: number[]): number | null {
  const set = new Set(learned);
  for (let n = 1; n <= TOTAL; n++) {
    if (!set.has(n) && !isHidden(n)) return n;
  }
  return null;
}
