import { Butterfly, SceneFrame, v, rnd } from './shared';

const Bamboo = ({ x, h = 520, w = 22 }: { x: number; h?: number; w?: number }) => (
  <g>
    <rect x={x - w / 2} y="-10" width={w} height={h} fill="#a8c43c" stroke="#3d5a12" strokeWidth="3" />
    <rect x={x - w / 2 + 4} y="-10" width="4" height={h} fill="#d4e47a" opacity=".7" />
    {Array.from({ length: Math.floor(h / 62) }, (_, i) => (
      <g key={i}>
        <rect x={x - w / 2 - 3} y={50 + i * 62} width={w + 6} height="8" rx="3" fill="#7d9a22" stroke="#3d5a12" strokeWidth="2.5" />
      </g>
    ))}
  </g>
);

const Leaf = ({ x, y, rot, s = 1, c = '#1faa6a', d = 0 }: { x: number; y: number; rot: number; s?: number; c?: string; d?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <g className="a-sway-b" style={v({ '--t': '5s', '--d': `${d}s`, '--r1': '-3deg', '--r2': '3deg' })}>
      <path d="M0,0 C-60,-40 -70,-150 0,-230 C70,-150 60,-40 0,0Z" fill={c} stroke="#06301f" strokeWidth="3" />
      <path d="M0,0 V-225" stroke="#06301f" strokeWidth="3" />
      {[-40, -80, -120, -160, -195].map((yy) => <path key={yy} d={`M0,${yy} l-34,-22 M0,${yy} l34,-22`} stroke="#06301f" strokeWidth="2" opacity=".7" />)}
    </g>
  </g>
);

const Fish = ({ x, y, c, d }: { x: number; y: number; c: string; d: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="a-sway" style={v({ '--t': '3.4s', '--d': `${d}s`, '--r1': '-6deg', '--r2': '6deg' })}>
      <path d="M0,0 V26" stroke="#2a1744" strokeWidth="1.8" />
      <g transform="translate(0 28) rotate(90)">
        <path d="M-22,0 Q0,-14 22,0 Q0,14 -22,0Z" fill={c} stroke="#2a1744" strokeWidth="2.4" />
        <path d="M22,0 L36,-12 V12Z" fill={c} stroke="#2a1744" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="-12" cy="-2" r="2.6" fill="#2a1744" />
        <path d="M-4,-8 Q0,0 -4,8 M4,-7 Q8,0 4,7" stroke="#fff" strokeWidth="1.6" fill="none" />
      </g>
    </g>
  </g>
);

const Mask = ({ x, y, d, c1 }: { x: number; y: number; d: number; c1: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="a-sway" style={v({ '--t': '4s', '--d': `${d}s`, '--r1': '-4deg', '--r2': '4deg' })}>
      <path d="M0,0 V18" stroke="#2a1744" strokeWidth="2" />
      <path d="M-24,40 Q-30,6 0,4 Q30,6 24,40Z" fill={c1} stroke="#2a1744" strokeWidth="2.5" />
      <path d="M-12,20 Q0,-6 12,20" fill="#f4c430" stroke="#2a1744" strokeWidth="2" />
      <circle cx="0" cy="12" r="4" fill="#c0222f" stroke="#2a1744" strokeWidth="1.4" />
      <ellipse cx="0" cy="58" rx="22" ry="26" fill="#fbf5e0" stroke="#2a1744" strokeWidth="2.5" />
      <path d="M-16,52 Q-9,46 -3,52 M3,52 Q9,46 16,52" stroke="#2a1744" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="-9" cy="57" rx="5" ry="3" fill="#fff" stroke="#2a1744" strokeWidth="1.5" /><ellipse cx="9" cy="57" rx="5" ry="3" fill="#fff" stroke="#2a1744" strokeWidth="1.5" />
      <circle cx="-9" cy="57" r="1.6" fill="#2a1744" /><circle cx="9" cy="57" r="1.6" fill="#2a1744" />
      <path d="M0,58 v10" stroke="#c0222f" strokeWidth="2.5" />
      <path d="M-9,72 Q0,78 9,72 Q0,82 -9,72Z" fill="#c0222f" />
      <circle cx="-14" cy="64" r="3" fill="#0f8a5f" /><circle cx="14" cy="64" r="3" fill="#0f8a5f" />
    </g>
  </g>
);

export function EastScene({ className = '' }: { className?: string }) {
  const r = rnd(33);
  const hill = (id: string, d: string, fill: string, topPath: string, rows: string) => (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={fill} />
      <g clipPath={`url(#${id})`} fill="none" stroke={rows} strokeWidth="3" strokeOpacity=".55" strokeDasharray="6 5">
        {Array.from({ length: 12 }, (_, k) => <path key={k} d={topPath} transform={`translate(0 ${k * 15})`} />)}
      </g>
    </g>
  );
  return (
    <SceneFrame className={className}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" role="img" aria-label="Concept illustration of the Green Wonderland: bamboo gate, waterfall, tea gardens, rhinoceros, tiger, Chhau masks and hanging fish">
        <defs>
          <linearGradient id="eSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8e0c4" /><stop offset=".6" stopColor="#e8f6d6" /><stop offset="1" stopColor="#fbf5e0" /></linearGradient>
          <linearGradient id="eFall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#bfe8f0" /></linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#eSky)" />
        <circle cx="610" cy="120" r="46" fill="#f4c430" opacity=".85" /><circle className="a-pulse" cx="610" cy="120" r="70" fill="#f4c430" opacity=".25" />
        <g className="px1">
          <path d="M-20,300 Q80,200 180,260 T360,240 T560,250 T830,230 V400 H-20Z" fill="#7cc4a0" />
          <path d="M-20,320 Q120,250 260,300 T520,290 T830,290 V420 H-20Z" fill="#4fae85" />
        </g>
        {/* waterfall cliff */}
        <g className="px2">
          <path d="M90,360 L110,120 Q160,96 230,116 L260,360Z" fill="#4a5a52" stroke="#06301f" strokeWidth="3" />
          <path d="M110,120 Q160,96 230,116 L222,150 Q160,130 116,154Z" fill="#2f9a5f" />
          <rect x="148" y="132" width="52" height="236" fill="url(#eFall)" />
          {[158, 170, 182, 194].map((xx, i) => (
            <path key={xx} className="a-flow" d={`M${xx},136 V366`} stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".9" style={v({ '--t': `${0.7 + i * 0.12}s` })} />
          ))}
          <ellipse cx="176" cy="372" rx="90" ry="16" fill="#8fd6e0" stroke="#06301f" strokeWidth="2.5" />
          {[0, 1, 2].map((i) => <ellipse key={i} className="a-pulse" cx={150 + i * 28} cy="368" rx="22" ry="6" fill="#fff" opacity=".7" style={v({ '--d': `${-i}s`, '--t': '2s' })} />)}
        </g>
        {/* tea terraces */}
        <g className="px2">
          {hill('te1', 'M250,360 Q380,250 520,300 T830,270 V420 H250Z', '#2fa468', 'M250,330 Q380,230 520,282 T830,252', '#c9f2a0')}
          {hill('te2', 'M-20,420 Q150,350 330,390 T640,370 T830,390 V500 H-20Z', '#1f8a52', 'M-20,396 Q150,330 330,370 T640,350 T830,370', '#a4e67a')}
        </g>
        {/* bamboo hut on stilts */}
        <g className="px2" transform="translate(690 330)">
          {[-26, -9, 9, 26].map((xx) => <rect key={xx} x={xx - 3} y="10" width="6" height="40" fill="#a8c43c" stroke="#3d5a12" strokeWidth="2" />)}
          <rect x="-36" y="-26" width="72" height="38" fill="#e8d28a" stroke="#3d5a12" strokeWidth="3" />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-32 + i * 9},-26 V12`} stroke="#b89a3c" strokeWidth="1.5" />)}
          <polygon points="-52,-24 0,-70 52,-24" fill="#b88a3a" stroke="#3d5a12" strokeWidth="3" strokeLinejoin="round" />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-40 + i * 16},-30 L${-16 + i * 6},-56`} stroke="#8a6420" strokeWidth="1.6" />)}
          <path d="M-8,12 V-10 Q0,-20 8,-10 V12Z" fill="#4e2308" />
          <path d="M-14,12 L-20,50 M14,12 L20,50" stroke="#a8c43c" strokeWidth="3" />
          <rect x="-24" y="-16" width="12" height="12" fill="#c0222f" stroke="#3d5a12" strokeWidth="2" />
        </g>

        {/* rhino */}
        <g className="px3" transform="translate(640 462) scale(.95)">
          <g fill="#8d8a86" stroke="#2a1744" strokeWidth="2.5">
            <rect x="-60" y="-8" width="22" height="34" rx="8" /><rect x="-28" y="-6" width="22" height="32" rx="8" />
            <rect x="20" y="-6" width="22" height="32" rx="8" /><rect x="48" y="-8" width="22" height="34" rx="8" />
          </g>
          <path d="M-84,-8 Q-86,-62 -30,-66 Q30,-70 70,-52 Q92,-30 86,-4 Q60,10 0,10 Q-60,12 -84,-8Z" fill="#9c9994" stroke="#2a1744" strokeWidth="2.5" />
          <path d="M-30,-60 Q-20,-20 -26,6 M40,-62 Q50,-26 44,2" stroke="#2a1744" strokeWidth="2.5" fill="none" />
          <path d="M-50,-34 q16,10 30,0 M30,-30 q16,10 30,0" stroke="#6a6762" strokeWidth="2" fill="none" />
          <path d="M82,-36 q14,6 12,24" stroke="#8d8a86" strokeWidth="4" fill="none" />
          <g transform="translate(-92 -22)">
            <path d="M0,-24 Q-30,-22 -52,6 Q-48,26 -20,24 Q10,22 22,10 Q26,-14 0,-24Z" fill="#9c9994" stroke="#2a1744" strokeWidth="2.5" />
            <path d="M-46,4 Q-62,-22 -52,-40 Q-38,-22 -34,-4Z" fill="#f1e6c8" stroke="#2a1744" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M10,-24 Q20,-44 6,-44 Q4,-34 0,-24Z" fill="#8d8a86" stroke="#2a1744" strokeWidth="2.2" />
            <circle cx="-12" cy="-4" r="3" fill="#2a1744" />
          </g>
        </g>
        {/* tiger */}
        <g className="px3" transform="translate(330 478) scale(.9)">
          <g fill="#f08a24" stroke="#2a1744" strokeWidth="2.5">
            <rect x="-56" y="-4" width="14" height="30" rx="6" /><rect x="-34" y="-2" width="14" height="28" rx="6" />
            <rect x="24" y="-2" width="14" height="28" rx="6" /><rect x="46" y="-4" width="14" height="30" rx="6" />
          </g>
          <path className="a-sway" style={v({ '--t': '2.5s', '--r1': '-8deg', '--r2': '10deg' })} d="M70,-30 q40,-20 34,-62 q-10,24 -34,34" fill="none" stroke="#f08a24" strokeWidth="9" strokeLinecap="round" />
          <path d="M-70,-22 Q-66,-62 -10,-62 Q50,-66 72,-40 Q80,-10 60,4 Q0,14 -64,2 Q-74,-8 -70,-22Z" fill="#f08a24" stroke="#2a1744" strokeWidth="2.5" />
          <path d="M-44,-60 q-4,26 6,52 M-22,-62 q-6,30 4,58 M0,-62 q-4,30 6,60 M24,-62 q-4,28 6,56 M46,-54 q-2,24 6,46" stroke="#2a1744" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M-60,2 Q0,14 60,4 Q0,-4 -60,2Z" fill="#fff3d6" />
          <g transform="translate(-86 -28)">
            <circle cx="0" cy="0" r="27" fill="#f08a24" stroke="#2a1744" strokeWidth="2.5" />
            <circle cx="-18" cy="-22" r="8" fill="#f08a24" stroke="#2a1744" strokeWidth="2.5" /><circle cx="14" cy="-24" r="8" fill="#f08a24" stroke="#2a1744" strokeWidth="2.5" />
            <ellipse cx="-12" cy="8" rx="15" ry="11" fill="#fff3d6" stroke="#2a1744" strokeWidth="2" />
            <circle cx="-12" cy="-4" r="3" fill="#2a1744" /><circle cx="8" cy="-6" r="3" fill="#2a1744" />
            <path d="M-20,3 h8 l-4,5z" fill="#2a1744" />
            <path d="M-6,-24 v10 M-14,-24 v8 M2,-24 v8" stroke="#2a1744" strokeWidth="3" />
            <path d="M-24,0 l-10,-2 M-24,5 l-10,3" stroke="#2a1744" strokeWidth="1.4" />
          </g>
        </g>

        {/* bamboo gateway */}
        <g className="px3">
          <Bamboo x={300} h={520} w={24} />
          <Bamboo x={560} h={520} w={24} />
          <g transform="rotate(-1.2 430 70)">
            <rect x="272" y="56" width="316" height="22" rx="4" fill="#a8c43c" stroke="#3d5a12" strokeWidth="3" />
            {[330, 430, 530].map((xx) => <rect key={xx} x={xx} y="52" width="9" height="30" rx="3" fill="#7d9a22" stroke="#3d5a12" strokeWidth="2.5" />)}
            <rect x="290" y="50" width="12" height="34" rx="3" fill="#c0222f" stroke="#3d5a12" strokeWidth="2.5" /><rect x="552" y="50" width="12" height="34" rx="3" fill="#c0222f" stroke="#3d5a12" strokeWidth="2.5" />
          </g>
          <Fish x={340} y={80} c="#f4c430" d={0} /><Fish x={380} y={80} c="#c0222f" d={-1.2} /><Fish x={480} y={80} c="#f4c430" d={-2} /><Fish x={520} y={80} c="#c0222f" d={-0.6} />
          <Mask x={420} y={80} d={-1} c1="#c0222f" /><Mask x={450} y={80} d={-2.4} c1="#0f8a5f" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} className="a-sway" d={`M${290 + i * 80},78 q10,50 -6,90 q12,-30 -2,-56`} stroke="#1faa6a" strokeWidth="5" fill="none" strokeLinecap="round" style={v({ '--t': '4s', '--d': `${-i}s`, '--r1': '-3deg', '--r2': '3deg' })} />
          ))}
        </g>
        <g className="px3">
          <Leaf x={20} y={510} rot={-18} s={1.15} d={-1} />
          <Leaf x={80} y={520} rot={14} s={0.85} c="#0f8a5f" d={-2} />
          <Leaf x={790} y={510} rot={20} s={1.2} c="#18a064" d={-0.5} />
          <Leaf x={730} y={520} rot={-12} s={0.8} c="#0f8a5f" d={-3} />
        </g>
        <g className="a-mist"><ellipse cx="400" cy="372" rx="360" ry="20" fill="#fff" opacity=".4" /></g>
        <g className="a-mist" style={v({ '--d': '-9s', '--t': '26s' })}><ellipse cx="560" cy="300" rx="260" ry="14" fill="#fff" opacity=".35" /></g>
        {Array.from({ length: 6 }, (_, i) => <Butterfly key={i} x={120 + r() * 600} y={160 + r() * 240} c={['#f4c430', '#c0222f', '#fff', '#ff8a3d'][i % 4]} c2={['#c0222f', '#f4c430'][i % 2]} s={1 + r() * 0.5} t={10 + r() * 8} d={-r() * 10} />)}
      </svg>
    </SceneFrame>
  );
}
