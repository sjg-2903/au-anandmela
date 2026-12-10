import type { RegionId } from '../data/regions';
import type { SceneKey } from '../data/content';
import { NorthScene } from './NorthScene';
import { SouthScene } from './SouthScene';
import { EastScene } from './EastScene';
import { WestScene } from './WestScene';
import { ArrivalScene } from './ArrivalScene';

export { NorthScene, SouthScene, EastScene, WestScene, ArrivalScene };

export function RegionScene({ id, className = '' }: { id: RegionId; className?: string }) {
  switch (id) {
    case 'north': return <NorthScene className={className} />;
    case 'south': return <SouthScene className={className} />;
    case 'east': return <EastScene className={className} />;
    default: return <WestScene className={className} />;
  }
}

const S = '#2a1744';

export function StallArt({ a, b, sign = 'STALL', className = '' }: { a: string; b: string; sign?: string; className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Illustrated stall">
      <rect x="0" y="176" width="240" height="24" fill="#000" opacity=".08" />
      <rect x="30" y="60" width="8" height="120" fill="#8a5a2b" stroke={S} strokeWidth="3" />
      <rect x="202" y="60" width="8" height="120" fill="#8a5a2b" stroke={S} strokeWidth="3" />
      <path d="M16,66 L40,18 H200 L224,66Z" fill="#fff" stroke={S} strokeWidth="3.5" strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${16 + i * 34.7},66 L${40 + i * 26.7},18 H${66.7 + i * 26.7} L${50.7 + i * 34.7},66Z`} fill={i % 2 ? b : a} stroke={S} strokeWidth="2" />
      ))}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${16 + i * 34.7},66 q17.3,18 34.7,0`} fill={i % 2 ? b : a} stroke={S} strokeWidth="2.5" />)}
      <rect x="70" y="2" width="100" height="24" rx="6" fill="#fff7e8" stroke={S} strokeWidth="3" />
      <text x="120" y="19" textAnchor="middle" fontSize="12" fontWeight="800" fill={S} fontFamily="Nunito, sans-serif">{sign}</text>
      <rect x="24" y="126" width="192" height="54" fill={a} stroke={S} strokeWidth="3.5" />
      <path d="M24,126 H216" stroke="#f4c430" strokeWidth="6" />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={40 + i * 20} cy="154" r="4.5" fill="#fff" opacity=".85" />)}
      <rect x="40" y="100" width="40" height="26" rx="4" fill={b} stroke={S} strokeWidth="3" />
      <circle cx="120" cy="112" r="14" fill="#f4c430" stroke={S} strokeWidth="3" />
      <path d="M150,126 L160,96 L172,126Z" fill="#d81b78" stroke={S} strokeWidth="3" strokeLinejoin="round" />
      <path d="M182,126 V104 M182,104 l16,6 -16,6" fill="#0f8a8a" stroke={S} strokeWidth="3" />
    </svg>
  );
}

export function PassportArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 280" className={className} role="img" aria-label="Illustrated explorer passport">
      <rect x="10" y="10" width="180" height="260" rx="14" fill="#2b1a5a" stroke={S} strokeWidth="4" />
      <rect x="22" y="22" width="156" height="236" rx="8" fill="none" stroke="#f4c430" strokeWidth="2.5" strokeDasharray="2 6" strokeLinecap="round" />
      <g transform="translate(100 108)">
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="0" cy="-34" rx="9" ry="22" fill={['#f4c430', '#d81b78', '#0f8a8a', '#ff6a3d'][i % 4]} stroke={S} strokeWidth="2" transform={`rotate(${i * 30})`} />)}
        <circle r="18" fill="#fff7e8" stroke={S} strokeWidth="3" />
        <circle r="8" fill="#d81b78" />
      </g>
      <text x="100" y="188" textAnchor="middle" fontFamily="Rozha One, serif" fontSize="20" fill="#f4c430">PASSPORT</text>
      <text x="100" y="210" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="10" letterSpacing="3" fill="#fff7e8">INDIAN WONDERLAND</text>
    </svg>
  );
}

export function EmptyArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" className={className} role="img" aria-label="Photograph to be added">
      <rect width="200" height="140" fill="#fff3d6" />
      <rect x="0" y="0" width="200" height="140" fill="none" />
      <g transform="translate(100 66)">
        <rect x="-38" y="-24" width="76" height="52" rx="10" fill="#fff" stroke={S} strokeWidth="3.5" />
        <rect x="-14" y="-34" width="28" height="12" rx="4" fill="#f6a21e" stroke={S} strokeWidth="3.5" />
        <circle r="16" fill="#8fd0f0" stroke={S} strokeWidth="3.5" />
        <circle r="6" fill="#fff" />
      </g>
      <text x="100" y="124" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="11" fill={S}>PHOTOGRAPH TO BE ADDED</text>
    </svg>
  );
}

export function ConceptScene({ scene, className = '' }: { scene: SceneKey; className?: string }) {
  if (scene === 'north' || scene === 'south' || scene === 'east' || scene === 'west') return <RegionScene id={scene} className={className} />;
  if (scene === 'arrival') return <div className={className}><ArrivalScene /></div>;
  if (scene === 'stall') return <div className={`flex items-center justify-center bg-[#ffe3a0] p-4 ${className}`}><StallArt a="#d81b78" b="#f4c430" sign="CLUB STALL" className="h-full w-full" /></div>;
  if (scene === 'passport') return <div className={`flex items-center justify-center bg-[#ffe3a0] p-4 ${className}`}><PassportArt className="h-full max-h-full" /></div>;
  return <div className={`flex items-center justify-center bg-[#fff3d6] ${className}`}><EmptyArt className="h-full w-full" /></div>;
}
