import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const gas = process.env.VITE_TARGET === 'gas';
const asset = (p: string) => fileURLToPath(new URL(`./src/assets/${p}`, import.meta.url));

/** Bản Apps Script: chỉ giữ phông woff2 cho chữ Latin và tiếng Việt để file nhỏ gọn. */
function slimFonts(): Plugin {
  return {
    name: 'slim-fonts',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('@fontsource') || !id.endsWith('.css')) return;
      const blocks = code.split(/(?=\/\*)/);
      return blocks
        .filter((b) => !/cyrillic|greek|math|symbols/.test(b.slice(0, 120)))
        .map((b) => b.replace(/,\s*url\([^)]*\.woff\)\s*format\('woff'\)/g, ''))
        .join('');
    },
  };
}

// VITE_BASE: đặt khi trang nằm trong thư mục con, ví dụ "/thoi-khoa-84/".
// VITE_TARGET=gas: đóng gói thành một file index.html duy nhất để chạy trên Google Apps Script.
export default defineConfig({
  base: gas ? './' : process.env.VITE_BASE || '/',
  plugins: gas ? [slimFonts(), react(), viteSingleFile({ removeViteModuleLoader: true })] : [react()],
  resolve: {
    alias: {
      '@nen-lon': asset(gas ? 'nen/chanh-dien-1280.webp' : 'nen/chanh-dien-1920.webp'),
      '@nhac': asset(gas ? 'nhac/nen-nhe.mp3' : 'nhac/nen.mp3'),
    },
  },
  build: gas ? { outDir: 'dist-gas', emptyOutDir: true, assetsInlineLimit: 100_000_000 } : {},
});
