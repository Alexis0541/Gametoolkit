(function () {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('lang');
  const saved = window.localStorage.getItem('gt-lang');
  const lang = requested === 'en' || requested === 'es' ? requested : saved === 'en' ? 'en' : 'es';

  const translations = {
    'Saltar al contenido': 'Skip to content',
    'Inicio': 'Home',
    'Herramientas': 'Tools',
    'Guias': 'Guides',
    'Guias practicas': 'Practical guides',
    'Optimizacion': 'Optimization',
    'Seguridad y privacidad': 'Security and privacy',
    'Comparativas': 'Comparisons',
    'Blog': 'Blog',
    'Buscar': 'Search',
    'Buscar en GamingToolkit': 'Search GamingToolkit',
    'Cerrar': 'Close',
    'Termino de busqueda': 'Search term',
    'Escribe para buscar guias, herramientas y comparativas.': 'Type to search guides, tools and comparisons.',
    'Atajo: presiona / para abrir y Escape para cerrar.': 'Shortcut: press / to open and Escape to close.',
    'No hay resultados con ese termino.': 'No results for that term.',
    'Medio editorial independiente para PC gaming': 'Independent editorial hub for PC gaming',
    'Herramientas, guias y analisis para mejorar tu experiencia gaming': 'Tools, guides and analysis to improve your gaming experience',
    'Recursos sobre rendimiento, streaming, software, privacidad y seguridad explicados con criterios claros, fuentes oficiales y recomendaciones practicas.': 'Resources about performance, streaming, software, privacy and security explained with clear criteria, official sources and practical recommendations.',
    'Explorar herramientas': 'Explore tools',
    'Ver ultimas guias': 'See latest guides',
    'Categorias principales': 'Main categories',
    'Explora por necesidad': 'Explore by need',
    'Herramientas destacadas': 'Featured tools',
    'Un centro de trabajo para jugar, crear y medir': 'A workspace for playing, creating and measuring',
    'Seleccionamos herramientas que ayudan a tomar decisiones claras sobre rendimiento, captura, audio y estabilidad del equipo.': 'We select tools that help make clear decisions about performance, capture, audio and system stability.',
    'Directos mejor preparados antes de salir al aire': 'Better prepared streams before going live',
    'Las guias de streaming priorizan escenas limpias, audio comprobado, bitrate razonable y pruebas antes de emitir.': 'The streaming guides prioritize clean scenes, checked audio, reasonable bitrate and tests before going live.',
    'Seguridad diaria para cuentas y contenido': 'Everyday security for accounts and content',
    'Explicamos contrasenas, MFA, privacidad y exposicion de datos con pasos sostenibles para jugadores y creadores.': 'We explain passwords, MFA, privacy and data exposure with sustainable steps for players and creators.',
    'Foto real via Unsplash': 'Real photo via Unsplash',
    'Mejor para:': 'Best for:',
    'Protege cuentas, identidad y conexion sin promesas falsas': 'Protect accounts, identity and connection without false promises',
    'La seccion cubre contrasenas, MFA, phishing, privacidad para streamers, DNS, Wi-Fi publica y VPN con lenguaje prudente. No hay acuerdos comerciales activos ni enlaces de afiliado.': 'This section covers passwords, MFA, phishing, streamer privacy, DNS, public Wi-Fi and VPNs with careful language. There are no active commercial deals or affiliate links.',
    'Leer seguridad y privacidad': 'Read security and privacy',
    'Proteccion de cuentas': 'Account protection',
    'Privacidad para streamers': 'Privacy for streamers',
    'Redes Wi-Fi y DNS': 'Wi-Fi networks and DNS',
    'VPN explicada con limites': 'VPNs explained with limits',
    'Guias practicas basadas en criterios verificables y fuentes oficiales cuando corresponde.': 'Practical guides based on verifiable criteria and official sources when relevant.',
    'Guias destacadas': 'Featured guides',
    'Video relacionado': 'Related video',
    'Ejemplo practico': 'Practical example',
    'Tutorial de OBS Studio para principiantes': 'OBS Studio beginner tutorial',
    'Video relacionado sobre MSI Afterburner y monitoreo': 'Related video about MSI Afterburner and monitoring',
    'Video relacionado sobre gestores de contrasenas': 'Related video about password managers',
    'Video relacionado sobre gestores de contrasenas y privacidad': 'Related video about password managers and privacy',
    'Video relacionado para configurar audio y grabacion': 'Related video for audio and recording setup',
    'Video relacionado sobre grabacion de pantalla con OBS': 'Related video about screen recording with OBS',
    'Video relacionado para mejorar tu setup gaming': 'Related video to improve your gaming setup',
    'El video incluido es material complementario: no reemplaza comprobar versiones, requisitos y configuracion en las fuentes originales.': 'The included video is complementary material: it does not replace checking versions, requirements and configuration in original sources.',
    'publicacion inicial editorial ampliada con imagen y video.': 'expanded initial editorial publication with image and video.',
    'Fichas editoriales sin puntuaciones inventadas. Cada herramienta enlaza a su sitio oficial, muestra una imagen real relacionada y explica para quien tiene sentido.': 'Editorial cards without invented scores. Each tool links to its official site, shows a related real image and explains who it makes sense for.',
    'Contenido editorial en espanol para resolver problemas reales sin promesas absolutas, ahora con imagenes reales y video relacionado en cada guia.': 'Editorial content to solve real problems without absolute promises, now with real images and a related video in every guide.',
    'Como evaluamos': 'How we evaluate',
    'Criterios antes que puntuaciones': 'Criteria before scores',
    'Documentacion oficial y version disponible': 'Official documentation and available version',
    'Uso practico declarado cuando exista comprobacion': 'Practical use clearly declared when tested',
    'Privacidad, seguridad y permisos': 'Privacy, security and permissions',
    'Compatibilidad, precio y mantenimiento': 'Compatibility, price and maintenance',
    'Ver metodologia completa': 'See full methodology',
    'Contenido editorial en espanol para resolver problemas reales sin promesas absolutas.': 'Editorial content to solve real problems without absolute promises.',
    'Actualizado:': 'Updated:',
    'Publicado:': 'Published:',
    'Respuesta directa': 'Direct answer',
    'Indice': 'Index',
    'Comprobaciones previas': 'Before you start',
    'Pasos recomendados': 'Recommended steps',
    'Advertencias': 'Warnings',
    'Errores comunes': 'Common mistakes',
    'Preguntas frecuentes': 'FAQ',
    'Fuentes y relacionados': 'Sources and related reading',
    'Diagnostico inicial': 'Initial diagnosis',
    'Aplicacion paso a paso': 'Step-by-step application',
    'Como comprobar resultados': 'How to verify results',
    'Cuando volver atras': 'When to roll back',
    'Fuentes': 'Sources',
    'Historial de cambios': 'Change history',
    'publicacion inicial editorial.': 'initial editorial publication.',
    'Esta guia promete mejorar FPS o ping?': 'Does this guide promise better FPS or ping?',
    'Debo usar siempre una VPN?': 'Should I always use a VPN?',
    'No. Explica criterios y pasos verificables; el resultado depende del equipo, red, juego y configuracion.': 'No. It explains criteria and verifiable steps; results depend on the PC, network, game and settings.',
    'No. Una VPN puede mejorar privacidad en ciertas redes, pero tambien puede aumentar latencia o causar problemas con servicios.': 'No. A VPN can improve privacy on some networks, but it can also increase latency or cause service issues.',
    'Que hago si el cambio empeora todo?': 'What should I do if the change makes things worse?',
    'Revierte el ultimo ajuste, reinicia si aplica y vuelve al registro inicial. No sigas acumulando cambios sobre una base inestable.': 'Revert the last setting, restart if needed and return to the initial record. Do not keep stacking changes on an unstable base.',
    'En optimizacion, el objetivo no es tocar todo: es identificar cuellos de botella, medir antes y despues, y evitar cambios que sacrifiquen estabilidad o seguridad.': 'In optimization, the goal is not to change everything: identify bottlenecks, measure before and after, and avoid changes that sacrifice stability or security.',
    'En monitorizacion, una lectura aislada no basta. Conviene mirar tendencias, temperaturas bajo carga real, frametime y comportamiento despues de varios minutos de juego.': 'In monitoring, one isolated reading is not enough. Look at trends, temperatures under real load, frametime and behavior after several minutes of play.',
    'En streaming, la calidad final depende de escena, encoder, bitrate, audio, iluminacion, red y privacidad. Ajusta por partes para saber que cambio produjo el resultado.': 'In streaming, final quality depends on scene, encoder, bitrate, audio, lighting, network and privacy. Adjust in parts so you know which change caused the result.',
    'En seguridad, la prioridad es reducir riesgo sin crear rutinas imposibles de mantener. Una cuenta protegida combina contrasenas unicas, MFA, recuperacion cuidada y sentido comun.': 'In security, the priority is reducing risk without creating routines that are impossible to maintain. A protected account combines unique passwords, MFA, careful recovery and common sense.',
    'En comunicacion, separa juego, chat y audio personal. Lo importante es que la herramienta sea estable, clara y facil de revisar antes de entrar a una partida o directo.': 'In communication, separate game, chat and personal audio. What matters is that the tool is stable, clear and easy to review before a match or stream.',
    'En privacidad, evita promesas absolutas. La meta es exponer menos datos, entender que comparte cada app y saber cuando una configuracion puede afectar latencia o acceso.': 'In privacy, avoid absolute promises. The goal is to expose less data, understand what each app shares and know when a setting can affect latency or access.',
    'Antes de cambiar nada, separa sintomas de causas. Un tiron puede venir de temperatura, almacenamiento, red, overlay, controlador o configuracion del juego. Un problema de seguridad puede venir de contrasenas repetidas, correos falsos, permisos excesivos o falta de autenticacion adicional.': 'Before changing anything, separate symptoms from causes. A hitch can come from temperature, storage, network, overlay, driver or game settings. A security problem can come from reused passwords, fake emails, excessive permissions or missing extra authentication.',
    'La forma mas fiable de avanzar es reducir variables. Trabaja con una sola partida, una sola escena o una sola cuenta a la vez. Si todo se modifica al mismo tiempo, cualquier mejora queda mezclada con ruido y no se puede repetir.': 'The most reliable way forward is to reduce variables. Work with one game session, one scene or one account at a time. If everything changes at once, any improvement gets mixed with noise and cannot be repeated.',
    'Repite la prueba en condiciones parecidas: mismo juego, mapa o escena; misma resolucion; mismas aplicaciones abiertas; misma red cuando el tema sea latencia o streaming. En rendimiento, mira FPS promedio, 1% low y frametime. En seguridad, comprueba acceso, alertas, metodos de recuperacion y sesiones activas.': 'Repeat the test under similar conditions: same game, map or scene; same resolution; same open apps; same network when latency or streaming is involved. For performance, review average FPS, 1% lows and frametime. For security, check access, alerts, recovery methods and active sessions.',
    'Si el resultado mejora, guarda la configuracion y anota la fecha. Si no mejora, revierte el cambio antes de probar otra cosa. Ese registro simple evita perder tiempo cuando el problema vuelve semanas despues.': 'If the result improves, save the configuration and note the date. If it does not improve, revert the change before trying something else. That simple record saves time when the issue returns weeks later.',
    'Vuelve atras si aparecen cierres inesperados, artefactos graficos, audio entrecortado, perdida de acceso, latencia peor o cambios que no puedes explicar. Un ajuste que solo funciona una vez no debe considerarse solucion estable.': 'Roll back if you see crashes, visual artifacts, choppy audio, lost access, worse latency or changes you cannot explain. A setting that only works once should not be treated as a stable solution.',
    'Accion principal': 'Main action',
    'Sitio oficial': 'Official site',
    'Veredicto editorial': 'Editorial verdict',
    'Para quien es': 'Who it is for',
    'Para quien no es': 'Who it is not for',
    'Instalacion y configuracion': 'Installation and setup',
    'Problemas comunes': 'Common issues',
    'Fuentes oficiales': 'Official sources',
    'Alternativas relacionadas': 'Related alternatives',
    'Criterios': 'Criteria',
    'Cuando elegir cada opcion': 'When to choose each option',
    'Conclusion equilibrada': 'Balanced conclusion',
    'Facilidad': 'Ease of use',
    'Control': 'Control',
    'Privacidad': 'Privacy',
    'Compatibilidad': 'Compatibility',
    'Precio': 'Price',
    'Depende del caso de uso y configuracion.': 'It depends on the use case and setup.',
    'No hay una respuesta universal. La decision debe considerar plataforma, curva de aprendizaje, soporte, politica de privacidad, coste y frecuencia de actualizaciones.': 'There is no universal answer. The decision should consider platform, learning curve, support, privacy policy, cost and update frequency.',
    'Editorial': 'Editorial',
    'Nosotros': 'About',
    'Politica editorial': 'Editorial policy',
    'Metodologia': 'Methodology',
    'Correcciones': 'Corrections',
    'Recursos': 'Resources',
    'Legal': 'Legal',
    'Divulgacion de afiliados': 'Affiliate disclosure',
    'Como se financia': 'How it is funded',
    'Cookies': 'Cookies',
    'Terminos': 'Terms',
    'Contacto': 'Contact',
    'Mapa del sitio': 'Sitemap',
    'Contenido editorial independiente.': 'Independent editorial content.',
    'GamingToolkit es un medio editorial independiente sobre herramientas, rendimiento, streaming, seguridad y privacidad para gamers.': 'GamingToolkit is an independent editorial site about tools, performance, streaming, security and privacy for gamers.',
    'Software y utilidades para jugar, crear contenido, proteger cuentas y entender el rendimiento del PC.': 'Software and utilities to play, create content, protect accounts and understand PC performance.',
    'Ajustes razonables de Windows, controladores, procesos, almacenamiento y medicion de rendimiento.': 'Reasonable Windows, driver, process, storage and performance measurement settings.',
    'Captura, escenas, audio, bitrate, codificacion y privacidad para directos y grabaciones.': 'Capture, scenes, audio, bitrate, encoding and privacy for live streams and recordings.',
    'Sensores, temperaturas, frametime, uso de CPU/GPU y diagnostico de estabilidad.': 'Sensors, temperatures, frametime, CPU/GPU usage and stability diagnosis.',
    'Cuentas, contrasenas, MFA, phishing, redes Wi-Fi, DNS, VPN y privacidad para streamers.': 'Accounts, passwords, MFA, phishing, Wi-Fi networks, DNS, VPN and streamer privacy.',
    'Analisis equilibrados entre herramientas, protocolos y enfoques sin puntuaciones inventadas.': 'Balanced analysis between tools, protocols and approaches without invented scores.',
  };

  const placeholders = {
    'OBS, VPN, contrasenas, frametime': 'OBS, VPN, passwords, frametime',
  };

  const applyLanguage = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang-choice]').forEach((button) => {
      const active = button.getAttribute('data-lang-choice') === lang;
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('bg-sky-300', active);
    });

    if (lang === 'es') return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const value = node.nodeValue || '';
      const trimmed = value.trim();
      if (!trimmed) return;
      const translated = translations[trimmed];
      if (translated) node.nodeValue = value.replace(trimmed, translated);
    });

    document.querySelectorAll('input[placeholder]').forEach((input) => {
      const next = placeholders[input.getAttribute('placeholder') || ''];
      if (next) input.setAttribute('placeholder', next);
    });
  };

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-lang-choice]');
    if (!target) return;
    const next = target.getAttribute('data-lang-choice');
    window.localStorage.setItem('gt-lang', next);
    const url = new URL(window.location.href);
    if (url.pathname.endsWith('/Gametoolkit')) url.pathname = url.pathname + '/';
    url.searchParams.set('lang', next);
    window.location.href = url.toString();
  });

  applyLanguage();
})();
