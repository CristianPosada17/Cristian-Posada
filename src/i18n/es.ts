import type { SiteContent } from "./types";

export const es: SiteContent = {
  /* ================= META / SEO ================= */
  meta: {
    home: {
      title: "Cristian Posada | Desarrollador Web y Consultor SEO en Durango, México",
      description:
        "Desarrollador web y consultor SEO. Diseño páginas web que posicionan en Google y traen clientes. Yo hago el trabajo, no lo delego. Durango, México y EE. UU. Revisión gratis de 20 min.",
      keywords:
        "desarrollador web Durango, diseño de páginas web Durango, consultor SEO México, experto en SEO, desarrollador web freelance México, posicionamiento web Durango, marketing digital Durango, páginas web para negocios",
    },
    services: {
      title: "Servicios de Desarrollo Web, SEO y Marketing Digital | Cristian Posada",
      description:
        "Desarrollo web a medida, SEO técnico y local, marketing digital y automatización para negocios en México y Estados Unidos. Precios claros y un solo responsable: yo.",
      keywords:
        "servicios de desarrollo web, SEO técnico, SEO local México, marketing digital para negocios, diseño web profesional, automatización de procesos, Google Business Profile",
    },
    about: {
      title: "Sobre mí — Cristian Posada, Desarrollador Web y Fundador de ProCode Systems",
      description:
        "Quién soy, cómo trabajo y por qué el dueño de la agencia es quien ejecuta tu proyecto. Desarrollador web, consultor SEO y fundador de ProCode Systems en Durango, México.",
      keywords:
        "Cristian Posada, desarrollador web México, fundador ProCode Systems, consultor SEO Durango, programador freelance",
    },
    contact: {
      title: "Contacto | Agenda una Revisión Express Gratis — Cristian Posada",
      description:
        "Hablemos de tu proyecto. Revisión Express gratuita de 20 minutos: reviso tu sitio, tu Google y tu proceso de contacto, y te digo qué arreglar primero. Respuesta en menos de 24 horas.",
      keywords:
        "contactar desarrollador web, agendar consultoría SEO, presupuesto página web México, asesoría marketing digital",
    },
    blog: {
      title: "Blog | Desarrollo Web, SEO y Negocios Digitales — Cristian Posada",
      description:
        "Artículos sobre desarrollo web, SEO técnico, posicionamiento local y cómo construir sistemas digitales que generan clientes. Escrito desde la práctica real.",
      keywords:
        "blog desarrollo web, blog SEO en español, marketing digital, negocios digitales, Core Web Vitals",
    },
  },

  /* ================= NAVEGACIÓN ================= */
  nav: {
    home: "Inicio",
    services: "Servicios",
    about: "Sobre mí",
    contact: "Contacto",
    blog: "Blog",
    cta: "Revisión Express",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    toggleTheme: "Cambiar tema",
    switchLang: "Ver en inglés",
    skipToContent: "Ir al contenido",
    tagline: "Desarrollador web · SEO",
  },

  /* ================= HERO ================= */
  hero: {
    kicker: "desarrollo web · seo · marketing digital",
    titleLead: "Soy Cristian Posada.",
    titleRotator: ["Desarrollo tu sitio.", "Te posiciono en Google.", "Y te traigo clientes."],
    titleTail: "Yo. No un equipo que nunca conoces.",
    lede:
      "Desarrollador web y consultor SEO en Durango, México. Diseño, programo y posiciono sitios para negocios en México y Estados Unidos. El experto que contratas es el mismo que escribe cada línea de código y revisa cada métrica.",
    ctaPrimary: "Agendar Revisión Express",
    ctaSecondary: "Ver mis servicios",
    ctaNote: "Gratis · 20 min · sin compromiso",
    proofPoints: [
      "Respondo cualquier mensaje en menos de 24 horas.",
      "Tomo pocos proyectos al mes para que cada uno reciba atención real.",
      "Hablas conmigo de principio a fin, nunca con un intermediario.",
    ],
    badge: "Fundador de ProCode Systems",
    portraitAlt: "Cristian Posada, desarrollador web y consultor SEO en Durango, México",
    stats: [
      { value: 5, prefix: "+", suffix: "", label: "años construyendo web" },
      { value: 20, prefix: "", suffix: "+", label: "proyectos lanzados" },
      { value: 24, prefix: "<", suffix: " h", label: "tiempo de respuesta" },
    ],
    cardTitle: "Cristian Posada",
    cardRole: "Desarrollador web · Consultor SEO · Fundador",
    cardTags: ["Desarrollo a medida", "SEO técnico", "SEO local", "Automatización"],
  },

  /* ================= SISTEMA / MÉTODO ================= */
  system: {
    kicker: "cómo lo pienso",
    title: "Una página bonita no es un resultado. Un cliente que te escribe, sí.",
    lede:
      "La mayoría de los sitios fallan no porque se vean mal, sino porque nadie los encuentra y nadie sabe qué hacer al llegar. Yo construyo las cuatro piezas completas.",
    steps: [
      {
        num: "01",
        title: "Te encuentran",
        description:
          "SEO técnico desde el código y SEO local por ciudad y servicio. Tu negocio aparece cuando alguien busca lo que vendes, no cuando busca tu nombre.",
      },
      {
        num: "02",
        title: "Te entienden",
        description:
          "Mensaje claro en los primeros tres segundos: qué haces, para quién y por qué tú. Sin plantillas genéricas ni relleno.",
      },
      {
        num: "03",
        title: "Te contactan",
        description:
          "Formularios, WhatsApp y agenda conectados. Cada visita tiene un siguiente paso obvio y sin fricción.",
      },
      {
        num: "04",
        title: "Lo puedes medir",
        description:
          "Google Analytics 4 y Search Console configurados desde el día uno. Sabes de dónde viene cada cliente y qué está funcionando.",
      },
    ],
  },

  /* ================= SERVICIOS ================= */
  services: {
    kicker: "lo que hago",
    title: "Desarrollo web, SEO y marketing digital para negocios que quieren crecer",
    lede:
      "Cuatro servicios que se complementan. Puedes empezar por uno y sumar el resto cuando el negocio lo pida.",
    ctaAll: "Ver servicios en detalle",
    pageTitle:
      "Desarrollo web, SEO y marketing digital en Durango y para todo México",
    pageLede:
      "Cuatro servicios que se complementan, ejecutados por una sola persona: yo. Desde el sitio programado a medida hasta el posicionamiento local que hace que te encuentren en tu ciudad.",
    items: [
      {
        slug: "desarrollo-web",
        num: "01",
        icon: "code",
        title: "Desarrollo web a medida",
        short: "Sitios rápidos, programados desde cero y pensados para convertir.",
        description:
          "Nada de plantillas pesadas ni constructores que arrastran código muerto. Programo cada sitio con Astro y Tailwind para que cargue en menos de dos segundos, se vea impecable en cualquier pantalla y esté listo para posicionar desde el primer día.",
        bullets: [
          "Diseño y programación a medida, sin plantillas",
          "Core Web Vitals en verde y carga bajo 2 segundos",
          "Responsive real: móvil, tablet y escritorio",
          "Accesibilidad y HTML semántico correcto",
          "Formularios, WhatsApp y agenda integrados",
        ],
        keywords: ["diseño de páginas web", "desarrollo web a medida", "sitios web rápidos"],
      },
      {
        slug: "seo",
        num: "02",
        icon: "search",
        title: "SEO técnico y posicionamiento",
        short: "Que Google te encuentre, te entienda y te prefiera.",
        description:
          "SEO desde el código, no como parche posterior. Arquitectura de URLs, datos estructurados, velocidad, indexación, contenido orientado a intención de búsqueda y seguimiento real en Search Console.",
        bullets: [
          "Auditoría técnica completa e indexación",
          "Datos estructurados Schema.org",
          "Investigación de palabras clave por intención",
          "Optimización de títulos, descripciones y encabezados",
          "Search Console y reportes de posiciones",
        ],
        keywords: ["consultor SEO", "SEO técnico", "posicionamiento web"],
      },
      {
        slug: "seo-local",
        num: "03",
        icon: "map",
        title: "SEO local y marketing digital",
        short: "Aparecer en el mapa cuando buscan tu servicio en tu ciudad.",
        description:
          "Perfil de Empresa en Google optimizado, páginas por ciudad y servicio, reseñas, citaciones y presencia coherente. Para negocios locales, el mapa de Google suele traer más clientes que cualquier anuncio.",
        bullets: [
          "Perfil de Empresa en Google optimizado",
          "Páginas de ciudad y servicio orientadas a búsqueda local",
          "Estrategia de reseñas y reputación",
          "Contenido bilingüe para el mercado hispano de EE. UU.",
          "Campañas y remarketing cuando tiene sentido",
        ],
        keywords: ["SEO local", "Google Business Profile", "marketing digital local"],
      },
      {
        slug: "sistemas",
        num: "04",
        icon: "bolt",
        title: "Sistemas y automatización",
        short: "Que el negocio deje de depender de tu memoria.",
        description:
          "Formularios que caen en un CRM, seguimientos automáticos, paneles internos, cotizadores e integraciones. Lo que hoy haces a mano y te roba horas cada semana.",
        bullets: [
          "Integración de CRM y captación de prospectos",
          "Flujos automáticos de seguimiento",
          "Paneles y herramientas internas a medida",
          "Conexión entre WhatsApp, correo y agenda",
          "Documentación para que el equipo lo use sin ti",
        ],
        keywords: ["automatización de procesos", "CRM", "sistemas digitales"],
      },
    ],
  },

  /* ================= DIFERENCIAL ================= */
  why: {
    kicker: "el valor diferencial",
    title: "El experto que contratas es el que hace el trabajo",
    lede:
      "Contratas a ProCode Systems y quien diagnostica, programa, posiciona y responde soy yo. Sin intermediarios, sin traspasos internos y sin que el criterio se diluya entre manos que nunca hablaron contigo.",
    points: [
      {
        icon: "user",
        title: "Un solo responsable",
        description:
          "No hay cadena de mandos ni excusas cruzadas. Si algo sale mal, sabes exactamente a quién llamar, y contesto yo.",
      },
      {
        icon: "layers",
        title: "Técnico y de negocio",
        description:
          "Escribo el código y también entiendo el embudo. Eso evita el clásico sitio precioso que no vende nada.",
      },
      {
        icon: "clock",
        title: "Pocos proyectos a la vez",
        description:
          "Limito la carga a propósito. Prefiero cobrar por resultados sostenidos que por volumen de entregas.",
      },
      {
        icon: "chart",
        title: "Todo medido",
        description:
          "Analytics y Search Console desde el lanzamiento. Las decisiones se toman con datos, no con opiniones.",
      },
      {
        icon: "globe",
        title: "Bilingüe de verdad",
        description:
          "Trabajo en español e inglés. Escribo el contenido para cada mercado, no lo paso por un traductor automático.",
      },
      {
        icon: "shield",
        title: "El sitio es tuyo",
        description:
          "Código, dominio, hosting y accesos a tu nombre. Nunca quedas atado a quien te lo construyó.",
      },
    ],
  },

  /* ================= CASOS DE ESTUDIO ================= */
  cases: {
    kicker: "trabajo real",
    title: "Negocios que hoy aparecen, explican y venden solos",
    lede:
      "Cuatro negocios reales en México y Estados Unidos. Cada captura es su sitio en vivo: ábrelo y revísalo tú mismo. Sin métricas de adorno.",
    beforeLabel: "El reto",
    workLabel: "Lo que construí",
    resultLabel: "Resultado",
    visitLabel: "Ver el sitio en vivo",
    servicesLabel: "Servicios aplicados",
    testimonialsKicker: "lo que dicen",
    testimonialsTitle: "En sus propias palabras",
    ownCaseKicker: "mi propio caso",
    ownCaseTitle: "Y antes de vender el método, lo apliqué en mi empresa",
    ownCaseLede:
      "procodedev.com es el sitio de ProCode Systems: bilingüe, con precios publicados, datos estructurados y medición completa. Es mi caso de estudio y puedes auditarlo ahora mismo.",
    ownCaseCta: "Auditar procodedev.com",
    newLabel: "Proyecto más reciente",
    liveLabel: "En vivo",
    detailsLabel: "Ver cómo lo hice",
    detailsCloseLabel: "Ocultar detalles",
  },

  /* ================= PROCODE ================= */
  company: {
    kicker: "la empresa",
    title: "ProCode Systems",
    tagline: "Sistemas digitales de crecimiento",
    lede:
      "ProCode Systems es la empresa desde la que ejecuto los proyectos. Desarrollo web y marketing digital para negocios en México y Estados Unidos, con precios publicados y respuesta en menos de 24 horas.",
    points: [
      "Desarrollo web y landing pages que convierten",
      "SEO técnico, SEO local y Perfil de Empresa en Google",
      "Captación, seguimiento y medición en un solo sistema",
      "Atención bilingüe en español e inglés",
    ],
    cta: "Visitar ProCode Systems",
    note: "Este sitio es la persona detrás. ProCode Systems es la operación.",
  },

  /* ================= PROCESO ================= */
  process: {
    kicker: "cómo trabajamos",
    title: "Cuatro pasos, sin sorpresas",
    steps: [
      {
        num: "01",
        title: "Revisión Express",
        description:
          "20 minutos, gratis. Reviso tu sitio, tu Perfil de Google y tu proceso de contacto, y te digo qué arreglar primero. Salgas o no conmigo.",
      },
      {
        num: "02",
        title: "Propuesta y alcance",
        description:
          "Te mando por escrito qué incluye, cuánto cuesta y en cuánto tiempo. Precio cerrado antes de empezar.",
      },
      {
        num: "03",
        title: "Construcción",
        description:
          "Diseño, programación y contenido. Ves avances reales, no maquetas: revisas el sitio funcionando en un enlace privado.",
      },
      {
        num: "04",
        title: "Lanzamiento y medición",
        description:
          "Publicamos, conecto Analytics y Search Console, y te enseño a leer los números. A partir de ahí seguimos midiendo y mejorando.",
      },
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    kicker: "antes de agendar",
    title: "Las dudas que casi siempre me hacen",
    items: [
      {
        q: "¿Cuánto cuesta una página web contigo?",
        a: "Depende del alcance, pero los precios están publicados en ProCode Systems desde 349 USD para desarrollo web y desde 349 USD al mes para marketing digital. En la Revisión Express te digo exactamente en qué rango cae tu proyecto, sin cotización sorpresa.",
      },
      {
        q: "¿En cuánto tiempo tengo mi sitio listo?",
        a: "Una landing page suele tomar entre una y dos semanas. Un sitio de varias páginas con SEO, entre dos y cuatro. El plazo exacto queda por escrito en la propuesta antes de empezar.",
      },
      {
        q: "¿Trabajas solo en Durango?",
        a: "No. Vivo en Durango y atiendo a toda la República, pero trabajo en remoto con negocios de México y Estados Unidos, en español e inglés. La mayoría de los proyectos se resuelven por videollamada y WhatsApp.",
      },
      {
        q: "¿Trabajo contigo o con ProCode Systems?",
        a: "Con los dos: ProCode Systems es la empresa desde la que ejecuto, y yo soy quien hace el trabajo. Eso significa contrato, factura y respaldo de empresa, pero hablando siempre con la persona que escribe el código y revisa tus métricas. Tomo pocos proyectos al mes justo para poder sostener eso.",
      },
      {
        q: "¿El SEO está incluido en el desarrollo?",
        a: "El SEO técnico sí: estructura, velocidad, datos estructurados, títulos, indexación y medición. El posicionamiento continuo (contenido, SEO local, reseñas y reportes mensuales) es un servicio aparte porque requiere trabajo constante.",
      },
      {
        q: "¿La página queda a mi nombre?",
        a: "Sí. Dominio, hosting, código y accesos son tuyos desde el primer día. Nunca vas a depender de mí para mover o migrar tu sitio.",
      },
      {
        q: "¿Puedo empezar solo con una asesoría?",
        a: "Claro. La Revisión Express de 20 minutos es gratis y sin compromiso. Si después quieres un diagnóstico más profundo o solo consultoría, también se puede contratar por separado.",
      },
    ],
  },

  /* ================= CTA FINAL ================= */
  finalCta: {
    kicker: "revisión express",
    title: "¿Tu sitio está trabajando para ti o solo existe?",
    lede:
      "En 20 minutos te digo qué está frenando a tu negocio en internet y qué conviene arreglar primero. Gratis, sin compromiso y con acciones concretas aunque no trabajemos juntos.",
    primary: "Agendar los 20 minutos",
    secondary: "Escribirme por WhatsApp",
    note: "Respondo personalmente en menos de 24 horas.",
    whatsappMessage:
      "Hola Cristian, vi tu sitio cristianposada.com y me interesa una Revisión Express para mi negocio.",
  },

  /* ================= SOBRE MÍ ================= */
  about: {
    kicker: "sobre mí",
    title: "Soy Cristian Posada y construyo el sistema digital de tu negocio",
    lede:
      "Desarrollador web y consultor SEO en Durango, México. Fundador de ProCode Systems. Llevo años convirtiendo negocios que no aparecían en Google en negocios que reciben mensajes todas las semanas.",
    portraitAlt: "Cristian Posada trabajando en un proyecto de desarrollo web",
    storyTitle: "Cómo llegué aquí",
    story: [
      "Empecé por el lado duro de la tecnología: soporte técnico, reparación de equipos, instalación de cámaras y redes. Aprendí algo que hoy sigue siendo la base de cómo trabajo: los sistemas se rompen por lo que nadie revisa, no por lo que se ve bonito.",
      "De ahí pasé al desarrollo web como freelance, mientras estudiaba Ingeniería en Sistemas Computacionales en el ITD. Cada proyecto me confirmó lo mismo: los negocios no necesitan una página, necesitan que esa página los encuentre, los explique y los conecte con quien va a pagarles.",
      "Con esa idea fundé ProCode Systems. No para ser una agencia más que vende plantillas, sino para entregar el sistema completo: sitio, posicionamiento, captación y medición, con una sola persona responsable de que funcione.",
      "Hoy compagino mi trabajo con la construcción de ProCode y documento el proceso real en mi canal. Sin humo, sin métricas inventadas: lo que funciona, lo que no, y por qué.",
    ],
    valuesTitle: "Cómo trabajo",
    values: [
      {
        title: "Digo la verdad aunque no me convenga",
        description:
          "Si tu problema no se arregla con una página nueva, te lo digo en la primera llamada. Prefiero perder el proyecto que venderte algo que no necesitas.",
      },
      {
        title: "Entrego lo que prometí, en la fecha que prometí",
        description:
          "Alcance por escrito, precio cerrado y fecha comprometida. Si algo se mueve, te enteras por mí antes de que lo notes.",
      },
      {
        title: "Construyo para que dure",
        description:
          "Código limpio, documentado y tuyo. Nada de dependencias raras ni licencias que te aten a mí para siempre.",
      },
      {
        title: "Mido todo",
        description:
          "Sin datos solo hay opiniones. Analytics y Search Console van desde el día uno en cada proyecto que entrego.",
      },
    ],
    skillsTitle: "En qué soy bueno",
    skills: [
      { title: "Desarrollo front-end", detail: "Astro, React, TypeScript, Tailwind CSS" },
      { title: "SEO técnico", detail: "Core Web Vitals, indexación, Schema.org, arquitectura" },
      { title: "SEO local", detail: "Perfil de Empresa en Google, páginas por ciudad, reseñas" },
      { title: "Analítica", detail: "Google Analytics 4, Search Console, eventos y conversiones" },
      { title: "Automatización", detail: "CRM, formularios, flujos de seguimiento e integraciones" },
      { title: "Contenido bilingüe", detail: "Copy y SEO nativos en español e inglés" },
    ],
    backgroundTitle: "Formación y trayectoria",
    background: [
      { period: "Formación", title: "Ingeniería en Sistemas Computacionales", detail: "Instituto Tecnológico de Durango (ITD)" },
      { period: "Base técnica", title: "Soporte TI, redes y CCTV", detail: "Infraestructura, reparación y mantenimiento de equipo" },
      { period: "Práctica", title: "Desarrollo web freelance", detail: "Sitios, landing pages y sistemas para negocios" },
      { period: "Hoy", title: "Fundador de ProCode Systems", detail: "Desarrollo web y marketing digital, México y EE. UU." },
    ],
    contentTitle: "Documento el proceso",
    contentLede:
      "Comparto en YouTube y redes cómo se construye una empresa de tecnología desde cero: los aciertos, los errores caros y lo que realmente mueve la aguja.",
  },

  /* ================= CONTACTO ================= */
  contact: {
    kicker: "hablemos",
    title: "Cuéntame qué necesita tu negocio",
    lede:
      "La forma más rápida de empezar es la Revisión Express: 20 minutos, gratis, y sales con dos o tres mejoras concretas aunque no trabajemos juntos.",
    calendlyTitle: "Revisión Express de presencia digital",
    calendlyLede:
      "Reviso tu página, tu Perfil de Empresa en Google, tu posicionamiento local y tu proceso de contacto. Te muestro qué conviene arreglar primero y por qué.",
    calendlyCta: "Ver horarios disponibles",
    calendlyBullets: [
      "20 minutos por videollamada o teléfono",
      "Sin costo y sin compromiso",
      "Sales con acciones concretas, no con una cotización",
    ],
    directTitle: "O escríbeme directo",
    whatsappLabel: "WhatsApp",
    whatsappNote: "La vía más rápida. Respondo en menos de 24 horas.",
    emailLabel: "Correo",
    emailNote: "Para propuestas con documentos o alcance detallado.",
    locationLabel: "Ubicación",
    locationNote: "Durango, México. Trabajo en remoto con México y EE. UU.",
    hoursLabel: "Horario",
    hoursNote: "Lunes a sábado, 9:00 a 19:00 (hora del centro de México)",
    formTitle: "Formulario",
    formLede: "Si prefieres dejarme el contexto por escrito, dime en qué anda tu negocio y te contesto con un diagnóstico inicial.",
    formName: "Tu nombre",
    formEmail: "Tu correo",
    formBusiness: "Nombre del negocio",
    formCity: "Ciudad y estado",
    formMessage: "¿Qué necesitas resolver?",
    formSubmit: "Enviar por WhatsApp",
    formNote: "Al enviar se abre WhatsApp con tu mensaje ya redactado. Nada se guarda en este sitio.",
    whatsappMessage:
      "Hola Cristian, te escribo desde cristianposada.com. Quiero platicar sobre un proyecto.",
    areasTitle: "Dónde trabajo",
    areasLede:
      "Atiendo negocios en toda la República Mexicana y en el mercado hispano de Estados Unidos, en español e inglés.",
  },

  /* ================= BLOG ================= */
  blog: {
    kicker: "bitácora",
    title: "Desarrollo web, SEO y negocios digitales",
    lede:
      "Lo que aprendo construyendo. Artículos prácticos sobre posicionamiento, desarrollo y cómo hacer que un sitio genere clientes.",
    readMore: "Leer artículo",
    backToBlog: "Volver al blog",
    publishedOn: "Publicado el",
    by: "Por",
    related: "Sigue leyendo",
    ctaTitle: "¿Quieres esto aplicado a tu negocio?",
    ctaLede: "Agenda la Revisión Express y lo vemos sobre tu sitio, no en teoría.",
    empty: "Pronto habrá artículos aquí.",
  },

  /* ================= FOOTER ================= */
  footer: {
    tagline:
      "Desarrollador web y consultor SEO. Construyo sistemas digitales que hacen que los negocios aparezcan, convenzan y vendan.",
    navTitle: "Navegación",
    servicesTitle: "Servicios",
    contactTitle: "Contacto",
    followTitle: "Sígueme",
    companyLine: "Fundador de ProCode Systems",
    rights: "Todos los derechos reservados.",
    builtWith: "Programado a mano con Astro y Tailwind CSS.",
    localBadge: "Durango, México · Trabajo remoto MX y EE. UU.",
  },

  /* ================= COMÚN ================= */
  common: {
    scrollHint: "Desliza",
    verified: "Verificable",
    pending: "En proceso",
    langName: "Español",
    otherLangName: "English",
  },
};
