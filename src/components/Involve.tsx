import { motion } from 'framer-motion';
import { useContent } from '../store';
import { TBA } from '../data/content';
import { Reveal, SectionTitle, Skyline } from '../ui';

const tba = <span className="inline-flex rounded-full border-2 border-dashed border-ink bg-[#fff3b0] px-3 py-0.5 text-sm">{TBA}</span>;

export function Involve() {
  const { content } = useContent();
  const e = content.event;
  const cards = [
    { i: '🙌', t: 'Volunteer with us', p: 'Join the team, help create joyful experiences and be part of the behind-the-scenes magic.', label: 'Volunteer registration', url: e.volunteerUrl },
    { i: '🏕️', t: 'Register a stall', p: 'Bring your food, products, games or creative idea to the Anandmela fairground.', label: 'Stall registration', url: e.stallUrl },
    { i: '🎁', t: 'Contribute & donate', p: 'Your contribution can help us arrange activities, materials, refreshments and gifts for the children.', label: 'Ways to contribute', url: e.donateUrl },
  ];
  return (
    <section id="involve" className="relative overflow-hidden bg-[#c7ecd9] pt-28 pb-24">
      <Skyline color="#fff7e8" kind="hills" />
      <div className="pat-dots absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle kicker="Be part of the celebration" title={<>There is a place for <span className="text-rani">everyone</span></>} sub="Whether you want to volunteer, bring a stall or contribute to the event, you can help make Anandmela happen." />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} className="sticker flex h-full flex-col bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-ink bg-[#fff3b0] text-2xl">{c.i}</span>
                <h3 className="font-display mt-3 text-2xl">{c.t}</h3>
                <p className="mt-1 flex-1 font-semibold text-ink/80">{c.p}</p>
                <div className="mt-5">
                  {c.url ? (
                    <a className="btn !px-4 !py-2 text-sm" href={c.url} target="_blank" rel="noreferrer">{c.label} ↗</a>
                  ) : (
                    <p className="text-sm font-bold text-ink/75">
                      {tba}
                      <span className="mt-1.5 block">The official SSF-approved link will be published here.</span>
                    </p>
                  )}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <p className="mt-6 text-sm font-semibold text-ink/70">Registration and contribution links appear here only once the official SSF-approved forms are ready.</p>
        </Reveal>

        {/* Mascot band */}
        <Reveal className="mt-14">
          <div className="sticker overflow-hidden bg-[#2a1744] text-[#fff7e8]">
            <div className="grid items-center gap-7 p-7 sm:p-9 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="grid min-h-[190px] place-items-center rounded-[18px] border-[3px] border-[#2a1744] bg-[#f6a21e] text-[86px] shadow-[4px_4px_0_#2a1744] sm:text-[105px]" aria-hidden="true">🪁🎈</div>
              <div>
                <span className="kicker text-[#ffd36b]">A little friend of the mela</span>
                <h3 className="font-display mt-3 text-4xl">Meet our mascot!</h3>
                <p className="mt-3 max-w-xl font-semibold text-[#fff7e8]/85">Every celebration needs a familiar face. Our Anandmela mascot brings the spirit of fun, curiosity and togetherness to the event.</p>
                <p className="mt-4 inline-flex rounded-full border-2 border-dashed border-[#fff7e8]/50 px-3 py-1 text-xs font-extrabold tracking-wider text-[#fff7e8]/80 uppercase">Official mascot artwork, name &amp; story coming soon</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Contact nudge */}
        <Reveal delay={0.08}>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <div>
              <span className="kicker text-rani">Say hello</span>
              <h3 className="font-display mt-3 text-3xl sm:text-4xl">Let’s make something wonderful happen.</h3>
              <p className="mt-2 max-w-xl font-semibold text-ink/75">Have a question about volunteering, stalls or Anandmela in general? Reach out to the Social Service Forum.</p>
            </div>
            <a className="btn" href="#visit">Get in touch ↗</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
