import { site } from '../content';
import { InstagramIcon } from './icons';
import { Reveal } from './Reveal';

export function Footer() {
  return (
    <footer className="bg-stone-50">
      <Reveal delay={100} className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-16 pb-14 sm:pb-20 flex flex-col items-center gap-3">
        <img src={site.logo} alt="Logo Mini Coxinhas" className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-white p-1.5 object-contain ring-2 ring-amber-200 shadow-md" />
        <p className="text-sm font-bold text-stone-800 tracking-tight">{site.name}</p>
        <div className="flex items-center gap-3 mt-1">
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 transition-colors duration-200 hover:text-pink-600"
          >
            <InstagramIcon className="h-4 w-4" />
            {`@${site.instagram.handle}`}
          </a>
        </div>
        <p className="text-xs text-stone-400 mt-2">© {new Date().getFullYear()} Mini Coxinhas. Todos os direitos reservados.</p>
        <p className="text-[10px] text-stone-300 mt-1">Desenvolvido por Victor Antunes</p>
      </Reveal>
    </footer>
  );
}
