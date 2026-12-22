import { useState } from 'react';
import type { MenuItem } from '../content';
import { useReveal } from '../hooks';

const ROUNDED = 'rounded-2xl sm:rounded-3xl';

/**
 * Photo on the front, description on the back. Mouse users flip it by hovering (CSS),
 * touch and keyboard users by tapping / pressing Enter (aria-pressed). Styles: .flip-card in index.css.
 */
export function FlipCard({ item, index }: { item: MenuItem; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const [ref, visible] = useReveal<HTMLLIElement>(0.05);

  return (
    <li
      ref={ref}
      data-reveal="card"
      className={`reveal ${visible ? 'is-visible' : ''} snap-start shrink-0 w-[80vw] sm:w-[260px] md:w-[300px] lg:w-[calc((100%-48px)/3)]`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <button
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped((f) => !f)}
        onMouseLeave={() => setFlipped(false)}
        className={`flip-card group block w-full text-left ${ROUNDED} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500`}
      >
        <span className="flip-card-stage relative block aspect-[4/5]">
          <span className="flip-card-inner">
            {/* Front */}
            <span className={`flip-card-face overflow-hidden ${ROUNDED} border border-amber-200/60 bg-white shadow-card`}>
              <span className="relative block h-[83%] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: item.imagePosition ?? 'center 38%' }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/5 to-transparent" />
              </span>
              <span className="flex items-center justify-between px-3 sm:px-4 pt-2 pb-2.5">
                <span className="text-sm font-bold text-stone-800 tracking-tight leading-tight">{item.title}</span>
                <span aria-hidden="true" className="ml-2 shrink-0 text-[10px] sm:text-xs text-amber-600 font-semibold opacity-70">
                  ver →
                </span>
              </span>
            </span>

            {/* Back */}
            <span className={`flip-card-face flip-card-back ${ROUNDED} flex flex-col items-center justify-center bg-gradient-to-br from-amber-500 to-orange-600 p-5 sm:p-6 text-center`}>
              <span aria-hidden="true" className="text-3xl sm:text-4xl mb-2 sm:mb-3">✦</span>
              <span aria-hidden="true" className="text-lg sm:text-xl font-bold text-white mb-2 tracking-tight">{item.title}</span>
              <span className="text-xs sm:text-sm text-orange-100 leading-relaxed max-w-[180px]">{item.description}</span>
              <span aria-hidden="true" className="mt-4 h-px w-8 bg-white/40" />
              <span aria-hidden="true" className="mt-2.5 text-[10px] sm:text-xs text-orange-200 uppercase tracking-widest">Mini Coxinhas</span>
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}
