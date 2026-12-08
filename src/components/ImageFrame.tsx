import type { Line } from '../data';

export default function ImageFrame({ line }: { line: Line }) {
  // Tâm Kinh: không có tranh, khung hiện chữ Hán của câu.
  if (line.han) {
    return (
      <figure className="image-frame han-frame">
        <span lang="zh-Hant" className="han-text">
          {line.han}
        </span>
        <figcaption>Chữ Hán · bản dịch của ngài Huyền Trang</figcaption>
      </figure>
    );
  }
  if (line.image) {
    return (
      <figure className="image-frame has-image">
        <img src={line.image} alt={`Hình tướng: ${line.hoaThan}`} loading="lazy" />
        <figcaption>Hình tướng: {line.hoaThan} · Tranh minh họa tạo bằng AI</figcaption>
      </figure>
    );
  }
  return (
    <div className="image-frame">
      <svg width="56" height="56" viewBox="0 0 36 36" fill="none" stroke="#B0812F" strokeWidth="1.2" aria-hidden="true">
        <circle cx="18" cy="13" r="7" />
        <path d="M18 8c-2 2.5-2 7 0 10c2-3 2-7.5 0-10z" />
        <path d="M6 31c2-6 7-9 12-9s10 3 12 9" />
      </svg>
      <span>
        Hình tướng: {line.hoaThan}
        <br />
        [Chỗ đặt tranh có bản quyền hoặc được phép sử dụng]
      </span>
    </div>
  );
}
