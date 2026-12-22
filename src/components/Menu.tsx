import { useRef } from 'react';
import { menuSections, type MenuSection } from '../content';
import { FlipCard } from './FlipCard';
import { Reveal } from './Reveal';
import { WhatsAppLink } from './WhatsAppLink';

export function Menu() {
  return (
    <section id="produtos" className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
      <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-amber-600 font-bold">Cardápio</p>
          <h2 className="font-display mt-2 text-3xl font-black text-stone-800 sm:text-4xl lg:text-5xl tracking-tight">
            Escolha seus <span className="text-amber-600 italic">favoritos</span>
          </h2>
          <p className="mt-2 sm:mt-3 max-w-lg text-sm sm:text-base text-stone-600">Passe o mouse — ou toque — para descobrir cada sabor.</p>
        </div>
        <WhatsAppLink className="self-start sm:self-auto inline-flex items-center justify-center rounded-2xl border-2 border-amber-200 bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-bold text-amber-800 transition-all duration-300 hover:bg-amber-50 hover:-translate-y-1 active:scale-[0.97] shadow-md shadow-amber-100">
          Pedir agora →
        </WhatsAppLink>
      </Reveal>

      <div className="mt-10 sm:mt-14 space-y-12 sm:space-y-16">
        {menuSections.map((section, i) => (
          <MenuRow key={section.id} section={section} delay={i * 80} />
        ))}
      </div>
    </section>
  );
}

function MenuRow({ section, delay }: { section: MenuSection; delay: number }) {
  const trackRef = useRef<HTMLUListElement>(null);

  // Page by the visible width; scroll-snap lines the next card up with the left edge.
  const page = (direction: 1 | -1) => {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
  };

  return (
    <Reveal delay={delay}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-black text-stone-800 tracking-tight">{section.title}</h3>
          {section.subtitle && <p className="mt-0.5 text-xs sm:text-sm text-stone-500">{section.subtitle}</p>}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ArrowButton label={`Voltar ${section.title}`} onClick={() => page(-1)}>←</ArrowButton>
          <ArrowButton label={`Avançar ${section.title}`} onClick={() => page(1)}>→</ArrowButton>
        </div>
      </div>

      {/* The track clips vertically (overflow-x forces it), so the padding gives the card shadows and the 3D flip room. -mb-6 keeps the row spacing as if it were pb-4. */}
      <ul
        ref={trackRef}
        aria-label={section.title}
        className="no-scrollbar flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-5 sm:pt-6 pb-10 -mb-6"
      >
        {section.items.map((item, i) => (
          <FlipCard key={item.title} item={item} index={i} />
        ))}
      </ul>
    </Reveal>
  );
}

function ArrowButton({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border-2 border-amber-200 bg-white text-amber-800 transition-all duration-200 hover:bg-amber-50 hover:border-amber-400 hover:scale-110 active:scale-90 font-bold text-sm"
    >
      {children}
    </button>
  );
}
