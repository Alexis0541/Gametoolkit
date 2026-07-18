export const categoryMedia = {
  streaming: {
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1400&q=80',
    alt: 'Setup real de streaming con monitores y microfono',
    youtubeId: '9z9GiEM4uvA',
    youtubeTitle: 'Tutorial de OBS Studio para principiantes',
  },
  optimizacion: {
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1400&q=80',
    alt: 'PC de escritorio real preparado para trabajo y gaming',
    youtubeId: 'NZqKmheUDtw',
    youtubeTitle: 'Guia de configuracion de MSI Afterburner',
  },
  monitoreo: {
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
    alt: 'Hardware y componentes de PC en primer plano',
    youtubeId: 'f2zQiMKdso8',
    youtubeTitle: 'Video relacionado sobre MSI Afterburner y monitoreo',
  },
  seguridad: {
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1400&q=80',
    alt: 'Persona revisando seguridad digital en un portatil',
    youtubeId: '9F6_RKZ88UY',
    youtubeTitle: 'Video relacionado sobre gestores de contrasenas',
  },
  privacidad: {
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80',
    alt: 'Portatil real en escritorio para revisar privacidad online',
    youtubeId: 'Klnm4sKxE44',
    youtubeTitle: 'Video relacionado sobre gestores de contrasenas y privacidad',
  },
  comunicacion: {
    image: 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=1400&q=80',
    alt: 'Auriculares reales para comunicacion durante partidas',
    youtubeId: 'nWbJJ4RnPx8',
    youtubeTitle: 'Video relacionado para configurar audio y grabacion',
  },
  captura: {
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80',
    alt: 'Control y pantalla de juego en un entorno real',
    youtubeId: 'xoe9ZOzlfnQ',
    youtubeTitle: 'Video relacionado sobre grabacion de pantalla con OBS',
  },
};

export const fallbackMedia = {
  image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80',
  alt: 'Setup gamer real con monitores y luces',
  youtubeId: '9z9GiEM4uvA',
  youtubeTitle: 'Video relacionado para mejorar tu setup gaming',
};

export const getCategoryMedia = (category: string) => categoryMedia[category] || fallbackMedia;
