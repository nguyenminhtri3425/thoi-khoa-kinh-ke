import { stageOfLine, type Course, type Line } from '../data';

const W = 1080;
const H = 1350;
const C = {
  bg: '#F7F2E8',
  surface: '#FFFCF6',
  line: '#E4D9C4',
  ink: '#2B2118',
  muted: '#5C4D3E',
  primary: '#8A3B24',
  gold: '#B0812F',
};
const SERIF = '"Noto Serif", Georgia, serif';
const SANS = '"Be Vietnam Pro", system-ui, sans-serif';

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const out: string[] = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  }
  if (cur) out.push(cur);
  return out;
}

function drawLotus(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number) {
  ctx.save();
  ctx.translate(cx - 18 * scale, cy - 18 * scale);
  ctx.scale(scale, scale);
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 1.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const d of [
    'M18 8c-4 5-4 12 0 18c4-6 4-13 0-18z',
    'M18 26c-5-1-9-5-10-11c5 1 9 5 10 11z',
    'M18 26c5-1 9-5 10-11c-5 1-9 5-10 11z',
    'M8 29h20',
  ]) {
    ctx.stroke(new Path2D(d));
  }
  ctx.restore();
}

async function ensureFonts() {
  if (!('fonts' in document)) return;
  try {
    await Promise.all([
      document.fonts.load(`600 64px ${SERIF}`, 'Đại Bi'),
      document.fonts.load(`400 36px ${SANS}`, 'Đại Bi'),
      document.fonts.load(`600 30px ${SANS}`, 'Đại Bi'),
    ]);
  } catch {
    // dùng font dự phòng
  }
}

export async function makeShareCard(line: Line, c: Course): Promise<Blob> {
  await ensureFonts();
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Trình duyệt không hỗ trợ canvas');

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  // Khung giấy
  const m = 64;
  ctx.fillStyle = C.surface;
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(m, m, W - 2 * m, H - 2 * m, 28);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(m + 18, m + 18, W - 2 * m - 36, H - 2 * m - 36, 18);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const maxW = W - 2 * m - 140;

  drawLotus(ctx, W / 2, 215, 3.2);

  ctx.fillStyle = C.primary;
  ctx.font = `600 40px ${SERIF}`;
  ctx.fillText(c.name, W / 2, 340);
  ctx.fillStyle = C.muted;
  ctx.font = `500 28px ${SANS}`;
  ctx.fillText(`Câu ${line.n} / ${c.total} · ${stageOfLine(c, line.n).name}`, W / 2, 388);

  // Âm Hán Việt
  ctx.fillStyle = C.ink;
  let size = 76;
  ctx.font = `600 ${size}px ${SERIF}`;
  let hv = wrap(ctx, line.hanViet, maxW);
  while (hv.length > 3 && size > 48) {
    size -= 6;
    ctx.font = `600 ${size}px ${SERIF}`;
    hv = wrap(ctx, line.hanViet, maxW);
  }
  const hvLH = size * 1.3;
  let y = 545 - ((hv.length - 1) * hvLH) / 2;
  for (const l of hv) {
    ctx.fillText(l, W / 2, y);
    y += hvLH;
  }

  // Đường kẻ
  y += 20;
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 60, y);
  ctx.lineTo(W / 2 + 60, y);
  ctx.stroke();

  // Nghĩa
  y += 80;
  ctx.fillStyle = C.muted;
  ctx.font = `400 38px ${SANS}`;
  for (const l of wrap(ctx, line.meaning, maxW).slice(0, 4)) {
    ctx.fillText(l, W / 2, y);
    y += 56;
  }

  // Chân thiệp
  ctx.fillStyle = C.ink;
  ctx.font = `600 40px ${SERIF}`;
  ctx.fillText(c.siteName, W / 2, H - m - 130);
  ctx.fillStyle = C.muted;
  ctx.font = `400 26px ${SANS}`;
  ctx.fillText('Miễn phí · không quảng cáo', W / 2, H - m - 80);

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Không tạo được ảnh'))), 'image/png'),
  );
}

export function shareFilename(line: Line, c: Course): string {
  return `${c.id}-cau-${String(line.n).padStart(2, '0')}.png`;
}

/**
 * Chia sẻ bằng Web Share API nếu có. Nếu không, trả ảnh về để giao diện hiện bản xem trước
 * kèm nút tải (trình duyệt trong ứng dụng thường chặn tải tự động).
 */
export async function shareCard(line: Line, c: Course): Promise<{ status: 'shared' | 'cancelled' | 'preview'; blob: Blob }> {
  const blob = await makeShareCard(line, c);
  const file = new File([blob], shareFilename(line, c), { type: 'image/png' });
  const data: ShareData = { files: [file], title: c.siteName, text: `${c.name}, câu ${line.n}: ${line.hanViet}. ${line.meaning}` };
  try {
    if (typeof navigator.canShare === 'function' && navigator.canShare(data)) {
      await navigator.share(data);
      return { status: 'shared', blob };
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return { status: 'cancelled', blob };
  }
  return { status: 'preview', blob };
}
