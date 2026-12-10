import { useSyncExternalStore } from 'react';
import type { RegionId } from './data/regions';

export interface StampDef { id: string; name: string; region: RegionId; hint: string }

/** Sample stamps for the DIGITAL PREVIEW of the proposed passport – not confirmed event content. */
export const STAMPS: StampDef[] = [
  { id: 'n1', region: 'north', name: 'Snow Peak', hint: 'Sample: visit a mountain-themed stall' },
  { id: 'n2', region: 'north', name: 'Shikara Lake', hint: 'Sample: try a lake-side activity' },
  { id: 'n3', region: 'north', name: 'Prayer Flags', hint: 'Sample: colour a flag' },
  { id: 's1', region: 'south', name: 'Kathakali', hint: 'Sample: meet the giant face' },
  { id: 's2', region: 'south', name: 'Snake Boat', hint: 'Sample: row the boat game' },
  { id: 's3', region: 'south', name: 'Pookalam', hint: 'Sample: add petals to the carpet' },
  { id: 'e1', region: 'east', name: 'Rhino Trail', hint: 'Sample: follow the forest trail' },
  { id: 'e2', region: 'east', name: 'Waterfall', hint: 'Sample: cross the bamboo gate' },
  { id: 'e3', region: 'east', name: 'Tea Garden', hint: 'Sample: pick a tea leaf' },
  { id: 'w1', region: 'west', name: 'Camel Dunes', hint: 'Sample: walk the sand path' },
  { id: 'w2', region: 'west', name: 'Hawa Mahal', hint: 'Sample: spot the windows' },
  { id: 'w3', region: 'west', name: 'Kite Sky', hint: 'Sample: decorate a kite' },
];

const KEY = 'anandmela-passport-preview-v1';
let state: Record<string, boolean> = (() => {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
})();
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ } };

export const toggleStamp = (id: string, force?: boolean) => {
  state = { ...state, [id]: force ?? !state[id] };
  save();
  emit();
};
export const resetStamps = () => { state = {}; save(); emit(); };
export const useStamps = () => useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => state);
