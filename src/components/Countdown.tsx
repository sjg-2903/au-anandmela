import { useEffect, useState } from 'react';

/** Renders a live countdown ONLY when a valid, future official date has been set in the content. */
export function Countdown({ date, tone = 'dark' }: { date: string; tone?: 'dark' | 'light' }) {
  const target = date ? new Date(date).getTime() : NaN;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (Number.isNaN(target)) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [target]);
  if (Number.isNaN(target)) return null;
  const diff = Math.max(0, target - now);
  const parts: [string, number][] = [
    ['Days', Math.floor(diff / 86400000)],
    ['Hours', Math.floor(diff / 3600000) % 24],
    ['Minutes', Math.floor(diff / 60000) % 60],
    ['Seconds', Math.floor(diff / 1000) % 60],
  ];
  return (
    <div role="timer" aria-label="Countdown to Anandmela 2026" className="flex flex-wrap gap-3">
      {diff === 0 ? (
        <p className="font-display text-3xl">The Wonderland is open today!</p>
      ) : (
        parts.map(([l, n]) => (
          <div key={l} className={`sticker-sm min-w-[72px] px-3 py-2 text-center ${tone === 'dark' ? 'bg-[#fff7e8] text-ink' : 'bg-ink text-white'}`}>
            <div className="font-display text-3xl tabular-nums">{String(n).padStart(2, '0')}</div>
            <div className="text-[10px] font-extrabold tracking-widest uppercase">{l}</div>
          </div>
        ))
      )}
    </div>
  );
}
