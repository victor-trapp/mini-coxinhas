import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhatsAppIcon } from './components/icons';
import { Menu } from './components/Menu';
import { Preloader } from './components/Preloader';
import { WhatsAppLink } from './components/WhatsAppLink';

export default function App() {
  return (
    <>
      <Preloader />
      <Header />

      <main id="home">
        <Hero />
        <Menu />
        <Contact />
      </main>

      <Footer />

      <WhatsAppLink
        aria-label="Chamar no WhatsApp"
        className="whatsapp-fab fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_36px_-12px_rgba(37,211,102,0.9)] hover:bg-[#20bf5b] active:scale-95"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </WhatsAppLink>
    </>
  );
}
