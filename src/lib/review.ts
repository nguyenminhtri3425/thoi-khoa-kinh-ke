import type { Line } from '../data';

export type ReviewKind = 'fill' | 'order' | 'match' | 'next';
export const KIND_ORDER: ReviewKind[] = ['fill', 'order', 'match', 'next'];

export const KIND_LABEL: Record<ReviewKind, string> = {
  fill: 'Điền chữ còn thiếu',
  order: 'Sắp xếp lại câu',
  match: 'Nối câu với nghĩa',
  next: 'Câu tiếp theo',
};

export type ReviewItem =
  | { kind: 'fill'; line: Line; words: string[]; blank: number; options: string[]; answer: string }
  | { kind: 'order'; line: Line; tokens: { id: number; text: string }[]; answer: string[] }
  | { kind: 'match'; lines: Line[]; meanings: { n: number; text: string }[] }
  | { kind: 'next'; prompt: Line; answer: Line; options: Line[] }
  | { kind: 'none'; line: Line | null };

export function dayOfYear(d = new Date()): number {
  const start = new Date(d.getFullYear(), 0, 0);
  const diff = d.getTime() - start.getTime() + (start.getTimezoneOffset() - d.getTimezoneOffset()) * 60000;
  return Math.floor(diff / 86400000);
}

/** Kiểu bài ôn theo (ngày trong năm) % 4. */
export function kindForDate(d = new Date()): ReviewKind {
  return KIND_ORDER[dayOfYear(d) % 4];
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Rng = () => number;

function shuffle<T>(arr: T[], rng: Rng): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick<T>(arr: T[], rng: Rng): T {
  return arr[Math.floor(rng() * arr.length)];
}

export function wordsOf(line: Line): string[] {
  return line.hanViet.replace(/[,.;]/g, ' ').split(/\s+/).filter(Boolean);
}

export const norm = (w: string) => w.toLocaleLowerCase('vi').normalize('NFC');

function uniqueBy<T>(arr: T[], key: (x: T) => string): T[] {
  const seen = new Set<string>();
  return arr.filter((x) => {
    const k = key(x);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function buildFill(pool: Line[], rng: Rng, all: Line[]): ReviewItem | null {
  const cands = pool.filter((l) => wordsOf(l).length >= 2);
  if (!cands.length) return null;
  const line = pick(cands, rng);
  const words = wordsOf(line);
  const blank = Math.floor(rng() * words.length);
  const answer = words[blank];
  const inLine = new Set(words.map(norm));
  const fromPool = uniqueBy(pool.flatMap(wordsOf), norm).filter((w) => !inLine.has(norm(w)));
  const fromAll = uniqueBy(all.flatMap(wordsOf), norm).filter((w) => !inLine.has(norm(w)));
  const distractors = uniqueBy([...shuffle(fromPool, rng), ...shuffle(fromAll, rng)], norm).slice(0, 2);
  if (distractors.length < 2) return null;
  return { kind: 'fill', line, words, blank, answer, options: shuffle([answer, ...distractors], rng) };
}

function buildOrder(pool: Line[], rng: Rng): ReviewItem | null {
  const cands = pool.filter((l) => wordsOf(l).length >= 3);
  if (!cands.length) return null;
  const line = pick(cands, rng);
  const answer = wordsOf(line);
  const tokens = answer.map((text, id) => ({ id, text }));
  let shuffled = tokens;
  for (let i = 0; i < 12; i++) {
    shuffled = shuffle(tokens, rng);
    if (shuffled.map((t) => norm(t.text)).join(' ') !== answer.map(norm).join(' ')) break;
  }
  return { kind: 'order', line, tokens: shuffled, answer };
}

function buildMatch(pool: Line[], rng: Rng): ReviewItem | null {
  const distinct = uniqueBy(uniqueBy(pool, (l) => norm(l.hanViet)), (l) => l.meaning);
  if (distinct.length < 3) return null;
  const lines = shuffle(distinct, rng).slice(0, 3);
  const meanings = shuffle(
    lines.map((l) => ({ n: l.n, text: l.meaning })),
    rng,
  );
  return { kind: 'match', lines, meanings };
}

function buildNext(pool: Line[], rng: Rng): ReviewItem | null {
  const byN = new Map(pool.map((l) => [l.n, l]));
  const cands = pool.filter((l) => byN.has(l.n + 1));
  if (!cands.length) return null;
  const prompt = pick(cands, rng);
  const answer = byN.get(prompt.n + 1)!;
  const others = uniqueBy(
    shuffle(
      pool.filter(
        (l) => norm(l.hanViet) !== norm(answer.hanViet) && norm(l.hanViet) !== norm(prompt.hanViet),
      ),
      rng,
    ),
    (l) => norm(l.hanViet),
  ).slice(0, 2);
  if (others.length < 2) return null;
  return { kind: 'next', prompt, answer, options: shuffle([answer, ...others], rng) };
}

const BUILDERS: Record<ReviewKind, (pool: Line[], rng: Rng, all: Line[]) => ReviewItem | null> = {
  fill: buildFill,
  order: buildOrder,
  match: buildMatch,
  next: buildNext,
};

/**
 * Tạo một bài ôn từ các câu trong `pool` (chỉ các câu đã học).
 * Nếu kiểu được chọn chưa làm được với số câu hiện có, thử lần lượt các kiểu sau.
 */
export function buildReview(pool: Line[], preferred: ReviewKind, seed: number, all: Line[] = pool): ReviewItem {
  const rng = mulberry32(seed);
  const start = KIND_ORDER.indexOf(preferred);
  for (let i = 0; i < KIND_ORDER.length; i++) {
    const item = BUILDERS[KIND_ORDER[(start + i) % KIND_ORDER.length]](pool, rng, all);
    if (item) return item;
  }
  return { kind: 'none', line: pool[pool.length - 1] ?? null };
}
