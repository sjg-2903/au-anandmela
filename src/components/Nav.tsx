import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { SoundButton } from './Sound';

export const NAV = [
  { id: 'reveal', label: 'Map' },
  { id: 'regions', label: 'Four Worlds' },
  { id: 'about', label: 'Why We Do It' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'campus', label: 'Campus' },
  { id: 'activities', label: 'Activities' },
  { id: 'passport', label: 'Passport' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'involve', label: 'Get Involved' },
  { id: 'visit', label: 'Visit' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav aria-label="Main" className="mx-auto mt-2 flex max-w-7xl items-center justify-between gap-3 rounded-full border-[2.5px] border-ink bg-[#fff7e8]/95 px-3 py-2 shadow-[4px_4px_0_#2a1744] backdrop-blur-sm sm:px-5" style={{ width: 'calc(100% - 1rem)' }}>
        <a href="#top" className="flex items-center gap-2 font-display text-lg leading-none text-ink sm:text-xl" aria-label="Anandmela 2026 – back to top">
          <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="20" cy="9" rx="3.6" ry="8" fill={['#f6a21e', '#d81b78', '#0f8a8a', '#6a2c91'][i % 4]} stroke="#2a1744" strokeWidth="1.4" transform={`rotate(${i * 45} 20 20)`} />)}
            <circle cx="20" cy="20" r="6" fill="#fff7e8" stroke="#2a1744" strokeWidth="1.8" />
          </svg>
          <span>Anandmela<span className="text-rani"> ’26</span></span>
        </a>
        <ul className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="rounded-full px-3 py-1.5 text-sm font-extrabold text-ink transition hover:bg-ink hover:text-white">{n.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <SoundButton compact className="!px-2.5" />
          <button className="rounded-full border-[2.5px] border-ink bg-marigold px-3 py-2 text-sm font-extrabold xl:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>
      {/* scroll journey line */}
      <div className="pointer-events-none mx-auto mt-1.5 h-[6px] max-w-7xl overflow-hidden rounded-full" style={{ width: 'calc(100% - 3rem)' }} aria-hidden="true">
        <motion.div className="h-full origin-left rounded-full" style={{ scaleX: p, background: 'linear-gradient(90deg,#8fd0f0,#f6a21e,#1faa6a,#e0518e)' }} />
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mx-2 mt-2 rounded-3xl border-[3px] border-ink bg-[#fff7e8] p-4 shadow-[6px_6px_0_#2a1744] xl:hidden">
            <ul className="grid grid-cols-2 gap-2">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-2xl border-2 border-ink bg-white px-4 py-3 text-center font-extrabold hover:bg-marigold">{n.label}</a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
