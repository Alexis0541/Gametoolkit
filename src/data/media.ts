type Media = {
  image: string;
  alt: string;
  youtubeId: string;
  youtubeTitle: string;
};

const unsplash = (id: string) => `https://unsplash.com/photos/${id}/download?force=true&w=1400`;
const pexels = (id: string, slug: string) => `https://images.pexels.com/photos/${id}/${slug}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

const videoByCategory: Record<string, Pick<Media, 'youtubeId' | 'youtubeTitle'>> = {
  streaming: { youtubeId: '9z9GiEM4uvA', youtubeTitle: 'Tutorial de OBS Studio para principiantes' },
  optimizacion: { youtubeId: 'NZqKmheUDtw', youtubeTitle: 'Guia practica para ajustar rendimiento en PC' },
  monitoreo: { youtubeId: 'f2zQiMKdso8', youtubeTitle: 'Video relacionado sobre monitoreo de rendimiento' },
  seguridad: { youtubeId: '9F6_RKZ88UY', youtubeTitle: 'Video relacionado sobre seguridad de cuentas' },
  privacidad: { youtubeId: 'Klnm4sKxE44', youtubeTitle: 'Video relacionado sobre privacidad digital' },
  comunicacion: { youtubeId: 'nWbJJ4RnPx8', youtubeTitle: 'Video relacionado sobre audio y comunicacion' },
  captura: { youtubeId: 'xoe9ZOzlfnQ', youtubeTitle: 'Video relacionado sobre captura y grabacion' },
};

const fallbackVideo = { youtubeId: '9z9GiEM4uvA', youtubeTitle: 'Video relacionado para mejorar tu setup gaming' };

const withVideo = (category: string, image: string, alt: string): Media => ({
  image,
  alt,
  ...(videoByCategory[category.toLowerCase()] || fallbackVideo),
});

export const categoryMedia: Record<string, Media> = {
  streaming: withVideo('streaming', 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1400&q=80', 'Setup real de streaming con monitores y microfono'),
  optimizacion: withVideo('optimizacion', 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1400&q=80', 'PC de escritorio real preparado para trabajo y gaming'),
  monitoreo: withVideo('monitoreo', 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80', 'Hardware y componentes de PC en primer plano'),
  seguridad: withVideo('seguridad', unsplash('Y5PSyMm8nMk'), 'Pantalla real de seguridad en Windows'),
  privacidad: withVideo('privacidad', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80', 'Portatil real en escritorio para revisar privacidad online'),
  comunicacion: withVideo('comunicacion', 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=1400&q=80', 'Auriculares reales para comunicacion durante partidas'),
  captura: withVideo('captura', 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80', 'Control y pantalla de juego en un entorno real'),
};

export const toolMedia: Record<string, Media> = {
  'obs-studio': withVideo('streaming', unsplash('Yj66BIpxYF8'), 'Escritorio real con camara, microfono y monitor para grabacion'),
  streamlabs: withVideo('streaming', unsplash('xVw_Og9L5tg'), 'Camara de video preparada para una transmision en vivo'),
  'nvidia-broadcast': withVideo('streaming', unsplash('mEQUQqVk-MU'), 'Tarjeta grafica NVIDIA usada para procesos de video y audio'),
  'steelseries-sonar': withVideo('streaming', unsplash('iNJiI6C9FL8'), 'Microfono real sobre escritorio para mezcla de voz'),
  voicemeeter: withVideo('streaming', unsplash('kEOLkJksbc8'), 'Mezclador de audio real para controlar varias entradas'),
  audacity: withVideo('streaming', unsplash('JDQz2JYLK_E'), 'Estudio de audio real con portatil y altavoces'),
  sharex: withVideo('captura', unsplash('OO_deaXF4CU'), 'Creador trabajando en un portatil para capturar contenido'),
  handbrake: withVideo('captura', unsplash('xGklNeRfBK8'), 'Edicion de video en una estacion moderna'),
  'msi-afterburner': withVideo('monitoreo', unsplash('3IVnMjn0dh0'), 'Gabinete de PC con ventilacion y componentes visibles'),
  hwinfo: withVideo('monitoreo', unsplash('Lf6exev6Ey0'), 'Detalle real de componentes internos de un PC'),
  capframex: withVideo('monitoreo', unsplash('44m0VUlDmXA'), 'Monitores encendidos para revisar informacion de rendimiento'),
  'gpu-z': withVideo('monitoreo', pexels('2582937', 'pexels-photo-2582937'), 'Tarjeta grafica real para identificar datos de GPU'),
  'cpu-z': withVideo('monitoreo', unsplash('EJe6LqEjHpA'), 'Memoria RAM y hardware de PC en primer plano'),
  crystaldiskinfo: withVideo('monitoreo', unsplash('i_JUAdanGH0'), 'Servidor y almacenamiento para revisar estado de unidades'),
  latencymon: withVideo('monitoreo', unsplash('x2uFyKJhDGE'), 'Cables de red y equipo tecnico para diagnostico de latencia'),
  'process-explorer': withVideo('optimizacion', unsplash('Pyjp2zmxuLk'), 'Monitor con codigo y procesos para analisis del sistema'),
  discord: withVideo('comunicacion', unsplash('QJjuS_DIpEY'), 'Jugador con auriculares frente a un equipo de escritorio'),
  teamspeak: withVideo('comunicacion', unsplash('Mr21-mhS5eE'), 'Escritorio con dos monitores y microfono para comunicacion'),
  mumble: withVideo('comunicacion', unsplash('QBJ-5GXruys'), 'Microfono de estudio usado para voz clara'),
  bitwarden: withVideo('seguridad', unsplash('FnA5pAzqhMM'), 'Candado real sobre teclado para representar contrasenas seguras'),
  keepassxc: withVideo('seguridad', unsplash('-o90yRQoXAM'), 'Llave fisica sobre mesa como simbolo de vault local'),
  malwarebytes: withVideo('seguridad', unsplash('h12YQzsuFdc'), 'Llave digital relacionada con proteccion frente a malware'),
  'windows-security': withVideo('seguridad', unsplash('Y5PSyMm8nMk'), 'Panel real de seguridad de Windows'),
  'proton-pass': withVideo('seguridad', unsplash('LBQkjp_ZC_g'), 'Pantalla de inicio de sesion para gestionar accesos'),
  wireshark: withVideo('seguridad', unsplash('WX_gM1bxvFc'), 'Rack tecnico y cables para analisis de red'),
  glasswire: withVideo('seguridad', unsplash('h3SOY__GrsE'), 'Panel digital para visualizar actividad de red'),
};

export const guideMedia: Record<string, Media> = {
  'optimizar-windows-11-para-gaming': withVideo('optimizacion', unsplash('35NiG1dYjtM'), 'Portatil Windows con informacion de bateria y sistema'),
  'reducir-procesos-segundo-plano': withVideo('optimizacion', unsplash('-gxW3aq6onU'), 'Portatil y telefono en escritorio de trabajo'),
  'comprobar-temperaturas-cpu-gpu': withVideo('monitoreo', pexels('777001', 'pexels-photo-777001'), 'Componentes de PC vistos de cerca para revisar temperatura'),
  'configurar-msi-afterburner': withVideo('monitoreo', unsplash('BfphcCvhl6E'), 'Gabinete de PC con ventiladores para ajustes prudentes'),
  'medir-fps-frametime-stuttering': withVideo('monitoreo', unsplash('RenrF1xnja0'), 'Persona revisando datos en pantalla de ordenador'),
  'actualizar-controladores-forma-segura': withVideo('optimizacion', unsplash('F0wpbZQfS60'), 'Persona usando un portatil para mantenimiento del sistema'),
  'solucionar-caidas-repentinas-fps': withVideo('optimizacion', unsplash('nrAyYziRzn8'), 'Estacion de escritorio para diagnosticar rendimiento'),
  'interpretar-uso-cpu-gpu-ram': withVideo('monitoreo', pexels('1181244', 'pexels-photo-1181244'), 'Modulo de memoria RAM para entender uso de recursos'),
  'configuracion-completa-obs-studio': withVideo('streaming', pexels('3165335', 'pexels-photo-3165335'), 'Setup de grabacion con camara, monitor y microfono'),
  'bitrate-recomendado-streaming': withVideo('streaming', pexels('1779487', 'pexels-photo-1779487'), 'Camara preparada para transmision en vivo'),
  'nvenc-vs-cpu-streaming': withVideo('streaming', pexels('1591060', 'pexels-photo-1591060'), 'Tarjeta grafica para codificacion por GPU'),
  'evitar-fotogramas-perdidos-obs': withVideo('streaming', unsplash('11SgH7U6TmI'), 'Portatil preparado para edicion y video'),
  'configurar-audio-microfono-streaming': withVideo('streaming', pexels('442150', 'pexels-photo-442150'), 'Microfono de escritorio para configurar audio'),
  'proteger-informacion-privada-directo': withVideo('seguridad', unsplash('7Og0reGku4M'), 'Panel de seguridad y privacidad en pantalla'),
  'proteger-cuenta-steam': withVideo('seguridad', pexels('60504', 'security-protection-anti-virus-software-60504'), 'Candado sobre teclado para proteger cuentas'),
  'proteger-cuenta-discord': withVideo('seguridad', unsplash('hvbjTynPt7A'), 'Pantalla de verificacion de cuenta'),
  'reconocer-enlaces-phishing': withVideo('seguridad', unsplash('2ZNEDkNaFlc'), 'Pantalla de inicio de sesion para detectar riesgos'),
  'cuenta-gaming-robada-que-hacer': withVideo('seguridad', unsplash('cAuANa0VvGw'), 'Persona en escritorio revisando actividad sospechosa'),
  'gestores-contrasenas-gamers': withVideo('seguridad', pexels('5380642', 'pexels-photo-5380642'), 'Llave fisica como referencia a gestion de contrasenas'),
  'usar-autenticacion-dos-pasos': withVideo('seguridad', unsplash('RMIsZlv8qv4'), 'Telefono con pantalla de autenticacion'),
  'vpn-al-jugar-que-cambia': withVideo('privacidad', pexels('4792728', 'pexels-photo-4792728'), 'Cables de red para explicar rutas y conexion'),
  'vpn-reduce-ping-explicacion': withVideo('privacidad', unsplash('uPXs5Vx5bIg'), 'Portatil conectado a internet para analizar red'),
  'wireguard-vs-openvpn-gaming': withVideo('privacidad', unsplash('cWOzOnSoh6Q'), 'Infraestructura de servidor para comparar protocolos'),
  'wifi-publica-gaming-segura': withVideo('privacidad', unsplash('LCOnczVeFio'), 'Portatil en entorno cotidiano para uso de Wi-Fi publica'),
  'privacidad-para-streamers': withVideo('privacidad', unsplash('fx5kOmJ2wjU'), 'Microfono junto a portatil para privacidad en directos'),
  'riesgos-exponer-direccion-ip': withVideo('privacidad', pexels('1181675', 'pexels-photo-1181675'), 'Pantalla tecnica para representar rastros de red'),
  'probar-fugas-dns': withVideo('privacidad', pexels('5473955', 'pexels-photo-5473955'), 'Equipo de red y cables para pruebas DNS'),
  'cuando-no-conviene-usar-vpn': withVideo('privacidad', unsplash('NjaIFx2atRY'), 'Pantalla y habitacion para evaluar cuando evitar VPN'),
  'vpn-y-cloud-gaming': withVideo('privacidad', unsplash('UdI9PEmkO8c'), 'Setup gaming con ordenador y silla'),
  'tunel-dividido-que-es': withVideo('privacidad', unsplash('qWPR0MvpAp4'), 'Letrero y conexiones para representar separacion de rutas'),
};

export const fallbackMedia = withVideo('streaming', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80', 'Setup gamer real con monitores y luces');

export const getCategoryMedia = (category: string) => categoryMedia[category.toLowerCase()] || fallbackMedia;
export const getToolMedia = (slug: string, category: string) => toolMedia[slug] || getCategoryMedia(category);
export const getGuideMedia = (slug: string, category: string) => guideMedia[slug] || getCategoryMedia(category);
export const getItemMedia = (slug: string, category: string) => toolMedia[slug] || guideMedia[slug] || getCategoryMedia(category);
