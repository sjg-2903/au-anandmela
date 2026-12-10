import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ContentProvider } from './store';
import { SoundProvider, useSound } from './sound';
import { UiCtx, type UiApi } from './ui';
import type { RegionId } from './data/regions';
import { Intro } from './components/Intro';
import { Nav } from './components/Nav';
import { Panorama } from './components/Panorama';
import { MapSection } from './components/MapSection';
import { Gateways } from './components/Gateways';
import { About } from './components/About';
import { Clubs } from './components/Clubs';
import { Campus } from './components/Campus';
import { Activities } from './components/Activities';
import { Passport } from './components/Passport';
import { Gallery } from './components/Gallery';
import { Involve } from './components/Involve';
import { Visit } from './components/Visit';
import { Footer } from './components/Footer';
import { RegionWorld } from './components/RegionWorld';
import { Admin } from './components/Admin';

function Site() {
  const [entered, setEntered] = useState(false);
  const [started, setStarted] = useState(false);
  const [world, setWorld] = useState<{ id: RegionId; state?: string } | null>(null);
  const { setScene } = useSound();
  const [route, setRoute] = useState(() => window.location.hash);

  useEffect(() => {
    const h = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);

  // low-power fallback
  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    if ((nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || (nav.deviceMemory && nav.deviceMemory <= 2)) document.documentElement.classList.add('lite');
  }, []);

  const lock = !entered || !!world;
  useEffect(() => {
    document.body.style.overflow = lock ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lock]);

  const openRegion = useCallback((id: RegionId, state?: string) => { setWorld({ id, state }); setScene(id); }, [setScene]);
  const closeWorld = useCallback(() => { setWorld(null); setScene('home'); }, [setScene]);
  const api: UiApi = useMemo(() => ({ openRegion }), [openRegion]);

  if (route === '#/admin') return <Admin />;

  return (
    <UiCtx.Provider value={api}>
      <div id="top" />
      {started && (
        <>
          <a href="#reveal" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
          <Nav />
          <main>
            <Panorama />
            <MapSection />
            <Gateways />
            <About />
            <Clubs />
            <Campus />
            <Activities />
            <Passport />
            <Gallery />
            <Involve />
            <Visit />
          </main>
          <Footer />
        </>
      )}
      <AnimatePresence>
        {world && <RegionWorld key={world.id} regionId={world.id} initialState={world.state} onClose={closeWorld} onSwitch={(id) => { setWorld({ id }); setScene(id); }} />}
      </AnimatePresence>
      <AnimatePresence>
        {!entered && <Intro key="intro" onEnter={() => { setEntered(true); window.scrollTo(0, 0); }} onStart={() => setStarted(true)} />}
      </AnimatePresence>
    </UiCtx.Provider>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <SoundProvider>
        <Site />
      </SoundProvider>
    </ContentProvider>
  );
}
