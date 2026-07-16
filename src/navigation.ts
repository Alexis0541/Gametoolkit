import { getPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Inicio', href: getPermalink('/') },
    { text: 'Herramientas', href: getPermalink('/herramientas') },
    { text: 'Software', href: getPermalink('/software-gaming') },
    { text: 'Optimizacion', href: getPermalink('/optimizacion') },
    { text: 'Streaming', href: getPermalink('/streaming') },
    { text: 'Seguridad', href: getPermalink('/seguridad') },
    { text: 'Guias', href: getPermalink('/guias') },
    { text: 'Ofertas', href: getPermalink('/ofertas') },
  ],
  actions: [{ text: 'Explorar herramientas', href: getPermalink('/herramientas') }],
};

export const footerData = {
  links: [
    {
      title: 'Categorias',
      links: [
        { text: 'Optimizacion', href: getPermalink('/optimizacion') },
        { text: 'Streaming', href: getPermalink('/streaming') },
        { text: 'Perifericos', href: getPermalink('/perifericos') },
        { text: 'Seguridad digital', href: getPermalink('/seguridad') },
      ],
    },
    {
      title: 'Portal',
      links: [
        { text: 'Herramientas', href: getPermalink('/herramientas') },
        { text: 'Software gaming', href: getPermalink('/software-gaming') },
        { text: 'Comparativas', href: getPermalink('/comparativas') },
        { text: 'Guias', href: getPermalink('/guias') },
        { text: 'Blog', href: getPermalink('/blog') },
      ],
    },
    {
      title: 'Confianza',
      links: [
        { text: 'Nosotros', href: getPermalink('/nosotros') },
        { text: 'Contacto', href: getPermalink('/contacto') },
      ],
    },
    {
      title: 'Legal',
      links: [
        { text: 'Privacidad', href: getPermalink('/privacidad') },
        { text: 'Cookies', href: getPermalink('/cookies') },
        { text: 'Terminos', href: getPermalink('/terminos') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terminos', href: getPermalink('/terminos') },
    { text: 'Privacidad', href: getPermalink('/privacidad') },
  ],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: '#' },
    { ariaLabel: 'YouTube', icon: 'tabler:brand-youtube', href: '#' },
    { ariaLabel: 'Discord', icon: 'tabler:brand-discord', href: '#' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
  ],
  footNote: `
    GamingToolkit. Portal editorial sobre software, herramientas, seguridad, streaming y recursos para gamers.
  `,
};
