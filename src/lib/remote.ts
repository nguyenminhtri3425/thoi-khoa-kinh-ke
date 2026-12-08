/**
 * Bản chạy trên Google Apps Script: đọc thông tin người thực hiện và câu tạm ẩn từ Google Sheet
 * (hàm layThongTin trong Code.js). Ở bản web thường, file này không làm gì.
 */
import { AUTHOR, setContactEmail } from '../config';
import { setHidden } from './hidden';

interface SheetInfo {
  ten?: string;
  gioiThieu?: string;
  email?: string;
  link?: string;
  tenLink?: string;
  cauAn?: number[];
}

type GasRun = {
  withSuccessHandler(fn: (v: SheetInfo) => void): GasRun;
  withFailureHandler(fn: (e: unknown) => void): GasRun;
  layThongTin(): void;
};

export function loadFromSheet(): Promise<void> {
  const run = (window as unknown as { google?: { script?: { run?: GasRun } } }).google?.script?.run;
  if (!run) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, 4000);
    const done = () => {
      clearTimeout(timer);
      resolve();
    };
    run
      .withSuccessHandler((v) => {
        if (v) {
          if (v.ten) AUTHOR.name = v.ten;
          if (v.gioiThieu) AUTHOR.intro = v.gioiThieu;
          if (v.link) AUTHOR.link = v.link;
          if (v.tenLink) AUTHOR.linkLabel = v.tenLink;
          if (v.email) setContactEmail(v.email);
          if (Array.isArray(v.cauAn)) setHidden('dai-bi', v.cauAn);
        }
        done();
      })
      .withFailureHandler(done)
      .layThongTin();
  });
}
