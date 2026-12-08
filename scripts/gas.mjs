// Chép bản một-file sang apps-script/index.html (bỏ favicon vì Apps Script không dùng).
import { readFileSync, writeFileSync } from 'node:fs';
const html = readFileSync('dist-gas/index.html', 'utf8')
  .replace(/<link rel="icon"[^>]*>\s*/, '')
  .replace(/<meta name="claude:search"[^>]*>\s*/, '');
writeFileSync('apps-script/index.html', html);
console.log(`✓ apps-script/index.html (${(html.length / 1024 / 1024).toFixed(1)} MB)`);
