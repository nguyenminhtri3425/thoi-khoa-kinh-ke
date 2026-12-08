export function LotusIcon({ size = 36, color = '#8A3B24', strokeWidth = 1.6 }: { size?: number; color?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8c-4 5-4 12 0 18c4-6 4-13 0-18z" />
      <path d="M18 26c-5-1-9-5-10-11c5 1 9 5 10 11z" />
      <path d="M18 26c5-1 9-5 10-11c-5 1-9 5-10 11z" />
      <path d="M8 29h20" />
    </svg>
  );
}
