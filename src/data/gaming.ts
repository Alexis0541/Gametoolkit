export const siteInfo = { name: 'GamingToolkit', editorialName: 'Equipo editorial de GamingToolkit', contactEmail: '', siteOwner: '', legalName: '', country: '', publishedAt: '2026-07-18', updatedAt: '2026-07-18', repo: 'https://github.com/Alexis0541/Gametoolkit' };

export const categories = [
  { slug: 'herramientas', name: 'Herramientas', description: 'Software y utilidades para jugar, crear contenido, proteger cuentas y entender el rendimiento del PC.', icon: 'tabler:tools' },
  { slug: 'optimizacion', name: 'Optimizacion', description: 'Ajustes razonables de Windows, controladores, procesos, almacenamiento y medicion de rendimiento.', icon: 'tabler:cpu' },
  { slug: 'streaming', name: 'Streaming', description: 'Captura, escenas, audio, bitrate, codificacion y privacidad para directos y grabaciones.', icon: 'tabler:broadcast' },
  { slug: 'monitoreo', name: 'Monitorizacion', description: 'Sensores, temperaturas, frametime, uso de CPU/GPU y diagnostico de estabilidad.', icon: 'tabler:activity-heartbeat' },
  { slug: 'seguridad', name: 'Seguridad y privacidad', description: 'Cuentas, contrasenas, MFA, phishing, redes Wi-Fi, DNS, VPN y privacidad para streamers.', icon: 'tabler:shield-lock' },
  { slug: 'comparativas', name: 'Comparativas', description: 'Analisis equilibrados entre herramientas, protocolos y enfoques sin puntuaciones inventadas.', icon: 'tabler:columns-3' },
] as const;

export const tools = [
  {
    "slug": "obs-studio",
    "name": "OBS Studio",
    "category": "streaming",
    "platform": "Windows, macOS, Linux",
    "license": "Gratis, codigo abierto",
    "label": "Recomendado para streaming",
    "bestFor": "Directos, grabacion local y escenas avanzadas",
    "officialUrl": "https://obsproject.com/",
    "sources": [
      "https://obsproject.com/"
    ],
    "summary": "OBS Studio es una base flexible para capturar, grabar y transmitir con control fino de escenas, fuentes y audio.",
    "verdict": "Conviene a creadores que prefieren control y extensibilidad antes que asistentes simplificados.",
    "notFor": "Quien busca una configuracion automatica con plantillas guiadas desde el primer minuto.",
    "privacy": "Requiere revisar fuentes, ventanas capturadas y escenas para no mostrar informacion privada."
  },
  {
    "slug": "streamlabs",
    "name": "Streamlabs",
    "category": "streaming",
    "platform": "Windows, macOS",
    "license": "Freemium",
    "label": "Facil de iniciar",
    "bestFor": "Creadores que quieren alertas y widgets integrados",
    "officialUrl": "https://streamlabs.com/",
    "sources": [
      "https://streamlabs.com/"
    ],
    "summary": "Streamlabs agrupa funciones para directos, alertas y elementos visuales en un flujo mas guiado.",
    "verdict": "Es practico para empezar rapido, aunque puede ser menos sobrio que OBS puro.",
    "notFor": "Usuarios que quieren reducir consumo y personalizar cada detalle.",
    "privacy": "Conviene revisar permisos, cuentas conectadas y fuentes visibles antes de emitir."
  },
  {
    "slug": "nvidia-broadcast",
    "name": "NVIDIA Broadcast",
    "category": "streaming",
    "platform": "Windows con GPU NVIDIA compatible",
    "license": "Gratis con hardware compatible",
    "label": "Mejora de audio y camara",
    "bestFor": "Ruido de microfono, fondo virtual y camara",
    "officialUrl": "https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/",
    "sources": [
      "https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/"
    ],
    "summary": "NVIDIA Broadcast aplica funciones asistidas por GPU para mejorar microfono, altavoces y camara.",
    "verdict": "Tiene sentido si ya usas una GPU compatible y necesitas limpiar audio o video.",
    "notFor": "Equipos sin hardware compatible o flujos que priorizan consumo minimo.",
    "privacy": "Revisa que la camara virtual correcta este seleccionada antes del directo."
  },
  {
    "slug": "steelseries-sonar",
    "name": "SteelSeries Sonar",
    "category": "streaming",
    "platform": "Windows",
    "license": "Gratis dentro de SteelSeries GG",
    "label": "Audio por canales",
    "bestFor": "Separar juego, chat, microfono y stream",
    "officialUrl": "https://steelseries.com/gg/sonar",
    "sources": [
      "https://steelseries.com/gg/sonar"
    ],
    "summary": "Sonar permite enrutar y ecualizar audio por canales para juego, chat y microfono.",
    "verdict": "Puede ordenar setups de audio complejos si aceptas trabajar con dispositivos virtuales.",
    "notFor": "Usuarios que solo necesitan volumen basico del sistema.",
    "privacy": "El ruteo incorrecto puede enviar audio privado al directo; prueba cada canal."
  },
  {
    "slug": "voicemeeter",
    "name": "Voicemeeter",
    "category": "streaming",
    "platform": "Windows",
    "license": "Donationware",
    "label": "Avanzado",
    "bestFor": "Mezcla y ruteo de audio avanzado",
    "officialUrl": "https://vb-audio.com/Voicemeeter/",
    "sources": [
      "https://vb-audio.com/Voicemeeter/"
    ],
    "summary": "Voicemeeter funciona como mezclador virtual para dirigir entradas y salidas de audio.",
    "verdict": "Potente para creadores tecnicos, pero requiere documentar bien el flujo.",
    "notFor": "Quien no quiere mantener rutas de audio virtuales.",
    "privacy": "Nombra escenas y buses para evitar enviar llamadas privadas a la salida publica."
  },
  {
    "slug": "audacity",
    "name": "Audacity",
    "category": "streaming",
    "platform": "Windows, macOS, Linux",
    "license": "Gratis, codigo abierto",
    "label": "Edicion de audio",
    "bestFor": "Limpieza y edicion de voz",
    "officialUrl": "https://www.audacityteam.org/",
    "sources": [
      "https://www.audacityteam.org/"
    ],
    "summary": "Audacity permite grabar y editar audio para guias, videos y pruebas de microfono.",
    "verdict": "Sigue siendo una opcion directa para editar clips de voz sin una suite pesada.",
    "notFor": "Produccion musical compleja o edicion multipista profesional avanzada.",
    "privacy": "Trabaja con copias de archivos si contienen voz o datos sensibles."
  },
  {
    "slug": "sharex",
    "name": "ShareX",
    "category": "captura",
    "platform": "Windows",
    "license": "Gratis, codigo abierto",
    "label": "Captura ligera",
    "bestFor": "Capturas, GIF y flujos rapidos",
    "officialUrl": "https://getsharex.com/",
    "sources": [
      "https://getsharex.com/"
    ],
    "summary": "ShareX automatiza capturas, recortes, GIF y acciones posteriores.",
    "verdict": "Muy util para documentar errores, guias y configuraciones.",
    "notFor": "Usuarios que no quieren configurar destinos o atajos.",
    "privacy": "Desactiva subidas automaticas si capturas informacion sensible."
  },
  {
    "slug": "handbrake",
    "name": "HandBrake",
    "category": "captura",
    "platform": "Windows, macOS, Linux",
    "license": "Gratis, codigo abierto",
    "label": "Transcodificacion",
    "bestFor": "Comprimir y convertir video",
    "officialUrl": "https://handbrake.fr/",
    "sources": [
      "https://handbrake.fr/"
    ],
    "summary": "HandBrake convierte y comprime videos para archivo, subida o edicion ligera.",
    "verdict": "Es practico para reducir peso de grabaciones sin montar un editor completo.",
    "notFor": "Edicion no lineal o composiciones con multiples pistas.",
    "privacy": "Verifica metadatos y contenido antes de compartir un video exportado."
  },
  {
    "slug": "msi-afterburner",
    "name": "MSI Afterburner",
    "category": "monitoreo",
    "platform": "Windows",
    "license": "Gratis",
    "label": "Overlay de rendimiento",
    "bestFor": "Temperaturas, uso de GPU y curvas de ventilador",
    "officialUrl": "https://www.msi.com/Landing/afterburner/graphics-cards",
    "sources": [
      "https://www.msi.com/Landing/afterburner/graphics-cards"
    ],
    "summary": "MSI Afterburner ayuda a observar el comportamiento de la GPU durante partidas reales.",
    "verdict": "Conviene para diagnosticar rendimiento, siempre evitando cambios agresivos sin entenderlos.",
    "notFor": "Usuarios que solo quieren una lectura pasiva sin ajustes.",
    "privacy": "No afecta cuentas, pero los perfiles de overclock deben manejarse con cuidado."
  },
  {
    "slug": "hwinfo",
    "name": "HWiNFO",
    "category": "monitoreo",
    "platform": "Windows",
    "license": "Gratis para uso personal",
    "label": "Diagnostico detallado",
    "bestFor": "Sensores y registros",
    "officialUrl": "https://www.hwinfo.com/",
    "sources": [
      "https://www.hwinfo.com/"
    ],
    "summary": "HWiNFO muestra lecturas detalladas de hardware para diagnosticar temperatura, voltaje y consumo.",
    "verdict": "Ideal cuando necesitas datos granulares, no solo un numero de FPS.",
    "notFor": "Lecturas rapidas sin interpretar sensores.",
    "privacy": "Los informes pueden revelar componentes; comparte capturas con criterio."
  },
  {
    "slug": "capframex",
    "name": "CapFrameX",
    "category": "monitoreo",
    "platform": "Windows",
    "license": "Gratis",
    "label": "Frametime",
    "bestFor": "Analizar FPS, percentiles y stuttering",
    "officialUrl": "https://www.capframex.com/",
    "sources": [
      "https://www.capframex.com/"
    ],
    "summary": "CapFrameX ayuda a capturar y analizar rendimiento con foco en frametime y percentiles.",
    "verdict": "Mas util para comparaciones metodicas que para una mirada casual.",
    "notFor": "Quien solo necesita un contador simple de FPS.",
    "privacy": "Evita compartir rutas o nombres de usuario en capturas del sistema."
  },
  {
    "slug": "gpu-z",
    "name": "GPU-Z",
    "category": "monitoreo",
    "platform": "Windows",
    "license": "Gratis",
    "label": "Ficha de GPU",
    "bestFor": "Identificar grafica y sensores principales",
    "officialUrl": "https://www.techpowerup.com/gpuz/",
    "sources": [
      "https://www.techpowerup.com/gpuz/"
    ],
    "summary": "GPU-Z muestra informacion tecnica de la tarjeta grafica y algunos sensores.",
    "verdict": "Practico para verificar modelo, bus, memoria y datos basicos antes de diagnosticar.",
    "notFor": "Analisis amplio de todo el sistema.",
    "privacy": "Las capturas muestran modelo exacto de hardware."
  },
  {
    "slug": "cpu-z",
    "name": "CPU-Z",
    "category": "monitoreo",
    "platform": "Windows, Android",
    "license": "Gratis",
    "label": "Ficha de CPU y RAM",
    "bestFor": "Identificar procesador, placa y memoria",
    "officialUrl": "https://www.cpuid.com/softwares/cpu-z.html",
    "sources": [
      "https://www.cpuid.com/softwares/cpu-z.html"
    ],
    "summary": "CPU-Z resume informacion de CPU, memoria, placa base y algunos datos de sistema.",
    "verdict": "Util para soporte tecnico, compatibilidad y verificacion de componentes.",
    "notFor": "Monitoreo continuo en juego.",
    "privacy": "Comparte capturas solo si aceptas mostrar componentes del equipo."
  },
  {
    "slug": "crystaldiskinfo",
    "name": "CrystalDiskInfo",
    "category": "monitoreo",
    "platform": "Windows",
    "license": "Gratis",
    "label": "Salud de discos",
    "bestFor": "Estado SMART de SSD y HDD",
    "officialUrl": "https://crystalmark.info/en/software/crystaldiskinfo/",
    "sources": [
      "https://crystalmark.info/en/software/crystaldiskinfo/"
    ],
    "summary": "CrystalDiskInfo ayuda a revisar salud, temperatura y alertas SMART de unidades.",
    "verdict": "Recomendable cuando hay cargas lentas, bloqueos o sospecha de fallos de almacenamiento.",
    "notFor": "Recuperacion profesional de datos.",
    "privacy": "Puede mostrar numeros de serie; evita publicarlos."
  },
  {
    "slug": "latencymon",
    "name": "LatencyMon",
    "category": "monitoreo",
    "platform": "Windows",
    "license": "Freemium",
    "label": "Latencia del sistema",
    "bestFor": "Diagnosticar audio entrecortado o latencia DPC",
    "officialUrl": "https://www.resplendence.com/latencymon",
    "sources": [
      "https://www.resplendence.com/latencymon"
    ],
    "summary": "LatencyMon observa latencias del sistema relacionadas con drivers y audio en tiempo real.",
    "verdict": "Es una herramienta de diagnostico, no un optimizador automatico.",
    "notFor": "Usuarios que buscan un boton magico para bajar ping.",
    "privacy": "Los informes pueden revelar drivers y rutas del sistema."
  },
  {
    "slug": "process-explorer",
    "name": "Process Explorer",
    "category": "optimizacion",
    "platform": "Windows",
    "license": "Gratis",
    "label": "Sysinternals",
    "bestFor": "Investigar procesos y uso de recursos",
    "officialUrl": "https://learn.microsoft.com/sysinternals/downloads/process-explorer",
    "sources": [
      "https://learn.microsoft.com/sysinternals/downloads/process-explorer"
    ],
    "summary": "Process Explorer permite inspeccionar procesos, jerarquias, firmas y consumo con mas detalle que el administrador basico.",
    "verdict": "Excelente para entender que esta corriendo antes de cerrar procesos al azar.",
    "notFor": "Usuarios que no quieren leer informacion tecnica.",
    "privacy": "No compartas listas completas de procesos si incluyen software sensible."
  },
  {
    "slug": "discord",
    "name": "Discord",
    "category": "comunicacion",
    "platform": "Windows, macOS, Linux, Web, iOS, Android",
    "license": "Freemium",
    "label": "Comunidad y voz",
    "bestFor": "Chat, voz y comunidades gaming",
    "officialUrl": "https://discord.com/",
    "sources": [
      "https://discord.com/"
    ],
    "summary": "Discord centraliza voz, chat y comunidades, con funciones utiles para grupos de juego.",
    "verdict": "Es practico por adopcion masiva, pero necesita ajustes de privacidad y notificaciones.",
    "notFor": "Equipos que quieren servidor de voz autoalojado y minimo.",
    "privacy": "Revisa solicitudes, permisos de servidor, visibilidad y enlaces recibidos."
  },
  {
    "slug": "teamspeak",
    "name": "TeamSpeak",
    "category": "comunicacion",
    "platform": "Windows, macOS, Linux, movil",
    "license": "Freemium",
    "label": "Voz dedicada",
    "bestFor": "Servidores de voz con control tecnico",
    "officialUrl": "https://www.teamspeak.com/",
    "sources": [
      "https://www.teamspeak.com/"
    ],
    "summary": "TeamSpeak sigue orientado a comunicacion de voz con control de servidores y permisos.",
    "verdict": "Conviene a grupos que priorizan voz dedicada frente a comunidad todo en uno.",
    "notFor": "Comunidades que necesitan canales modernos, bots y publicacion de contenido.",
    "privacy": "Configura permisos y evita canales publicos sin moderacion."
  },
  {
    "slug": "mumble",
    "name": "Mumble",
    "category": "comunicacion",
    "platform": "Windows, macOS, Linux, iOS",
    "license": "Gratis, codigo abierto",
    "label": "Voz de baja latencia",
    "bestFor": "Servidores propios y voz ligera",
    "officialUrl": "https://www.mumble.info/",
    "sources": [
      "https://www.mumble.info/"
    ],
    "summary": "Mumble es una opcion abierta para voz grupal con enfoque ligero y servidor propio.",
    "verdict": "Buena alternativa si quieres control y no necesitas funciones sociales amplias.",
    "notFor": "Comunidades que quieren ecosistema visual y descubrimiento publico.",
    "privacy": "La seguridad depende tambien del servidor que uses o administres."
  },
  {
    "slug": "bitwarden",
    "name": "Bitwarden",
    "category": "seguridad",
    "platform": "Windows, macOS, Linux, Web, movil, extensiones",
    "license": "Freemium, codigo abierto",
    "label": "Gestor de contrasenas",
    "bestFor": "Guardar contrasenas y passkeys entre dispositivos",
    "officialUrl": "https://bitwarden.com/",
    "sources": [
      "https://bitwarden.com/"
    ],
    "summary": "Bitwarden ayuda a guardar credenciales, generar contrasenas y sincronizar el acceso entre dispositivos.",
    "verdict": "Muy adecuado para jugadores con muchas cuentas si se activa MFA y una clave maestra fuerte.",
    "notFor": "Quien no quiere depender de sincronizacion en la nube.",
    "privacy": "Usa cifrado de extremo a extremo; aun asi, la clave maestra debe protegerse muy bien."
  },
  {
    "slug": "keepassxc",
    "name": "KeePassXC",
    "category": "seguridad",
    "platform": "Windows, macOS, Linux",
    "license": "Gratis, codigo abierto",
    "label": "Vault local",
    "bestFor": "Contrasenas en archivo cifrado local",
    "officialUrl": "https://keepassxc.org/",
    "sources": [
      "https://keepassxc.org/"
    ],
    "summary": "KeePassXC guarda credenciales en una base local cifrada que puedes sincronizar bajo tu propio criterio.",
    "verdict": "Excelente para usuarios que prefieren control local y no necesitan servicio centralizado.",
    "notFor": "Quien quiere sincronizacion automatica lista desde el inicio.",
    "privacy": "La seguridad depende de la clave maestra, copias y ubicacion del archivo."
  },
  {
    "slug": "malwarebytes",
    "name": "Malwarebytes",
    "category": "seguridad",
    "platform": "Windows, macOS, Android, iOS",
    "license": "Freemium",
    "label": "Escaneo antimalware",
    "bestFor": "Revision bajo sospecha de malware",
    "officialUrl": "https://www.malwarebytes.com/",
    "sources": [
      "https://www.malwarebytes.com/"
    ],
    "summary": "Malwarebytes se usa como capa de revision y proteccion frente a software malicioso.",
    "verdict": "Puede complementar habitos seguros y proteccion del sistema, no sustituir criterio al descargar.",
    "notFor": "Prometer proteccion absoluta o instalar archivos de fuentes dudosas.",
    "privacy": "Revisa configuracion de telemetria y privacidad del proveedor."
  },
  {
    "slug": "windows-security",
    "name": "Seguridad de Windows",
    "category": "seguridad",
    "platform": "Windows",
    "license": "Incluido en Windows",
    "label": "Proteccion integrada",
    "bestFor": "Defensa base del sistema",
    "officialUrl": "https://support.microsoft.com/windows/virus-and-threat-protection-in-windows-security",
    "sources": [
      "https://support.microsoft.com/windows/virus-and-threat-protection-in-windows-security"
    ],
    "summary": "Seguridad de Windows ofrece antivirus, proteccion contra amenazas y controles integrados en Windows.",
    "verdict": "Debe estar activo y actualizado incluso si se usan otras herramientas.",
    "notFor": "Usuarios que necesitan consola empresarial o controles avanzados especificos.",
    "privacy": "Integra funciones del sistema; revisa opciones de envio de muestras y privacidad."
  },
  {
    "slug": "proton-pass",
    "name": "Proton Pass",
    "category": "seguridad",
    "platform": "Web, extensiones, movil, escritorio",
    "license": "Freemium",
    "label": "Contrasenas y alias",
    "bestFor": "Credenciales y alias de correo",
    "officialUrl": "https://proton.me/pass",
    "sources": [
      "https://proton.me/pass"
    ],
    "summary": "Proton Pass combina gestion de contrasenas con alias de correo en el ecosistema Proton.",
    "verdict": "Interesante para separar cuentas gaming, registros y correos publicos.",
    "notFor": "Quien prefiere una base local sin nube.",
    "privacy": "Los alias reducen exposicion del correo principal, pero no reemplazan MFA."
  },
  {
    "slug": "wireshark",
    "name": "Wireshark",
    "category": "seguridad",
    "platform": "Windows, macOS, Linux",
    "license": "Gratis, codigo abierto",
    "label": "Analisis de red",
    "bestFor": "Diagnostico avanzado de trafico",
    "officialUrl": "https://www.wireshark.org/",
    "sources": [
      "https://www.wireshark.org/"
    ],
    "summary": "Wireshark permite capturar y analizar paquetes de red con gran detalle.",
    "verdict": "Herramienta avanzada para aprender y diagnosticar, no para usuarios casuales.",
    "notFor": "Solucionar ping sin conocimiento de redes.",
    "privacy": "Las capturas pueden incluir datos sensibles; almacenalas y compartelas con cuidado."
  },
  {
    "slug": "glasswire",
    "name": "GlassWire",
    "category": "seguridad",
    "platform": "Windows, Android",
    "license": "Freemium",
    "label": "Visibilidad de red",
    "bestFor": "Ver conexiones y consumo por app",
    "officialUrl": "https://www.glasswire.com/",
    "sources": [
      "https://www.glasswire.com/"
    ],
    "summary": "GlassWire ofrece visualizacion de trafico, alertas y controles de red orientados al usuario.",
    "verdict": "Ayuda a detectar actividad inesperada, aunque no reemplaza una investigacion tecnica.",
    "notFor": "Captura profunda de paquetes como Wireshark.",
    "privacy": "La informacion de conexiones puede revelar habitos de uso."
  }
] as const;

export const guides = [
  {
    "slug": "optimizar-windows-11-para-gaming",
    "title": "Como optimizar Windows 11 para gaming",
    "category": "optimizacion",
    "excerpt": "Ajustes prudentes para energia, inicio, drivers y almacenamiento sin desactivar protecciones importantes.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "reducir-procesos-segundo-plano",
    "title": "Como reducir procesos en segundo plano sin danar Windows",
    "category": "optimizacion",
    "excerpt": "Metodo seguro para distinguir apps prescindibles de servicios necesarios.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "comprobar-temperaturas-cpu-gpu",
    "title": "Como comprobar temperaturas de CPU y GPU",
    "category": "monitoreo",
    "excerpt": "Lectura correcta de sensores, registros y senales de throttling.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "configurar-msi-afterburner",
    "title": "Como configurar MSI Afterburner",
    "category": "monitoreo",
    "excerpt": "Overlay, sensores utiles y curvas prudentes sin tocar voltajes a ciegas.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "medir-fps-frametime-stuttering",
    "title": "Como medir FPS, frametime y stuttering",
    "category": "monitoreo",
    "excerpt": "Por que el frametime explica tirones que el FPS promedio oculta.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "actualizar-controladores-forma-segura",
    "title": "Como actualizar controladores de forma segura",
    "category": "optimizacion",
    "excerpt": "Descargas oficiales, puntos de restauracion y pruebas despues de actualizar.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "solucionar-caidas-repentinas-fps",
    "title": "Como solucionar caidas repentinas de FPS",
    "category": "optimizacion",
    "excerpt": "Diagnostico ordenado de temperatura, procesos, drivers, energia y almacenamiento.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "interpretar-uso-cpu-gpu-ram",
    "title": "Como interpretar el uso de CPU, GPU y RAM",
    "category": "monitoreo",
    "excerpt": "Lecturas practicas para encontrar cuellos de botella sin conclusiones apresuradas.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "configuracion-completa-obs-studio",
    "title": "Configuracion completa de OBS Studio",
    "category": "streaming",
    "excerpt": "Escenas, fuentes, codificador, audio y pruebas antes de emitir.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "bitrate-recomendado-streaming",
    "title": "Bitrate recomendado para directos",
    "category": "streaming",
    "excerpt": "Como elegir bitrate segun resolucion, FPS, subida disponible y plataforma.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "nvenc-vs-cpu-streaming",
    "title": "NVENC frente a codificacion por CPU",
    "category": "streaming",
    "excerpt": "Diferencias practicas entre usar GPU dedicada o procesador para codificar.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "evitar-fotogramas-perdidos-obs",
    "title": "Como evitar fotogramas perdidos en OBS",
    "category": "streaming",
    "excerpt": "Red, codificador, escenas y carga del sistema en una lista de comprobacion.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "configurar-audio-microfono-streaming",
    "title": "Como configurar audio y microfono",
    "category": "streaming",
    "excerpt": "Ganancia, filtros, monitoreo, mezcla y pruebas para directos limpios.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "proteger-informacion-privada-directo",
    "title": "Como proteger informacion privada durante un directo",
    "category": "seguridad",
    "excerpt": "Escenas, notificaciones, ventanas, navegador y datos personales que no deben salir.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "proteger-cuenta-steam",
    "title": "Como proteger una cuenta de Steam",
    "category": "seguridad",
    "excerpt": "Contrasena, Steam Guard, recuperacion, enlaces falsos y dispositivos autorizados.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "proteger-cuenta-discord",
    "title": "Como proteger una cuenta de Discord",
    "category": "seguridad",
    "excerpt": "MFA, permisos de servidor, mensajes sospechosos y aplicaciones conectadas.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "reconocer-enlaces-phishing",
    "title": "Como reconocer enlaces de phishing",
    "category": "seguridad",
    "excerpt": "Senales practicas para evitar robos de cuenta, skins, inventario o acceso.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "cuenta-gaming-robada-que-hacer",
    "title": "Que hacer si una cuenta gaming fue robada",
    "category": "seguridad",
    "excerpt": "Pasos de contencion, recuperacion, cambio de credenciales y revision de dispositivos.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "gestores-contrasenas-gamers",
    "title": "Gestores de contrasenas para gamers",
    "category": "seguridad",
    "excerpt": "Como elegir entre nube, archivo local, passkeys y MFA.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "usar-autenticacion-dos-pasos",
    "title": "Como usar correctamente la autenticacion en dos pasos",
    "category": "seguridad",
    "excerpt": "Apps autenticadoras, codigos de respaldo y errores comunes.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "vpn-al-jugar-que-cambia",
    "title": "Que cambia realmente una VPN al jugar",
    "category": "privacidad",
    "excerpt": "Privacidad de red, rutas, latencia y limites reales sin prometer milagros.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "vpn-reduce-ping-explicacion",
    "title": "Una VPN reduce el ping? Explicacion honesta",
    "category": "privacidad",
    "excerpt": "Casos donde puede cambiar la ruta y casos donde solo agrega sobrecarga.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "wireguard-vs-openvpn-gaming",
    "title": "WireGuard frente a OpenVPN para gaming",
    "category": "privacidad",
    "excerpt": "Diferencias de protocolo, configuracion, rendimiento percibido y compatibilidad.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "wifi-publica-gaming-segura",
    "title": "Como protegerse al jugar desde una Wi-Fi publica",
    "category": "privacidad",
    "excerpt": "Riesgos, VPN, MFA, HTTPS, actualizaciones y separacion de cuentas.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "privacidad-para-streamers",
    "title": "Privacidad para streamers",
    "category": "privacidad",
    "excerpt": "Separar identidad publica, escenas, navegadores, correo y documentos personales.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "riesgos-exponer-direccion-ip",
    "title": "Riesgos de exponer la direccion IP",
    "category": "privacidad",
    "excerpt": "Que puede revelar, que no revela y como reducir exposicion sin paranoia.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "probar-fugas-dns",
    "title": "Como probar fugas de DNS",
    "category": "privacidad",
    "excerpt": "Pruebas basicas, interpretacion y acciones cuando el DNS no coincide con lo esperado.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "cuando-no-conviene-usar-vpn",
    "title": "Cuando no conviene usar una VPN",
    "category": "privacidad",
    "excerpt": "Competitivo, anti-cheat, servicios sensibles y diagnostico de latencia.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "vpn-y-cloud-gaming",
    "title": "VPN y cloud gaming",
    "category": "privacidad",
    "excerpt": "Impacto de distancia, jitter, bitrate y rutas en juego por streaming.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  },
  {
    "slug": "tunel-dividido-que-es",
    "title": "Tunel dividido: que es y cuando usarlo",
    "category": "privacidad",
    "excerpt": "Separar apps por VPN y conexion directa para equilibrar privacidad y rendimiento.",
    "author": "Equipo editorial de GamingToolkit",
    "date": "2026-07-18",
    "updated": "2026-07-18",
    "readTime": "9 min"
  }
] as const;

export const comparisons = [
  {
    "slug": "obs-studio-vs-streamlabs",
    "title": "OBS Studio vs Streamlabs",
    "category": "Streaming",
    "excerpt": "Control tecnico frente a flujo guiado para emitir y grabar.",
    "tools": [
      "OBS Studio",
      "Streamlabs"
    ],
    "date": "2026-07-18",
    "updated": "2026-07-18"
  },
  {
    "slug": "discord-vs-teamspeak",
    "title": "Discord vs TeamSpeak",
    "category": "Comunicacion",
    "excerpt": "Comunidad todo en uno frente a voz dedicada y control de servidor.",
    "tools": [
      "Discord",
      "TeamSpeak"
    ],
    "date": "2026-07-18",
    "updated": "2026-07-18"
  },
  {
    "slug": "msi-afterburner-vs-hwinfo",
    "title": "MSI Afterburner vs HWiNFO",
    "category": "Monitorizacion",
    "excerpt": "Overlay en partida frente a diagnostico profundo de sensores.",
    "tools": [
      "MSI Afterburner",
      "HWiNFO"
    ],
    "date": "2026-07-18",
    "updated": "2026-07-18"
  },
  {
    "slug": "capframex-vs-fps-monitor",
    "title": "CapFrameX vs FPS Monitor",
    "category": "Rendimiento",
    "excerpt": "Analisis de frametime frente a superposicion rapida en juego.",
    "tools": [
      "CapFrameX",
      "FPS Monitor"
    ],
    "date": "2026-07-18",
    "updated": "2026-07-18"
  },
  {
    "slug": "wireguard-vs-openvpn",
    "title": "WireGuard vs OpenVPN",
    "category": "Privacidad",
    "excerpt": "Protocolos VPN con enfoques distintos de simplicidad, madurez y compatibilidad.",
    "tools": [
      "WireGuard",
      "OpenVPN"
    ],
    "date": "2026-07-18",
    "updated": "2026-07-18"
  },
  {
    "slug": "vpn-gratuita-vs-vpn-pago",
    "title": "VPN gratuita vs VPN de pago",
    "category": "Privacidad",
    "excerpt": "Coste, limites, privacidad, soporte y riesgos sin promesas comerciales.",
    "tools": [
      "VPN gratuita",
      "VPN de pago"
    ],
    "date": "2026-07-18",
    "updated": "2026-07-18"
  },
  {
    "slug": "bitwarden-vs-keepassxc",
    "title": "Bitwarden vs KeePassXC",
    "category": "Seguridad",
    "excerpt": "Sincronizacion cifrada frente a control local del archivo de contrasenas.",
    "tools": [
      "Bitwarden",
      "KeePassXC"
    ],
    "date": "2026-07-18",
    "updated": "2026-07-18"
  },
  {
    "slug": "windows-security-vs-antivirus-externo",
    "title": "Seguridad de Windows vs soluciones externas",
    "category": "Seguridad",
    "excerpt": "Proteccion integrada frente a capas adicionales segun necesidad real.",
    "tools": [
      "Seguridad de Windows",
      "Antivirus externo"
    ],
    "date": "2026-07-18",
    "updated": "2026-07-18"
  }
] as const;

export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);
export const getTool = (slug: string) => tools.find((tool) => tool.slug === slug);
export const getToolsByCategory = (slug: string) => tools.filter((tool) => tool.category === slug);
export const getGuide = (slug: string) => guides.find((guide) => guide.slug === slug);
export const getComparison = (slug: string) => comparisons.find((comparison) => comparison.slug === slug);
export const featuredTools = tools.slice(0, 6);
export const featuredGuides = guides.slice(0, 6);
