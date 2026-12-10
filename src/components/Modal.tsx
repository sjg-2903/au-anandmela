import { useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';

export function Modal({ onClose, label, children, wide = false }: { onClose: () => void; label: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', k);
    const ov = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ov; prev?.focus?.(); };
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[95] flex items-center justify-center bg-[#2a1744]/80 p-3 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.88, y: 30, rotate: -1.5 }}
        animate={{ scale: 1, y: 0, rotate: 0 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className={`sticker relative max-h-[92vh] w-full overflow-y-auto bg-[#fff7e8] outline-none ${wide ? 'max-w-5xl' : 'max-w-2xl'}`}
      >
        <button onClick={onClose} aria-label="Close dialog" className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink bg-marigold text-lg font-black hover:bg-white">✕</button>
        {children}
      </motion.div>
    </motion.div>
  );
}
