import { useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* Hidden discoveries – tiny clickable cultural objects scattered through the site */
const found = new Set<string>();
let snapshot = 0;
const subs = new Set<() => void>();
export const useFoundCount = () => useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => snapshot);
export const TOTAL_SPARKS = 8;

export function Spark({ id, icon, title, fact, className = '' }: { id: string; icon: string; title: string; fact: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    setOpen((o) => !o);
    if (!found.has(id)) { found.add(id); snapshot = found.size; subs.forEach((f) => f()); }
  };
  return (
    <span className={`absolute z-20 ${className}`}>
      <motion.button
        onClick={toggle}
        aria-expanded={open}
        aria-label={`Hidden discovery: ${title}`}
        whileHover={{ scale: 1.25, rotate: 10 }}
        whileTap={{ scale: 0.85 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ y: { duration: 3 + (id.length % 3), repeat: Infinity, ease: 'easeInOut' } }}
        className="grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-ink bg-[#fff3b0] text-xl shadow-[3px_3px_0_#2a1744]"
      >
        <span aria-hidden="true">{icon}</span>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.span initial={{ opacity: 0, scale: 0.7, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.7 }} role="status" className="absolute top-12 left-1/2 z-30 block w-56 -translate-x-1/2 rounded-2xl border-[2.5px] border-ink bg-white p-3 text-left text-xs leading-snug font-bold text-ink shadow-[4px_4px_0_#2a1744]">
            <b className="font-display mb-1 block text-sm text-rani">{title}</b>
            {fact}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
