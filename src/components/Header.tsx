import { useCallback, useEffect, useRef, useState } from 'react';
import { navItems, site } from '../content';
import { useBodyScrollLock } from '../hooks';
import { ChatBubbleIcon, CloseIcon } from './icons';
import { WhatsAppLink } from './WhatsAppLink';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const closeNav = useCallback(() => setIsNavOpen(false), []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-40">
      <div className="mx-auto max-w-6xl px-4">
        <div
          className={[
            'nav-pill mt-4 flex h-16 items-center justify-between gap-3 rounded-2xl px-3 transition-all duration-500 md:px-5',
            isScrolled
              ? 'border border-amber-200/60 bg-white/90 shadow-[0_8px_32px_-8px_rgba(217,119,6,0.25)] backdrop-blur-xl'
              : 'border border-white/20 bg-white/30 shadow-[0_4px_24px_-8px_rgba(217,119,6,0.1)] backdrop-blur-md'
          ].join(' ')}
        >
          <a href="#home" className="group flex items-center gap-2.5 rounded-xl px-1 py-1">
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={site.logo}
                alt="Logo Mini Coxinhas"
                className="h-9 w-9 rounded-xl bg-white p-1 object-contain ring-1 ring-amber-200 transition duration-300 group-hover:scale-110"
              />
            </div>
            <p className="font-display font-black text-stone-800 tracking-tight text-sm transition duration-300 group-hover:text-amber-600">
              {site.name}
            </p>
          </a>

          <nav className="hidden md:flex items-center bg-stone-100/70 rounded-xl px-1.5 py-1.5 gap-0.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative px-4 py-1.5 text-sm font-semibold text-stone-600 rounded-lg transition-all duration-200 hover:text-amber-700 hover:bg-white hover:shadow-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <WhatsAppLink className="group relative overflow-hidden inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-amber-400/30 transition-all duration-300 hover:shadow-amber-400/50 hover:-translate-y-px">
              <span className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <ChatBubbleIcon className="relative h-4 w-4" />
              <span className="relative">WhatsApp</span>
            </WhatsAppLink>
          </div>

          <button
            type="button"
            className={[
              'md:hidden relative inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border transition-all duration-300',
              isNavOpen ? 'border-amber-300 bg-amber-50' : 'border-amber-200/70 bg-white/60 hover:bg-white/80'
            ].join(' ')}
            aria-label={isNavOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isNavOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsNavOpen((open) => !open)}
          >
            <span className={['block h-0.5 w-5 bg-amber-600 rounded-full transition-all duration-300 origin-center', isNavOpen ? 'rotate-45 translate-y-[7px]' : ''].join(' ')} />
            <span className={['block h-0.5 w-5 bg-amber-600 rounded-full transition-all duration-300', isNavOpen ? 'opacity-0 scale-x-0' : ''].join(' ')} />
            <span className={['block h-0.5 w-5 bg-amber-600 rounded-full transition-all duration-300 origin-center', isNavOpen ? '-rotate-45 -translate-y-[7px]' : ''].join(' ')} />
          </button>
        </div>
      </div>

      {isNavOpen && <MobileNav onClose={closeNav} />}
    </header>
  );
}

function MobileNav({ onClose }: { onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useBodyScrollLock(true);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50" onClick={onClose}>
      <div className="absolute inset-0 bg-stone-900/30 backdrop-blur-sm transition-opacity duration-300" />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="mobile-drawer absolute right-0 top-0 h-full w-[82%] max-w-xs bg-white/[0.98] p-6 shadow-2xl backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8">
          <a href="#home" className="flex items-center gap-2.5" onClick={onClose}>
            <img src={site.logo} alt="Logo" className="h-9 w-9 rounded-xl bg-white p-1 object-contain ring-1 ring-amber-200" />
            <p className="font-display font-black text-stone-800 text-sm">{site.name}</p>
          </a>
          <button
            ref={closeButtonRef}
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 text-stone-500 transition-all duration-200 hover:bg-stone-50 hover:text-stone-800 active:scale-90"
            aria-label="Fechar"
            onClick={onClose}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="drawer-link group flex items-center justify-between rounded-xl px-4 py-3.5 font-semibold text-stone-700 transition-all duration-200 hover:bg-amber-50 hover:text-amber-700"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {item.label}
              <span aria-hidden="true" className="text-stone-300 transition duration-200 group-hover:text-amber-400 group-hover:translate-x-0.5">→</span>
            </a>
          ))}
        </nav>

        <div className="my-6 h-px bg-stone-100" />

        <WhatsAppLink
          onClick={onClose}
          className="flex items-center justify-center gap-2 w-full rounded-2xl bg-amber-500 px-4 py-3.5 font-bold text-white transition-all duration-300 hover:bg-amber-600 active:scale-[0.97] shadow-lg shadow-amber-300/30"
        >
          <ChatBubbleIcon className="h-5 w-5" />
          Fazer pedido
        </WhatsAppLink>
      </div>
    </div>
  );
}
