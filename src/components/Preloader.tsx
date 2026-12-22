import { useEffect, useState } from 'react';
import { site } from '../content';
import { useBodyScrollLock } from '../hooks';

// Never hold the page hostage if one asset (font, image) hangs.
const MAX_WAIT_MS = 4000;

/** Covers the page until window load fires, then slides away (.preload in index.css). */
export function Preloader() {
  const [loaded, setLoaded] = useState(() => document.readyState === 'complete');
  useBodyScrollLock(!loaded);

  useEffect(() => {
    if (loaded) return;
    const done = () => setLoaded(true);
    const timer = window.setTimeout(done, MAX_WAIT_MS);
    window.addEventListener('load', done);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', done);
    };
  }, [loaded]);

  return (
    <div className={`preload ${loaded ? 'loaded' : ''}`} aria-hidden={loaded}>
      <div className="flex flex-col items-center gap-4">
        <img src={site.logo} alt="Logo Mini Coxinhas" className="h-20 w-20 rounded-2xl bg-white p-2 object-contain shadow-xl shadow-amber-300/40 ring-1 ring-amber-200" />
        <div className="spinner" />
        <p className="tracking-[0.35em] text-sm uppercase text-amber-800/70 font-medium">{site.name}</p>
      </div>
    </div>
  );
}
