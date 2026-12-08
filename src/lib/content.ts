/** Phần phân tích sâu từng câu: content/cau-XX.md (thêm dần, mỗi câu một file). */
const files = import.meta.glob('../../content/cau-*.md', { query: '?raw', import: 'default' }) as Record<
  string,
  () => Promise<string>
>;

export async function loadLineContent(n: number): Promise<string | null> {
  const key = `../../content/cau-${String(n).padStart(2, '0')}.md`;
  const loader = files[key];
  if (!loader) return null;
  try {
    return await loader();
  } catch {
    return null;
  }
}

const pages = import.meta.glob('../../content/ve-chu-dai-bi.md', { query: '?raw', import: 'default' }) as Record<
  string,
  () => Promise<string>
>;

export async function loadOverview(): Promise<string | null> {
  const loader = pages['../../content/ve-chu-dai-bi.md'];
  return loader ? loader().catch(() => null) : null;
}
