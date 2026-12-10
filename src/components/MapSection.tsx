import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INDIA_PATHS, MAP_H, MAP_W } from '../data/indiaMap';
import { REGIONS, regionById, type RegionId } from '../data/regions';
import { useContent } from '../store';
import { RegionScene } from '../scenes';
import { SectionTitle, Reveal, useUi } from '../ui';
import { useSound } from '../sound';
import { Countdown } from './Countdown';
import { TBA } from '../data/content';

export const MAP_COLORS: Record<RegionId, string> = { north: '#7ec4ea', south: '#f6b73c', east: '#2fb37a', west: '#e0518e' };

export function MapSection() {
  const { content } = useContent();
  const { openRegion } = useUi();
  const { setScene } = useSound();
  const [hover, setHover] = useState<RegionId | null>(null);
  const [selected, setSelected] = useState<RegionId | null>(null);
  const [stateId, setStateId] = useState<string | null>(null);
  const [tip, setTip] = useState<string>('');

  const active = hover ?? selected;
  const stateName = (id: string) => content.states.find((s) => s.id === id)?.name ?? id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const labels = useMemo(() => REGIONS.map((r) => {
    const pts = r.mapIds.map((m) => INDIA_PATHS[m]).filter(Boolean);
    const cx = pts.reduce((a, p) => a + p.cx, 0) / pts.length;
    const cy = pts.reduce((a, p) => a + p.cy, 0) / pts.length;
    return { id: r.id, cx, cy };
  }), []);

  const choose = (id: RegionId, st?: string) => {
    setSelected(id);
    setStateId(st ?? null);
    setScene(id);
  };

  const groups = [...REGIONS].sort((a) => (a.id === active ? 1 : -1));
  const sel = selected ? regionById(selected) : null;
  const selStates = sel ? content.states.filter((s) => s.region === sel.id) : [];

  return (
    <section id="reveal" className="relative overflow-hidden bg-[#2a1744] py-24 text-[#fff7e8]">
      <div className="pat-jaali absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className="absolute rounded-full" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, width: 6 + (i % 4) * 3, height: 6 + (i % 4) * 3, background: ['#f6a21e', '#d81b78', '#8fd0f0', '#2fb37a'][i % 4], opacity: 0.35, animation: `bob ${4 + (i % 5)}s ease-in-out ${-i}s infinite alternate` }} />
        ))}
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle light kicker="Scene 2 · The Reveal" title={<>One India. Four regions. <span className="text-[#ffd36b]">Countless stories.</span></>} sub="Anandmela 2026 turns the Ahmedabad University campus into four regional worlds. Tap a region on the map to light it up, then step inside." />
        <Reveal delay={0.1} className="mt-6 flex flex-wrap items-center gap-4">
          <div className="rounded-2xl border-2 border-dashed border-[#ffd36b] px-4 py-2 text-sm font-bold">
            <span className="text-[#ffd36b]">Event date: </span>{content.event.dateLabel || TBA}
          </div>
          <Countdown date={content.event.date} />
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <Reveal className="relative mx-auto w-full max-w-[560px]">
            <div className="relative rounded-[2.5rem] border-[3px] border-[#ffd36b]/70 bg-[#3b2a7a]/60 p-4 sm:p-6">
              <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="block h-auto w-full" role="group" aria-label="Illustrated map of India divided into four Anandmela regions. Select a region.">
                <defs>
                  <filter id="mapShadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="9" stdDeviation="0" floodColor="#000" floodOpacity=".35" /></filter>
                </defs>
                <g opacity=".25">
                  {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0,${80 + i * 90} H${MAP_W}`} stroke="#fff" strokeWidth=".8" strokeDasharray="3 8" />)}
                </g>
                {groups.map((r) => {
                  const isActive = active === r.id;
                  const dim = active && !isActive;
                  return (
                    <g key={r.id} style={{ transform: isActive ? 'translateY(-9px)' : 'none', transition: 'transform .35s cubic-bezier(.2,.8,.3,1), opacity .3s', opacity: dim ? 0.38 : 1, filter: isActive ? 'url(#mapShadow)' : undefined }}>
                      {r.mapIds.map((m) => {
                        const p = INDIA_PATHS[m];
                        if (!p) return null;
                        const isSel = stateId === m;
                        return (
                          <path
                            key={m}
                            d={p.d}
                            fill={isSel ? '#fff7e8' : MAP_COLORS[r.id]}
                            stroke="#2a1744"
                            strokeWidth={isActive ? 1.8 : 1.1}
                            strokeLinejoin="round"
                            className="cursor-pointer outline-none transition-[fill] duration-200 hover:brightness-110 focus-visible:brightness-125"
                            tabIndex={0}
                            role="button"
                            aria-label={`${stateName(m)}, ${r.name}`}
                            onMouseEnter={() => { setHover(r.id); setTip(`${stateName(m)} · ${r.name}`); }}
                            onMouseLeave={() => { setHover(null); setTip(''); }}
                            onFocus={() => { setHover(r.id); setTip(`${stateName(m)} · ${r.name}`); }}
                            onBlur={() => setHover(null)}
                            onClick={() => choose(r.id, content.states.some((s) => s.id === m) ? m : undefined)}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(r.id, content.states.some((s) => s.id === m) ? m : undefined); } }}
                          />
                        );
                      })}
                    </g>
                  );
                })}
                {labels.map((l) => {
                  const r = regionById(l.id);
                  const w = r.short.length * 9 + 26;
                  return (
                    <g key={l.id} transform={`translate(${l.cx} ${l.cy + (l.id === 'north' ? -20 : 0)})`} className="cursor-pointer" onClick={() => choose(l.id)} onMouseEnter={() => setHover(l.id)} onMouseLeave={() => setHover(null)} style={{ transition: 'transform .3s' }}>
                      <rect x={-w / 2} y="-15" width={w} height="30" rx="15" fill="#2a1744" stroke="#fff7e8" strokeWidth="2" />
                      <text textAnchor="middle" y="5" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="13" letterSpacing="1.2" fill="#fff7e8">{r.short.toUpperCase()}</text>
                    </g>
                  );
                })}
                <g transform="translate(86 690)"><g style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'spin 60s linear infinite' }}>
                  <circle r="34" fill="none" stroke="#ffd36b" strokeWidth="1.5" strokeDasharray="2 5" />
                  <path d="M0,-30 L6,0 L0,30 L-6,0Z M-30,0 L0,-6 L30,0 L0,6Z" fill="#ffd36b" opacity=".85" />
                </g></g>
              </svg>
              <p className="pointer-events-none absolute bottom-3 left-4 min-h-6 rounded-full bg-[#fff7e8] px-3 py-0.5 text-xs font-extrabold text-ink" aria-live="polite">{tip || 'Hover or tap a state'}</p>
              <p className="absolute right-4 bottom-3 max-w-[48%] text-right text-[9px] leading-tight font-bold opacity-70">Stylised, simplified map for illustration only – not an authoritative boundary map.</p>
            </div>
          </Reveal>

          <div>
            <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Choose a region">
              {REGIONS.map((r) => (
                <button key={r.id} className="chip" style={{ color: selected === r.id ? undefined : '#2a1744' }} aria-pressed={selected === r.id} onMouseEnter={() => setHover(r.id)} onMouseLeave={() => setHover(null)} onClick={() => choose(r.id)}>
                  <span className="h-3 w-3 rounded-full border-2 border-ink" style={{ background: MAP_COLORS[r.id] }} />
                  {r.name}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              {sel ? (
                <motion.div key={sel.id} initial={{ opacity: 0, y: 24, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45 }} className="sticker overflow-hidden bg-[#fff7e8] text-ink">
                  <div className="aspect-[16/9] border-b-[3px] border-ink">
                    <RegionScene id={sel.id} className="h-full w-full" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-extrabold tracking-widest uppercase" style={{ color: sel.palette.accent === '#8fd0f0' ? '#2a5fa8' : sel.palette.accent }}>{sel.world}</p>
                    <h3 className="font-display mt-1 text-3xl">{sel.name}</h3>
                    <p className="mt-2 font-semibold text-ink/80">{sel.blurb}</p>
                    <p className="mt-2 text-sm font-bold text-ink/60">Palette: {sel.palette.names}</p>
                    {stateId && (
                      <div className="mt-3 rounded-2xl border-2 border-ink bg-white p-3 text-sm font-bold">
                        You picked <span className="text-rani">{stateName(stateId)}</span> – {selStates.find((s) => s.id === stateId)?.tagline}.
                      </div>
                    )}
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button className="btn" onClick={() => openRegion(sel.id, stateId ?? undefined)}>{stateId ? `Discover ${stateName(stateId)}` : `Step into ${sel.short}`} →</button>
                      {stateId && <button className="btn btn-ghost" onClick={() => openRegion(sel.id)}>See all {sel.short} states</button>}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-[2rem] border-[3px] border-dashed border-[#ffd36b]/70 p-6 sm:p-8">
                  <h3 className="font-display text-2xl text-[#ffd36b]">How the worlds fit together</h3>
                  <ol className="mt-4 space-y-4 font-bold">
                    <li className="flex gap-3"><span className="font-display text-3xl text-[#ffd36b]">1</span><span><b className="font-display">The decorations create the four worlds.</b><br /><span className="font-semibold opacity-80">Snow peaks, tropical temples, green forests and desert dunes – built across the campus.</span></span></li>
                    <li className="flex gap-3"><span className="font-display text-3xl text-[#ffd36b]">2</span><span><b className="font-display">The clubs bring the worlds to life.</b><br /><span className="font-semibold opacity-80">Each club explores the states of its region and builds an interactive stall.</span></span></li>
                    <li className="flex gap-3"><span className="font-display text-3xl text-[#ffd36b]">3</span><span><b className="font-display">The activities help children discover India.</b><br /><span className="font-semibold opacity-80">Games, crafts, stories, music and food – each linked to a region.</span></span></li>
                  </ol>
                  <p className="mt-5 rounded-full bg-[#ffd36b] px-4 py-2 text-center text-sm font-extrabold text-ink">👈 Tap any state on the map to begin</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
