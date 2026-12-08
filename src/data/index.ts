import daiBiRaw from './chu-dai-bi.json';
import tamKinhRaw from './tam-kinh.json';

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
  /** Chú Đại Bi: hình tướng Quan Âm hóa hiện. */
  hoaThan?: string;
  /** Tâm Kinh: chữ Hán. */
  han?: string;
  image: string | null;
  audio: string | null;
}

interface Data {
  title: string;
  notes: string[];
  stages: Stage[];
  lines: Line[];
}

export type CourseId = 'dai-bi' | 'tam-kinh';

export interface Course {
  id: CourseId;
  /** Số thứ tự trên vòng chữ Om ở trang đầu. */
  num: number;
  /** Đường dẫn gốc, ví dụ "/dai-bi". */
  base: string;
  name: string;
  fullName: string;
  siteName: string;
  storageKey: string;
  total: number;
  lines: Line[];
  stages: Stage[];
  notes: string[];
  /** Nhãn dòng tiếng Phạn. */
  sanskritLabel: string;
  /** Nhãn và giá trị của dòng thứ ba trên thẻ: hình tướng hoặc chữ Hán. */
  extraLabel: string;
  extraOf: (l: Line) => string;
  reciteNote: string;
  cover: { eyebrow: string; title: string; lead: string };
  grid: { id: string; nav: string; title: string; desc: string; button: string };
  overview: { path: string; title: string };
}

// Tranh hình tướng Chú Đại Bi: đặt file vào src/assets/tranh/cau-01.webp … cau-84.webp
// là trang tự dùng, không cần sửa file dữ liệu. Chỉ đặt tranh đã được phép sử dụng.
const TRANH = import.meta.glob('../assets/tranh/cau-*.{webp,jpg,jpeg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;
const daiBi = daiBiRaw as Data;
for (const [path, url] of Object.entries(TRANH)) {
  const m = /cau-(\d+)\./.exec(path);
  const line = m ? daiBi.lines[Number(m[1]) - 1] : undefined;
  if (line && !line.image) line.image = url;
}
const tamKinh = tamKinhRaw as Data;

export const DAI_BI: Course = {
  id: 'dai-bi',
  num: 1,
  base: '/dai-bi',
  name: 'Chú Đại Bi',
  fullName: 'Thần chú Đại Bi',
  siteName: '84 ngày cùng Chú Đại Bi',
  storageKey: 'thoikhoa84:v1',
  total: daiBi.lines.length,
  lines: daiBi.lines,
  stages: daiBi.stages,
  notes: daiBi.notes,
  sanskritLabel: 'Phạn ngữ (bản phục dựng)',
  extraLabel: 'Hình tướng',
  extraOf: (l) => l.hoaThan ?? '',
  reciteNote: 'Thần chú theo truyền thống giữ nguyên âm. Phần nghĩa giúp bạn hiểu để tụng với tâm chuyên chú.',
  cover: {
    eyebrow: 'Mỗi ngày một câu · một hình tướng',
    title: 'Hiểu từng câu, thuộc cả bài Chú Đại Bi',
    lead: 'Năm đến mười phút mỗi ngày: gặp một hình tướng, hiểu nghĩa một câu chú, tụng theo, ôn lại, rồi hồi hướng một việc lành. Không chấm đúng sai, không xếp hạng, bỏ một ngày cũng không sao.',
  },
  grid: {
    id: '84-vi',
    nav: '84 vị',
    title: '84 câu · 84 hình tướng',
    desc: 'Theo truyền thống tranh "Đại Bi Tâm Đà La Ni xuất tượng", mỗi câu chú gắn với một hình tướng do Quan Âm hóa hiện. Đây là truyền thống minh họa về sau, không có trong kinh gốc. Chọn một thẻ để xem ở trên.',
    button: 'Xem cả 84 vị',
  },
  overview: { path: '/dai-bi/ve-chu-dai-bi', title: 'Về Chú Đại Bi' },
};

export const TAM_KINH: Course = {
  id: 'tam-kinh',
  num: 2,
  base: '/tam-kinh',
  name: 'Tâm Kinh',
  fullName: 'Bát Nhã Ba La Mật Đa Tâm Kinh',
  siteName: '38 ngày cùng Tâm Kinh',
  storageKey: 'thoikhoa-tamkinh:v1',
  total: tamKinh.lines.length,
  lines: tamKinh.lines,
  stages: tamKinh.stages,
  notes: tamKinh.notes,
  sanskritLabel: 'Phạn ngữ (bản Phạn ngắn)',
  extraLabel: 'Chữ Hán',
  extraOf: (l) => l.han ?? '',
  reciteNote: 'Kinh được tụng theo âm Hán Việt. Phần nghĩa giúp bạn hiểu điều mình đang tụng.',
  cover: {
    eyebrow: 'Mỗi ngày một câu · 38 ngày',
    title: 'Hiểu từng câu, thuộc cả bài Tâm Kinh',
    lead: 'Bát Nhã Ba La Mật Đa Tâm Kinh chỉ khoảng 260 chữ Hán mà chứa cốt tủy trí tuệ Bát Nhã. Mỗi ngày đọc chữ Hán, hiểu nghĩa một câu, tụng theo, ôn lại, rồi hồi hướng một việc lành.',
  },
  grid: {
    id: 'toan-kinh',
    nav: '38 câu',
    title: '38 câu · 6 chặng',
    desc: 'Kinh được chia thành 38 câu theo chỗ ngắt khi tụng, gom thành 6 chặng theo mạch ý. Chọn một thẻ để xem ở trên.',
    button: 'Xem cả 38 câu',
  },
  overview: { path: '/tam-kinh/ve-tam-kinh', title: 'Về Tâm Kinh' },
};

export const COURSES: Course[] = [DAI_BI, TAM_KINH];

export function courseFromPath(pathname: string): Course | null {
  return COURSES.find((c) => pathname === c.base || pathname.startsWith(c.base + '/')) ?? null;
}

export function getLine(c: Course, n: number): Line | undefined {
  return c.lines[n - 1]?.n === n ? c.lines[n - 1] : c.lines.find((l) => l.n === n);
}

export function getStage(c: Course, id: number): Stage | undefined {
  return c.stages.find((s) => s.id === id);
}

export function stageOfLine(c: Course, n: number): Stage {
  return c.stages.find((s) => n >= s.from && n <= s.to) ?? c.stages[0];
}

export function stageLabel(s: Stage): string {
  return `Chặng ${s.id} · ${s.name}`;
}

/** Câu cuối của mỗi chặng. */
export function isStageEnd(c: Course, n: number): boolean {
  return c.stages.some((s) => s.to === n);
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}
