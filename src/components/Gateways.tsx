import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { REGIONS, type Region } from '../data/regions';
import { RegionScene } from '../scenes';
import { Motif } from '../scenes/Motifs';
import { Reveal, SectionTitle, Skyline, useUi, ConceptTag } from '../ui';
import { useSound } from '../sound';

const MOTIF = { north: 'mountain', south: 'gopuram', east: 'rhino', west: 'palace' } as const;
const NUM = { north: 'I', south: 'II', east: 'III', west: 'IV' } as const;

function Gateway({ r, i }: { r: Region; i: number }) {
  const { openRegion } = useUi();
  const { setScene } = useSound();
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 140, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 140, damping: 16 });
  const move = (e: React.PointerEvent) => {
    const b = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - b.left) / b.width - 0.5);
    my.set((e.clientY - b.top) / b.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };
  const dark = r.id === 'north';
  return (
    <Reveal delay={(i % 2) * 0.12} className="perspective">
      <motion.button
        ref={ref}
        onPointerMove={move}
        onPointerLeave={reset}
        onMouseEnter={() => setScene(r.id)}
        onFocus={() => setScene(r.id)}
        onClick={() => openRegion(r.id)}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        whileTap={{ scale: 0.98 }}
        className="group relative block w-full cursor-pointer text-left"
        aria-label={`Enter ${r.name} – ${r.world}`}
      >
        {/* arch frame */}
        <div className="relative rounded-t-[46%] border-[4px] border-ink bg-[#fff7e8] p-2.5 shadow-[8px_8px_0_#2a1744] transition-shadow group-hover:shadow-[12px_12px_0_#2a1744] sm:p-3.5" style={{ borderTopLeftRadius: '46% 28%', borderTopRightRadius: '46% 28%' }}>
          <div className="relative overflow-hidden border-[3px] border-ink" style={{ aspectRatio: '4 / 3.3', borderTopLeftRadius: '46% 28%', borderTopRightRadius: '46% 28%' }}>
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
              <RegionScene id={r.id} className="h-full w-full" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute top-3 left-1/2 -translate-x-1/2" style={{ transform: 'translateZ(40px) translateX(-50%)' }}>
              <span className="font-display rounded-full border-[3px] border-ink bg-[#fff7e8] px-3 py-0.5 text-lg shadow-[3px_3px_0_#2a1744]">{NUM[r.id]}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4" style={{ transform: 'translateZ(50px)' }}>
              <div>
                <p className="text-[11px] font-extrabold tracking-[0.18em] text-white uppercase drop-shadow-[0_2px_0_#2a1744]">{r.world}</p>
                <h3 className="font-display text-2xl leading-tight text-white drop-shadow-[0_3px_0_#2a1744] sm:text-3xl">{r.name}</h3>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-marigold text-xl font-black text-ink transition group-hover:translate-x-1 group-hover:bg-white">→</span>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3 px-1 pb-1">
            <Motif k={MOTIF[r.id]} a={r.palette.main} b={r.palette.accent === '#8fd0f0' ? '#8fd0f0' : r.palette.accent} className="h-12 w-12 shrink-0" />
            <p className="text-sm font-bold text-ink/80">{r.tagline}. <span className={dark ? 'text-[#2a5fa8]' : 'text-rani'}>Step inside to meet the states and clubs.</span></p>
          </div>
        </div>
      </motion.button>
    </Reveal>
  );
}

export function Gateways() {
  return (
    <section id="regions" className="relative bg-[#fff7e8] pt-28 pb-24">
      <Skyline color="#2a1744" kind="temples" />
      <div className="pat-paisley absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle kicker="Scene 3 · Explore" title={<>Four gateways. <span className="text-rani">Four worlds.</span></>} sub="Each gateway shows the decoration concept for one zone of the campus. Move your pointer across a world to feel the layers; open it to meet its states, clubs and activities." />
          <ConceptTag>Concept illustrations of planned decorations</ConceptTag>
        </div>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-14">
          {REGIONS.map((r, i) => <Gateway key={r.id} r={r} i={i} />)}
        </div>
      </div>
    </section>
  );
}
