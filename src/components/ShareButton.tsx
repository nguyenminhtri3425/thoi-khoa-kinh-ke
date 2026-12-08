import { useEffect, useRef, useState } from 'react';
import type { Line } from '../data';
import { useCourse } from '../data/course';
import { shareCard, shareFilename } from '../lib/shareCard';

export default function ShareButton({ line, className = 'btn btn-outline' }: { line: Line; className?: string }) {
  const course = useCourse();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [url, setUrl] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (url) dialogRef.current?.showModal();
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  async function onClick() {
    setBusy(true);
    setMsg('');
    try {
      const r = await shareCard(line, course);
      if (r.status === 'preview') setUrl(URL.createObjectURL(r.blob));
    } catch {
      setMsg('Chưa tạo được thiệp trên trình duyệt này.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className="share-wrap">
      <button type="button" className={className} onClick={onClick} disabled={busy}>
        {busy ? 'Đang tạo thiệp…' : 'Gửi câu hôm nay'}
      </button>
      <span role="status" className="small muted">
        {msg}
      </span>
      {url && (
        <dialog ref={dialogRef} className="share-dialog" aria-labelledby="h-thiep" onClose={() => setUrl(null)}>
          <h2 id="h-thiep" className="h3">
            Thiệp câu {line.n}
          </h2>
          <img src={url} alt={`Thiệp: ${line.hanViet}. ${line.meaning}`} />
          <p className="small muted">Trên điện thoại, bạn có thể nhấn giữ ảnh để lưu hoặc gửi.</p>
          <div className="btn-row">
            <a href={url} download={shareFilename(line, course)} className="btn btn-primary btn-sm">
              Tải ảnh về
            </a>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => dialogRef.current?.close()}>
              Đóng
            </button>
          </div>
        </dialog>
      )}
    </span>
  );
}
