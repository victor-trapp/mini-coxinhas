import { useEffect, useRef } from 'react';
import { site } from '../content';
import { ChevronDownIcon } from './icons';
import { WhatsAppLink } from './WhatsAppLink';

const PARALLAX_SPEED = 0.35;

/**
 * Moves the background image with the scroll position. Writes the transform straight
 * to the DOM once per frame instead of going through React state, so scrolling
 * doesn't re-render anything.
 */
function useParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      if (ref.current) ref.current.style.transform = `translateY(${window.scrollY * PARALLAX_SPEED}px)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

export function Hero() {
  const imageRef = useParallax<HTMLImageElement>();

  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <img ref={imageRef} src={site.heroImage} alt="" className="h-[120%] w-full object-cover will-change-transform" />
      </div>
      <div className="hero-overlay-warm absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid min-h-screen items-center pt-24 pb-32">
          <div className="flex max-w-2xl flex-col items-start">
            <div className="hero-logo-anim -mb-10 sm:-mb-16 md:-mb-24">
              <img src={site.logo} alt="Logo Mini Coxinhas" className="h-40 w-40 sm:h-56 sm:w-56 md:h-[22rem] md:w-[22rem] object-contain" />
            </div>

            <h1 className="hero-text-anim font-display mt-0 text-[clamp(2rem,8vw,4rem)] max-[360px]:text-[clamp(1.75rem,9vw,2.5rem)] font-black leading-[1.05] text-stone-900 tracking-tight">
              Pequenas no tamanho, <span className="text-amber-600 italic">gigantes no sabor</span>.
            </h1>

            <p className="hero-text-anim-delay mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-stone-700/90 leading-relaxed max-w-sm sm:max-w-lg">
              Mini coxinhas, pastéis e salgadinhos feitos com carinho. Perfeitos para sua festa, reunião ou aquele lanche rápido que salva o dia.
            </p>

            <div className="hero-cta-anim mt-6 sm:mt-8 flex flex-col gap-3 w-full sm:w-auto sm:flex-row">
              <a
                href="#produtos"
                className="inline-flex items-center justify-center rounded-2xl bg-amber-500 px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-white transition-all duration-300 hover:bg-amber-600 shadow-xl shadow-amber-400/40 hover:-translate-y-1 active:scale-[0.97]"
              >
                Ver produtos
              </a>
              <WhatsAppLink className="inline-flex items-center justify-center rounded-2xl border-2 border-stone-200/60 bg-white/70 px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-stone-800 transition-all duration-300 hover:bg-white/90 hover:-translate-y-1 active:scale-[0.97] backdrop-blur">
                Pedir no WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 z-10 flex justify-center">
        <a href="#produtos" className="scroll-cta group flex flex-col items-center gap-2 text-stone-600 hover:text-amber-600 transition-colors duration-300">
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">Ver produtos</span>
          <span className="scroll-chevron flex flex-col items-center gap-0.5">
            <ChevronDownIcon className="w-6 opacity-90" />
            <ChevronDownIcon className="w-6 opacity-50" />
          </span>
        </a>
      </div>
    </section>
  );
}
