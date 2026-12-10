import { createContext, useContext, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { RegionId } from './data/regions';

export interface UiApi {
  openRegion: (id: RegionId, stateId?: string) => void;
}
export const UiCtx = createContext<UiApi>({ openRegion: () => {} });
export const useUi = () => useContext(UiCtx);

export function Reveal({ children, delay = 0, y = 36, className = '', x = 0 }: { children: ReactNode; delay?: number; y?: number; className?: string; x?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ kicker, title, sub, light = false, center = false }: { kicker: string; title: ReactNode; sub?: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      <Reveal>
        <span className={`kicker ${light ? 'text-[#ffd36b]' : 'text-rani'}`}>{kicker}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`font-display mt-4 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1.02] ${light ? 'text-[#fff7e8]' : 'text-ink'}`}>{title}</h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-lg leading-relaxed font-semibold ${light ? 'text-[#fff7e8]/85' : 'text-ink/75'}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

export const ConceptTag = ({ children = 'Concept preview' }: { children?: ReactNode }) => <span className="tag-concept">{children}</span>;

/** Decorative scalloped / mountain silhouette placed at the top of a section – gives cinematic travelling transitions. */
export function Skyline({ color, kind = 'hills', flip = false, className = '' }: { color: string; kind?: 'hills' | 'temples' | 'zigzag' | 'scallop'; flip?: boolean; className?: string }) {
  let d = '';
  if (kind === 'hills') d = 'M0,60 Q120,10 260,44 T520,36 T800,52 T1080,28 T1440,50 V0 H0Z';
  if (kind === 'scallop') d = 'M0,0 H1440 V30 ' + Array.from({ length: 36 }, () => 'q-20,34 -40,0').join(' ') + 'Z';
  if (kind === 'zigzag') d = 'M0,0 H1440 V20 ' + Array.from({ length: 48 }, () => 'l-15,32 l-15,-32').join(' ') + 'Z';
  if (kind === 'temples') {
    d = 'M0,0 H1440 V58 ';
    for (let i = 0; i < 12; i++) d += `h-30 v-10 q-30,-70 -60,0 v10 h-30 `;
    d += 'Z';
  }
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 z-10 h-10 w-full sm:h-16 ${flip ? 'bottom-0 rotate-180' : '-top-px'} ${className}`} aria-hidden="true" style={{ transform: flip ? 'rotate(180deg)' : undefined }}>
      <path d={d} fill={color} />
    </svg>
  );
}
