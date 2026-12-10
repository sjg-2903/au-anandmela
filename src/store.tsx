import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_CONTENT, type Content } from './data/content';

const KEY = 'anandmela-2026-content-v1';

interface Ctx {
  content: Content;
  setContent: (c: Content) => void;
  update: <K extends keyof Content>(key: K, value: Content[K]) => void;
  reset: () => void;
  edited: boolean;
}

const ContentCtx = createContext<Ctx | null>(null);

function load(): { content: Content; edited: boolean } {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { content: { ...DEFAULT_CONTENT, ...parsed, event: { ...DEFAULT_CONTENT.event, ...(parsed.event || {}) } }, edited: true };
    }
  } catch {
    /* ignore */
  }
  return { content: DEFAULT_CONTENT, edited: false };
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    if (state.edited) {
      try { localStorage.setItem(KEY, JSON.stringify(state.content)); } catch { /* storage full */ }
    }
  }, [state]);

  const setContent = useCallback((c: Content) => setState({ content: c, edited: true }), []);
  const update = useCallback(
    <K extends keyof Content>(key: K, value: Content[K]) => setState((s) => ({ content: { ...s.content, [key]: value }, edited: true })),
    [],
  );
  const reset = useCallback(() => {
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
    setState({ content: DEFAULT_CONTENT, edited: false });
  }, []);

  const value = useMemo(() => ({ content: state.content, setContent, update, reset, edited: state.edited }), [state, setContent, update, reset]);
  return <ContentCtx.Provider value={value}>{children}</ContentCtx.Provider>;
}

export function useContent() {
  const c = useContext(ContentCtx);
  if (!c) throw new Error('useContent outside provider');
  return c;
}
