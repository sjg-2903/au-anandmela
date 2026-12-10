import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { REGIONS, regionById, type RegionId } from '../data/regions';
import { useContent } from '../store';
import { RegionScene } from '../scenes';
import { Motif } from '../scenes/Motifs';
import { ClubLogo } from './ClubLogo';
import { SoundButton } from './Sound';
import { ConceptTag } from '../ui';
import { STAMPS, toggleStamp, useStamps } from '../passport';
import type { StateInfo } from '../data/states';

const FIELDS: { key: keyof StateInfo; label: string; icon: string }[] = [
  { key: 'art', label: 'Traditional art', icon: '🎨' },
  { key: 'craft', label: 'Handicrafts', icon: '🧵' },
  { key: 'folk', label: 'Folk traditions', icon: '💃' },
  { key: 'festival', label: 'Festivals', icon: '🎉' },
  { key: 'architecture', label: 'Architecture', icon: '🏛️' },
  { key: 'game', label: 'Traditional games', icon: '🎲' },
  { key: 'geography', label: 'Geography', icon: '⛰️' },
  { key: 'fact', label: 'Did you know?', icon: '✨' },
];

function FactCard({ label, icon, text, main, accent, open, onToggle }: { label: string; icon: string; text: string; main: string; accent: string; open: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} aria-pressed={open} aria-label={`${label}: ${open ? text : 'tap to reveal'}`} className="perspective relative min-h-[200px] w-full cursor-pointer text-left">
      <motion.div className="preserve-3d absolute inset-0" animate={{ rotateY: open ? 180 : 0 }} transition={{ type: 'spring', stiffness: 120, damping: 16 }}>
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border-[3px] border-ink p-4 text-center shadow-[5px_5px_0_#2a1744]" style={{ background: main, color: '#fff' }}>
          <span className="grid h-16 w-16 place-items-center rounded-full border-[3px] border-ink bg-[#fff7e8] text-3xl">{icon}</span>
          <span className="font-display text-xl drop-shadow-[0_2px_0_rgba(0,0,0,.4)]">{label}</span>
          <span className="text-[11px] font-extrabold tracking-widest uppercase opacity-90">Tap to reveal</span>
        </div>
        <div className="backface-hidden absolute inset-0 overflow-auto rounded-2xl border-[3px] border-ink bg-white p-4 shadow-[5px_5px_0_#2a1744]" style={{ transform: 'rotateY(180deg)' }}>
          <p className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase" style={{ color: main }}><span className="text-lg">{icon}</span>{label}</p>
          <p className="mt-2 text-[15px] leading-snug font-bold text-ink">{text}</p>
          <span className="mt-2 block h-1.5 w-12 rounded-full" style={{ background: accent }} />
        </div>
      </motion.div>
    </button>
  );
}

export function RegionWorld({ regionId, initialState, onClose, onSwitch }: { regionId: RegionId; initialState?: string; onClose: () => void; onSwitch: (id: RegionId) => void }) {
  const { content } = useContent();
  const r = regionById(regionId);
  const states = content.states.filter((s) => s.region === regionId);
  const [sid, setSid] = useState<string>(initialState && states.some((s) => s.id === initialState) ? initialState : states[0]?.id);
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const st = states.find((s) => s.id === sid) ?? states[0];
  const closeRef = useRef<HTMLButtonElement>(null);
  const stamps = useStamps();
  const nextIdx = (REGIONS.findIndex((x) => x.id === regionId) + 1) % REGIONS.length;
  const next = REGIONS[nextIdx];
  const clubs = content.clubs.filter((c) => c.region === regionId);
  const acts = content.activities.filter((a) => a.region === regionId || a.region === 'all');
  const mainText = regionId === 'south' ? '#b3560d' : r.palette.main;
  const cardMain = regionId === 'south' ? '#c8651a' : regionId === 'west' ? '#c2185b' : r.palette.main;
  const myStamps = STAMPS.filter((s) => s.region === regionId);
  const nextStamp = myStamps.find((s) => !stamps[s.id]);

  useEffect(() => { closeRef.current?.focus(); }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);

  const key = st?.id ?? '';
  const allOpen = FIELDS.every((f) => opened[`${key}-${f.key}`]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${r.name} – ${r.world}`}
      className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain"
      style={{ background: r.palette.light, color: '#2a1744' }}
      initial={{ clipPath: 'circle(0% at 50% 40%)' }}
      animate={{ clipPath: 'circle(150% at 50% 40%)' }}
      exit={{ clipPath: 'circle(0% at 50% 40%)', transition: { duration: 0.55 } }}
      transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
    >
      {/* hero */}
      <div className="relative h-[58vh] min-h-[380px] border-b-[4px] border-ink">
        <RegionScene id={regionId} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3 sm:p-5">
          <div className="flex gap-2">
            {REGIONS.map((x) => (
              <button key={x.id} onClick={() => onSwitch(x.id)} aria-label={`Go to ${x.name}`} aria-current={x.id === regionId} className={`rounded-full border-[2.5px] border-ink px-3 py-1.5 text-xs font-extrabold sm:text-sm ${x.id === regionId ? 'bg-ink text-white' : 'bg-white/90 hover:bg-marigold'}`}>{x.short}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <SoundButton compact />
            <button ref={closeRef} onClick={onClose} className="rounded-full border-[3px] border-ink bg-marigold px-4 py-2 font-extrabold shadow-[3px_3px_0_#2a1744] hover:bg-white" aria-label="Close regional experience">✕ Close</button>
          </div>
        </div>
        <motion.div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-8 sm:px-6" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7, duration: 0.7 }}>
          <p className="text-xs font-extrabold tracking-[0.22em] text-white uppercase drop-shadow-[0_2px_0_#2a1744] sm:text-sm">Zone {REGIONS.findIndex((x) => x.id === regionId) + 1} of 4 · {r.world}</p>
          <h2 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] leading-none text-white" style={{ textShadow: '3px 3px 0 #2a1744, -2px -2px 0 #2a1744, 2px -2px 0 #2a1744, -2px 2px 0 #2a1744' }}>{r.name}</h2>
          <p className="mt-2 max-w-xl text-lg font-bold text-white drop-shadow-[0_2px_0_#2a1744]">{r.tagline}</p>
        </motion.div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* world intro */}
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-lg leading-relaxed font-bold">{r.blurb}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[r.palette.main, r.palette.accent, r.palette.extra, r.palette.dark].map((c) => <span key={c} className="h-9 w-9 rounded-full border-[3px] border-ink" style={{ background: c }} aria-hidden="true" />)}
              <span className="ml-1 self-center text-sm font-extrabold">{r.palette.names}</span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button className="btn" disabled={!nextStamp} onClick={() => nextStamp && toggleStamp(nextStamp.id, true)} style={{ opacity: nextStamp ? 1 : 0.7 }}>
                🛂 {nextStamp ? `Collect sample stamp: ${nextStamp.name}` : 'All sample stamps collected here!'}
              </button>
              <ConceptTag>Digital passport preview</ConceptTag>
            </div>
          </div>
          <div className="sticker bg-white p-5">
            <div className="flex items-center justify-between gap-2"><h3 className="font-display text-xl">How this zone is decorated</h3><ConceptTag>Concept</ConceptTag></div>
            <ul className="mt-3 grid gap-1.5 text-sm font-bold sm:grid-cols-2">
              {r.decorations.map((d) => <li key={d} className="flex gap-2"><span style={{ color: mainText }}>◆</span>{d}</li>)}
            </ul>
            <p className="mt-4 text-xs font-extrabold tracking-widest uppercase" style={{ color: mainText }}>Ambient effects</p>
            <p className="text-sm font-semibold">{r.effects.join(' · ')}</p>
          </div>
        </div>

        {/* states */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="kicker" style={{ color: mainText }}>State explorer</span>
              <h3 className="font-display mt-3 text-4xl">Discover the states of {r.short}</h3>
            </div>
            <span className="rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-extrabold">Proposed grouping – editable by the organisers</span>
          </div>
          <div className="mt-6 flex gap-2 overflow-x-auto pb-3 hide-scroll" role="tablist" aria-label="States">
            {states.map((s) => (
              <button key={s.id} role="tab" aria-selected={s.id === sid} onClick={() => setSid(s.id)} className={`flex shrink-0 items-center gap-2 rounded-full border-[2.5px] border-ink py-1.5 pr-4 pl-1.5 font-extrabold whitespace-nowrap transition ${s.id === sid ? 'bg-ink text-white' : 'bg-white hover:-translate-y-0.5'}`}>
                <Motif k={s.motif} a={r.palette.main} b={r.palette.accent} className="h-8 w-8 rounded-full bg-[#fff7e8]" />
                {s.name}
              </button>
            ))}
          </div>

          {st && (
            <motion.div key={st.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-4 grid gap-6 lg:grid-cols-[320px_1fr]">
              <div className="sticker overflow-hidden bg-white lg:sticky lg:top-4 lg:self-start">
                <div className="relative grid place-items-center border-b-[3px] border-ink p-6" style={{ background: `linear-gradient(160deg, ${r.palette.accent}55, ${r.palette.light})` }}>
                  <div className="absolute inset-0 pat-dots opacity-20" style={{ color: r.palette.main }} aria-hidden="true" />
                  <Motif k={st.motif} a={r.palette.main} b={r.palette.accent} className="relative h-44 w-44 drop-shadow-[5px_5px_0_rgba(42,23,68,.25)]" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-extrabold tracking-widest uppercase" style={{ color: mainText }}>State illustration · {r.short}</p>
                  <h4 className="font-display mt-1 text-3xl">{st.name}</h4>
                  <p className="mt-1 font-bold text-ink/75">{st.tagline}</p>
                  <button className="chip mt-4" onClick={() => setOpened((o) => { const n = { ...o }; FIELDS.forEach((f) => { n[`${key}-${f.key}`] = !allOpen; }); return n; })}>{allOpen ? 'Hide all cards' : 'Reveal all cards'}</button>
                </div>
              </div>
              <div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {FIELDS.map((f) => (
                    <FactCard key={`${key}-${f.key}`} label={f.label} icon={f.icon} text={String(st[f.key])} main={cardMain} accent={r.palette.accent} open={!!opened[`${key}-${f.key}`]} onToggle={() => setOpened((o) => ({ ...o, [`${key}-${f.key}`]: !o[`${key}-${f.key}`] }))} />
                  ))}
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border-[2.5px] border-ink bg-[#e8f1ff] p-4">
                    <p className="text-[11px] font-extrabold tracking-widest uppercase text-[#2a5fa8]">General cultural information</p>
                    <p className="mt-1 text-sm font-semibold">Everything in the cards above is background research about {st.name}. It is not a list of what will be at the event.</p>
                  </div>
                  <div className="rounded-2xl border-[2.5px] border-dashed border-ink bg-[#fff3b0] p-4">
                    <p className="text-[11px] font-extrabold tracking-widest uppercase">At Anandmela 2026 · {st.eventActivities.length ? 'Confirmed' : 'To be confirmed'}</p>
                    {st.eventActivities.length ? (
                      <ul className="mt-1 list-disc pl-5 text-sm font-bold">{st.eventActivities.map((a) => <li key={a}>{a}</li>)}</ul>
                    ) : (
                      <p className="mt-1 text-sm font-semibold">No activity for {st.name} has been confirmed yet. Clubs in this zone will add their stalls here.</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* clubs & activities */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          <div>
            <span className="kicker" style={{ color: mainText }}>Clubs in this zone</span>
            <h3 className="font-display mt-3 text-3xl">Who will bring {r.short} to life?</h3>
            <p className="mt-2 text-sm font-semibold text-ink/70">{r.clubFocus} Names below are placeholders until allocations are confirmed.</p>
            <ul className="mt-4 space-y-2">
              {clubs.slice(0, 5).map((c) => (
                <li key={c.id} className="flex items-center gap-3 rounded-2xl border-[2.5px] border-ink bg-white p-2.5">
                  <ClubLogo club={c} size={46} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold">{c.name}</p>
                    <p className="truncate text-xs font-bold text-ink/60">{c.element}</p>
                  </div>
                  <span className="tag-concept ml-auto shrink-0">{c.status === 'concept' ? 'Concept' : c.status === 'confirmed' ? 'Confirmed' : 'Placeholder'}</span>
                </li>
              ))}
            </ul>
            <a href="#clubs" onClick={onClose} className="btn btn-ghost mt-4">Open the full club directory →</a>
          </div>
          <div>
            <span className="kicker" style={{ color: mainText }}>What children could do here</span>
            <h3 className="font-display mt-3 text-3xl">Activity ideas</h3>
            <ul className="mt-4 space-y-2">
              {acts.map((a) => (
                <li key={a.id} className="rounded-2xl border-[2.5px] border-ink bg-white p-3">
                  <div className="flex flex-wrap items-center gap-2"><b className="font-display text-lg">{a.name}</b><span className="tag-concept">{a.status === 'concept' ? 'Concept' : 'Confirmed'}</span></div>
                  <p className="text-sm font-semibold text-ink/75">{a.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-3xl border-[3px] border-ink p-6" style={{ background: `linear-gradient(100deg, ${r.palette.accent}66, ${next.palette.accent}66)` }}>
          <p className="font-display text-2xl">Ready for the next world?</p>
          <div className="flex gap-3">
            <button className="btn btn-ghost" onClick={onClose}>Back to the map</button>
            <button className="btn" onClick={() => onSwitch(next.id)}>Travel to {next.name} →</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
