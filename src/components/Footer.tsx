import { NAV } from './Nav';
import { TOTAL_SPARKS, useFoundCount } from '../spark';
import { useContent } from '../store';
import { Warli } from '../scenes/ArrivalScene';

export function Footer() {
  const found = useFoundCount();
  const { content } = useContent();
  return (
    <footer className="relative overflow-hidden bg-[#2a1744] pt-16 pb-10 text-[#fff7e8]">
      <div className="pat-jaali absolute inset-0 opacity-50" aria-hidden="true" />
      <svg viewBox="0 0 1200 40" className="absolute inset-x-0 top-0 h-8 w-full opacity-90" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => <polygon key={i} points={`${i * 30},0 ${i * 30 + 30},0 ${i * 30 + 15},34`} fill={['#f6a21e', '#d81b78', '#0f8a8a', '#6a2c91', '#ff6a3d'][i % 5]} />)}
      </svg>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl">Anandmela <span className="text-[#ffd36b]">2026</span></p>
            <p className="font-display text-xl text-[#ffd36b]">Indian Wonderland</p>
            <p className="mt-1 font-display text-lg">Come for the fun. Stay for the joy.</p>
            <p className="mt-3 max-w-md font-semibold text-[#fff7e8]/80">An annual initiative by the Social Service Forum, Ahmedabad University – a day of games, creativity, learning and joy for children from NGOs.</p>
            {content.event.timings && <p className="mt-3 inline-flex rounded-full border-2 border-[#ffd36b] px-3 py-1 text-xs font-extrabold text-[#ffd36b]">⏰ Timings: {content.event.timings}</p>}
            <svg viewBox="0 0 400 40" className="mt-4 h-8 w-64" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <Warli key={i} x={14 + i * 28} y={26} s={0.4} />)}</svg>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-extrabold tracking-widest text-[#ffd36b] uppercase">Explore</p>
            <ul className="mt-3 grid grid-cols-2 gap-1.5 font-bold">
              {NAV.map((n) => <li key={n.id}><a className="hover:text-[#ffd36b]" href={`#${n.id}`}>{n.label}</a></li>)}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-extrabold tracking-widest text-[#ffd36b] uppercase">Hidden discoveries</p>
            <p className="font-display mt-2 text-4xl">{found} <span className="text-xl text-[#fff7e8]/60">/ {TOTAL_SPARKS}</span></p>
            <p className="text-sm font-semibold text-[#fff7e8]/70">Look for the little glowing objects as you scroll – tap them to find out something new.</p>
            <a href="#/admin" className="btn btn-ghost mt-4 !px-4 !py-2 text-sm">Committee: edit content</a>
          </div>
        </div>
        <div className="mt-10 border-t border-[#fff7e8]/20 pt-6 text-xs font-semibold text-[#fff7e8]/65">
          <p>All regional environments, stalls and passport designs on this site are concept illustrations of proposed decorations, not photographs. Cultural information is general background research and does not describe confirmed event activities. Club names, allocations, dates and venue details are shown only once confirmed by the organisers. The India map is simplified and for illustration only.</p>
          <p className="mt-2">Made with joy &amp; lots of teamwork. © 2026 Social Service Forum, Ahmedabad University.</p>
        </div>
      </div>
    </footer>
  );
}
