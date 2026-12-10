import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useContent } from '../store';
import { TBA } from '../data/content';
import { Countdown } from './Countdown';
import { Reveal, SectionTitle, Skyline } from '../ui';
import { Spark } from '../spark';

const Row = ({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) => (
  <div className="sticker-sm flex h-full gap-4 bg-white p-5">
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-[#fff3b0] text-2xl">{icon}</span>
    <div className="min-w-0">
      <p className="text-[11px] font-extrabold tracking-widest uppercase text-rani">{label}</p>
      <div className="mt-0.5 font-bold break-words">{children}</div>
    </div>
  </div>
);
const tba = <span className="rounded-full border-2 border-dashed border-ink bg-[#fff3b0] px-3 py-0.5 text-sm">{TBA}</span>;

export function Visit() {
  const { content } = useContent();
  const e = content.event;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="visit" className="relative overflow-hidden bg-[#ffd9c4] pt-28 pb-24">
      <Skyline color="#fff7e8" kind="zigzag" />
      <div className="pat-paisley absolute inset-0" aria-hidden="true" />
      <Spark id="gate" icon="🚪" title="Open gate" fact="Welcome! This gate was drawn for the Arrival scene. Every real Anandmela starts with a welcome from volunteers." className="top-28 left-[5%]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle kicker="Event information" title={<>Plan your <span className="text-rani">visit</span></>} sub="Official details appear here as soon as the organisers confirm them. Nothing on this page is guessed – empty fields say “To be announced”." />
        {e.date ? <Reveal className="mt-8"><Countdown date={e.date} /></Reveal> : <Reveal className="mt-8"><p className="inline-block rounded-2xl border-[2.5px] border-dashed border-ink bg-[#fff3b0] px-4 py-3 font-bold">⏳ The countdown will start automatically once the official date is confirmed.</p></Reveal>}

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Reveal><Row icon="📅" label="Event date">{e.dateLabel || tba}</Row></Reveal>
          <Reveal delay={0.05}><Row icon="⏰" label="Timings">{e.timings || tba}</Row></Reveal>
          <Reveal delay={0.1}><Row icon="📍" label="Venue">{e.venue || tba}</Row></Reveal>
          <Reveal delay={0.15}>
            <Row icon="📝" label="Registration">
              {e.registrationUrl ? <a href={e.registrationUrl} target="_blank" rel="noreferrer" className="btn !px-4 !py-2 text-sm">Register here ↗</a> : tba}
              {e.registrationNote && <p className="mt-2 text-sm font-semibold text-ink/75">{e.registrationNote}</p>}
            </Row>
          </Reveal>
          <Reveal delay={0.2}><Row icon="🎟️" label="Entry information">{e.entry || tba}</Row></Reveal>
          <Reveal delay={0.25}><Row icon="🗺️" label="Campus map">{e.campusMapUrl ? <a className="underline" href={e.campusMapUrl} target="_blank" rel="noreferrer">Open the official campus map ↗</a> : tba}</Row></Reveal>
          <Reveal className="md:col-span-2 lg:col-span-2">
            <Row icon="📋" label="Visitor guidelines">
              {e.guidelines.length ? <ul className="list-disc space-y-1 pl-5">{e.guidelines.map((g) => <li key={g}>{g}</li>)}</ul> : tba}
            </Row>
          </Reveal>
          <Reveal delay={0.1}>
            <Row icon="☎️" label="Contact">
              {e.contactName || e.contactAddress || e.contactEmail || e.contactPhone || e.instagram ? (
                <ul className="space-y-0.5 text-sm">
                  {e.contactName && <li>{e.contactName}</li>}
                  {e.contactAddress && <li className="font-semibold text-ink/75">{e.contactAddress}</li>}
                  {e.contactEmail && <li><a className="underline" href={`mailto:${e.contactEmail}`}>{e.contactEmail}</a></li>}
                  {e.contactPhone && <li><a className="underline" href={`tel:${e.contactPhone}`}>{e.contactPhone}</a></li>}
                  {e.instagram && <li><a className="underline" href={e.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></li>}
                </ul>
              ) : tba}
            </Row>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="kicker text-rani">FAQs</span>
            <h3 className="font-display mt-3 text-4xl">Questions, answered</h3>
            <p className="mt-3 font-semibold text-ink/75">Can’t find what you need? Contact details will be published above once confirmed by the Social Service Forum.</p>
          </div>
          <div className="space-y-3">
            {content.faqs.map((f, i) => (
              <div key={f.q} className="sticker-sm overflow-hidden bg-white">
                <h4>
                  <button className="flex w-full items-center justify-between gap-4 p-4 text-left font-display text-lg" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                    {f.q}
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-marigold font-black transition-transform ${open === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                </h4>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="px-4 pb-4 font-semibold text-ink/80">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
