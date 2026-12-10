import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { REGIONS, regionById, type RegionId } from '../data/regions';
import { useContent } from '../store';
import { Reveal, SectionTitle, Skyline, ConceptTag } from '../ui';
import { ActivityArt, type ActivityArtKey } from '../scenes/Motifs';
import { Spark } from '../spark';
import type { ActivityCategory } from '../data/content';

const ART: Record<ActivityCategory, ActivityArtKey> = {
  'Traditional games': 'games', 'Arts & crafts': 'arts', 'Food experiences': 'food', 'Music & dance': 'music',
  Storytelling: 'story', 'Cultural activities': 'culture', 'Creative workshops': 'workshop', 'Talent showcases': 'talent',
};
const BG = ['#ffd36b', '#ffb3d1', '#b8e6c8', '#c6b8f0', '#ffc9a3', '#9fdcf0', '#f6e27a', '#ffa8a8'];

/** High-level “what’s in store” highlights of the Anandmela experience. */
const IN_STORE = [
  { i: '🎯', t: 'Games & Challenges', d: 'Fun, interactive games that bring out everyone’s playful side.' },
  { i: '🍿', t: 'Food & Treats', d: 'A range of food stalls and refreshments to enjoy throughout the day.' },
  { i: '🎨', t: 'Creative Activities', d: 'Hands-on experiences that invite children to make, imagine and explore.' },
  { i: '🎭', t: 'Entertainment', d: 'Performances, surprises and moments that make the day special.' },
  { i: '🛍️', t: 'Stalls & Discoveries', d: 'Explore a colourful mix of stalls, products and experiences.' },
  { i: '💛', t: 'Togetherness', d: 'Most importantly, a chance to connect, participate and create memories.' },
];
const REG_COL: Record<RegionId, string> = { north: '#2a5fa8', south: '#d9541e', east: '#0f8a5f', west: '#e0218a' };

export function Activities() {
  const { content } = useContent();
  const acts = content.activities;
  const [sel, setSel] = useState(acts[0]?.id);
  const [reg, setReg] = useState<'all' | RegionId>('all');
  const a = acts.find((x) => x.id === sel) ?? acts[0];
  const match = (x: (typeof acts)[number]) => reg === 'all' || x.region === 'all' || x.region === reg;
  const idx = Math.max(0, acts.findIndex((x) => x.id === a?.id));

  return (
    <section id="activities" className="relative overflow-hidden bg-[#c7ecd9] pt-28 pb-24">
      <Skyline color="#2a1744" kind="hills" />
      <div className="pat-dots absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <Spark id="kite" icon="🪁" title="Uttarayan" fact="Every January, the skies of Gujarat fill with kites during Uttarayan – and Ahmedabad is at the heart of it." className="top-28 left-[5%]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionTitle kicker="What children can experience" title={<>A day of <span className="text-rani">doing, making &amp; discovering</span></>} sub="Games, creativity, food, music, stories and the stage. Pick an activity to see how it could fit into the four worlds." />
          <ConceptTag>Ideas only until clubs confirm</ConceptTag>
        </div>

        <div className="mt-12">
          <Reveal><h3 className="font-display text-3xl">Step into the Anandmela experience</h3></Reveal>
          <Reveal delay={0.08}><p className="mt-2 max-w-2xl font-semibold text-ink/75">Play, explore, celebrate – a lively fairground filled with little discoveries, big smiles and something for everyone.</p></Reveal>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {IN_STORE.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.05}>
                <div className="sticker-sm flex h-full flex-col gap-2 bg-white p-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-[#fff3b0] text-xl">{x.i}</span>
                  <p className="font-display text-lg leading-tight">{x.t}</p>
                  <p className="text-sm font-semibold text-ink/70">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-2" role="group" aria-label="Filter activities by region">
          <span className="text-sm font-extrabold tracking-wider uppercase">Show ideas for:</span>
          <button className="chip" aria-pressed={reg === 'all'} onClick={() => setReg('all')}>Everywhere</button>
          {REGIONS.map((r) => <button key={r.id} className="chip" aria-pressed={reg === r.id} onClick={() => setReg(r.id)}>{r.short}</button>)}
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4" role="listbox" aria-label="Activity categories">
            {acts.map((x, i) => {
              const on = x.id === a?.id;
              const ok = match(x);
              return (
                <Reveal key={x.id} delay={i * 0.05}>
                  <motion.button role="option" aria-selected={on} whileHover={{ y: -8, rotate: i % 2 ? 3 : -3 }} whileTap={{ scale: 0.94 }} onClick={() => setSel(x.id)} className={`group relative flex w-full flex-col items-center rounded-[1.8rem] border-[3px] border-ink p-3 text-center transition ${on ? 'shadow-[6px_6px_0_#2a1744]' : 'shadow-[3px_3px_0_#2a1744]'}`} style={{ background: BG[i % BG.length], opacity: ok ? 1 : 0.35, outline: on ? '4px solid #d81b78' : undefined, outlineOffset: 3 }}>
                    <ActivityArt k={ART[x.category]} className="h-20 w-20 transition group-hover:scale-110 sm:h-24 sm:w-24" />
                    <span className="font-display mt-1 text-[15px] leading-tight">{x.category}</span>
                  </motion.button>
                </Reveal>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {a && (
              <motion.article key={a.id} initial={{ opacity: 0, y: 24, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }} className="sticker overflow-hidden bg-white lg:sticky lg:top-24">
                <div className="grid place-items-center border-b-[3px] border-ink p-6" style={{ background: BG[idx % BG.length] }}>
                  <ActivityArt k={ART[a.category]} className="h-40 w-40 drop-shadow-[5px_5px_0_rgba(42,23,68,.25)]" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold tracking-widest uppercase text-rani">{a.category}</span>
                    <span className="tag-concept">{a.status === 'concept' ? 'Concept' : 'Confirmed'}</span>
                  </div>
                  <h3 className="font-display mt-1 text-3xl">{a.name}</h3>
                  <p className="mt-2 font-semibold text-ink/80">{a.blurb}</p>
                  <dl className="mt-4 grid gap-2 text-sm">
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-ink p-2.5"><dt className="font-extrabold tracking-wider uppercase text-ink/60">Region</dt><dd className="font-extrabold" style={{ color: a.region === 'all' ? undefined : REG_COL[a.region] }}>{a.region === 'all' ? 'All four regions' : regionById(a.region).name}</dd></div>
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-ink p-2.5"><dt className="font-extrabold tracking-wider uppercase text-ink/60">Participating club</dt><dd className="font-bold">{a.club}</dd></div>
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-ink p-2.5"><dt className="font-extrabold tracking-wider uppercase text-ink/60">How to take part</dt><dd className="font-bold">{a.participation}</dd></div>
                  </dl>
                  <div className="mt-4 flex gap-2">
                    <button className="btn btn-ghost !px-4 !py-2" onClick={() => setSel(acts[(idx + acts.length - 1) % acts.length].id)}>← Prev</button>
                    <button className="btn !px-4 !py-2" onClick={() => setSel(acts[(idx + 1) % acts.length].id)}>Next →</button>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
