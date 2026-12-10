import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { GALLERY_CATEGORIES, type GalleryItem } from '../data/content';
import { useContent } from '../store';
import { ConceptScene } from '../scenes';
import { Modal } from './Modal';
import { Reveal, SectionTitle, Skyline, ConceptTag } from '../ui';
import { Spark } from '../spark';

const ASPECT = { tall: 'aspect-[3/4]', wide: 'aspect-[16/10]', square: 'aspect-square' } as const;

function Lazy({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '300px' });
  return <div ref={ref} className={className}>{seen ? children : null}</div>;
}

const label = (g: GalleryItem) => (g.src ? 'Photograph' : g.scene === 'empty' || g.scene === 'stall' ? 'Photo to be added' : 'Concept preview');

export function Gallery() {
  const { content } = useContent();
  const [cat, setCat] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [idx, setIdx] = useState<number | null>(null);
  const items = useMemo(() => content.gallery.filter((g) => cat === 'All' || g.category === cat), [content.gallery, cat]);
  const close = useCallback(() => setIdx(null), []);
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [idx, go]);

  const cur = idx !== null ? items[idx] : null;

  return (
    <section id="gallery" className="relative overflow-hidden bg-[#fff7e8] pt-28 pb-24">
      <Skyline color="#ffe3a0" kind="hills" />
      <Spark id="lens" icon="📸" title="Say cheese" fact="Real photographs from the day will replace these concept illustrations – each one will be added by the organising committee." className="top-28 right-[5%]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionTitle kicker="The memories live on" title={<>A look back at the <span className="text-rani">joy</span></>} sub="Every edition leaves us with stories, smiles and moments worth revisiting. Illustrations show how the zones are imagined; real photographs are added only when the committee shares them." />
          <ConceptTag>Illustrations are concept previews</ConceptTag>
        </div>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Gallery categories">
          {GALLERY_CATEGORIES.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => { setCat(c); setIdx(null); }}>{c}</button>)}
        </div>
        <motion.div layout className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.div layout key={g.id} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="break-inside-avoid">
                <Reveal>
                  <button onClick={() => setIdx(i)} className="group sticker relative block w-full overflow-hidden bg-white text-left" aria-label={`Open ${g.title} in viewer`}>
                    <Lazy className={`still relative w-full overflow-hidden ${ASPECT[g.shape]}`}>
                      {g.src ? <img src={g.src} alt={g.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <ConceptScene scene={g.scene} className="h-full w-full transition duration-500 group-hover:scale-105" />}
                    </Lazy>
                    <span className="absolute top-3 left-3 tag-concept">{label(g)}</span>
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-[#2a1744]/90 to-transparent p-4 pt-10 text-white">
                      <span><span className="block text-[10px] font-extrabold tracking-widest uppercase opacity-80">{g.category}</span><span className="font-display text-lg leading-tight">{g.title}</span></span>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-white text-lg transition group-hover:bg-white group-hover:text-ink">⤢</span>
                    </span>
                  </button>
                </Reveal>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {items.length === 0 && <p className="mt-8 rounded-2xl border-2 border-dashed border-ink p-8 text-center font-bold">No images in this category yet.</p>}
      </div>

      <AnimatePresence>
        {cur && (
          <Modal onClose={close} label={`Image viewer: ${cur.title}`} wide>
            <div className={`relative w-full ${cur.shape === 'tall' ? 'aspect-[4/4.2] sm:aspect-[16/11]' : 'aspect-[16/10]'} overflow-hidden border-b-[3px] border-ink bg-[#2a1744]`}>
              {cur.src ? <img src={cur.src} alt={cur.title} className="h-full w-full object-contain" /> : <ConceptScene scene={cur.scene} className="h-full w-full" />}
              <button aria-label="Previous image" onClick={() => go(-1)} className="absolute top-1/2 left-3 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-[3px] border-ink bg-white text-xl font-black hover:bg-marigold">←</button>
              <button aria-label="Next image" onClick={() => go(1)} className="absolute top-1/2 right-3 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-[3px] border-ink bg-white text-xl font-black hover:bg-marigold">→</button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="text-xs font-extrabold tracking-widest uppercase text-rani">{cur.category}</p>
                <h3 className="font-display text-2xl">{cur.title}</h3>
                <p className="mt-1 font-semibold text-ink/75">{cur.caption}</p>
              </div>
              <div className="flex flex-col items-end gap-2"><span className="tag-concept">{label(cur)}</span><span className="text-sm font-bold text-ink/60">{(idx ?? 0) + 1} / {items.length}</span></div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
