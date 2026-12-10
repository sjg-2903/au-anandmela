import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { REGIONS, regionById, type RegionId } from '../data/regions';
import { useContent } from '../store';
import { Reveal, SectionTitle, Skyline, ConceptTag, useUi } from '../ui';
import { Spark } from '../spark';
import { TBA } from '../data/content';

const FILL: Record<RegionId, string> = { north: '#cfeaf8', south: '#ffd27a', east: '#a8e0bf', west: '#f6b0c8' };
const STROKE: Record<RegionId, string> = { north: '#2a5fa8', south: '#d9541e', east: '#0f8a5f', west: '#e0218a' };
const WEDGE: Record<RegionId, string> = { north: '40,24 760,24 400,290', east: '760,24 760,536 400,290', south: '760,536 40,536 400,290', west: '40,536 40,24 400,290' };
const CENTER: Record<RegionId, [number, number]> = { north: [400, 130], east: [640, 290], south: [400, 450], west: [160, 290] };
const JOURNEY = 'M400,290 L400,150 Q570,150 640,290 Q570,430 400,450 Q230,430 160,290 Q230,150 400,150 L400,290';

const Pine = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-3" y="0" width="6" height="10" fill="#6b4a22" />
    <polygon points="0,-36 -15,2 15,2" fill="#14465a" stroke="#0d2c3d" strokeWidth="1.5" />
    <polygon points="0,-36 -7,-18 0,-22 7,-18" fill="#fff" />
  </g>
);
const Palm = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0,0 Q6,-24 14,-40" stroke="#8a5a2b" strokeWidth="5" fill="none" strokeLinecap="round" />
    {[-150, -110, -70, -30, 10].map((a) => <path key={a} d="M0,0 Q14,-12 32,-4 Q14,-8 0,0Z" fill="#2f7d3a" stroke="#1d5a2a" strokeWidth="1" transform={`translate(14 -40) rotate(${a})`} />)}
  </g>
);

export function Campus() {
  const { content } = useContent();
  const { openRegion } = useUi();
  const [sel, setSel] = useState<RegionId | null>(null);
  const [play, setPlay] = useState(false);
  const r = sel ? regionById(sel) : null;
  const clubCount = (id: RegionId) => content.clubs.filter((c) => c.region === id).length;

  return (
    <section id="campus" className="relative overflow-hidden bg-[#2a1744] pt-28 pb-24 text-[#fff7e8]">
      <Skyline color="#fff7e8" kind="temples" />
      <div className="pat-jaali absolute inset-0 opacity-60" aria-hidden="true" />
      <Spark id="compass" icon="🧭" title="Four directions" fact="In the Anandmela campus concept, North sits at the top, South at the bottom, East on the right and West on the left – just like a map." className="top-28 right-[6%]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionTitle light kicker="Visual campus journey" title={<>One campus. <span className="text-[#ffd36b]">Four worlds.</span></>} sub="On the day, the Ahmedabad University campus becomes four connected regional environments. Choose a zone to see its decoration concept, then press play to follow a possible visitor loop." />
          <ConceptTag>Proposed visualisation</ConceptTag>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="sticker overflow-hidden bg-[#7fb069] p-2 sm:p-3">
              <svg viewBox="0 0 800 560" className="block h-auto w-full rounded-2xl" role="group" aria-label="Conceptual illustration of the campus divided into four regional zones around a central square. Not an accurate map.">
                <defs>
                  <clipPath id="campClip"><rect x="14" y="14" width="772" height="532" rx="30" /></clipPath>
                  <pattern id="grass" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#8cc271" /><circle cx="3" cy="4" r="1.2" fill="#6aa854" /><circle cx="10" cy="10" r="1.2" fill="#6aa854" /></pattern>
                </defs>
                <rect width="800" height="560" fill="url(#grass)" />
                <g clipPath="url(#campClip)">
                  {REGIONS.map((x) => {
                    const on = sel === x.id;
                    return (
                      <polygon key={x.id} points={WEDGE[x.id]} fill={FILL[x.id]} stroke="#2a1744" strokeWidth={on ? 6 : 3} strokeLinejoin="round" opacity={sel && !on ? 0.65 : 1} className="cursor-pointer transition-opacity" style={{ filter: on ? 'brightness(1.06)' : undefined }} tabIndex={0} role="button" aria-label={`${x.name} zone – ${x.world}`} aria-pressed={on} onClick={() => setSel(x.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(x.id); } }} />
                    );
                  })}
                  <g pointerEvents="none">
                    {/* illustrative buildings */}
                    {[[250, 205], [490, 205], [250, 340], [490, 340]].map(([x, y], i) => <g key={i} opacity=".55"><rect x={x} y={y} width="62" height="40" rx="8" fill="#fff7e8" stroke="#2a1744" strokeWidth="2" strokeDasharray="4 4" /><rect x={x + 8} y={y + 8} width="46" height="6" fill="#2a1744" opacity=".25" /></g>)}
                    {/* north */}
                    <ellipse cx="400" cy="108" rx="72" ry="20" fill="#6fb4de" stroke="#2a5fa8" strokeWidth="2.5" />
                    <path d="M370,106 q30,-8 60,0" stroke="#fff" strokeWidth="2" fill="none" />
                    <path d="M390,92 l20,0 -4,8 h-12z" fill="#d92b6a" stroke="#2a1744" strokeWidth="1.5" />
                    <Pine x={236} y={92} s={1.2} /><Pine x={280} y={64} s={1} /><Pine x={520} y={64} s={1} /><Pine x={566} y={92} s={1.2} /><Pine x={340} y={150} s={0.8} /><Pine x={462} y={150} s={0.8} />
                    <polygon points="330,60 360,18 390,60" fill="#8fb0d8" stroke="#2a1744" strokeWidth="2" /><polygon points="360,18 350,34 360,30 370,34" fill="#fff" />
                    <polygon points="420,60 452,20 484,60" fill="#8fb0d8" stroke="#2a1744" strokeWidth="2" /><polygon points="452,20 442,36 452,32 462,36" fill="#fff" />
                    {/* south */}
                    <Palm x={250} y={500} /><Palm x={560} y={500} /><Palm x={310} y={470} />
                    <g transform="translate(400 470)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-26 + i * 5} y={-i * 11} width={52 - i * 10} height="11" fill={i % 2 ? '#d9541e' : '#e8a317'} stroke="#2a1744" strokeWidth="1.8" />)}</g>
                    <g transform="translate(470 506)">{['#c0222f', '#f4c430', '#fff', '#ff6a3d'].map((c, i) => <ellipse key={i} rx={30 - i * 7} ry={9 - i * 2} fill="none" stroke={c} strokeWidth="4" strokeDasharray="2 3" />)}</g>
                    {/* east */}
                    <g transform="translate(660 280)"><rect x="-40" y="-40" width="8" height="80" fill="#a8c43c" stroke="#3d5a12" strokeWidth="2" /><rect x="32" y="-40" width="8" height="80" fill="#a8c43c" stroke="#3d5a12" strokeWidth="2" /><rect x="-44" y="-44" width="88" height="9" rx="3" fill="#a8c43c" stroke="#3d5a12" strokeWidth="2" /></g>
                    <rect x="712" y="150" width="20" height="90" fill="#bfe8f0" stroke="#2a1744" strokeWidth="2" /><path d="M718,152 v86 M726,152 v86" stroke="#fff" strokeWidth="3" strokeDasharray="6 6" />
                    {[0, 1, 2, 3].map((i) => <path key={i} d={`M540,${380 + i * 14} Q620,${350 + i * 14} 720,${384 + i * 14}`} stroke="#0f8a5f" strokeWidth="5" fill="none" strokeDasharray="6 4" opacity=".7" />)}
                    <ellipse cx="560" cy="226" rx="26" ry="12" fill="#2fb37a" stroke="#0f6a45" strokeWidth="2" transform="rotate(-20 560 226)" />
                    {/* west */}
                    <circle cx="96" cy="270" r="30" fill="#ffb12e" stroke="#c9500e" strokeWidth="3" />
                    <path d="M40,360 Q110,310 190,356 T330,350" stroke="#c97b2a" strokeWidth="5" fill="none" /><path d="M40,200 Q120,160 200,205 T320,198" stroke="#c97b2a" strokeWidth="5" fill="none" />
                    <polygon points="190,290 206,306 190,322 174,306" fill="#d81b78" stroke="#2a1744" strokeWidth="2" /><polygon points="236,260 250,274 236,288 222,274" fill="#f4c430" stroke="#2a1744" strokeWidth="2" />
                    <path d="M120,420 h40 v-26 q-20,-22 -40,0z" fill="#e0218a" stroke="#2a1744" strokeWidth="2.5" /><path d="M60,430 q10,-34 30,-18 q16,-26 36,0" fill="none" />
                    <g transform="translate(180 470)"><path d="M-30,0 V-24 H30 V0Z" fill="#e8806a" stroke="#2a1744" strokeWidth="2" />{[-20, -6, 8, 22].map((x) => <rect key={x} x={x - 4} y="-20" width="8" height="12" rx="4" fill="#fff2d1" />)}</g>
                  </g>
                  {/* connecting paths */}
                  <g fill="none" stroke="#fff7e8" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 12" opacity=".95" pointerEvents="none">
                    {REGIONS.map((x) => <path key={x.id} d={`M400,290 L${CENTER[x.id][0]},${CENTER[x.id][1]}`} />)}
                  </g>
                  <path d={JOURNEY} fill="none" stroke="#2a1744" strokeWidth="3" strokeDasharray="8 8" opacity=".55" pointerEvents="none" />
                  {play && (
                    <g pointerEvents="none">
                      <circle r="12" fill="#d81b78" stroke="#2a1744" strokeWidth="3"><animateMotion dur="16s" repeatCount="indefinite" path={JOURNEY} /></circle>
                      <circle r="5" fill="#fff"><animateMotion dur="16s" repeatCount="indefinite" path={JOURNEY} /></circle>
                    </g>
                  )}
                  {/* plaza */}
                  <g transform="translate(400 290)" pointerEvents="none">
                    <circle r="64" fill="#fff7e8" stroke="#2a1744" strokeWidth="4" />
                    <g className="a-spin" style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'spin 50s linear infinite' }}>
                      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cy="-46" rx="6" ry="13" fill={['#f6a21e', '#d81b78', '#0f8a8a', '#6a2c91'][i % 4]} stroke="#2a1744" strokeWidth="1.6" transform={`rotate(${i * 30})`} />)}
                    </g>
                    <circle r="30" fill="#fff7e8" stroke="#2a1744" strokeWidth="3" />
                    <text textAnchor="middle" y="-3" fontFamily="Rozha One, serif" fontSize="12" fill="#2a1744">WONDER</text>
                    <text textAnchor="middle" y="11" fontFamily="Rozha One, serif" fontSize="12" fill="#2a1744">SQUARE</text>
                  </g>
                  {REGIONS.map((x) => {
                    const lab = { north: [400, 52], south: [400, 536], east: [716, 330], west: [84, 330] }[x.id];
                    return (
                      <g key={x.id} transform={`translate(${lab[0]} ${lab[1]})`} pointerEvents="none">
                        <rect x="-62" y="-14" width="124" height="28" rx="14" fill="#2a1744" stroke="#fff7e8" strokeWidth="2" />
                        <text textAnchor="middle" y="5" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="12" letterSpacing="1" fill="#fff7e8">{x.short.toUpperCase()}</text>
                      </g>
                    );
                  })}
                </g>
                <rect x="14" y="14" width="772" height="532" rx="30" fill="none" stroke="#2a1744" strokeWidth="5" />
              </svg>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 py-2.5 text-[#2a1744]">
                <p className="text-xs font-extrabold">⚠ Conceptual illustration – the real campus layout and building positions will differ.</p>
                <button className="btn !px-4 !py-2 text-sm" onClick={() => setPlay((p) => !p)} aria-pressed={play}>{play ? '■ Stop the journey' : '▶ Play a visitor loop'}</button>
              </div>
            </div>
          </Reveal>

          <div>
            <AnimatePresence mode="wait">
              {r ? (
                <motion.div key={r.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="sticker bg-[#fff7e8] p-6 text-ink">
                  <p className="text-xs font-extrabold tracking-widest uppercase" style={{ color: STROKE[r.id] }}>Campus zone · {r.world}</p>
                  <h3 className="font-display mt-1 text-3xl">{r.name}</h3>
                  <p className="mt-2 font-semibold">{r.blurb}</p>
                  <h4 className="mt-4 text-sm font-extrabold tracking-widest uppercase">Decoration concept</h4>
                  <ul className="mt-1 grid gap-1 text-sm font-bold sm:grid-cols-2">{r.decorations.map((d) => <li key={d} className="flex gap-2"><span style={{ color: STROKE[r.id] }}>◆</span>{d}</li>)}</ul>
                  <p className="mt-4 rounded-xl border-2 border-dashed border-ink bg-[#fff3b0] p-3 text-sm font-bold">{clubCount(r.id)} club slots are currently placeholders for this zone. Allocations will be confirmed by the organisers.</p>
                  <button className="btn mt-5" onClick={() => openRegion(r.id)}>Explore {r.short} in detail →</button>
                </motion.div>
              ) : (
                <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-[2rem] border-[3px] border-dashed border-[#ffd36b]/70 p-6">
                  <h3 className="font-display text-2xl text-[#ffd36b]">How the four worlds connect</h3>
                  <ul className="mt-4 space-y-3 font-bold">
                    <li className="flex gap-3"><span className="text-2xl">🛂</span>Children begin at a central square where the passport journey could start.</li>
                    <li className="flex gap-3"><span className="text-2xl">🛤️</span>Paths lead out to the four zones, and neighbouring zones link along the edges.</li>
                    <li className="flex gap-3"><span className="text-2xl">🎨</span>Every zone changes colour, sound, landscape and decoration so you feel you have travelled.</li>
                    <li className="flex gap-3"><span className="text-2xl">🏛️</span>The existing campus buildings stay where they are – the decorations dress the spaces around them.</li>
                  </ul>
                  <p className="mt-5 rounded-full bg-[#ffd36b] px-4 py-2 text-center text-sm font-extrabold text-ink">Tap a zone on the map</p>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="mt-5 rounded-2xl border-2 border-[#ffd36b]/60 p-4 text-sm font-bold">
              Official campus map: {content.event.campusMapUrl ? <a className="text-[#ffd36b] underline" href={content.event.campusMapUrl} target="_blank" rel="noreferrer">open the campus map ↗</a> : <span className="text-[#ffd36b]">{TBA}</span>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
