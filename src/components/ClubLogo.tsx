import type { Club } from '../data/content';
import { regionById } from '../data/regions';

export function ClubLogo({ club, size = 56 }: { club: Club; size?: number }) {
  const r = regionById(club.region);
  const label = club.status === 'placeholder' ? club.id.replace('club-', '') : club.name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  if (club.logo) {
    return <img src={club.logo} alt={`${club.name} logo`} width={size} height={size} className="shrink-0 rounded-full border-[2.5px] border-ink bg-white object-cover" style={{ width: size, height: size }} />;
  }
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 60 60" width={size} height={size}>
        {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx="30" cy="9" rx="4.5" ry="8" fill={i % 2 ? r.palette.accent : r.palette.main} stroke="#2a1744" strokeWidth="1.6" transform={`rotate(${i * 36} 30 30)`} />)}
        <circle cx="30" cy="30" r="17" fill="#fff7e8" stroke="#2a1744" strokeWidth="2.4" />
        <text x="30" y="35" textAnchor="middle" fontFamily="Rozha One, serif" fontSize="15" fill="#2a1744">{label}</text>
      </svg>
    </div>
  );
}
