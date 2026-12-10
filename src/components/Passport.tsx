import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { REGIONS, regionById } from '../data/regions';
import { Reveal, SectionTitle, Skyline, ConceptTag } from '../ui';
import { Motif } from '../scenes/Motifs';
import { STAMPS, resetStamps, toggleStamp, useStamps, type StampDef } from '../passport';
import type { MotifKey } from '../data/states';
import { Spark } from '../spark';

const STAMP_MOTIF: Record<string, MotifKey> = { n1: 'mountain', n2: 'boat', n3: 'stupa', s1: 'mask', s2: 'boat', s3: 'flower', e1: 'rhino', e2: 'lake', e3: 'tea', w1: 'camel', w2: 'palace', w3: 'textile' };
const INK: Record<string, string> = { north: '#2a5fa8', south: '#c8651a', east: '#0f8a5f', west: '#c2185b' };

function StampMark({ s, i }: { s: StampDef; i: number }) {
  const c = INK[s.region];
  const rot = ((i * 37) % 21) - 10;
  return (
    <div className="stamp-in absolute inset-0" style={{ ['--rot' as string]: `${rot}deg` }}>
      <svg viewBox="0 0 100 100" className="h-full w-full" style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#fff7e8" fillOpacity=".6" stroke={c} strokeWidth="3.5" />
        <circle cx="50" cy="50" r="40" fill="none" stroke={c} strokeWidth="1.6" strokeDasharray="2 3" />
        <g transform="translate(24 12) scale(.52)" opacity=".95"><Motif k={STAMP_MOTIF[s.id]} a={c} b="#f6a21e" /></g>
        <rect x="14" y="62" width="72" height="18" rx="4" fill={c} />
        <text x="50" y="75" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="9.5" letterSpacing=".6" fill="#fff">{s.name.toUpperCase()}</text>
        <text x="50" y="92" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="6" letterSpacing="1.4" fill={c}>WONDERLAND</text>
      </svg>
    </div>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 46 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((i) => (
        <motion.span key={i} className="absolute top-0 block h-3 w-2 rounded-sm" style={{ left: `${(i * 23) % 100}%`, background: ['#f6a21e', '#d81b78', '#0f8a8a', '#6a2c91', '#fff'][i % 5] }} initial={{ y: -20, rotate: 0, opacity: 1 }} animate={{ y: 520, rotate: 540 + i * 10, opacity: 0.9 }} transition={{ duration: 2.4 + (i % 5) * 0.3, delay: (i % 10) * 0.08, ease: 'easeIn' }} />
      ))}
    </div>
  );
}

const JOURNEY = [
  { t: 'Receive', d: 'Each child could be given a passport at the start of the day.', i: '🎟️' },
  { t: 'Explore', d: 'Wander through the four regional worlds.', i: '🧭' },
  { t: 'Participate', d: 'Join club stalls and activities.', i: '🎨' },
  { t: 'Collect stamps', d: 'Earn a stamp at each stop.', i: '🛂' },
  { t: 'Complete', d: 'Finish the cultural journey of India.', i: '🏅' },
];

export function Passport() {
  const stamps = useStamps();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(() => { try { return localStorage.getItem('anandmela-explorer') || ''; } catch { return ''; } });
  const total = STAMPS.filter((s) => stamps[s.id]).length;
  const done = total === STAMPS.length;
  const [burst, setBurst] = useState(false);
  const prev = useRef(total);
  useEffect(() => {
    if (total === STAMPS.length && prev.current < STAMPS.length) { setBurst(true); const t = setTimeout(() => setBurst(false), 4200); return () => clearTimeout(t); }
    prev.current = total;
  }, [total]);
  useEffect(() => { prev.current = total; });
  const saveName = (v: string) => { setName(v); try { localStorage.setItem('anandmela-explorer', v); } catch { /* ignore */ } };

  return (
    <section id="passport" className="relative overflow-hidden bg-[#ffe3a0] pt-28 pb-24">
      <Skyline color="#c7ecd9" kind="scallop" />
      <div className="pat-paisley absolute inset-0" aria-hidden="true" />
      <Spark id="stamp" icon="🪬" title="Stamp of luck" fact="Tap every stamp slot and watch the passport fill. Real stamps would be given by volunteers at each stall." className="top-28 right-[6%]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionTitle kicker="The explorer passport" title={<>Collect India, <span className="text-rani">one stamp at a time</span></>} sub="Imagine a travel passport for every child, with a stamp for each region they explore. Try the digital preview below – tap a slot to collect a sample stamp." />
          <ConceptTag>Digital preview of the proposed physical passport</ConceptTag>
        </div>

        {/* journey */}
        <ol className="mt-10 grid gap-3 sm:grid-cols-5">
          {JOURNEY.map((j, i) => (
            <Reveal key={j.t} delay={i * 0.07}>
              <li className="sticker-sm relative h-full bg-white p-4">
                <span className="absolute -top-3 -left-2 grid h-8 w-8 place-items-center rounded-full border-[2.5px] border-ink bg-marigold font-display">{i + 1}</span>
                <span className="text-3xl">{j.i}</span>
                <h3 className="font-display text-xl">{j.t}</h3>
                <p className="text-sm font-semibold text-ink/70">{j.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <div className="relative mt-14">
          <AnimatePresence mode="wait">
            {!open ? (
              <motion.div key="cover" initial={{ opacity: 0, rotateY: 40 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -60 }} className="perspective mx-auto w-full max-w-sm">
                <motion.button onClick={() => setOpen(true)} whileHover={{ rotateY: -12, rotateZ: -1.5, y: -6 }} whileTap={{ scale: 0.97 }} className="relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[1.6rem] border-[4px] border-ink bg-[#2b1a5a] text-[#fff7e8] shadow-[10px_10px_0_#2a1744]" aria-label="Open the passport">
                  <div className="absolute inset-3 rounded-[1.1rem] border-[3px] border-dashed border-[#f4c430]" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                    <svg viewBox="-100 -100 200 200" className="h-44 w-44" aria-hidden="true">
                      <g className="a-spin" style={{ '--t': '50s' } as React.CSSProperties}>
                        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cy="-60" rx="14" ry="32" fill={['#f4c430', '#d81b78', '#0f8a8a', '#ff6a3d'][i % 4]} stroke="#2a1744" strokeWidth="3" transform={`rotate(${i * 30})`} />)}
                      </g>
                      <circle r="34" fill="#fff7e8" stroke="#2a1744" strokeWidth="4" /><circle r="16" fill="#d81b78" stroke="#2a1744" strokeWidth="3" />
                    </svg>
                    <p className="font-display text-4xl text-[#f4c430]">PASSPORT</p>
                    <p className="text-xs font-extrabold tracking-[0.3em]">INDIAN WONDERLAND</p>
                    <p className="text-xs font-bold opacity-80">Anandmela 2026</p>
                    <span className="btn btn-enter mt-2 !px-5 !py-2 text-sm">Tap to open</span>
                  </div>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div key="inside" className="perspective" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[1.8rem] border-[4px] border-ink bg-[#fff7e8] shadow-[10px_10px_0_#2a1744] md:grid-cols-[0.8fr_1.5fr]">
                  <motion.div initial={{ rotateY: 90 }} animate={{ rotateY: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} style={{ transformOrigin: 'right center' }} className="relative border-b-[4px] border-ink bg-[#2b1a5a] p-6 text-[#fff7e8] md:border-r-[4px] md:border-b-0">
                    <p className="text-xs font-extrabold tracking-[0.25em] text-[#f4c430]">EXPLORER DETAILS</p>
                    <div className="mt-4 grid h-28 w-24 place-items-center rounded-xl border-[3px] border-dashed border-[#f4c430] text-xs font-bold text-[#f4c430]">PHOTO</div>
                    <label className="mt-4 block text-xs font-extrabold tracking-wider uppercase" htmlFor="pname">Explorer name</label>
                    <input id="pname" value={name} onChange={(e) => saveName(e.target.value)} placeholder="Type a name…" maxLength={24} className="mt-1 w-full rounded-lg border-[3px] border-[#f4c430] bg-transparent px-3 py-2 font-display text-xl text-[#fff7e8] outline-none placeholder:text-[#fff7e8]/40" />
                    <div className="mt-6">
                      <p className="text-xs font-extrabold tracking-wider uppercase">Stamps collected</p>
                      <p className="font-display text-5xl text-[#f4c430]">{total}<span className="text-2xl text-[#fff7e8]/70"> / {STAMPS.length}</span></p>
                      <div className="mt-2 h-4 overflow-hidden rounded-full border-[3px] border-[#f4c430]"><motion.div className="h-full bg-gradient-to-r from-[#8fd0f0] via-[#f6a21e] to-[#e0518e]" animate={{ width: `${(total / STAMPS.length) * 100}%` }} /></div>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      <button className="btn btn-ghost !px-4 !py-2 text-sm" onClick={() => setOpen(false)}>Close passport</button>
                      <button className="btn !px-4 !py-2 text-sm" onClick={() => { resetStamps(); }}>Reset stamps</button>
                    </div>
                  </motion.div>

                  <motion.div initial={{ rotateY: -90 }} animate={{ rotateY: 0 }} transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }} style={{ transformOrigin: 'left center' }} className="relative p-5 sm:p-7">
                    <div className="pat-paisley absolute inset-0" aria-hidden="true" />
                    <div className="relative grid gap-5 sm:grid-cols-2">
                      {REGIONS.map((r) => {
                        const mine = STAMPS.filter((s) => s.region === r.id);
                        const got = mine.filter((s) => stamps[s.id]).length;
                        return (
                          <div key={r.id} className="rounded-2xl border-[3px] border-ink bg-white/80 p-3">
                            <div className="flex items-center justify-between">
                              <h3 className="font-display text-lg" style={{ color: INK[r.id] }}>{r.short}</h3>
                              <span className="rounded-full border-2 border-ink px-2 text-xs font-extrabold" style={{ background: got === 3 ? '#f4c430' : '#fff' }}>{got === 3 ? '★ Complete' : `${got}/3`}</span>
                            </div>
                            <div className="mt-2 grid grid-cols-3 gap-2">
                              {mine.map((s, k) => {
                                const has = !!stamps[s.id];
                                return (
                                  <button key={s.id} onClick={() => toggleStamp(s.id)} aria-pressed={has} aria-label={`${s.name} stamp, ${has ? 'collected' : 'empty'}. ${s.hint}`} title={s.hint} className="relative aspect-square rounded-full border-[2.5px] border-dashed border-ink/40 bg-[#fff7e8] transition hover:scale-105 hover:border-ink">
                                    {has ? <StampMark s={s} i={k + r.id.length} /> : <span className="absolute inset-0 grid place-items-center text-center text-[10px] leading-tight font-extrabold text-ink/40">{s.name}</span>}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <p className="relative mt-4 text-xs font-bold text-ink/60">Sample stamps for demonstration only. Real stamp designs and stops will be confirmed by the organisers.</p>
                  </motion.div>
                  {burst && <Confetti />}
                </div>
                <AnimatePresence>
                  {done && (
                    <motion.div initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="sticker mx-auto mt-8 max-w-2xl bg-[#fff3b0] p-8 text-center">
                      <p className="text-4xl">🏅</p>
                      <h3 className="font-display text-3xl sm:text-4xl">{name ? `${name} is a ` : 'You are a '}Wonder Explorer!</h3>
                      <p className="mt-2 font-bold">All four regions explored – North, South, East &amp; Northeast and West. That is what a completed cultural journey could feel like.</p>
                      <p className="mt-2 text-xs font-bold text-ink/60">Digital preview – the physical certificate, if any, will be confirmed by the organisers.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-6 text-center text-sm font-bold text-ink/70">Tip: open a region from the map and use “Collect sample stamp” – it stamps this passport too. {regionById('north').name}, {regionById('south').short}… collect them all.</p>
      </div>
    </section>
  );
}
