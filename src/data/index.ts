import raw from './chu-dai-bi.json';

export interface Stage {
  id: number;
  name: string;
  from: number;
  to: number;
  desc: string;
}

export interface Line {
  n: number;
  stage: number;
  hanViet: string;
  sanskrit: string;
  meaning: string;
  hoaThan: string;
  image: string | null;
  audio: string | null;
}

interface Data {
  title: string;
  notes: string[];
  stages: Stage[];
  lines: Line[];
}

const DATA = raw as Data;

// Tranh hình tướng: đặt file vào src/assets/tranh/cau-01.webp … cau-84.webp (hoặc .jpg/.png)
// là trang tự dùng, không cần sửa file dữ liệu. Chỉ đặt tranh đã được phép sử dụng.
const TRANH = import.meta.glob('../assets/tranh/cau-*.{webp,jpg,jpeg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;
for (const [path, url] of Object.entries(TRANH)) {
  const m = /cau-(\d+)\./.exec(path);
  const line = m ? DATA.lines[Number(m[1]) - 1] : undefined;
  if (line && !line.image) line.image = url;
}

export const TOTAL = 84;
export const LINES: Line[] = DATA.lines;
export const STAGES: Stage[] = DATA.stages;
export const DATA_NOTES: string[] = DATA.notes;

export function getLine(n: number): Line | undefined {
  return LINES[n - 1]?.n === n ? LINES[n - 1] : LINES.find((l) => l.n === n);
}

export function getStage(id: number): Stage | undefined {
  return STAGES.find((s) => s.id === id);
}

export function stageOfLine(n: number): Stage {
  return STAGES.find((s) => n >= s.from && n <= s.to) ?? STAGES[0];
}

export function stageLabel(s: Stage): string {
  return `Chặng ${s.id} · ${s.name}`;
}

/** Câu cuối của mỗi chặng: 17, 51, 75, 84. */
export function isStageEnd(n: number): boolean {
  return STAGES.some((s) => s.to === n);
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}
