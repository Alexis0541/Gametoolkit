import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Inicio', href: getPermalink('/') },
    { text: 'Herramientas', href: getPermalink('/herramientas') },
    { text: 'Guias', href: getPermalink('/guias') },
    { text: 'Optimizacion', href: getPermalink('/optimizacion') },
    { text: 'Seguridad y privacidad', href: getPermalink('/seguridad') },
    { text: 'Comparativas', href: getPermalink('/comparativas') },
    { text: 'Blog', href: getPermalink('/blog') },
  ],
  actions: [{ text: 'Buscar', href: getPermalink('/buscar'), icon: 'tabler:search' }],
};

export const footerData = {
  links: [
    { title: 'Editorial', links: [
      { text: 'Nosotros', href: getPermalink('/nosotros') },
      { text: 'Politica editorial', href: getPermalink('/politica-editorial') },
      { text: 'Metodologia', href: getPermalink('/metodologia') },
      { text: 'Correcciones', href: getPermalink('/correcciones') },
    ]},
    { title: 'Recursos', links: [
      { text: 'Herramientas', href: getPermalink('/herramientas') },
      { text: 'Guias', href: getPermalink('/guias') },
      { text: 'Comparativas', href: getPermalink('/comparativas') },
      { text: 'Seguridad y privacidad', href: getPermalink('/seguridad') },
    ]},
    { title: 'Legal', links: [
      { text: 'Divulgacion de afiliados', href: getPermalink('/divulgacion-afiliados') },
      { text: 'Como se financia', href: getPermalink('/financiacion') },
      { text: 'Privacidad', href: getPermalink('/privacidad') },
      { text: 'Cookies', href: getPermalink('/cookies') },
      { text: 'Terminos', href: getPermalink('/terminos') },
    ]},
    { title: 'Contacto', links: [
      { text: 'Contacto', href: getPermalink('/contacto') },
      { text: 'Mapa del sitio', href: getPermalink('/mapa-del-sitio') },
      { text: 'RSS', href: getPermalink('/rss.xml') },
    ]},
  ],
  secondaryLinks: [
    { text: 'Privacidad', href: getPermalink('/privacidad') },
    { text: 'Cookies', href: getPermalink('/cookies') },
    { text: 'Terminos', href: getPermalink('/terminos') },
  ],
  socialLinks: [],
  footNote: 'GamingToolkit es un medio editorial independiente sobre herramientas, rendimiento, streaming, seguridad y privacidad para gamers.',
};
