import { useSound } from '../sound';

export function SoundButton({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const { on, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Mute ambient sound' : 'Turn on ambient sound'}
      className={`inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-white px-3 py-2 text-sm font-extrabold text-ink shadow-[3px_3px_0_#2a1744] transition hover:-translate-y-0.5 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        {on ? <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}
      </svg>
      {!compact && <span>{on ? 'Sound on' : 'Sound off'}</span>}
    </button>
  );
}
