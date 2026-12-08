/**
 * Danh sách câu tạm ẩn, đọc từ public/hidden.json lúc mở trang.
 * Sửa file đó trên host là ẩn được ngay, không cần build lại.
 */
let hiddenLines = new Set<number>();

export function setHidden(lines: number[]): void {
  hiddenLines = new Set(lines.filter((x) => Number.isInteger(x)));
}

export async function loadHidden(): Promise<void> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3000);
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}hidden.json`, {
      cache: 'no-store',
      signal: ctrl.signal,
    });
    if (res.ok) {
      const json: unknown = await res.json();
      const lines = (json as { lines?: unknown })?.lines;
      if (Array.isArray(lines)) {
        hiddenLines = new Set(lines.filter((x): x is number => Number.isInteger(x)));
      }
    }
  } catch {
    // Không đọc được thì coi như không ẩn câu nào.
  } finally {
    clearTimeout(timer);
  }
}

export function isHidden(n: number): boolean {
  return hiddenLines.has(n);
}
