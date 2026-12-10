import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal, Skyline } from '../ui';
import { Warli } from '../scenes/ArrivalScene';
import { Spark } from '../spark';

function WarliCircle() {
  const n = 16;
  return (
    <svg viewBox="-160 -160 320 320" className="h-full w-full" role="img" aria-label="Warli-style children dancing in a circle">
      <circle r="150" fill="#b8472a" stroke="#2a1744" strokeWidth="4" />
      <circle r="138" fill="none" stroke="#fff7e8" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" />
      <g className="a-spin" style={{ '--t': '60s' } as React.CSSProperties}>
        {Array.from({ length: n }, (_, i) => (
          <g key={i} transform={`rotate(${(i * 360) / n}) translate(0 -96)`}>
            <Warli s={1.15} c="#fff7e8" />
            <path d="M12,-28 Q38,-34 56,-30" stroke="#fff7e8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <g stroke="#fff7e8" strokeWidth="2.6" fill="none" strokeLinecap="round">
        <circle r="40" strokeDasharray="1 8" />
        <path d="M0,-30 L26,16 L-26,16Z" strokeLinejoin="round" />
        <path d="M0,-20 L14,8 L-14,8Z" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

const blocks = [
  { t: 'What we do', c: '#f6a21e', i: '🎪', p: 'Every year the Social Service Forum welcomes children from different NGOs onto the Ahmedabad University campus for one full day of games, creative activities, learning, food and talent showcases.' },
  { t: 'Why we do it', c: '#d81b78', i: '💛', p: 'To give children a chance to explore their interests, discover abilities they did not know they had, build connections and carry home happy memories.' },
  { t: 'What it creates', c: '#0f8a8a', i: '🤝', p: 'Meaningful connections, spread happiness and make learning joyful – for the children, and for the university students who host them.' },
];

const STRIP = ['A celebration of togetherness', 'Made possible by our community', 'Memories that stay'];

const STATS = [
  { b: '17.0', s: 'Previous edition' },
  { b: '1,100+', s: 'Children at the previous edition' },
  { b: '20+', s: 'Stalls planned for the upcoming edition' },
];

/** Scrolling celebration strip – the first set is readable, the second copy only completes the loop. */
function Strip() {
  return (
    <div className="marquee bg-[#2a1744] py-3.5 text-[#fff7e8]">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0" aria-hidden={k === 1 || undefined}>
            {STRIP.map((s) => (
              <span key={s} className="flex items-center gap-3 pr-12 text-sm font-extrabold tracking-[0.14em] uppercase">
                <span className="text-[#ffd36b]">✦</span>{s}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 70]);
  const rot = useTransform(scrollYProgress, [0, 1], [-12, 18]);
  return (
    <>
      <Strip />
      <section id="about" ref={ref} className="relative overflow-hidden bg-[#ffd9c4] pt-28 pb-24">
        <Skyline color="#2a1744" kind="scallop" />
      <div className="pat-paisley absolute inset-0 opacity-80" aria-hidden="true" />
      <motion.div style={{ y: y1, rotate: rot }} className="pointer-events-none absolute -right-16 top-24 h-64 w-64 rounded-full bg-[#f6a21e]/40" aria-hidden="true" />
      <motion.div style={{ y: y2 }} className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-[#d81b78]/20" aria-hidden="true" />
      <Spark id="diya" icon="🪔" title="Diya" fact="A diya is a small clay lamp. Lighting one is a symbol of hope in many Indian festivals." className="top-24 left-[6%]" />
      <Spark id="lang" icon="🗣️" title="Many tongues" fact="India's constitution recognises 22 scheduled languages – and hundreds more are spoken at home." className="top-40 right-[6%]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Reveal><span className="kicker text-rani">About Anandmela</span></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-4 text-[clamp(2.4rem,6.4vw,5.4rem)] leading-[0.98]">
              Every child deserves a day <span className="relative inline-block text-rani">full of wonder.<svg viewBox="0 0 300 14" className="absolute -bottom-2 left-0 w-full" aria-hidden="true"><path d="M2,8 Q40,0 80,8 T160,8 T240,8 T298,6" fill="none" stroke="#f6a21e" strokeWidth="5" strokeLinecap="round" /></svg></span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-xl leading-relaxed font-bold">
              Anandmela is the annual flagship initiative of the <b>Social Service Forum</b> at Ahmedabad University. It brings children from various NGOs together for a vibrant day of games, activities, food, entertainment and shared experiences.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-4 max-w-2xl font-semibold text-ink/80">
              At its heart, Anandmela is about creating a welcoming space where every child can participate, explore something new and simply enjoy being a child. It is brought to life by student volunteers, the university community and everyone who believes in making meaningful memories together.
            </p>
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {blocks.map((b, i) => (
              <Reveal key={b.t} delay={0.1 * i}>
                <motion.div whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }} className="sticker h-full bg-white p-5">
                  <span className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-ink text-2xl" style={{ background: b.c }}>{b.i}</span>
                  <h3 className="font-display mt-3 text-2xl">{b.t}</h3>
                  <p className="mt-1 text-[15px] leading-snug font-semibold text-ink/80">{b.p}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal x={40} className="mx-auto w-full max-w-md">
          <div className="relative">
            <div className="sticker aspect-square overflow-hidden rounded-full p-3 bg-[#fff7e8]"><WarliCircle /></div>
            <motion.div style={{ rotate: rot }} className="absolute -top-4 -right-2 rounded-full border-[3px] border-ink bg-marigold px-4 py-2 font-display text-lg shadow-[4px_4px_0_#2a1744]">One day. Endless smiles.</motion.div>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="sticker overflow-hidden bg-[#fff7e8]">
            <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <span className="kicker text-rani">More than a mela. A day to remember.</span>
                <p className="font-display mt-4 text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.15]">“The best celebrations are the ones we create together.”</p>
                <p className="mt-3 max-w-xl font-semibold text-ink/75">A student-led initiative powered by kindness, teamwork and a whole lot of joy – bringing children, students and communities together for a day of laughter, discovery and unforgettable moments.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {STATS.map((s) => (
                  <div key={s.s} className="sticker-sm bg-white p-4">
                    <b className="font-display block text-3xl text-[#1f8a4c]">{s.b}</b>
                    <span className="mt-1 block text-xs font-semibold text-ink/60">{s.s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-20 grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
        <Reveal>
          <div className="sticker h-full overflow-hidden bg-[#2a1744] p-7 text-[#fff7e8]">
            <p className="kicker text-[#ffd36b]">The organiser</p>
            <h3 className="font-display mt-3 text-3xl">Social Service Forum</h3>
            <p className="mt-3 font-semibold text-[#fff7e8]/85">The Social Service Forum (SSF) at Ahmedabad University organises Anandmela as its annual flagship initiative. SSF brings together NGOs, children and the university community around one shared goal: a joyful day for children.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="sticker h-full overflow-hidden bg-[#0f8a8a] p-7 text-white">
            <p className="kicker text-[#ffd36b]">The host</p>
            <h3 className="font-display mt-3 text-3xl">Ahmedabad University</h3>
            <p className="mt-3 font-semibold text-white/90">For one day the campus becomes the Wonderland. University clubs take on the four regions of India, research their states and turn what they learn into stalls for children.</p>
          </div>
        </Reveal>
      </div>
      </section>
    </>
  );
}
