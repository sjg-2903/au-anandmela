import type { MotifKey } from '../data/states';

const S = '#2a1744';

export function Motif({ k, a, b, className = '' }: { k: MotifKey; a: string; b: string; className?: string }) {
  const common = { stroke: S, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  let body;
  switch (k) {
    case 'mountain':
      body = (<><circle cx="76" cy="26" r="11" fill={b} {...common} /><path d="M6,84 L36,28 L58,62 L70,46 L94,84Z" fill={a} {...common} /><path d="M36,28 L26,46 L34,42 L40,50 L46,42Z" fill="#fff" {...common} strokeWidth={2} /></>);
      break;
    case 'boat':
      body = (<><path d="M10,64 Q50,84 90,64 L82,56 H18Z" fill={a} {...common} /><path d="M26,56 V36 Q50,20 74,36 V56Z" fill={b} {...common} /><path d="M6,82 q8,-6 16,0 t16,0 t16,0 t16,0 t16,0" fill="none" {...common} /></>);
      break;
    case 'gopuram':
      body = (<><rect x="14" y="76" width="72" height="12" fill={b} {...common} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 5} y={64 - i * 12} width={60 - i * 10} height="12" fill={i % 2 ? b : a} {...common} />)}<circle cx="50" cy="8" r="4" fill={b} {...common} /></>);
      break;
    case 'mask':
      body = (<><path d="M22,40 Q18,6 50,6 Q82,6 78,40Z" fill={b} {...common} /><ellipse cx="50" cy="58" rx="28" ry="32" fill="#fff7e8" {...common} /><path d="M32,50 Q40,42 46,50 M54,50 Q60,42 68,50" fill="none" {...common} /><circle cx="40" cy="54" r="3" fill={S} /><circle cx="60" cy="54" r="3" fill={S} /><path d="M40,72 Q50,80 60,72" fill={a} {...common} /><circle cx="50" cy="22" r="5" fill="#fff" {...common} strokeWidth={2} /></>);
      break;
    case 'tiger':
      body = (<><circle cx="26" cy="26" r="11" fill={a} {...common} /><circle cx="74" cy="26" r="11" fill={a} {...common} /><circle cx="50" cy="52" r="34" fill={a} {...common} /><ellipse cx="50" cy="66" rx="16" ry="12" fill="#fff7e8" {...common} strokeWidth={2.5} /><circle cx="38" cy="46" r="3.4" fill={S} /><circle cx="62" cy="46" r="3.4" fill={S} /><path d="M46,60 h8 l-4,5z" fill={S} /><path d="M50,20 v14 M38,22 v10 M62,22 v10 M20,50 h10 M80,50 h-10" {...common} strokeWidth={4} /></>);
      break;
    case 'rhino':
      body = (<><path d="M10,70 Q8,34 40,28 Q72,24 88,44 Q94,66 78,72 Q60,80 40,76Z" fill={a} {...common} /><path d="M12,56 Q-2,36 8,22 Q18,38 22,50Z" fill="#fff7e8" {...common} /><path d="M56,28 Q62,14 72,18 Q70,28 66,32" fill={a} {...common} /><circle cx="26" cy="50" r="3.4" fill={S} /><path d="M50,40 q10,8 22,0" fill="none" {...common} strokeWidth={2} /><circle cx="30" cy="80" r="0" /></>);
      break;
    case 'camel':
      body = (<><path d="M10,60 Q30,40 40,24 Q48,10 60,14 L70,22 L58,28 Q56,46 70,56 L90,60 V84 H80 V66 H64 V84 H54 V66 H34 V84 H24 V66 Q10,70 10,60Z" fill={a} {...common} /><circle cx="64" cy="18" r="2" fill={S} /></>);
      break;
    case 'palace':
      body = (<><rect x="14" y="44" width="72" height="42" fill={a} {...common} />{[0, 1, 2].map((i) => <path key={i} d={`M${24 + i * 22},86 V66 Q${32 + i * 22},54 ${40 + i * 22},66 V86Z`} fill="#fff7e8" {...common} strokeWidth={2.4} />)}<path d="M22,44 Q50,4 78,44Z" fill={b} {...common} /><path d="M50,8 v-6" {...common} /></>);
      break;
    case 'textile':
      body = (<><rect x="10" y="10" width="80" height="80" rx="8" fill={a} {...common} />{[0, 1, 2].map((i) => [0, 1, 2].map((j) => <g key={`${i}${j}`}><circle cx={26 + i * 24} cy={26 + j * 24} r="6" fill={b} {...common} strokeWidth={2} /><circle cx={26 + i * 24} cy={26 + j * 24} r="2" fill="#fff" /></g>))}</>);
      break;
    case 'bridge':
      body = (<><path d="M4,60 Q50,26 96,60" fill="none" stroke={S} strokeWidth="9" strokeLinecap="round" /><path d="M4,60 Q50,26 96,60" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" /><path d="M20,52 Q18,70 24,86 M40,40 Q38,66 42,86 M60,40 Q62,66 58,86 M80,52 Q82,70 76,86" fill="none" stroke={b} strokeWidth="3" /><path d="M8,90 q10,-6 20,0 t20,0 t20,0 t20,0" fill="none" {...common} /></>);
      break;
    case 'wheel':
      body = (<><circle cx="50" cy="50" r="38" fill={b} {...common} /><circle cx="50" cy="50" r="30" fill="#fff7e8" {...common} strokeWidth={2.4} />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M50,50 L50,22" {...common} strokeWidth={3} transform={`rotate(${i * 45} 50 50)`} />)}<circle cx="50" cy="50" r="8" fill={a} {...common} /></>);
      break;
    case 'flower':
      body = (<>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="50" cy="26" rx="9" ry="18" fill={i % 2 ? a : b} {...common} strokeWidth={2.4} transform={`rotate(${i * 45} 50 50)`} />)}<circle cx="50" cy="50" r="12" fill="#fff7e8" {...common} /></>);
      break;
    case 'tea':
      body = (<><path d="M0,86 Q30,50 60,60 T100,44 V100 H0Z" fill={a} {...common} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M4,${88 - i * 7} Q34,${54 - i * 7} 60,${62 - i * 7} T96,${48 - i * 7}`} fill="none" stroke={b} strokeWidth="2.4" strokeDasharray="4 4" />)}<circle cx="78" cy="22" r="10" fill={b} {...common} /></>);
      break;
    case 'stupa':
      body = (<><rect x="12" y="76" width="76" height="12" fill={b} {...common} /><path d="M24,76 Q24,34 50,34 Q76,34 76,76Z" fill="#fff7e8" {...common} /><rect x="42" y="20" width="16" height="14" fill={a} {...common} /><path d="M50,20 V6" {...common} /><path d="M26,6 Q50,14 74,6" fill="none" {...common} strokeWidth={2} strokeDasharray="3 5" />{[34, 44, 56, 66].map((x, i) => <polygon key={x} points={`${x},10 ${x + 6},10 ${x + 3},17`} fill={['#2a6fd6', '#d92b2b', '#f4c430', '#2f9d4f'][i]} />)}</>);
      break;
    case 'bird':
      body = (<><ellipse cx="46" cy="60" rx="30" ry="20" fill={S} {...common} /><circle cx="70" cy="40" r="13" fill={S} {...common} /><path d="M78,36 L100,44 Q92,52 78,48Z" fill={b} {...common} /><path d="M82,30 Q90,22 96,28" fill={a} {...common} strokeWidth={2.4} /><circle cx="72" cy="38" r="2.4" fill="#fff" /><path d="M16,60 L2,76 M20,66 L10,84" {...common} /><path d="M34,74 V90 M52,76 V90" {...common} /></>);
      break;
    case 'dome':
      body = (<><rect x="10" y="48" width="8" height="40" fill="#fff7e8" {...common} /><rect x="82" y="48" width="8" height="40" fill="#fff7e8" {...common} /><path d="M10,48 q4,-12 8,0 M82,48 q4,-12 8,0" fill={b} {...common} /><rect x="24" y="64" width="52" height="24" fill="#fff7e8" {...common} /><path d="M26,64 Q26,22 50,22 Q74,22 74,64Z" fill={a} {...common} /><path d="M50,22 v-12" {...common} /><path d="M40,88 V76 Q50,66 60,76 V88Z" fill={b} {...common} strokeWidth={2} /></>);
      break;
    case 'lake':
    default:
      body = (<><path d="M4,60 q12,-8 24,0 t24,0 t24,0 t24,0 V96 H4Z" fill={a} {...common} /><ellipse cx="30" cy="62" rx="16" ry="7" fill={b} {...common} /><ellipse cx="68" cy="72" rx="12" ry="5" fill={b} {...common} /><path d="M30,56 v-14 M24,56 l-4,-10 M36,56 l4,-10" {...common} /><circle cx="74" cy="22" r="10" fill={b} {...common} /></>);
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {body}
    </svg>
  );
}

export type ActivityArtKey = 'games' | 'arts' | 'food' | 'music' | 'story' | 'culture' | 'workshop' | 'talent';

export function ActivityArt({ k, className = '' }: { k: ActivityArtKey; className?: string }) {
  const c = { stroke: S, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  let body;
  switch (k) {
    case 'games':
      body = (<><rect x="8" y="30" width="84" height="38" rx="10" fill="#c8553d" {...c} />{Array.from({ length: 7 }, (_, i) => [0, 1].map((j) => <g key={`${i}${j}`}><circle cx={18 + i * 11.5} cy={42 + j * 14} r="4.4" fill="#4e2308" /><circle cx={18 + i * 11.5} cy={42 + j * 14} r="1.8" fill="#f4c430" /></g>))}<rect x="24" y="76" width="52" height="7" rx="3" fill="#f4c430" {...c} /><rect x="62" y="12" width="6" height="14" rx="2" fill="#0f8a8a" {...c} /></>);
      break;
    case 'arts':
      body = (<><path d="M50,12 C22,12 8,34 14,56 C20,78 42,88 56,82 C64,78 56,68 62,62 C68,56 90,60 92,44 C94,24 76,12 50,12Z" fill="#fff7e8" {...c} />{[[32, 34, '#d81b78'], [52, 26, '#f4c430'], [72, 36, '#0f8a8a'], [28, 58, '#6a2c91'], [44, 68, '#ff6a3d']].map(([x, y, col], i) => <circle key={i} cx={x as number} cy={y as number} r="7" fill={col as string} {...c} strokeWidth={2.4} />)}<path d="M70,90 L92,50" {...c} stroke="#8a5a2b" strokeWidth="6" /><path d="M92,50 l6,-10 -2,12z" fill="#d81b78" {...c} strokeWidth={2} /></>);
      break;
    case 'food':
      body = (<><circle cx="50" cy="52" r="40" fill="#e8e8ee" {...c} /><circle cx="50" cy="52" r="32" fill="#f4c430" {...c} strokeWidth={2} />{[[34, 38, '#d9541e'], [66, 38, '#4f8f3a'], [34, 66, '#c0222f'], [66, 66, '#fff7e8']].map(([x, y, col], i) => <circle key={i} cx={x as number} cy={y as number} r="11" fill={col as string} {...c} strokeWidth={2.4} />)}<circle cx="50" cy="52" r="8" fill="#fff7e8" {...c} strokeWidth={2.4} /></>);
      break;
    case 'music':
      body = (<><path d="M20,36 Q50,24 80,36 L72,76 Q50,86 28,76Z" fill="#c8553d" {...c} /><path d="M24,46 Q50,56 76,46 M26,62 Q50,72 74,62" fill="none" {...c} stroke="#f4c430" /><path d="M20,36 Q50,48 80,36" fill="#fff7e8" {...c} /><path d="M78,12 v18 M78,12 l12,-3 v16" fill="none" {...c} /><circle cx="74" cy="31" r="4" fill={S} /><circle cx="86" cy="26" r="4" fill={S} /></>);
      break;
    case 'story':
      body = (<><path d="M50,28 Q30,16 8,24 V78 Q30,70 50,82Z" fill="#fff7e8" {...c} /><path d="M50,28 Q70,16 92,24 V78 Q70,70 50,82Z" fill="#ffe3a0" {...c} /><path d="M18,38 q10,-4 22,2 M18,50 q10,-4 22,2 M60,40 q12,-6 22,-2 M60,52 q12,-6 22,-2" fill="none" stroke="#d81b78" strokeWidth="2.4" strokeLinecap="round" /><path d="M50,4 l3,8 8,1 -6,5 2,8 -7,-4 -7,4 2,-8 -6,-5 8,-1z" fill="#f4c430" {...c} strokeWidth={2} /></>);
      break;
    case 'culture':
      body = (<><path d="M18,30 Q14,6 50,6 Q86,6 82,30Z" fill="#d81b78" {...c} /><ellipse cx="50" cy="58" rx="32" ry="34" fill="#4aa35a" {...c} /><path d="M26,50 Q36,40 46,50 M54,50 Q64,40 74,50" fill="none" {...c} strokeWidth={5} /><circle cx="36" cy="54" r="4" fill="#fff" /><circle cx="64" cy="54" r="4" fill="#fff" /><path d="M38,74 Q50,86 62,74 Q50,70 38,74Z" fill="#c0222f" {...c} /><circle cx="50" cy="20" r="5" fill="#f4c430" {...c} strokeWidth={2} /></>);
      break;
    case 'workshop':
      body = (<><polygon points="42,8 70,38 42,68 14,38" fill="#d81b78" {...c} /><polygon points="42,8 70,38 42,38" fill="#f4c430" {...c} strokeWidth={2} /><path d="M42,8 V68 M14,38 H70" {...c} strokeWidth={2} /><path d="M42,68 C36,78 50,84 44,96" fill="none" {...c} /><circle cx="76" cy="72" r="6" fill="none" {...c} /><circle cx="90" cy="72" r="6" fill="none" {...c} /><path d="M70,76 L58,92 M84,76 L96,90" {...c} /></>);
      break;
    case 'talent':
    default:
      body = (<><path d="M6,8 H94 V24 Q50,36 6,24Z" fill="#c0222f" {...c} /><path d="M6,24 Q18,60 10,92 H6Z M94,24 Q82,60 90,92 H94Z" fill="#d81b78" {...c} /><rect x="6" y="80" width="88" height="12" fill="#8a5a2b" {...c} /><path d="M50,36 l5,12 13,1 -10,8 3,13 -11,-7 -11,7 3,-13 -10,-8 13,-1z" fill="#f4c430" {...c} /></>);
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {body}
    </svg>
  );
}
