import { Bird, Bunting, Cloud, Kite, SceneFrame, v, rnd } from './shared';

const House = ({ x, y, s = 1, wall, roof, trim }: { x: number; y: number; s?: number; wall: string; roof: string; trim: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-46" y="-52" width="92" height="52" fill={wall} stroke="#2a1744" strokeWidth="3" />
    <path d="M-58,-50 L-36,-86 H36 L58,-50Z" fill={roof} stroke="#2a1744" strokeWidth="3" strokeLinejoin="round" />
    {[-30, -12, 6, 24].map((xx) => <path key={xx} d={`M${xx},-52 L${xx * 0.8},-84`} stroke="#2a1744" strokeWidth="1.4" opacity=".5" />)}
    <path d="M-12,0 V-30 Q0,-42 12,-30 V0Z" fill="#4e2308" stroke="#2a1744" strokeWidth="2.5" />
    {[-30, 30].map((xx) => (
      <g key={xx}><rect x={xx - 8} y="-40" width="16" height="18" fill="#ffd36b" stroke="#2a1744" strokeWidth="2.2" /><path d={`M${xx},-40 V-22 M${xx - 8},-31 H${xx + 8}`} stroke="#2a1744" strokeWidth="1.4" /></g>
    ))}
    <path d="M-46,-8 H46" stroke={trim} strokeWidth="5" strokeDasharray="6 4" />
  </g>
);

const Lantern = ({ x, y, len, c, d }: { x: number; y: number; len: number; c: string; d: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="a-sway" style={v({ '--t': '3.6s', '--d': `${d}s`, '--r1': '-5deg', '--r2': '5deg' })}>
      <path d={`M0,0 V${len}`} stroke="#2a1744" strokeWidth="1.6" />
      <circle className="a-flicker" cx="0" cy={len + 20} r="26" fill="#ffd36b" opacity=".4" style={v({ '--t': '2s', '--d': `${d}s` })} />
      <rect x="-6" y={len} width="12" height="5" fill="#f4c430" stroke="#2a1744" strokeWidth="1.6" />
      <ellipse cx="0" cy={len + 20} rx="15" ry="17" fill={c} stroke="#2a1744" strokeWidth="2.4" />
      <path d={`M0,${len + 3} Q-8,${len + 20} 0,${len + 37} M0,${len + 3} Q8,${len + 20} 0,${len + 37}`} stroke="#2a1744" strokeWidth="1.2" fill="none" opacity=".6" />
      <rect x="-6" y={len + 36} width="12" height="5" fill="#f4c430" stroke="#2a1744" strokeWidth="1.6" />
      <path d={`M-3,${len + 41} v10 M0,${len + 41} v13 M3,${len + 41} v10`} stroke="#f4c430" strokeWidth="1.8" />
    </g>
  </g>
);

export const Warli = ({ x = 0, y = 0, s = 1, c = '#fff' }: { x?: number; y?: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeWidth="2.6" strokeLinecap="round" fill={c}>
    <circle cx="0" cy="-26" r="4.5" />
    <path d="M-9,-20 L0,-6 L9,-20Z M-9,6 L0,-6 L9,6Z" />
    <path d="M-3,6 L-7,22 M3,6 L7,22 M-8,-17 L-18,-26 M8,-17 L18,-26" fill="none" />
  </g>
);

export function ArrivalScene({ open = false, className = '' }: { open?: boolean; className?: string }) {
  const r = rnd(5);
  const door = (side: -1 | 1) => (
    <g style={{ transformBox: 'fill-box', transformOrigin: side === -1 ? '0% 50%' : '100% 50%', transform: open ? 'scaleX(0.06)' : 'scaleX(1)', transition: 'transform 1.4s cubic-bezier(.6,0,.2,1)' }}>
      <path d={side === -1 ? 'M-80,0 V-150 H0 V0Z' : 'M0,0 V-150 H80 V0Z'} fill="#6b2a0e" stroke="#2a1744" strokeWidth="3" />
      {[-130, -95, -60, -25].map((yy) => Array.from({ length: 3 }, (_, i) => <circle key={`${yy}${i}`} cx={side * (14 + i * 22)} cy={yy} r="3.4" fill="#f4c430" stroke="#2a1744" strokeWidth="1" />))}
      <path d={`M${side * 40},0 V-150`} stroke="#2a1744" strokeWidth="2" opacity=".5" />
      <path d={`M${side * 5},-70 h${side * 70}`} stroke="#f4c430" strokeWidth="5" />
    </g>
  );
  return (
    <SceneFrame className={className}>
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" className="block h-full w-full" role="img" aria-label="Illustrated arrival scene: a grand Indian gateway with flags, kites, lanterns and village houses at sunrise">
        <defs>
          <linearGradient id="aSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b1a5a" /><stop offset=".3" stopColor="#8a2a8c" /><stop offset=".55" stopColor="#e8457a" /><stop offset=".78" stopColor="#ff9a3d" /><stop offset="1" stopColor="#ffe3a0" />
          </linearGradient>
          <radialGradient id="aSun"><stop offset="0" stopColor="#fff6cf" /><stop offset=".5" stopColor="#ffc247" stopOpacity=".9" /><stop offset="1" stopColor="#ff9a3d" stopOpacity="0" /></radialGradient>
          <radialGradient id="aGlow" cx="50%" cy="60%"><stop offset="0" stopColor="#fffbe0" /><stop offset=".6" stopColor="#ffd36b" /><stop offset="1" stopColor="#ff8a3d" /></radialGradient>
          <linearGradient id="aStone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e88a6a" /><stop offset=".5" stopColor="#f2a284" /><stop offset="1" stopColor="#d8735a" /></linearGradient>
        </defs>
        <rect width="1200" height="700" fill="url(#aSky)" />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} className="a-twinkle" cx={r() * 1200} cy={r() * 220} r={0.8 + r() * 1.4} fill="#fff" style={v({ '--d': `${r() * 3}s` })} />)}
        <g transform="translate(600 430)">
          <circle className="a-pulse" r="330" fill="url(#aSun)" style={v({ '--t': '6s' })} />
          <g className="a-spin" style={v({ '--t': '160s' })}>
            {Array.from({ length: 24 }, (_, i) => <polygon key={i} points="-10,-250 10,-250 0,-420" fill="#fff3c0" opacity=".16" transform={`rotate(${i * 15})`} />)}
          </g>
          <circle r="120" fill="#ffd36b" />
        </g>
        <g transform="scale(1.5)">
          <Cloud y={60} s={1.2} fill="#ffd9e6" o={0.55} t={110} d={-10} />
          <Cloud y={120} s={0.9} fill="#fff" o={0.5} t={140} d={-80} />
          <Cloud y={190} s={1.4} fill="#ffe3b0" o={0.7} t={90} d={-50} />
          <Cloud y={250} s={1} fill="#fff" o={0.55} t={125} d={-30} />
        </g>
        {[0, 1, 2, 3, 4].map((i) => <Bird key={i} x={160 + i * 60} y={140 + (i % 2) * 24} s={0.9 + (i % 3) * 0.25} t={20 + i * 3} d={-i * 2.5} />)}

        {/* hills */}
        <g className="px1">
          <path d="M-20,470 Q120,360 280,440 T560,430 T860,440 T1220,400 V560 H-20Z" fill="#6c3a8c" />
          <path d="M-20,500 Q200,430 380,480 T760,470 T1220,470 V600 H-20Z" fill="#3f8a5a" />
        </g>
        <g className="px2">
          {[[110, 520, 1.1, '#f6d58a', '#c8553d', '#d81b78'], [260, 540, 0.9, '#f08a6a', '#8a3a24', '#f4c430'], [1010, 525, 1.1, '#f4b8c8', '#c8553d', '#0f8a8a'], [900, 545, 0.85, '#f6d58a', '#8a3a24', '#6a2c91'], [1120, 560, 1.0, '#9ad0a0', '#c8553d', '#f4c430']].map(([x, y, s, w, ro, tr], i) => (
            <House key={i} x={x as number} y={y as number} s={s as number} wall={w as string} roof={ro as string} trim={tr as string} />
          ))}
          {/* palms */}
          {[40, 1170, 350, 840].map((x, i) => (
            <g key={x} transform={`translate(${x} 560) scale(${i > 1 ? 0.7 : 1})`}>
              <path d="M0,0 Q8,-70 24,-130" stroke="#6b4a22" strokeWidth="9" fill="none" strokeLinecap="round" />
              <g transform="translate(24 -130)">
                <g className="a-sway" style={v({ '--t': '5s', '--d': `${-i}s`, '--r1': '-3deg', '--r2': '3deg' })}>
                  {[-150, -110, -70, -30, 10, 50].map((a) => <path key={a} d="M0,0 Q30,-30 76,-10 Q34,-18 0,0Z" fill="#2f7d3a" stroke="#1d5a2a" strokeWidth="2" transform={`rotate(${a})`} />)}
                </g>
              </g>
            </g>
          ))}
        </g>

        {/* ground + road */}
        <path d="M-20,590 Q300,560 600,580 T1220,580 V700 H-20Z" fill="#e8b45a" />
        <path d="M520,590 H680 L900,700 H300Z" fill="#f6dca0" stroke="#2a1744" strokeWidth="3" />
        <path d="M520,590 L300,700 M680,590 L900,700" stroke="#ff8a3d" strokeWidth="7" strokeDasharray="1 11" strokeLinecap="round" />
        <path d="M545,590 L420,700 M655,590 L780,700" stroke="#d81b78" strokeWidth="5" strokeDasharray="1 14" strokeLinecap="round" />

        {/* gate */}
        <g className="px2" transform="translate(600 592) scale(1.38)">
          <path d="M-80,0 V-170 Q0,-250 80,-170 V0Z" fill="url(#aGlow)" />
          <g className="a-pulse" style={v({ '--t': '3s' })}><path d="M-80,0 V-170 Q0,-250 80,-170 V0Z" fill="#fff" opacity=".25" /></g>
          <path d="M-30,0 V-60 M30,0 V-60" stroke="#e8b45a" strokeWidth="1" opacity="0" />
          {door(-1)}
          {door(1)}
          {/* pillars */}
          {[-1, 1].map((side) => (
            <g key={side}>
              <rect x={side === -1 ? -170 : 80} y="-250" width="90" height="250" fill="url(#aStone)" stroke="#2a1744" strokeWidth="3.5" />
              <rect x={side === -1 ? -178 : 78} y="-14" width="100" height="14" fill="#c8553d" stroke="#2a1744" strokeWidth="3" />
              {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={side === -1 ? -158 : 92} y={-228 + i * 44} width="66" height="30" rx="4" fill="#fff2d1" stroke="#2a1744" strokeWidth="2.2" />)}
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i} transform={`translate(${side === -1 ? -125 : 125} ${-213 + i * 44})`}>
                  <path d="M-8,0 Q0,-12 8,0 Q0,12 -8,0Z" fill={['#d81b78', '#0f8a8a', '#f4c430', '#6a2c91', '#d81b78'][i]} stroke="#2a1744" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="2.4" fill="#fff" />
                </g>
              ))}
              <path d={`M${side === -1 ? -140 : 100},-250 q10,-30 20,0 M${side === -1 ? -120 : 120},-250 q10,-30 20,0`} fill="none" />
              <g transform={`translate(${side === -1 ? -125 : 125} -270)`}>
                <rect x="-26" y="0" width="52" height="24" fill="#e88a6a" stroke="#2a1744" strokeWidth="3" />
                <path d="M-30,0 Q0,-50 30,0Z" fill="#fff2d1" stroke="#2a1744" strokeWidth="3" />
                <path d="M0,-40 v-12" stroke="#2a1744" strokeWidth="3" /><circle cx="0" cy="-54" r="4" fill="#f4c430" stroke="#2a1744" strokeWidth="2" />
              </g>
            </g>
          ))}
          <path d="M-90,-170 Q0,-256 90,-170 L90,-250 H-90Z" fill="url(#aStone)" stroke="#2a1744" strokeWidth="3.5" />
          <path d="M-72,-182 Q0,-246 72,-182" fill="none" stroke="#2a1744" strokeWidth="3" />
          <path d="M-60,-182 Q0,-234 60,-182" fill="none" stroke="#f4c430" strokeWidth="4" strokeDasharray="2 7" strokeLinecap="round" />
          <rect x="-180" y="-300" width="360" height="52" fill="url(#aStone)" stroke="#2a1744" strokeWidth="3.5" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-168 + i * 30},-248 V-282 q10,-12 20,0 V-248Z`} fill="#fff2d1" stroke="#2a1744" strokeWidth="2" />)}
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-186 + i * 30},-300 l15,-16 l15,16Z`} fill="#fff2d1" stroke="#2a1744" strokeWidth="2.2" strokeLinejoin="round" />)}
          <g transform="translate(0 -300)">
            <rect x="-56" y="-44" width="112" height="44" fill="url(#aStone)" stroke="#2a1744" strokeWidth="3.5" />
            <path d="M-26,0 V-30 Q0,-52 26,-30 V0Z" fill="#ffd36b" stroke="#2a1744" strokeWidth="2.5" />
            <path d="M-60,-44 Q0,-130 60,-44Z" fill="#d81b78" stroke="#2a1744" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M-44,-48 Q0,-110 44,-48" fill="none" stroke="#f4c430" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
            <path d="M0,-118 v-24" stroke="#2a1744" strokeWidth="3.5" /><circle cx="0" cy="-146" r="6" fill="#f4c430" stroke="#2a1744" strokeWidth="2.5" />
            {[-34, 34].map((xx) => <path key={xx} d={`M${xx - 10},-44 Q${xx},-76 ${xx + 10},-44Z`} fill="#0f8a8a" stroke="#2a1744" strokeWidth="2.5" />)}
          </g>
        </g>

        {/* bunting & lanterns */}
        <g className="px3">
          <Bunting x1={-10} y1={150} x2={436} y2={365} sag={50} n={16} colors={['#f4c430', '#d81b78', '#0f8a8a', '#ff6a3d', '#6a2c91']} size={16} />
          <Bunting x1={1210} y1={150} x2={764} y2={365} sag={50} n={16} colors={['#d81b78', '#f4c430', '#6a2c91', '#0f8a8a', '#ff6a3d']} size={16} />
          <Bunting x1={-10} y1={60} x2={1210} y2={60} sag={30} n={34} colors={['#f4c430', '#d81b78', '#0f8a8a', '#ff6a3d', '#6a2c91', '#fff']} size={15} />
          {[[170, 130, 70, '#d81b78'], [300, 168, 56, '#f4c430'], [930, 168, 56, '#ff6a3d'], [1050, 130, 70, '#0f8a8a'], [60, 120, 40, '#ff6a3d'], [1140, 120, 40, '#f4c430']].map(([x, y, l, c], i) => (
            <Lantern key={i} x={x as number} y={y as number} len={l as number} c={c as string} d={-i * 0.7} />
          ))}
        </g>
        <Kite x={190} y={250} s={1.5} c1="#f4c430" c2="#d81b78" rot={-10} t={11} />
        <Kite x={1000} y={230} s={1.7} c1="#d81b78" c2="#fff" rot={12} t={13} d={-4} dx={-50} />
        <Kite x={420} y={190} s={1.1} c1="#0f8a8a" c2="#f4c430" rot={6} t={9} d={-2} dx={30} />
        <Kite x={800} y={150} s={1.2} c1="#6a2c91" c2="#ff6a3d" rot={-8} t={12} d={-6} dx={-40} />
        <Kite x={110} y={400} s={1} c1="#ff6a3d" c2="#fff" rot={10} t={10} d={-3} dy={-40} />

        {/* foreground wall with Warli folk dance + marigolds */}
        <g className="px3">
          <path d="M-20,660 Q300,640 600,656 T1220,650 V720 H-20Z" fill="#b8472a" />
          <path d="M-20,660 Q300,640 600,656 T1220,650" fill="none" stroke="#f4c430" strokeWidth="5" strokeDasharray="10 8" />
          {Array.from({ length: 22 }, (_, i) => <Warli key={i} x={30 + i * 56} y={688 + Math.sin(i) * 3} s={0.55} />)}
          <path d="M20,692 Q600,676 1180,692" stroke="#fff" strokeWidth="2.4" fill="none" opacity=".5" />
          {Array.from({ length: 14 }, (_, i) => (
            <g key={i} transform={`translate(${60 + i * 88} ${628 + (i % 3) * 3})`}>
              <circle r="9" fill={i % 2 ? '#ff9a1e' : '#f4c430'} stroke="#2a1744" strokeWidth="1.8" />
              <circle r="4" fill="#e8741e" />
            </g>
          ))}
        </g>
      </svg>
    </SceneFrame>
  );
}
