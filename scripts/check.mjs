// Kiểm tra trước khi build:
// 1) dữ liệu đúng 84 câu, 4 chặng khớp nhau;
// 2) không có chữ thuộc về trò chơi/cạnh tranh trong mã nguồn hiển thị.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
let errors = 0;
const fail = (msg) => {
  console.error('✗ ' + msg);
  errors++;
};

// 1. Dữ liệu
const data = JSON.parse(readFileSync(join(root, 'src/data/chu-dai-bi.json'), 'utf8'));
if (data.lines.length !== 84) fail(`Cần đúng 84 câu, đang có ${data.lines.length}`);
data.lines.forEach((l, i) => {
  if (l.n !== i + 1) fail(`Câu thứ ${i + 1} có n = ${l.n}`);
  for (const k of ['hanViet', 'sanskrit', 'meaning', 'hoaThan']) {
    if (typeof l[k] !== 'string' || !l[k].trim()) fail(`Câu ${l.n} thiếu ${k}`);
  }
  const st = data.stages.find((s) => l.n >= s.from && l.n <= s.to);
  if (!st || st.id !== l.stage) fail(`Câu ${l.n} ghi chặng ${l.stage}, không khớp khoảng của chặng`);
});
const ranges = data.stages.map((s) => `${s.from}-${s.to}`).join(',');
if (ranges !== '1-17,18-51,52-75,76-84') fail(`Khoảng chặng không đúng đặc tả: ${ranges}`);

// Tâm Kinh: 38 câu, chặng liền nhau từ 1 đến hết.
const tk = JSON.parse(readFileSync(join(root, 'src/data/tam-kinh.json'), 'utf8'));
tk.lines.forEach((l, i) => {
  if (l.n !== i + 1) fail(`Tâm Kinh: câu thứ ${i + 1} có n = ${l.n}`);
  for (const k of ['hanViet', 'han', 'sanskrit', 'meaning']) {
    if (typeof l[k] !== 'string' || !l[k].trim()) fail(`Tâm Kinh: câu ${l.n} thiếu ${k}`);
  }
  const st = tk.stages.find((s) => l.n >= s.from && l.n <= s.to);
  if (!st || st.id !== l.stage) fail(`Tâm Kinh: câu ${l.n} ghi chặng ${l.stage}, không khớp`);
});
tk.stages.forEach((s, i) => {
  const from = i === 0 ? 1 : tk.stages[i - 1].to + 1;
  if (s.from !== from) fail(`Tâm Kinh: chặng ${s.id} phải bắt đầu ở câu ${from}`);
});
if (tk.stages.at(-1).to !== tk.lines.length) fail('Tâm Kinh: chặng cuối phải kết thúc ở câu cuối');

// 2. Chữ không được dùng
const L = '\\p{L}';
const word = (w) => new RegExp(`(^|[^${L}])${w}(?![${L}])`, 'iu');
const RULES = [
  [/game/i, 'game'],
  [word('trò chơi'), 'trò chơi'],
  [word('chơi'), 'chơi'],
  [word('điểm'), 'điểm'],
  [/\blevel\b/i, 'level'],
  [/\bscore/i, 'score'],
  [/leaderboard/i, 'leaderboard'],
  [word('thua'), 'thua'],
  [word('thắng'), 'thắng', ['src/data/chu-dai-bi.json', 'content/'], true], // kinh văn và lời giải: "chiến thắng", "thắng kiết"
];
// "quan điểm" nằm trong câu miễn trừ trách nhiệm theo đặc tả, không phải nghĩa "điểm số".
const ALLOW = [/quan điểm/giu];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = [
  ...walk(join(root, 'src')),
  ...walk(join(root, 'public')),
  ...walk(join(root, 'content')),
  join(root, 'index.html'),
].filter((f) => /\.(tsx?|css|html|json|md|svg)$/.test(f));

for (const f of files) {
  const rel = relative(root, f);
  let text = readFileSync(f, 'utf8');
  for (const a of ALLOW) text = text.replace(a, '');
  text.split('\n').forEach((line, i) => {
    for (const [re, name, skip = []] of RULES) {
      if (skip.some((s) => rel === s || (s.endsWith('/') && rel.startsWith(s)))) continue;
      if (re.test(line)) fail(`${rel}:${i + 1} có chữ "${name}": ${line.trim().slice(0, 90)}`);
    }
  });
}

if (errors) {
  console.error(`\n${errors} lỗi.`);
  process.exit(1);
}
console.log('✓ Dữ liệu 84 câu hợp lệ, không có chữ bị cấm.');
