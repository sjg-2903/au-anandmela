import { Cloud, Snowfall, SceneFrame, v, rnd } from './shared';

const Pine = ({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="a-sway-b" style={v({ '--t': '6s', '--d': `${d}s`, '--r1': '-1.2deg', '--r2': '1.2deg' })}>
      <rect x="-6" y="-16" width="12" height="20" fill="#4a2e22" />
      {[0, 1, 2, 3].map((i) => {
        const w = 74 - i * 14;
        const bot = -16 - i * 32 + 8;
        const top = bot - 44;
        const m = top + 20;
        return (
          <g key={i}>
            <polygon points={`0,${top} ${-w / 2},${bot} ${w / 2},${bot}`} fill="#14465a" stroke="#0d2c3d" strokeWidth="1.5" />
            <polygon points={`0,${top} ${-w / 2 + 8},${m + 6} ${-w / 5},${m - 2} 0,${m + 8} ${w / 5},${m - 2} ${w / 2 - 8},${m + 6}`} fill="#f4fbff" />
          </g>
        );
      })}
    </g>
  </g>
);

const Peak = ({ pts, cap, fill }: { pts: string; cap: string; fill: string }) => (
  <g>
    <polygon points={pts} fill={fill} />
    <polygon points={cap} fill="#f4fbff" />
  </g>
);

export function NorthScene({ className = '' }: { className?: string }) {
  const flagCols = ['#2a6fd6', '#ffffff', '#d92b2b', '#2f9d4f', '#f4c430'];
  const stars = (() => { const r = rnd(11); return Array.from({ length: 22 }, () => [r() * 800, r() * 160, 0.8 + r() * 1.4, r() * 3] as const); })();
  return (
    <SceneFrame className={className}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" role="img" aria-label="Concept illustration of the Himalayan Wonderland: snow peaks, pines, a shikara on a lake, a cottage and a yak">
        <defs>
          <linearGradient id="nSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0d1b3a" /><stop offset=".45" stopColor="#2a5fa8" /><stop offset="1" stopColor="#bfe3f5" />
          </linearGradient>
          <linearGradient id="nLake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb4de" /><stop offset="1" stopColor="#1d4f86" />
          </linearGradient>
          <radialGradient id="nMoon"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#nSky)" />
        {stars.map(([x, y, r, d], i) => <circle key={i} className="a-twinkle" cx={x} cy={y} r={r} fill="#fff" style={v({ '--d': `${d}s` })} />)}
        <ellipse className="a-pulse" cx="400" cy="130" rx="420" ry="46" fill="#8fd0f0" opacity=".16" style={v({ '--t': '7s' })} />
        <circle cx="650" cy="90" r="70" fill="url(#nMoon)" />
        <circle cx="650" cy="90" r="26" fill="#f4fbff" />
        <Cloud y={90} s={1.1} t={95} d={-20} o={0.55} />
        <Cloud y={150} s={0.8} t={120} d={-70} o={0.5} />

        <g className="px1">
          <Peak fill="#6f93c8" pts="-20,350 80,205 170,300 270,160 370,310 470,200 570,320 670,185 770,300 830,240 830,370 -20,370" cap="270,160 238,212 256,204 268,220 284,202 304,212" />
          <polygon points="80,205 52,248 70,240 82,254 98,238 112,246" fill="#f4fbff" />
          <polygon points="470,200 440,250 458,242 470,258 486,240 504,250" fill="#f4fbff" />
          <polygon points="670,185 638,236 656,228 668,244 684,226 702,236" fill="#f4fbff" />
        </g>
        <Cloud y={220} s={1.3} t={75} d={-40} o={0.8} />
        <g className="px2">
          <polygon points="-20,400 110,255 200,350 330,235 450,360 590,265 700,360 800,300 830,400" fill="#3f6ba8" />
          <polygon points="330,235 296,290 316,280 330,298 348,278 370,290" fill="#f4fbff" />
          <polygon points="110,255 82,298 100,290 112,306 128,288 144,298" fill="#f4fbff" />
          <polygon points="590,265 562,308 580,300 592,316 608,298 624,308" fill="#f4fbff" />
        </g>

        {/* prayer flags */}
        <g className="px2">
          <path d="M30,92 Q400,210 770,70" stroke="#2a1744" strokeWidth="1.8" fill="none" />
          {Array.from({ length: 26 }, (_, i) => {
            const t = (i + 0.5) / 26;
            const x = (1 - t) * (1 - t) * 30 + 2 * t * (1 - t) * 400 + t * t * 770;
            const y = (1 - t) * (1 - t) * 92 + 2 * t * (1 - t) * 210 + t * t * 70;
            return <rect key={i} className="a-sway" x={x - 8} y={y + 1} width="16" height="13" fill={flagCols[i % 5]} stroke="#2a1744" strokeWidth=".8" style={v({ '--t': `${1.6 + (i % 5) * 0.3}s`, '--d': `${-i * 0.2}s`, '--r1': '-10deg', '--r2': '10deg' })} />;
          })}
        </g>

        {/* lake */}
        <rect x="0" y="352" width="800" height="150" fill="url(#nLake)" />
        <g opacity=".28" transform="translate(0 704) scale(1 -1)"><polygon points="-20,352 110,320 200,345 330,310 450,350 590,325 700,350 800,330 830,352" fill="#f4fbff" /></g>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} className="a-ripple" x={30 + ((i * 97) % 600)} y={366 + ((i * 29) % 100)} width={40 + (i % 3) * 22} height="2.4" rx="1.2" fill="#fff" style={v({ '--d': `${-i * 0.7}s`, '--t': `${5 + (i % 4)}s` })} />
        ))}

        {/* shikara */}
        <g className="a-bob" style={v({ '--t': '4.5s' })}>
          <g transform="translate(290 416)">
            <path d="M-72,-2 Q-84,-12 -92,-24 L-70,-8 L68,-8 L92,-24 Q82,-12 72,-2 Q0,14 -72,-2Z" fill="#fff" stroke="#2a1744" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M-66,0 Q0,14 66,0" stroke="#d92b6a" strokeWidth="4" fill="none" />
            <rect x="-46" y="-40" width="92" height="32" rx="4" fill="#f9c6d8" stroke="#2a1744" strokeWidth="2.5" />
            {[-30, -12, 6, 24, 38].map((xx) => <rect key={xx} x={xx - 3} y={-40} width="6" height="32" fill="#d92b6a" opacity=".75" />)}
            <path d="M-50,-40 H50 L56,-48 H-56Z" fill="#fff" stroke="#2a1744" strokeWidth="2.5" strokeLinejoin="round" />
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-46 + i * 8},-8 q4,10 8,0`} fill="#d92b6a" />)}
            <path d="M-100,6 L-118,24" stroke="#4a2e22" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-122" cy="26" rx="8" ry="3" fill="#4a2e22" />
          </g>
        </g>
        <rect className="a-ripple" x="200" y="436" width="180" height="2.5" rx="1.2" fill="#fff" opacity=".6" />

        {/* shore + cottage + yak */}
        <g className="px3">
          <path d="M470,500 Q520,420 620,418 Q720,410 830,380 V500Z" fill="#f4fbff" />
          <path d="M470,500 Q540,452 640,448 Q730,446 830,420 V500Z" fill="#dff1fb" />
          <g transform="translate(700 410)">
            <rect x="-34" y="-34" width="68" height="40" fill="#8b5a36" stroke="#2a1744" strokeWidth="2.5" />
            <path d="M-34,-30 H34" stroke="#5e3a20" strokeWidth="2" /><path d="M-34,-20 H34 M-34,-10 H34" stroke="#5e3a20" strokeWidth="1.5" />
            <polygon points="-44,-34 0,-72 44,-34" fill="#f4fbff" stroke="#2a1744" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M-44,-34 q8,10 16,0 q8,10 16,0 q8,10 16,0 q8,10 16,0 q8,10 16,0 q8,10 14,0" fill="#f4fbff" stroke="#2a1744" strokeWidth="2" />
            <rect x="12" y="-80" width="10" height="20" fill="#7a4b2a" stroke="#2a1744" strokeWidth="2" />
            <rect x="9" y="-84" width="16" height="6" fill="#f4fbff" stroke="#2a1744" strokeWidth="2" />
            <rect className="a-flicker" x="-22" y="-22" width="16" height="16" fill="#ffd36b" stroke="#2a1744" strokeWidth="2" />
            <rect x="8" y="-20" width="14" height="26" fill="#4a2e22" stroke="#2a1744" strokeWidth="2" />
            {[0, 1, 2].map((i) => <circle key={i} className="a-fall" cx={17 + i * 4} cy="-92" r={4 - i} fill="#fff" opacity=".7" style={v({ '--t': `${5 + i}s`, '--d': `${-i * 1.5}s` })} />)}
          </g>
          {/* yak */}
          <g transform="translate(580 452)">
            <g fill="#241818">
              <rect x="-34" y="6" width="11" height="30" rx="5" /><rect x="-14" y="8" width="11" height="28" rx="5" />
              <rect x="22" y="8" width="11" height="28" rx="5" /><rect x="40" y="6" width="11" height="30" rx="5" />
            </g>
            <rect x="-34" y="30" width="11" height="6" rx="3" fill="#f1e6c8" /><rect x="40" y="30" width="11" height="6" rx="3" fill="#f1e6c8" />
            <path d="M-66,-8 Q-64,-46 -20,-48 Q34,-54 60,-26 Q74,-8 66,26 L60,16 L54,36 L44,18 L36,38 L26,18 L16,36 L8,18 L-2,38 L-12,18 L-24,36 L-32,18 L-44,34 L-50,14 Q-66,12 -66,-8Z" fill="#3a2828" stroke="#241818" strokeWidth="2" />
            <path d="M-34,-48 Q12,-62 54,-30 Q14,-44 -34,-48Z" fill="#fff" />
            <rect x="-14" y="-46" width="44" height="16" rx="3" fill="#d92b2b" stroke="#2a1744" strokeWidth="2" />
            {[-6, 6, 18].map((xx) => <path key={xx} d={`M${xx},-46 v16`} stroke="#f4c430" strokeWidth="3" />)}
            <ellipse cx="-76" cy="2" rx="22" ry="18" fill="#2b1e1e" stroke="#241818" strokeWidth="2" />
            <ellipse cx="-90" cy="10" rx="10" ry="8" fill="#6b5252" />
            <path d="M-86,-10 Q-110,-14 -104,-40 Q-98,-24 -80,-14Z" fill="#f1e6c8" stroke="#2a1744" strokeWidth="2" />
            <path d="M-66,-12 Q-60,-34 -42,-34 Q-50,-22 -58,-10Z" fill="#f1e6c8" stroke="#2a1744" strokeWidth="2" />
            <circle cx="-78" cy="-2" r="2.6" fill="#fff" />
            <circle cx="-94" cy="8" r="1.8" fill="#241818" />
          </g>
        </g>

        {/* pines */}
        <g className="px3">
          <Pine x={40} y={470} s={1.55} d={-1} />
          <Pine x={120} y={492} s={1.1} d={-3} />
          <Pine x={-10} y={500} s={1.8} d={-2} />
          <Pine x={770} y={500} s={1.6} d={-4} />
          <Pine x={420} y={430} s={0.55} d={-2.5} />
          <Pine x={450} y={436} s={0.42} d={-1.5} />
        </g>
        <g className="a-mist"><ellipse cx="420" cy="352" rx="300" ry="14" fill="#fff" opacity=".35" /></g>
        <Snowfall n={42} seed={5} />
      </svg>
    </SceneFrame>
  );
}
