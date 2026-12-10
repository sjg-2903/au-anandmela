import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrivalScene } from '../scenes';
import { SoundButton } from './Sound';

const word = 'ANANDMELA'.split('');

const titleShadow = '-3px -3px 0 #2a1744, 3px -3px 0 #2a1744, -3px 3px 0 #2a1744, 3px 3px 0 #2a1744, 0 8px 0 #2a1744, 0 0 40px rgba(255,200,80,.55)';

export function Intro({ onEnter, onStart }: { onEnter: () => void; onStart: () => void }) {
  const [opening, setOpening] = useState(false);

  const go = () => {
    if (opening) return;
    setOpening(true);
    onStart();
    window.setTimeout(onEnter, 2300);
  };

  return (
    <motion.div className="fixed inset-0 z-[100] overflow-hidden bg-[#2b1a5a]" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 1 } }}>
      <motion.div
        className="absolute right-0 bottom-0 left-0 h-[90%] max-sm:-right-[35%] max-sm:-left-[35%] max-sm:h-[46%]"
        style={{ transformOrigin: '50% 66%' }}
        animate={opening ? { scale: 3.4, y: 40 } : { scale: 1, y: 0 }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
      >
        <ArrivalScene open={opening} className="h-full w-full" />
      </motion.div>

      {/* title */}
      <motion.div className="pointer-events-none absolute inset-x-0 top-[9%] flex flex-col sm:top-[3.5%] items-center px-4 text-center" animate={opening ? { opacity: 0, y: -60 } : { opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
        <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="mb-2 text-[11px] font-extrabold tracking-[0.28em] text-[#ffd36b] uppercase sm:text-xs">
          Social Service Forum · Ahmedabad University presents
        </motion.p>
        <h1 className="font-display flex items-start justify-center leading-none text-[#fff7e8]" aria-label="Anandmela 2026" style={{ fontSize: 'clamp(2.7rem, 9.2vw, 8rem)', textShadow: titleShadow }}>
          <span className="flex" aria-hidden="true">
            {word.map((l, i) => (
              <motion.span key={i} initial={{ y: -80, opacity: 0, rotate: -12 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ delay: 0.5 + i * 0.07, type: 'spring', stiffness: 160, damping: 11 }} className="inline-block" style={{ color: i % 3 === 0 ? '#fff7e8' : i % 3 === 1 ? '#ffd36b' : '#ffb3d1' }}>
                {l}
              </motion.span>
            ))}
          </span>
          <motion.span initial={{ scale: 0, rotate: 30 }} animate={{ scale: 1, rotate: -8 }} transition={{ delay: 1.35, type: 'spring', stiffness: 200, damping: 10 }} className="ml-2 inline-block rounded-2xl border-[3px] border-[#2a1744] bg-[#d81b78] px-3 text-[0.42em] leading-[1.5] shadow-[4px_4px_0_#2a1744] sm:ml-4" style={{ textShadow: 'none' }} aria-hidden="true">
            2026
          </motion.span>
        </h1>
        <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ delay: 1.5, duration: 0.7 }} className="relative mt-3 sm:mt-4">
          <div className="font-display rounded-md border-[3px] border-[#2a1744] bg-[#f6a21e] px-5 py-1 text-[clamp(1rem,3.2vw,2rem)] tracking-[0.16em] text-[#2a1744] shadow-[4px_4px_0_#2a1744]">INDIAN WONDERLAND</div>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 1 }} className="mt-3 text-[11px] font-extrabold tracking-[0.2em] text-[#fff7e8] uppercase drop-shadow-[0_2px_0_#2a1744] sm:text-sm">
          One India. Four Regions. Countless Stories.
        </motion.p>
      </motion.div>

      {/* enter button */}
      <motion.div className="absolute inset-x-0 bottom-[7%] flex flex-col items-center gap-3 px-4" initial={{ opacity: 0, y: 30 }} animate={opening ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 }} transition={{ delay: opening ? 0 : 2.2, duration: 0.8 }}>
        <div className="relative">
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#ffd36b]/70" aria-hidden="true" />
          <button onClick={go} className="btn btn-enter px-7 py-4 text-base tracking-[0.14em] uppercase sm:px-10 sm:text-lg" aria-label="Enter the Wonderland">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true"><path d="M12 2l4 8-4 12-4-12z" fill="#fff" /><path d="M12 2v20M8 10h8" /></svg>
            Enter the Wonderland
          </button>
        </div>
        <p className="rounded-full bg-[#2a1744]/70 px-3 py-1 text-xs font-bold text-[#fff7e8]">An illustrated, interactive journey · audio is off by default</p>
      </motion.div>
      <div className="absolute top-3 right-3 sm:top-5 sm:right-5">
        <SoundButton />
      </div>

      {/* warm flash */}
      <motion.div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,#fffbe0,#ffd36b_55%,#ff8a3d)]" initial={{ opacity: 0 }} animate={{ opacity: opening ? 1 : 0 }} transition={{ delay: opening ? 1.5 : 0, duration: 0.8 }} />
    </motion.div>
  );
}
