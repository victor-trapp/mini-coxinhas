// Everything the site says lives here: contact details and the menu.
// To add a product, drop the photo in public/images and add an entry below.

export const site = {
  name: 'Mini Coxinhas',
  logo: '/images/minicoxinhaslogo.png',
  heroImage: '/images/hero.webp',
  address: 'R. Wâlter Vetterli - Lauro Müller, SC, 88880-000, Brasil',
  hours: 'Seg. a Sex.: 14:00–22:00 | Sáb.: 14:00–19:00 | Dom.: Fechado',
  whatsapp: {
    // International format, digits only (wa.me rejects "+", spaces and dashes)
    number: '5548933806781',
    display: '+55 48 933806781',
    message: 'Oi! Vim pelo site da Mini Coxinhas e quero fazer um pedido.'
  },
  instagram: {
    handle: 'minicoxinhaslm',
    url: 'https://www.instagram.com/minicoxinhaslm/'
  },
  mapEmbedUrl:
    'https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Mini+Coxinhas,+R.+W%C3%A2lter+Vetterli+-+Lauro+M%C3%BCller,+SC,+88880-000,+Brazil&zoom=16'
};

export const whatsAppHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;

export const navItems = [
  { href: '#home', label: 'Início' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#contato', label: 'Contato' }
];

export type MenuItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
  /** CSS object-position, for photos where the food isn't centred. Defaults to 'center 38%'. */
  imagePosition?: string;
};

export type MenuSection = {
  id: string;
  title: string;
  subtitle?: string;
  items: MenuItem[];
};

export const menuSections: MenuSection[] = [
  {
    id: 'coxinhas',
    title: 'Coxinhas',
    subtitle: 'Sabores clássicos e especiais',
    items: [
      { title: 'Frango', description: 'Recheio cremoso de frango desfiado temperado na medida certa.', image: '/images/coxinha-frango.webp', alt: 'Coxinha de frango' },
      { title: 'Carne', description: 'Carne moída suculenta com temperos especiais da casa.', image: '/images/coxinha-carne.webp', alt: 'Coxinha de carne', imagePosition: 'center 30%' },
      { title: 'Calabresa', description: 'Calabresa levemente apimentada com um toque defumado.', image: '/images/coxinha-calabresa.webp', alt: 'Coxinha de calabresa' },
      { title: 'Queijo', description: 'Queijo derretido por dentro, crocante por fora.', image: '/images/coxinha-queijo.webp', alt: 'Coxinha de queijo' },
      { title: 'Presunto & Queijo', description: 'O clássico irresistível que agrada todo mundo.', image: '/images/coxinha-presuntoqueijo.webp', alt: 'Coxinha de presunto e queijo' },
      { title: 'Doce de leite', description: 'Versão adocicada com doce de leite cremoso no recheio.', image: '/images/coxinha-docedeleite.webp', alt: 'Coxinha de doce de leite', imagePosition: 'center 48%' },
      { title: 'Nutela', description: 'Massa crocante recheada com generosa camada de nutela.', image: '/images/coxinha-nutela.webp', alt: 'Coxinha de nutela', imagePosition: 'center 58%' },
      { title: 'Chocolate branco', description: 'Chocolate branco derretido por dentro numa casquinha crocante irresistível.', image: '/images/coxinha-chocolatebranco.webp', alt: 'Coxinha de chocolate branco', imagePosition: 'center 60%' },
      { title: 'Leite Condensado e Amendoim', description: 'Combinação perfeita de leite condensado com amendoim torrado e crocante.', image: '/images/coxinha-leitecondesadoeamendoim.webp', alt: 'Coxinha de Leite Condensado e Amendoim', imagePosition: 'center 40%' }
    ]
  },
  {
    id: 'pasteis',
    title: 'Pastéis',
    subtitle: 'Doces e salgados',
    items: [
      { title: 'Frango', description: 'Massa fininha e crocante com frango cremoso.', image: '/images/pastel-frango.webp', alt: 'Pastel de frango' },
      { title: 'Carne', description: 'Carne temperada com ervas frescas e muito sabor.', image: '/images/pastel-carne.webp', alt: 'Pastel de carne' },
      { title: 'Pizza', description: 'Molho, queijo e uma surpresa boa dentro de cada mordida.', image: '/images/pastel-pizza.webp', alt: 'Pastel de pizza' },
      { title: 'Brócolis', description: 'Opção leve com brócolis e queijo numa combinação perfeita.', image: '/images/pastel-brocolis.webp', alt: 'Pastel de brócolis' },
      { title: 'Banana', description: 'Banana caramelizada com canela pra adoçar o dia.', image: '/images/pastel-banana.webp', alt: 'Pastel de banana' },
      { title: 'Chocolate', description: 'Chocolate quente derretendo no centro da massa crocante.', image: '/images/pastel-chocolate.webp', alt: 'Pastel de chocolate', imagePosition: 'center 48%' }
    ]
  },
  {
    id: 'outros',
    title: 'Outros',
    subtitle: 'Pra completar o pedido',
    items: [
      { title: 'Batata frita', description: 'Crocante, dourada e temperada do jeito que tem que ser.', image: '/images/batata-frita.webp', alt: 'Batata frita' },
      { title: 'Salsichinha', description: 'Irresistível, perfeita pra petiscar.', image: '/images/salsichinha.webp', alt: 'Salsichinha' },
      { title: 'Bolinha de queijo', description: 'Queijo derretido por dentro, casquinha dourada por fora.', image: '/images/bolinha-queijo.webp', alt: 'Bolinha de queijo' }
    ]
  }
];
