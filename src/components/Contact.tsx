import { site, whatsAppHref } from '../content';
import { Reveal } from './Reveal';
import { WhatsAppLink } from './WhatsAppLink';

const details: { label: string; value: string; href?: string }[] = [
  { label: 'Endereço', value: site.address },
  { label: 'Horário de atendimento', value: site.hours },
  { label: 'WhatsApp', value: site.whatsapp.display, href: whatsAppHref }
];

export function Contact() {
  return (
    <section id="contato" className="border-t border-amber-200/40 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 sm:pt-20">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2">
          <Reveal from="left">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-600 font-bold">Onde estamos</p>
            <h2 className="font-display mt-2 text-2xl sm:text-3xl font-black text-stone-800 tracking-tight">Contato</h2>
            <p className="mt-2 text-sm text-stone-500">Passa aqui ou chama a gente no WhatsApp.</p>

            <dl className="mt-5 sm:mt-6 space-y-3 sm:space-y-4 text-stone-700">
              {details.map(({ label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div aria-hidden="true" className="mt-0.5 h-5 w-5 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center flex-shrink-0">
                    <span className="text-amber-600 text-xs">✦</span>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-stone-400">{label}</dt>
                    <dd className="text-stone-700 font-medium text-sm sm:text-base">
                      {href ? (
                        <a href={href} target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:text-amber-700">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal from="right" delay={100}>
            <div className="rounded-2xl sm:rounded-3xl border-2 border-amber-200/60 bg-white p-6 sm:p-8 shadow-panel">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-600 font-bold">Pedidos</p>
              <h3 className="font-display mt-2 text-xl sm:text-2xl font-black text-stone-800 tracking-tight">Faça seu pedido</h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-500 leading-relaxed">
                Clique abaixo e fale direto pelo WhatsApp. Rápido, fácil e sem complicação.
              </p>
              <WhatsAppLink className="mt-5 sm:mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-amber-500 px-6 py-3.5 sm:py-4 font-bold text-white transition-all duration-300 hover:bg-amber-600 hover:-translate-y-1 active:scale-[0.97] shadow-xl shadow-amber-300/40">
                Abrir WhatsApp →
              </WhatsAppLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100} className="mt-10 sm:mt-14">
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-amber-200/60 shadow-panel">
            <iframe
              title="Localização Mini Coxinhas"
              src={site.mapEmbedUrl}
              className="w-full h-[250px] sm:h-[300px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
