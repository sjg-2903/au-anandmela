import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

export type AmbienceKey = 'home' | 'north' | 'south' | 'east' | 'west';

interface Preset {
  noise: BiquadFilterType;
  freq: number;
  q: number;
  gain: number;
  drone: number[];
  droneGain: number;
  droneType: OscillatorType;
  notes: number[];
  pluck: OscillatorType;
  every: number;
  chirp?: boolean;
}

const P: Record<AmbienceKey, Preset> = {
  home: { noise: 'lowpass', freq: 500, q: 0.4, gain: 0.05, drone: [130.8, 196], droneGain: 0.035, droneType: 'sine', notes: [523, 587, 659, 784, 880], pluck: 'sine', every: 3600 },
  north: { noise: 'bandpass', freq: 420, q: 0.5, gain: 0.34, drone: [110, 165], droneGain: 0.02, droneType: 'sine', notes: [880, 1175, 1319, 1760], pluck: 'sine', every: 4200 },
  south: { noise: 'lowpass', freq: 800, q: 0.7, gain: 0.1, drone: [130.8, 196, 261.6], droneGain: 0.04, droneType: 'sawtooth', notes: [392, 440, 523, 587, 659], pluck: 'triangle', every: 2300 },
  east: { noise: 'highpass', freq: 1800, q: 0.4, gain: 0.17, drone: [98], droneGain: 0.012, droneType: 'sine', notes: [1800, 2200, 2600], pluck: 'sine', every: 1700, chirp: true },
  west: { noise: 'lowpass', freq: 420, q: 0.6, gain: 0.2, drone: [146.8, 220], droneGain: 0.035, droneType: 'triangle', notes: [293, 330, 392, 440, 587], pluck: 'triangle', every: 2000 },
};

class Ambience {
  ctx: AudioContext;
  master: GainNode;
  noiseGain: GainNode;
  noiseFilter: BiquadFilterNode;
  droneGain: GainNode;
  oscs: OscillatorNode[] = [];
  key: AmbienceKey = 'home';
  timer: number | undefined;
  lfo: OscillatorNode;

  constructor() {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
    const len = this.ctx.sampleRate * 3;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.04 * w) / 1.04;
      d[i] = (w * 0.5 + last * 6) * 0.6;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    this.noiseFilter = this.ctx.createBiquadFilter();
    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.value = 0;
    src.connect(this.noiseFilter).connect(this.noiseGain).connect(this.master);
    src.start();
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0;
    this.droneGain.connect(this.master);
    // slow swell on the noise bed
    this.lfo = this.ctx.createOscillator();
    this.lfo.frequency.value = 0.12;
    const lg = this.ctx.createGain();
    lg.gain.value = 120;
    this.lfo.connect(lg).connect(this.noiseFilter.frequency);
    this.lfo.start();
    this.apply('home');
    this.schedule();
  }

  apply(k: AmbienceKey) {
    this.key = k;
    const p = P[k];
    const t = this.ctx.currentTime;
    this.noiseFilter.type = p.noise;
    this.noiseFilter.frequency.setTargetAtTime(p.freq, t, 0.8);
    this.noiseFilter.Q.setTargetAtTime(p.q, t, 0.8);
    this.noiseGain.gain.setTargetAtTime(p.gain, t, 1.2);
    this.droneGain.gain.setTargetAtTime(p.droneGain, t, 1.2);
    this.oscs.forEach((o) => { try { o.stop(t + 1.5); } catch { /* noop */ } });
    this.oscs = p.drone.map((f) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 700;
      o.type = p.droneType;
      o.frequency.value = f;
      o.detune.value = (Math.random() - 0.5) * 8;
      g.gain.value = 0;
      g.gain.setTargetAtTime(1, t, 1.5);
      o.connect(lp).connect(g).connect(this.droneGain);
      o.start();
      return o;
    });
  }

  ping() {
    const p = P[this.key];
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = p.pluck;
    const f = p.notes[Math.floor(Math.random() * p.notes.length)];
    o.frequency.setValueAtTime(f, t);
    if (p.chirp) o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(p.chirp ? 0.03 : 0.06, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (p.chirp ? 0.22 : 1.8));
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 2);
  }

  schedule() {
    const tick = () => {
      this.ping();
      this.timer = window.setTimeout(tick, P[this.key].every * (0.6 + Math.random() * 0.9));
    };
    this.timer = window.setTimeout(tick, 1500);
  }

  setOn(on: boolean) {
    if (on) this.ctx.resume();
    this.master.gain.setTargetAtTime(on ? 0.5 : 0, this.ctx.currentTime, 0.4);
    if (!on) window.setTimeout(() => this.ctx.suspend(), 900);
  }
}

interface SoundCtx {
  on: boolean;
  toggle: () => void;
  setScene: (k: AmbienceKey) => void;
  scene: AmbienceKey;
}
const Ctx = createContext<SoundCtx>({ on: false, toggle: () => {}, setScene: () => {}, scene: 'home' });

export function SoundProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false); // muted by default
  const [scene, setSceneState] = useState<AmbienceKey>('home');
  const eng = useRef<Ambience | null>(null);

  const toggle = useCallback(() => {
    setOn((prev) => {
      const next = !prev;
      if (next && !eng.current) {
        try { eng.current = new Ambience(); eng.current.apply(sceneRef.current); } catch { return prev; }
      }
      eng.current?.setOn(next);
      return next;
    });
  }, []);

  const sceneRef = useRef<AmbienceKey>('home');
  const setScene = useCallback((k: AmbienceKey) => {
    if (sceneRef.current === k) return;
    sceneRef.current = k;
    eng.current?.apply(k);
    setSceneState(k);
  }, []);

  useEffect(() => () => { if (eng.current?.timer) clearTimeout(eng.current.timer); eng.current?.ctx.close(); }, []);
  const value = useMemo(() => ({ on, toggle, setScene, scene }), [on, toggle, setScene, scene]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSound = () => useContext(Ctx);
