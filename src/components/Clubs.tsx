import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { REGIONS, regionById, type RegionId } from '../data/regions';
import { useContent } from '../store';
import { Reveal, SectionTitle, Skyline, ConceptTag, useUi } from '../ui';
import { ClubLogo } from './ClubLogo';
import { Modal } from './Modal';
import { StallArt } from '../scenes';
import { STAMPS, toggleStamp, useStamps } from '../passport';
import { Spark } from '../spark';
import type { Club } from '../data/content';

const RC: Record<RegionId, { a: string; b: string }> = {
  north: { a: '#2a5fa8', b: '#8fd0f0' }, south: { a: '#e8a317', b: '#d9541e' }, east: { a: '#0f8a5f', b: '#c0222f' }, west: { a: '#e0218a', b: '#f6a21e' },
};

const STEPS = [
  { n: 1, t: 'Explore', d: 'Discover the states and their unique identities.', i: '🧭', ex: 'A fine-arts club looks at the states of the West zone – Gujarat and Rajasthan among them.' },
  { n: 2, t: 'Connect', d: 'Connect a cultural element with the club\'s expertise.', i: '🔗', ex: 'It spots Bandhani tie-dye dots and sees how they link with its own craft skills.' },
  { n: 3, t: 'Create', d: 'Design an interactive stall or experience.', i: '🛠️', ex: 'It designs a stall where children can try making dotted patterns themselves.' },
  { n: 4, t: 'Share', d: 'Help children discover and experience Indian culture.', i: '🎉', ex: 'Children leave with their own pattern – and a little knowledge of where it comes from.' },
];

interface Sample { region: RegionId; sign: string; club: string; element: string; intro: string; steps: string[]; takeaway: string }
const SAMPLES: Sample[] = [
  { region: 'west', sign: 'PATTERN STUDIO', club: 'Fine Arts Club (concept)', element: 'Bandhani-inspired artwork', intro: 'Sample demonstration: a stall built around the dotted patterns of Bandhani.', steps: ['Look at colourful tie-dye dots and learn where the craft comes from.', 'Choose your colours and decide where each dot goes.', 'Design a pattern of your own to keep.'], takeaway: 'Children could take home their own dotted pattern design.' },
  { region: 'north', sign: 'GAME GULLY', club: 'Sports Club (concept)', element: 'Traditional regional games', intro: 'Sample demonstration: a stall that lets children try a traditional game.', steps: ['Meet a traditional game and hear which part of India it comes from.', 'Play a friendly round with a volunteer.', 'Teach the game to a new friend.'], takeaway: 'Children could learn a game they can play anywhere – with no equipment.' },
  { region: 'south', sign: 'RHYTHM CORNER', club: 'Music Club (concept)', element: 'Traditional instruments', intro: 'Sample demonstration: a stall to hear and touch traditional instruments.', steps: ['Listen to the sound of an instrument and guess how it is played.', 'Try a simple rhythm yourself.', 'Join a group rhythm circle.'], takeaway: 'Children could discover how many different sounds India makes.' },
  { region: 'east', sign: 'STORY TENT', club: 'Literature Club (concept)', element: 'Regional folklore', intro: 'Sample demonstration: a cosy story tent with folk tales.', steps: ['Sit down and listen to a short folk tale from the region.', 'Spot the hero, the helper and the surprise.', 'Draw your favourite character.'], takeaway: 'Children could carry home a story to retell.' },
];

function DotDesigner() {
  const cols = ['transparent', '#e0218a', '#f4c430', '#fff7e8', '#0f8a8a'];
  const [cells, setCells] = useState<number[]>(() => Array(36).fill(0));
  return (
    <div>
      <div className="mx-auto grid w-fit grid-cols-6 gap-1.5 rounded-2xl border-[3px] border-ink bg-[#3b2a7a] p-3" role="group" aria-label="Pattern designer: tap dots to change their colour">
        {cells.map((c, i) => (
          <button key={i} aria-label={`Dot ${i + 1}`} onClick={() => setCells((p) => p.map((v, k) => (k === i ? (v + 1) % cols.length : v)))} className="h-9 w-9 rounded-full border-2 border-dashed border-white/30 transition hover:scale-110 sm:h-10 sm:w-10" style={{ background: cols[c], borderStyle: c ? 'solid' : 'dashed', borderColor: c ? '#2a1744' : 'rgba(255,255,255,.35)' }} />
        ))}
      </div>
      <p className="mt-2 text-center text-xs font-bold text-ink/60">Tap a dot to change its colour. <button className="underline" onClick={() => setCells(Array(36).fill(0))}>Clear</button></p>
    </div>
  );
}

function StallModal({ s, onClose }: { s: Sample; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const stamps = useStamps();
  const stamp = STAMPS.find((x) => x.region === s.region && !stamps[x.id]);
  const r = regionById(s.region);
  const last = step >= s.steps.length;
  return (
    <Modal onClose={onClose} label={`Sample stall: ${s.sign}`}>
      <div className="grid sm:grid-cols-[210px_1fr]">
        <div className="grid place-items-center border-b-[3px] border-ink p-4 sm:border-r-[3px] sm:border-b-0" style={{ background: `${r.palette.accent}55` }}>
          <StallArt a={RC[s.region].a} b={RC[s.region].b} sign={s.sign} className="w-full" />
        </div>
        <div className="p-6 pt-12 sm:pt-6">
          <div className="flex flex-wrap items-center gap-2"><ConceptTag>Sample demonstration</ConceptTag><span className="text-xs font-extrabold tracking-wider uppercase text-ink/60">{r.name}</span></div>
          <h3 className="font-display mt-2 text-3xl">{s.sign}</h3>
          <p className="mt-1 text-sm font-bold text-ink/70">{s.club} · {s.element}</p>
          <p className="mt-3 font-semibold">{s.intro} <i>No real club or activity is confirmed here.</i></p>
        </div>
      </div>
      <div className="border-t-[3px] border-ink bg-white p-6">
        <ol className="flex gap-2" aria-label="Stall steps">
          {s.steps.map((_, i) => <li key={i} className={`h-2 flex-1 rounded-full border-2 border-ink ${i <= step ? 'bg-marigold' : 'bg-white'}`} />)}
        </ol>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="mt-4 min-h-[110px]">
            {!last ? (
              <>
                <p className="text-xs font-extrabold tracking-widest uppercase text-rani">Step {step + 1} of {s.steps.length}</p>
                <p className="font-display mt-1 text-2xl">{s.steps[step]}</p>
                {s.region === 'west' && step === 2 && <div className="mt-4"><DotDesigner /></div>}
              </>
            ) : (
              <>
                <p className="text-xs font-extrabold tracking-widest uppercase text-rani">What children take away</p>
                <p className="font-display mt-1 text-2xl">{s.takeaway}</p>
                <button className="btn mt-4" disabled={!stamp} onClick={() => stamp && toggleStamp(stamp.id, true)}>🛂 {stamp ? `Collect sample stamp: ${stamp.name}` : 'All sample stamps collected'}</button>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="mt-4 flex justify-between">
          <button className="btn btn-ghost" disabled={step === 0} onClick={() => setStep((x) => Math.max(0, x - 1))}>← Back</button>
          {!last ? <button className="btn" onClick={() => setStep((x) => x + 1)}>{step === s.steps.length - 1 ? 'Finish' : 'Next step'} →</button> : <button className="btn btn-ghost" onClick={() => setStep(0)}>Replay</button>}
        </div>
      </div>
    </Modal>
  );
}

function ClubModal({ c, onClose }: { c: Club; onClose: () => void }) {
  const r = regionById(c.region);
  const rows: [string, string][] = [
    ['Assigned region', r.name],
    ['State or cultural element', `${c.state} — ${c.element}`],
    ['Activity description', c.description],
    ['What children can experience', c.experience],
    ['Stall location', c.stall || 'To be confirmed'],
  ];
  return (
    <Modal onClose={onClose} label={`Club profile: ${c.name}`}>
      <div className="flex items-center gap-4 border-b-[3px] border-ink p-6 pr-16" style={{ background: `${r.palette.accent}55` }}>
        <ClubLogo club={c} size={84} />
        <div>
          <p className="text-xs font-extrabold tracking-widest uppercase text-ink/70">Club profile</p>
          <h3 className="font-display text-2xl leading-tight sm:text-3xl">{c.name}</h3>
          <span className="tag-concept mt-2 inline-block">{c.status === 'confirmed' ? 'Confirmed' : c.status === 'concept' ? 'Concept example – not a confirmed allocation' : 'Placeholder – to be filled in'}</span>
        </div>
      </div>
      <dl className="grid gap-4 p-6">
        {rows.map(([k, v]) => (
          <div key={k} className="rounded-2xl border-2 border-ink bg-white p-3">
            <dt className="text-[11px] font-extrabold tracking-widest uppercase text-rani">{k}</dt>
            <dd className="mt-0.5 font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      {c.status !== 'confirmed' && <p className="px-6 pb-6 text-xs font-bold text-ink/60">Organisers: edit this profile, logo and allocation in the Admin panel (<code>#/admin</code> → Clubs).</p>}
    </Modal>
  );
}

export function Clubs() {
  const { content } = useContent();
  const { openRegion } = useUi();
  const [step, setStep] = useState(0);
  const [filter, setFilter] = useState<'all' | RegionId>('all');
  const [q, setQ] = useState('');
  const [limit, setLimit] = useState(12);
  const [club, setClub] = useState<Club | null>(null);
  const [stall, setStall] = useState<Sample | null>(null);
  const clubs = content.clubs;
  const list = useMemo(() => clubs.filter((c) => (filter === 'all' || c.region === filter) && (!q || `${c.name} ${c.state} ${c.element}`.toLowerCase().includes(q.toLowerCase()))), [clubs, filter, q]);
  const counts = (id: RegionId) => clubs.filter((c) => c.region === id).length;

  return (
    <section id="clubs" className="relative overflow-hidden bg-[#fff7e8] pt-28 pb-24">
      <Skyline color="#ffd9c4" kind="zigzag" />
      <Spark id="loom" icon="🧵" title="Loom magic" fact="Many Indian textiles – from Patola to Kanjeevaram – are woven by hand on looms, one thread at a time." className="top-28 right-[5%]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle kicker="The clubs" title={<>Discover India <span className="text-rani">through our clubs</span></>} sub={<><b className="text-ink">{clubs.length} clubs. Four regions. Countless cultural discoveries.</b><br />Participating university clubs are assigned to one of the four regional zones. Each club explores the states of its zone, finds a unique cultural element that connects with its own expertise and turns it into an interactive stall for children.</>} />

        {/* relationship */}
        <Reveal className="mt-12">
          <div className="grid gap-0 overflow-hidden rounded-[2rem] border-[3px] border-ink shadow-[8px_8px_0_#2a1744] md:grid-cols-3">
            {[
              { h: 'The decorations create the four worlds.', p: 'Snow peaks, temples, rainforests and dunes transform the campus.', c: '#2a1744', t: '#fff7e8', n: '01' },
              { h: 'The clubs bring the worlds to life.', p: 'Each club turns a cultural element into an interactive stall.', c: '#d81b78', t: '#fff', n: '02' },
              { h: 'The activities help children discover India.', p: 'Playing, making, listening and tasting – learning without noticing.', c: '#f6a21e', t: '#2a1744', n: '03' },
            ].map((x) => (
              <div key={x.n} className="relative p-7" style={{ background: x.c, color: x.t }}>
                <span className="font-display text-6xl opacity-30">{x.n}</span>
                <h3 className="font-display -mt-2 text-2xl leading-tight">{x.h}</h3>
                <p className="mt-2 font-semibold opacity-90">{x.p}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* steps */}
        <div className="mt-20">
          <h3 className="font-display text-3xl sm:text-4xl">How a club makes a stall</h3>
          <div className="relative mt-8 grid gap-5 md:grid-cols-4">
            <div className="absolute top-12 right-[12%] left-[12%] hidden border-t-[4px] border-dashed border-ink/40 md:block" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <button onClick={() => setStep(i)} aria-pressed={step === i} className={`sticker relative w-full p-5 text-left transition hover:-translate-y-1 ${step === i ? 'bg-marigold' : 'bg-white'}`}>
                  <span className="grid h-20 w-20 place-items-center rounded-full border-[3px] border-ink bg-[#fff7e8] text-4xl">{s.i}</span>
                  <p className="font-display mt-3 text-sm tracking-widest text-ink/60">STEP {s.n}</p>
                  <h4 className="font-display text-3xl uppercase">{s.t}</h4>
                  <p className="mt-1 text-[15px] font-bold leading-snug">{s.d}</p>
                </button>
              </Reveal>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border-[2.5px] border-dashed border-ink bg-[#fff3b0] p-4">
              <ConceptTag>Concept example</ConceptTag>
              <p className="font-bold"><span className="font-display text-lg">{STEPS[step].t}:</span> {STEPS[step].ex}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* virtual stalls */}
        <div className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="kicker text-rani">Virtual stall preview</span>
              <h3 className="font-display mt-3 text-3xl sm:text-4xl">Peek inside a stall</h3>
              <p className="mt-2 max-w-xl font-semibold text-ink/75">Tap a stall to see the kind of experience a club could create. These four are <b>sample demonstrations</b> built from the examples in the brief – not confirmed allocations.</p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {SAMPLES.map((s, i) => (
              <Reveal key={s.sign} delay={i * 0.08}>
                <motion.button whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }} whileTap={{ scale: 0.97 }} onClick={() => setStall(s)} className="sticker block w-full p-3 text-left" style={{ background: regionById(s.region).palette.light }} aria-label={`Open sample stall ${s.sign}`}>
                  <StallArt a={RC[s.region].a} b={RC[s.region].b} sign={s.sign} className="w-full" />
                  <p className="font-display mt-2 text-lg leading-tight">{s.sign}</p>
                  <p className="text-xs font-extrabold tracking-wider uppercase text-ink/60">{regionById(s.region).short} · tap to enter</p>
                </motion.button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* directory */}
        <div className="mt-24">
          <span className="kicker text-rani">Club directory</span>
          <h3 className="font-display mt-3 text-3xl sm:text-4xl">Meet the clubs</h3>
          <p className="mt-2 max-w-2xl font-semibold text-ink/75">Club names, logos, allocations and activities are <b>placeholders</b> until the committee confirms them. The region grouping below is illustrative so the filters can be tried out.</p>
          <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter clubs by region">
            <button className="chip" aria-pressed={filter === 'all'} onClick={() => { setFilter('all'); setLimit(12); }}>All regions ({clubs.length})</button>
            {REGIONS.map((r) => (
              <button key={r.id} className="chip" aria-pressed={filter === r.id} onClick={() => { setFilter(r.id); setLimit(12); }}>
                <span className="h-3 w-3 rounded-full border-2 border-ink" style={{ background: RC[r.id].a }} />{r.short} ({counts(r.id)})
              </button>
            ))}
            <label className="ml-auto">
              <span className="sr-only">Search clubs</span>
              <input value={q} onChange={(e) => { setQ(e.target.value); setLimit(12); }} placeholder="Search clubs, states…" className="w-full rounded-full border-[2.5px] border-ink bg-white px-4 py-2 font-bold outline-none focus:border-rani sm:w-64" />
            </label>
          </div>
          <p className="mt-3 text-sm font-bold text-ink/60" aria-live="polite">Showing {Math.min(limit, list.length)} of {list.length} clubs</p>
          <motion.ul layout className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {list.slice(0, limit).map((c) => {
                const r = regionById(c.region);
                return (
                  <motion.li layout key={c.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                    <button onClick={() => setClub(c)} className="sticker-sm group flex h-full w-full items-start gap-3 bg-white p-4 text-left transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#2a1744]">
                      <ClubLogo club={c} size={58} />
                      <div className="min-w-0">
                        <p className="font-display text-lg leading-tight">{c.name}</p>
                        <p className="mt-1 text-xs font-extrabold tracking-wider uppercase" style={{ color: RC[c.region].a }}>{r.name}</p>
                        <p className="mt-1 text-sm font-semibold text-ink/70">{c.element}</p>
                        <span className="tag-concept mt-2 inline-block">{c.status === 'confirmed' ? 'Confirmed' : c.status === 'concept' ? 'Concept example' : 'Placeholder'}</span>
                      </div>
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
          {list.length === 0 && <p className="mt-6 rounded-2xl border-2 border-dashed border-ink p-6 text-center font-bold">No clubs match. Try another region or search.</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            {limit < list.length && <button className="btn" onClick={() => setLimit((l) => l + 12)}>Show more clubs</button>}
            {filter !== 'all' && <button className="btn btn-ghost" onClick={() => openRegion(filter)}>Step into {regionById(filter).short} →</button>}
          </div>
        </div>
      </div>
      <AnimatePresence>{club && <ClubModal c={club} onClose={() => setClub(null)} />}</AnimatePresence>
      <AnimatePresence>{stall && <StallModal s={stall} onClose={() => setStall(null)} />}</AnimatePresence>
    </section>
  );
}
