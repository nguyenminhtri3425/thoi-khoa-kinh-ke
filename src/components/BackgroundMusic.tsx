import { useEffect, useRef, useState } from 'react';

import SRC from '@nhac';
const VOLUME = 0.35;

function fade(a: HTMLAudioElement, to: number, ms: number, done?: () => void) {
  const from = a.volume;
  const start = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - start) / ms);
    a.volume = from + (to - from) * k;
    if (k < 1) requestAnimationFrame(step);
    else done?.();
  };
  requestAnimationFrame(step);
}

/**
 * Nhạc nền không lời, mặc định tắt. Chỉ phát khi người dùng tự bấm bật.
 * Tự dừng khi có âm thanh khác (ví dụ file đọc mẫu) bắt đầu phát.
 */
export default function BackgroundMusic() {
  const ref = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const onOtherPlay = (e: Event) => {
      if (e.target !== ref.current && ref.current && !ref.current.paused) {
        ref.current.pause();
        setOn(false);
      }
    };
    document.addEventListener('play', onOtherPlay, true);
    return () => document.removeEventListener('play', onOtherPlay, true);
  }, []);

  async function toggle() {
    const a = ref.current;
    if (!a) return;
    if (on) {
      setOn(false);
      fade(a, 0, 600, () => a.pause());
      return;
    }
    try {
      a.volume = 0;
      await a.play();
      setOn(true);
      setError(false);
      fade(a, VOLUME, 1500);
    } catch {
      setError(true);
    }
  }

  return (
    <div className="music">
      <button
        type="button"
        className={`music-btn${on ? ' on' : ''}`}
        aria-pressed={on}
        aria-label={on ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        title={error ? 'Chưa phát được nhạc trên trình duyệt này' : on ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        onClick={toggle}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18V5l11-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="17" cy="16" r="3" />
          {!on && <path d="M3 3l18 18" />}
        </svg>
        <span className="music-label">{on ? 'Đang phát nhạc' : 'Nhạc nền'}</span>
      </button>
      <audio ref={ref} src={SRC} loop preload="none" onError={() => setError(true)} />
    </div>
  );
}
