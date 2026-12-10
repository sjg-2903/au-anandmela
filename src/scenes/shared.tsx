import { useEffect, useRef, type CSSProperties, type ReactNode, type PointerEvent } from 'react';

export const rnd = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

export const v = (o: Record<string, string | number>) => o as unknown as CSSProperties;

/** Wrapper that feeds pointer position into CSS variables for parallax layers. */
export function SceneFrame({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2));
    el.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  };
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => el.setAttribute('data-vis', e.isIntersecting ? '1' : '0'), { rootMargin: '80px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`relative overflow-hidden ${className}`} style={style}>
      {children}
    </div>
  );
}

export function Cloud({ y, s = 1, o = 0.9, fill = '#fff', t = 80, d = 0 }: { y: number; s?: number; o?: number; fill?: string; t?: number; d?: number }) {
  return (
    <g className="a-drift" style={v({ '--t': `${t}s`, '--d': `${d}s` })}>
      <g transform={`translate(0 ${y}) scale(${s})`} opacity={o} fill={fill}>
        <ellipse cx="0" cy="0" rx="46" ry="14" />
        <ellipse cx="-22" cy="-10" rx="24" ry="14" />
        <ellipse cx="14" cy="-16" rx="28" ry="18" />
      </g>
    </g>
  );
}

export function Snowfall({ n = 36, seed = 7, color = '#fff' }: { n?: number; seed?: number; color?: string }) {
  const r = rnd(seed);
  return (
    <g fill={color}>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} className="a-fall" cx={r() * 800} cy={0} r={1 + r() * 2.6} opacity={0.9} style={v({ '--t': `${7 + r() * 8}s`, '--d': `${-r() * 14}s` })} />
      ))}
    </g>
  );
}

export function Kite({ x, y, s = 1, c1, c2, rot = 0, t = 12, d = 0, dx = 40, dy = -24 }: { x: number; y: number; s?: number; c1: string; c2: string; rot?: number; t?: number; d?: number; dx?: number; dy?: number }) {
  return (
    <g className="a-fly" style={v({ '--t': `${t}s`, '--d': `${d}s`, '--dx': `${dx}px`, '--dy': `${dy}px` })}>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
        <path d={`M0,22 C-8,48 8,66 -2,92 S10,128 0,150`} stroke="#2a1744" strokeWidth="1.2" fill="none" opacity=".7" />
        <polygon points="0,-30 22,0 0,26 -22,0" fill={c1} stroke="#2a1744" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="0,-30 22,0 0,0" fill={c2} />
        <polygon points="0,26 -22,0 0,0" fill={c2} />
        <path d="M0,-30 V26 M-22,0 H22" stroke="#2a1744" strokeWidth="1.4" />
        {[48, 72, 98, 124].map((yy, i) => (
          <path key={i} d={`M${i % 2 ? 4 : -4},${yy - 4} l${i % 2 ? 7 : -7},-5 l${i % 2 ? -1 : 1},11z`} fill={i % 2 ? c1 : c2} stroke="#2a1744" strokeWidth=".8" />
        ))}
      </g>
    </g>
  );
}

export function Butterfly({ x, y, c = '#f4c430', c2 = '#c0222f', s = 1, t = 14, d = 0 }: { x: number; y: number; c?: string; c2?: string; s?: number; t?: number; d?: number }) {
  return (
    <g className="a-fly" style={v({ '--t': `${t}s`, '--d': `${d}s`, '--dx': '50px', '--dy': '-34px' })}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <g className="a-flutter">
          <path d="M0,0 C-14,-16 -22,-6 -16,4 C-12,10 -4,8 0,0Z" fill={c} stroke="#2a1744" strokeWidth="1" />
          <path d="M0,0 C14,-16 22,-6 16,4 C12,10 4,8 0,0Z" fill={c} stroke="#2a1744" strokeWidth="1" />
          <circle cx="-11" cy="-3" r="2.6" fill={c2} />
          <circle cx="11" cy="-3" r="2.6" fill={c2} />
        </g>
        <rect x="-1" y="-5" width="2" height="12" rx="1" fill="#2a1744" />
      </g>
    </g>
  );
}

export function Bird({ x, y, s = 1, t = 24, d = 0 }: { x: number; y: number; s?: number; t?: number; d?: number }) {
  return (
    <g className="a-fly" style={v({ '--t': `${t}s`, '--d': `${d}s`, '--dx': '120px', '--dy': '-20px' })}>
      <path transform={`translate(${x} ${y}) scale(${s})`} d="M-10,0 Q-5,-7 0,0 Q5,-7 10,0" fill="none" stroke="#2a1744" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/** Row of triangular flags along a quadratic curve */
export function Bunting({ x1, y1, x2, y2, sag = 40, n = 14, colors, size = 14 }: { x1: number; y1: number; x2: number; y2: number; sag?: number; n?: number; colors: string[]; size?: number }) {
  const cx = (x1 + x2) / 2;
  const cy = Math.max(y1, y2) + sag * 1.6;
  const pt = (t: number) => ({ x: (1 - t) * (1 - t) * x1 + 2 * t * (1 - t) * cx + t * t * x2, y: (1 - t) * (1 - t) * y1 + 2 * t * (1 - t) * cy + t * t * y2 });
  return (
    <g>
      <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} stroke="#2a1744" strokeWidth="1.6" fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const p = pt((i + 0.5) / n);
        return (
          <polygon key={i} className="a-sway" points={`${p.x - size / 2},${p.y} ${p.x + size / 2},${p.y} ${p.x},${p.y + size * 1.3}`} fill={colors[i % colors.length]} stroke="#2a1744" strokeWidth="1" strokeLinejoin="round" style={v({ '--t': `${2 + (i % 4) * 0.4}s`, '--d': `${-i * 0.3}s`, '--r1': '-8deg', '--r2': '8deg' })} />
        );
      })}
    </g>
  );
}
