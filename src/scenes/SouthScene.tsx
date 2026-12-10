import { Cloud, SceneFrame, v, rnd } from './shared';

const Coconut = ({ x, y, s = 1, lean = 1, d = 0 }: { x: number; y: number; s?: number; lean?: number; d?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s * lean} ${s})`}>
    <path d="M0,0 Q10,-90 36,-170" stroke="#8a5a2b" strokeWidth="13" fill="none" strokeLinecap="round" />
    <path d="M0,0 Q10,-90 36,-170" stroke="#5e3a1a" strokeWidth="13" fill="none" strokeDasharray="2 9" />
    <g transform="translate(36 -170)">
      <g className="a-sway" style={v({ '--t': '5s', '--d': `${d}s`, '--r1': '-3deg', '--r2': '3deg' })}>
        {[-150, -115, -80, -45, -10, 25, 60].map((a, i) => (
          <g key={i} transform={`rotate(${a - 90 + 90})`}>
            <path d="M0,0 Q36,-40 92,-18 Q40,-26 0,0Z" fill={i % 2 ? '#2f7d3a' : '#3d9a4a'} stroke="#1d5a2a" strokeWidth="2" />
            <path d="M0,0 Q40,-30 90,-18" stroke="#1d5a2a" strokeWidth="1.5" fill="none" />
          </g>
        ))}
        <circle cx="-4" cy="6" r="7" fill="#6b4a22" /><circle cx="8" cy="8" r="7" fill="#7a5628" />
      </g>
    </g>
  </g>
);

const Lamp = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse className="a-flicker" cx="0" cy="-70" rx="26" ry="30" fill="#ffd36b" opacity=".35" />
    <path d="M-16,0 H16 L10,-8 H-10Z" fill="#c9962b" stroke="#6b4a10" strokeWidth="1.5" />
    <rect x="-3" y="-34" width="6" height="26" fill="#d9a830" stroke="#6b4a10" strokeWidth="1.2" />
    <ellipse cx="0" cy="-22" rx="7" ry="4" fill="#e8b93a" stroke="#6b4a10" strokeWidth="1.2" />
    <path d="M-26,-40 Q0,-26 26,-40 L22,-46 H-22Z" fill="#e8b93a" stroke="#6b4a10" strokeWidth="1.5" />
    {[-20, -10, 0, 10, 20].map((xx) => (
      <g key={xx}>
        <rect x={xx - 2} y="-52" width="4" height="7" fill="#d9a830" />
        <path className="a-flicker" d={`M${xx},-53 q-4,-6 0,-13 q4,7 0,13z`} fill="#ff9d2e" stroke="#ffd36b" strokeWidth=".8" style={v({ '--t': `${0.9 + (xx % 7) * 0.1}s` })} />
      </g>
    ))}
    <path d="M0,-52 v-10" stroke="#d9a830" strokeWidth="3" />
  </g>
);

const Elephant = () => (
  <g transform="translate(590 458)">
    <g fill="#8c8a94" stroke="#2a1744" strokeWidth="2.5">
      <rect x="-60" y="0" width="22" height="42" rx="9" /><rect x="-30" y="2" width="22" height="40" rx="9" />
      <rect x="18" y="2" width="22" height="40" rx="9" /><rect x="46" y="0" width="22" height="42" rx="9" />
    </g>
    <path d="M70,-30 q16,6 12,40" stroke="#8c8a94" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M-76,-4 Q-84,-62 -30,-68 L40,-68 Q86,-62 80,0 Q70,16 -76,12Z" fill="#9a98a4" stroke="#2a1744" strokeWidth="2.5" />
    <path d="M-62,-48 H64 Q72,-4 64,18 H-62 Q-70,-4 -62,-48Z" fill="#c0222f" stroke="#2a1744" strokeWidth="2.5" />
    <path d="M-62,-48 H64" stroke="#f4c430" strokeWidth="6" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-58 + i * 9},18 q4.5,12 9,0`} fill="#f4c430" stroke="#2a1744" strokeWidth="1.5" />)}
    {[-34, 0, 34].map((xx) => <circle key={xx} cx={xx} cy="-16" r="9" fill="#f4c430" stroke="#2a1744" strokeWidth="2" />)}
    {[-34, 0, 34].map((xx) => <circle key={xx} cx={xx} cy="-16" r="3.5" fill="#d9541e" />)}
    <rect x="-24" y="-80" width="52" height="18" rx="9" fill="#f4c430" stroke="#2a1744" strokeWidth="2.5" />
    {/* head */}
    <g transform="translate(-92 -30)">
      <ellipse cx="0" cy="0" rx="34" ry="38" fill="#9a98a4" stroke="#2a1744" strokeWidth="2.5" />
      <ellipse className="a-sway" style={v({ '--t': '3s', '--r1': '-5deg', '--r2': '6deg' })} cx="22" cy="-6" rx="20" ry="30" fill="#8c8a94" stroke="#2a1744" strokeWidth="2.5" />
      <path d="M-30,10 Q-62,30 -52,76 q4,12 14,6 q-8,-26 14,-46" fill="#9a98a4" stroke="#2a1744" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-38,36 Q-60,46 -64,34" stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M-30,-30 Q0,-44 22,-24 Q0,-6 -30,-16Z" fill="#f4c430" stroke="#2a1744" strokeWidth="2.5" />
      <circle cx="-8" cy="-26" r="4" fill="#c0222f" stroke="#2a1744" strokeWidth="1.5" />
      <circle cx="-14" cy="-6" r="3.6" fill="#2a1744" /><circle cx="-13" cy="-7" r="1.2" fill="#fff" />
      <path d="M-28,38 q4,10 10,0" fill="none" />
    </g>
  </g>
);

const Boat = () => (
  <g className="a-fly" style={v({ '--t': '22s', '--dx': '70px', '--dy': '0px' })}>
    <g className="a-bob" style={v({ '--t': '3s' })}>
      <g transform="translate(250 440)">
        <path d="M-150,-6 Q-138,16 -100,16 L100,16 Q150,14 176,-40 Q146,-6 120,-8 L-120,-8 Q-142,-10 -150,-6Z" fill="#231815" stroke="#2a1744" strokeWidth="2.5" />
        <path d="M-120,6 Q0,12 120,6" stroke="#c0222f" strokeWidth="4" fill="none" />
        <path d="M-120,10 Q0,16 120,10" stroke="#f4c430" strokeWidth="3" fill="none" />
        <path d="M176,-40 q8,-10 2,-22 q-8,8 -4,22" fill="#f4c430" stroke="#2a1744" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`translate(${-100 + i * 18} -8)`}>
            <rect x="-4" y="-10" width="8" height="12" rx="2" fill={i % 2 ? '#f4c430' : '#fff'} stroke="#2a1744" strokeWidth="1.2" />
            <circle cx="0" cy="-16" r="4.5" fill="#8a5a2b" stroke="#2a1744" strokeWidth="1.2" />
            <path d="M0,-6 L10,10" stroke="#8a5a2b" strokeWidth="2.2" />
          </g>
        ))}
        {[-30, 0, 30].map((xx) => (
          <g key={xx}><path d={`M${xx},-10 V-48`} stroke="#6b4a10" strokeWidth="2.5" /><path d={`M${xx - 18},-46 Q${xx},-66 ${xx + 18},-46Z`} fill="#c0222f" stroke="#f4c430" strokeWidth="2.5" /></g>
        ))}
      </g>
    </g>
  </g>
);

export function SouthScene({ className = '' }: { className?: string }) {
  const r = rnd(21);
  return (
    <SceneFrame className={className}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" role="img" aria-label="Concept illustration of the Tropical Wonderland: Kathakali face, temple, snake boat, coconut palms, elephant, brass lamps and a Pookalam">
        <defs>
          <linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb83d" /><stop offset=".55" stopColor="#ffe0a0" /><stop offset="1" stopColor="#fff2d1" /></linearGradient>
          <linearGradient id="sWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3cb7a8" /><stop offset="1" stopColor="#177a80" /></linearGradient>
          <radialGradient id="sSun"><stop offset="0" stopColor="#fff6c8" /><stop offset="1" stopColor="#ffb83d" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#sSky)" />
        <circle className="a-pulse" cx="140" cy="110" r="120" fill="url(#sSun)" style={v({ '--t': '5s' })} />
        <circle cx="140" cy="110" r="44" fill="#ff8a2e" stroke="#c9500e" strokeWidth="3" />
        <Cloud y={70} s={1.2} fill="#fff7e0" o={0.9} t={100} d={-30} />
        <Cloud y={160} s={0.8} fill="#fff7e0" o={0.8} t={130} d={-90} />

        <g className="px1">
          <path d="M-10,360 Q120,300 260,340 T520,330 T820,350 V420 H-10Z" fill="#8fc46a" />
          <path d="M-10,380 Q160,340 320,370 T640,360 T820,380 V440 H-10Z" fill="#6aa84f" />
        </g>

        {/* Kathakali giant face */}
        <g className="px2">
          <g transform="translate(655 150)">
            <g className="a-spin" style={v({ '--t': '90s' })}>
              <circle cx="0" cy="8" r="92" fill="none" stroke="#fff" strokeWidth="9" strokeDasharray="2 12" strokeLinecap="round" />
            </g>
            <path d="M-46,-48 Q-60,-120 0,-132 Q60,-120 46,-48Z" fill="#c0222f" stroke="#2a1744" strokeWidth="3" />
            <path d="M-34,-60 Q-40,-108 0,-118 Q40,-108 34,-60" fill="none" stroke="#f4c430" strokeWidth="4" />
            {[-26, -9, 9, 26].map((xx, i) => <circle key={i} cx={xx} cy={-84 - (i % 2) * 8} r="6" fill="#f4c430" stroke="#2a1744" strokeWidth="1.5" />)}
            <circle cx="0" cy="-130" r="7" fill="#f4c430" stroke="#2a1744" strokeWidth="2" />
            <ellipse cx="0" cy="8" rx="64" ry="78" fill="#fff" stroke="#2a1744" strokeWidth="3" />
            <ellipse cx="0" cy="8" rx="52" ry="66" fill="#4aa35a" stroke="#2a1744" strokeWidth="3" />
            <path d="M-46,-4 Q-28,-30 -6,-8" stroke="#2a1744" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M46,-4 Q28,-30 6,-8" stroke="#2a1744" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M-42,2 Q-26,-14 -8,2 Q-26,14 -42,2Z" fill="#fff" stroke="#2a1744" strokeWidth="2.5" />
            <path d="M42,2 Q26,-14 8,2 Q26,14 42,2Z" fill="#fff" stroke="#2a1744" strokeWidth="2.5" />
            <circle cx="-25" cy="2" r="6.5" fill="#c0222f" /><circle cx="25" cy="2" r="6.5" fill="#c0222f" />
            <circle cx="-25" cy="2" r="2.6" fill="#2a1744" /><circle cx="25" cy="2" r="2.6" fill="#2a1744" />
            <path d="M0,4 L-8,32 H8Z" fill="#c0222f" opacity=".85" />
            <path d="M-22,44 Q0,58 22,44 Q0,66 -22,44Z" fill="#c0222f" stroke="#2a1744" strokeWidth="2.5" />
            <circle cx="0" cy="-30" r="4" fill="#fff" stroke="#2a1744" strokeWidth="1.5" />
            <circle cx="-66" cy="14" r="8" fill="#f4c430" stroke="#2a1744" strokeWidth="2" /><circle cx="66" cy="14" r="8" fill="#f4c430" stroke="#2a1744" strokeWidth="2" />
          </g>
        </g>

        {/* temple gopuram */}
        <g className="px2">
          <g transform="translate(255 380)">
            <rect x="-90" y="-40" width="180" height="48" fill="#f1a63a" stroke="#2a1744" strokeWidth="3" />
            <path d="M-26,8 V-30 Q0,-52 26,-30 V8Z" fill="#4e2308" stroke="#2a1744" strokeWidth="3" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const w = 160 - i * 20;
              const y = -40 - (i + 1) * 24;
              return (
                <g key={i}>
                  <rect x={-w / 2} y={y} width={w} height="24" fill={i % 2 ? '#d9541e' : '#e8a317'} stroke="#2a1744" strokeWidth="2.5" />
                  <rect x={-w / 2 - 4} y={y + 18} width={w + 8} height="6" fill="#fff2d1" stroke="#2a1744" strokeWidth="2" />
                  {Array.from({ length: Math.max(2, Math.floor(w / 22)) }, (_, k) => {
                    const cnt = Math.max(2, Math.floor(w / 22));
                    return <path key={k} d={`M${-w / 2 + 10 + k * ((w - 20) / Math.max(1, cnt - 1))},${y + 17} v-9 q4,-6 8,0 v9z`} fill="#4e2308" />;
                  })}
                </g>
              );
            })}
            <path d="M-12,-208 Q0,-236 12,-208Z" fill="#f4c430" stroke="#2a1744" strokeWidth="2.5" />
            {[-12, 0, 12].map((xx) => <circle key={xx} cx={xx} cy={-216} r="4" fill="#f4c430" stroke="#2a1744" strokeWidth="1.5" />)}
          </g>
        </g>
        <Lamp x={200} y={392} s={0.85} />
        <Lamp x={312} y={392} s={0.85} />

        {/* water + boat */}
        <path d="M-10,414 Q120,404 300,410 T520,418 L470,510 H-10Z" fill="url(#sWater)" />
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} className="a-ripple" x={10 + ((i * 71) % 400)} y={422 + ((i * 17) % 70)} width={30 + (i % 3) * 18} height="2.6" rx="1.3" fill="#fff" style={v({ '--d': `${-i * 0.6}s`, '--t': `${4 + (i % 4)}s` })} />
        ))}
        <Boat />

        {/* land, pookalam, elephant */}
        <path d="M440,500 Q470,428 600,426 Q720,420 820,408 V500Z" fill="#b8c96a" />
        <path d="M430,500 Q470,456 600,452 Q720,448 820,436 V500Z" fill="#d9b86a" />
        <g transform="translate(530 484)">
          {['#c0222f', '#f4c430', '#fff', '#ff6a3d', '#e8a317', '#4f8f3a', '#c0222f'].map((c, i) => (
            <ellipse key={i} cx="0" cy="0" rx={84 - i * 11} ry={15 - i * 1.8} fill="none" stroke={c} strokeWidth={9 - i * 0.6} strokeDasharray="3.4 5.2" strokeLinecap="round" />
          ))}
          <ellipse cx="0" cy="0" rx="8" ry="2.6" fill="#f4c430" stroke="#2a1744" strokeWidth="1.5" />
        </g>
        <Elephant />

        {/* coconut palms, banana leaves */}
        <g className="px3">
          <Coconut x={36} y={500} s={1} d={-1} />
          <Coconut x={110} y={500} s={0.78} lean={-1} d={-2.5} />
          <g transform="translate(790 520)">
            {[-70, -40, -12, 18].map((a, i) => (
              <g key={i} className="a-sway-b" style={v({ '--t': `${4 + i}s`, '--d': `${-i}s`, '--r1': '-3deg', '--r2': '3deg' })}>
                <g transform={`rotate(${a})`}>
                  <path d="M0,0 Q-30,-90 -4,-190 Q36,-100 0,0Z" fill={i % 2 ? '#3d9a4a' : '#56b052'} stroke="#1d5a2a" strokeWidth="2.5" />
                  <path d="M0,0 Q-8,-100 -4,-190" stroke="#1d5a2a" strokeWidth="2" fill="none" />
                  {[-150, -120, -90, -60, -30].map((yy) => <path key={yy} d={`M-6,${yy} l-14,-6 M-6,${yy} l12,-8`} stroke="#1d5a2a" strokeWidth="1.2" />)}
                </g>
              </g>
            ))}
          </g>
        </g>
        {/* petals */}
        {Array.from({ length: 16 }, (_, i) => (
          <ellipse key={i} className="a-petal" cx={380 + r() * 420} cy={40 + r() * 80} rx="5" ry="2.8" fill={['#f4c430', '#ff6a3d', '#d81b78', '#fff'][i % 4]} style={v({ '--t': `${9 + r() * 7}s`, '--d': `${-r() * 14}s` })} />
        ))}
      </svg>
    </SceneFrame>
  );
}
