import { useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { useState } from 'react';
import { REGIONS } from '../data/regions';
import { RegionScene } from '../scenes';
import { useSound } from '../sound';
import { useContent } from '../store';
import { TBA } from '../data/content';
import { Countdown } from './Countdown';

/** Cinematic scroll: the visitor travels across the four worlds as they scroll. */
export function Panorama() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const sp = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.6 });
  const x = useTransform(sp, [0, 1], ['0vw', '-300vw']);
  const [i, setI] = useState(0);
  const { setScene } = useSound();
  const { content } = useContent();
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const n = Math.min(3, Math.max(0, Math.round(v * 3)));
    if (n !== i) { setI(n); setScene(REGIONS[n].id); }
  });
  const hint = useTransform(sp, [0, 0.08], [1, 0]);
  const r = REGIONS[i];

  return (
    <section ref={ref} id="journey" className="relative" style={{ height: '400vh' }} aria-label="Scroll to travel through the four regional worlds">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#2a1744]">
        <motion.div className="flex h-full" style={{ x, width: '400vw' }}>
          {REGIONS.map((reg) => (
            <div key={reg.id} className="relative h-full w-screen shrink-0">
              <RegionScene id={reg.id} className="h-full w-full" />
            </div>
          ))}
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/60" />

        <div className="pointer-events-none absolute inset-x-0 top-24 flex flex-col items-center px-4 text-center">
          <motion.div style={{ opacity: hint }}>
            <p className="kicker text-[#ffd36b]">Welcome to Indian Wonderland</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,6vw,5rem)] leading-none text-[#fff7e8]" style={{ textShadow: '3px 3px 0 #2a1744, -2px -2px 0 #2a1744, 2px -2px 0 #2a1744, -2px 2px 0 #2a1744' }}>Travel through four worlds</h2>
            <p className="mt-3 inline-block rounded-full bg-[#2a1744]/80 px-4 py-1.5 text-sm font-bold text-[#fff7e8]">Anandmela 2026{content.event.timings ? ` · ${content.event.timings}` : ''} · {content.event.dateLabel || `Date: ${TBA}`}</p>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-4 pb-8 sm:p-8">
          <motion.div key={r.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="sticker max-w-md bg-[#fff7e8] p-5">
            <p className="text-xs font-extrabold tracking-widest uppercase text-rani">World {i + 1} of 4 · concept illustration</p>
            <h3 className="font-display text-3xl">{r.name}</h3>
            <p className="font-bold">{r.world}</p>
            <p className="mt-1 text-sm font-semibold text-ink/70">{r.tagline}</p>
          </motion.div>
          <div className="flex flex-col items-end gap-3">
            <Countdown date={content.event.date} />
            <div className="flex gap-2" aria-hidden="true">
              {REGIONS.map((x, k) => <span key={x.id} className={`h-3 rounded-full border-2 border-ink transition-all ${k === i ? 'w-10 bg-marigold' : 'w-3 bg-white'}`} />)}
            </div>
            <motion.p style={{ opacity: hint }} className="animate-bounce rounded-full bg-[#fff7e8] px-4 py-2 text-sm font-extrabold">Scroll to travel ↓</motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
