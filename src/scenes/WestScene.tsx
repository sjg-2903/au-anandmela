import { Kite, SceneFrame, v, rnd } from './shared';

const Puppet = ({ x, y, d, c1, c2 }: { x: number; y: number; d: number; c1: string; c2: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="a-puppet" style={v({ '--t': '1.7s', '--d': `${d}s` })}>
      <path d="M-8,-90 V0 M8,-90 V0 M-18,-90 L-26,40 M18,-90 L26,40" stroke="#2a1744" strokeWidth="1.2" opacity=".7" />
      <rect x="-5" y="0" width="10" height="10" fill="#f2c9a0" stroke="#2a1744" strokeWidth="1.6" />
      <circle cx="0" cy="-8" r="13" fill="#f2c9a0" stroke="#2a1744" strokeWidth="2.2" />
      <path d="M-15,-14 Q0,-34 15,-14 Q10,-20 0,-20 Q-10,-20 -15,-14Z" fill={c1} stroke="#2a1744" strokeWidth="2" />
      <path d="M-14,-16 Q0,-38 14,-16" fill={c1} stroke="#2a1744" strokeWidth="2" />
      <circle cx="0" cy="-30" r="3.4" fill="#f4c430" stroke="#2a1744" strokeWidth="1.2" />
      <path d="M-8,-4 q8,6 16,0" stroke="#2a1744" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="-5" cy="-10" r="1.5" fill="#2a1744" /><circle cx="5" cy="-10" r="1.5" fill="#2a1744" />
      <path d="M-18,12 H18 L26,70 H-26Z" fill={c2} stroke="#2a1744" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M-16,24 H16 M-20,40 H20 M-23,56 H23" stroke="#f4c430" strokeWidth="3" />
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-16 + i * 8} cy={64} r="2.2" fill="#fff" />)}
      <path d="M-18,16 L-34,40 M18,16 L34,40" stroke={c1} strokeWidth="6" strokeLinecap="round" />
      <circle cx="-34" cy="42" r="4" fill="#f2c9a0" stroke="#2a1744" strokeWidth="1.5" /><circle cx="34" cy="42" r="4" fill="#f2c9a0" stroke="#2a1744" strokeWidth="1.5" />
    </g>
  </g>
);

const Matka = ({ x, y, s = 1, c, c2 }: { x: number; y: number; s?: number; c: string; c2: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16,-70 Q-18,-60 -22,-52 Q-48,-36 -44,-10 Q-40,10 0,10 Q40,10 44,-10 Q48,-36 22,-52 Q18,-60 16,-70Z" fill={c} stroke="#2a1744" strokeWidth="3" strokeLinejoin="round" />
    <ellipse cx="0" cy="-70" rx="19" ry="6" fill={c2} stroke="#2a1744" strokeWidth="3" />
    <path d="M-34,-36 Q0,-28 34,-36 M-40,-20 Q0,-12 40,-20 M-34,-3 Q0,5 34,-3" stroke="#fff" strokeWidth="3" fill="none" strokeDasharray="1 6" strokeLinecap="round" />
    <path d="M-20,-52 Q0,-44 20,-52" stroke={c2} strokeWidth="5" fill="none" />
    <path d="M-36,-24 l8,-10 l8,10 l8,-10 l8,10 l8,-10 l8,10 l8,-10" stroke="#f4c430" strokeWidth="3" fill="none" strokeLinejoin="round" />
  </g>
);

export function WestScene({ className = '' }: { className?: string }) {
  const r = rnd(41);
  return (
    <SceneFrame className={className}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" role="img" aria-label="Concept illustration of the Desert Wonderland: setting sun, Hawa Mahal inspired facade, camel, puppets, kites, matkas and a Bhunga hut">
        <defs>
          <linearGradient id="wSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a2380" /><stop offset=".35" stopColor="#d81b78" /><stop offset=".7" stopColor="#ff8a3d" /><stop offset="1" stopColor="#ffd36b" />
          </linearGradient>
          <radialGradient id="wSun"><stop offset="0" stopColor="#fff3c0" /><stop offset=".55" stopColor="#ffc247" /><stop offset="1" stopColor="#ff7a2e" stopOpacity="0" /></radialGradient>
          <pattern id="wLeh" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect width="22" height="22" fill="#e0218a" /><rect width="22" height="5" fill="#f4c430" /><rect y="7" width="22" height="4" fill="#fff" /><rect y="13" width="22" height="5" fill="#6a2c91" />
          </pattern>
          <pattern id="wBan" width="18" height="18" patternUnits="userSpaceOnUse">
            <rect width="18" height="18" fill="#6a2c91" /><circle cx="9" cy="9" r="3.2" fill="#f4c430" /><circle cx="0" cy="0" r="2" fill="#fff" /><circle cx="18" cy="18" r="2" fill="#fff" /><circle cx="18" cy="0" r="2" fill="#fff" /><circle cx="0" cy="18" r="2" fill="#fff" />
          </pattern>
        </defs>
        <rect width="800" height="500" fill="url(#wSky)" />
        <g transform="translate(400 330)">
          <circle className="a-pulse" r="230" fill="url(#wSun)" style={v({ '--t': '6s' })} />
          <g className="a-spin" style={v({ '--t': '120s' })}>
            {Array.from({ length: 16 }, (_, i) => <polygon key={i} points="-8,-150 8,-150 0,-210" fill="#fff3c0" opacity=".28" transform={`rotate(${i * 22.5})`} />)}
          </g>
          <circle r="112" fill="#ffb12e" stroke="#c9500e" strokeWidth="4" />
          <circle r="86" fill="none" stroke="#fff3c0" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
        </g>
        <Kite x={600} y={90} s={1.2} c1="#f4c430" c2="#6a2c91" rot={14} t={9} />
        <Kite x={130} y={80} s={0.9} c1="#fff" c2="#e0218a" rot={-12} t={11} d={-3} dx={50} />
        <Kite x={700} y={190} s={0.8} c1="#0f8a8a" c2="#f4c430" rot={8} t={13} d={-6} dx={-40} />
        <Kite x={430} y={60} s={0.7} c1="#d81b78" c2="#fff" rot={-6} t={10} d={-2} dx={-50} dy={-18} />

        {/* fabric ribbons */}
        <g className="px2">
          <path className="a-ripple" d="M-10,34 Q100,70 210,36 T430,36 T650,34 T820,40 V60 Q710,92 650,56 T430,60 T210,60 T-10,58Z" fill="url(#wLeh)" stroke="#2a1744" strokeWidth="2.5" style={v({ '--t': '4s' })} />
          <path className="a-ripple" d="M-10,74 Q120,102 250,76 T520,78 T820,80 V92 Q690,118 520,96 T250,94 T-10,92Z" fill="url(#wBan)" stroke="#2a1744" strokeWidth="2.5" style={v({ '--t': '5s', '--d': '-2s' })} />
        </g>

        {/* far dunes */}
        <g className="px1">
          <path d="M-10,380 Q140,330 300,372 T620,360 T820,376 V470 H-10Z" fill="#e8a040" />
        </g>
        {/* hawa mahal */}
        <g className="px2" transform="translate(300 400)">
          {[0, 1, 2, 3, 4].map((i) => {
            const w = 210 - i * 28;
            const y = -(i + 1) * 40;
            const cols = Math.floor(w / 26);
            return (
              <g key={i}>
                <rect x={-w / 2} y={y} width={w} height="40" fill={i % 2 ? '#f09a7a' : '#e8806a'} stroke="#2a1744" strokeWidth="3" />
                <rect x={-w / 2 - 4} y={y} width={w + 8} height="6" fill="#fff2d1" stroke="#2a1744" strokeWidth="2" />
                {Array.from({ length: cols }, (_, k) => (
                  <g key={k} transform={`translate(${-w / 2 + 13 + k * ((w - 26) / Math.max(1, cols - 1))} ${y + 9})`}>
                    <path d="M-7,26 V10 Q0,-2 7,10 V26Z" fill="#fff2d1" stroke="#2a1744" strokeWidth="2" />
                    <path d="M-4,26 V12 Q0,6 4,12 V26Z" fill="#6a2c91" />
                  </g>
                ))}
              </g>
            );
          })}
          {[-60, -30, 0, 30, 60].map((xx, i) => (
            <g key={xx} transform={`translate(${xx} ${-210 - (i % 2 === 0 ? 0 : 8)})`}>
              <rect x="-8" y="0" width="16" height="12" fill="#e8806a" stroke="#2a1744" strokeWidth="2" />
              <path d="M-11,0 Q0,-26 11,0Z" fill="#fff2d1" stroke="#2a1744" strokeWidth="2.2" />
              <circle cx="0" cy="-22" r="2.4" fill="#f4c430" />
            </g>
          ))}
          <rect x="-110" y="-4" width="220" height="10" fill="#c8553d" stroke="#2a1744" strokeWidth="3" />
        </g>

        {/* mid dune + hut + camel */}
        <g className="px2">
          <path d="M-10,430 Q180,380 380,420 T820,400 V500 H-10Z" fill="#d98e3a" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} className="a-sand" d={`M0,${396 + ((i * 23) % 80)} h${30 + (i % 3) * 20}`} stroke="#fff3c0" strokeWidth="2" strokeLinecap="round" style={v({ '--t': `${9 + (i % 5) * 2}s`, '--d': `${-r() * 12}s` })} />)}
        </g>
        <g className="px2" transform="translate(500 424)">
          <path d="M-42,0 V-42 Q0,-52 42,-42 V0Z" fill="#f1d7a8" stroke="#2a1744" strokeWidth="3" />
          <path d="M-56,-40 Q0,-110 56,-40Z" fill="#c9944f" stroke="#2a1744" strokeWidth="3" strokeLinejoin="round" />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-46 + i * 18},-42 L${-14 + i * 5.6},-92`} stroke="#8a6420" strokeWidth="1.6" />)}
          <path d="M-9,0 V-22 Q0,-34 9,-22 V0Z" fill="#6a2c91" stroke="#2a1744" strokeWidth="2" />
          {[-30, 30].map((xx) => <g key={xx}><circle cx={xx} cy="-22" r="7" fill="#e0218a" stroke="#2a1744" strokeWidth="1.5" /><circle cx={xx} cy="-22" r="2.6" fill="#fff" /></g>)}
          <path d="M-40,-10 h80" stroke="#e0218a" strokeWidth="4" strokeDasharray="3 5" />
        </g>
        <g className="px3" transform="translate(655 452)">
          <g fill="#c9944f" stroke="#2a1744" strokeWidth="2.5">
            <rect x="-50" y="-6" width="10" height="46" rx="4" /><rect x="-30" y="-6" width="10" height="46" rx="4" />
            <rect x="26" y="-6" width="10" height="46" rx="4" /><rect x="46" y="-6" width="10" height="46" rx="4" />
          </g>
          <path d="M-66,-24 Q-60,-60 0,-58 Q60,-62 66,-22 Q60,6 0,6 Q-66,6 -66,-24Z" fill="#d6a360" stroke="#2a1744" strokeWidth="2.5" />
          <path d="M-18,-58 Q0,-92 24,-58Z" fill="#d6a360" stroke="#2a1744" strokeWidth="2.5" />
          <path d="M-52,-46 H50 L56,-20 H-58Z" fill="#e0218a" stroke="#2a1744" strokeWidth="2.5" />
          <path d="M-56,-30 H54" stroke="#f4c430" strokeWidth="4" />
          {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-44 + i * 11} cy="-38" r="2.8" fill="#fff" />)}
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-52 + i * 13},-20 v10`} stroke="#6a2c91" strokeWidth="3" strokeLinecap="round" />)}
          <path d="M-58,-30 Q-96,-70 -90,-96" stroke="#d6a360" strokeWidth="15" fill="none" strokeLinecap="round" />
          <path d="M-58,-30 Q-96,-70 -90,-96" stroke="#2a1744" strokeWidth="2.4" fill="none" opacity=".4" />
          <g transform="translate(-92 -104)">
            <ellipse cx="-8" cy="0" rx="22" ry="12" fill="#d6a360" stroke="#2a1744" strokeWidth="2.5" transform="rotate(-12)" />
            <circle cx="-14" cy="-3" r="2.6" fill="#2a1744" />
            <path d="M-26,2 q-4,6 0,10" stroke="#2a1744" strokeWidth="2" fill="none" />
            <path d="M-4,-8 l4,-10 l4,10" fill="#d6a360" stroke="#2a1744" strokeWidth="2" />
            <path d="M-16,6 Q-6,12 6,4" stroke="#e0218a" strokeWidth="3" fill="none" />
            <circle cx="6" cy="4" r="3.4" fill="#f4c430" stroke="#2a1744" strokeWidth="1.4" />
          </g>
          <path className="a-sway" style={v({ '--t': '3s', '--r1': '-6deg', '--r2': '8deg' })} d="M64,-16 q16,12 8,40" stroke="#c9944f" strokeWidth="5" fill="none" />
          {[-44, 36].map((xx) => <path key={xx} d={`M${xx},-2 v14`} stroke="#f4c430" strokeWidth="3" />)}
        </g>

        {/* puppets */}
        <g className="px3">
          <Puppet x={92} y={190} d={0} c1="#f4c430" c2="#e0218a" />
          <Puppet x={160} y={214} d={-0.8} c1="#d81b78" c2="#6a2c91" />
        </g>

        {/* foreground: matkas + dandiya */}
        <g className="px3">
          <path d="M-10,476 Q200,452 400,478 T820,470 V500 H-10Z" fill="#b8702e" />
          <Matka x={46} y={494} s={1.15} c="#e0218a" c2="#f4c430" />
          <Matka x={128} y={500} s={0.9} c="#6a2c91" c2="#e0218a" />
          <Matka x={212} y={498} s={0.7} c="#c8553d" c2="#f4c430" />
          <g transform="translate(340 480)">
            <g transform="rotate(-38)"><rect x="-4" y="-60" width="8" height="120" rx="4" fill="#f4c430" stroke="#2a1744" strokeWidth="2.5" />{[-40, -10, 20, 46].map((y, i) => <rect key={y} x="-4" y={y} width="8" height="9" fill={['#e0218a', '#6a2c91', '#fff', '#0f8a8a'][i]} stroke="#2a1744" strokeWidth="1.5" />)}</g>
            <g transform="rotate(38)"><rect x="-4" y="-60" width="8" height="120" rx="4" fill="#e0218a" stroke="#2a1744" strokeWidth="2.5" />{[-40, -10, 20, 46].map((y, i) => <rect key={y} x="-4" y={y} width="8" height="9" fill={['#f4c430', '#fff', '#6a2c91', '#0f8a8a'][i]} stroke="#2a1744" strokeWidth="1.5" />)}</g>
          </g>
        </g>
      </svg>
    </SceneFrame>
  );
}
