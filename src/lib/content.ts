import type { Course } from '../data';

/**
 * Phần phân tích sâu từng câu:
 *   Chú Đại Bi: content/cau-XX.md; Tâm Kinh: content/tam-kinh/cau-XX.md.
 * Trang giới thiệu bài: content/ve-chu-dai-bi.md, content/ve-tam-kinh.md.
 */
const files = import.meta.glob(['../../content/cau-*.md', '../../content/tam-kinh/cau-*.md', '../../content/ve-*.md'], {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>;

const dirOf = (c: Course) => (c.id === 'tam-kinh' ? '../../content/tam-kinh' : '../../content');

async function load(key: string): Promise<string | null> {
  const loader = files[key];
  if (!loader) return null;
  try {
    return await loader();
  } catch {
    return null;
  }
}

export function loadLineContent(c: Course, n: number): Promise<string | null> {
  return load(`${dirOf(c)}/cau-${String(n).padStart(2, '0')}.md`);
}

export function loadOverview(c: Course): Promise<string | null> {
  return load(`../../content/ve-${c.id === 'tam-kinh' ? 'tam-kinh' : 'chu-dai-bi'}.md`);
}
