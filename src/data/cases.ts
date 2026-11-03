/* =====================================================================
   Casos de estudio reales. Datos proporcionados por el cliente.
   No agregar métricas que no estén verificadas.
   ===================================================================== */

export type CaseStudy = {
  slug: string;
  client: string;
  url: string;
  /** Dominio que se muestra en la barra del navegador de la captura. */
  domain: string;
  featured: boolean;
  /** Captura del sitio en /public/projects/cases/{slug}-{640|1200}.webp (2:1). */
  imageAlt: { es: string; en: string };
  industry: { es: string; en: string };
  location: { es: string; en: string };
  headline: { es: string; en: string };
  before: { es: string; en: string };
  work: { es: string[]; en: string[] };
  result: { es: string; en: string };
  metrics: { value: string; label: { es: string; en: string } }[];
  testimonial?: { quote: { es: string; en: string }; author: string; role: { es: string; en: string } };
  services: { es: string[]; en: string[] };
};

export const cases: CaseStudy[] = [
  {
    // Proyecto más reciente (oct 2026). Sin analítica publicable: solo hechos
    // verificables en el sitio en vivo (8 servicios, 2 idiomas, 11 FAQ).
    slug: "mi-conta-universal",
    client: "Mi Conta Universal",
    url: "https://micontau.com/",
    domain: "micontau.com",
    featured: true,
    imageAlt: {
      es: "Página de inicio de Mi Conta Universal, despacho de contabilidad en Cincinnati, Ohio",
      en: "Home page of Mi Conta Universal, an accounting firm in Cincinnati, Ohio",
    },
    industry: { es: "Contabilidad y bookkeeping", en: "Accounting & bookkeeping" },
    location: { es: "Cincinnati, Ohio · EE. UU.", en: "Cincinnati, Ohio · U.S." },
    headline: {
      es: "Un despacho contable bilingüe que explica cada trámite antes de la primera llamada",
      en: "A bilingual accounting firm that explains every service before the first call",
    },
    before: {
      es: "El dueño de un negocio pequeño no busca «contabilidad»: busca quién le lleve la nómina, le ayude a registrar su LLC o a sacar una licencia, y que se lo explique en su idioma. El sitio tenía que resolver eso antes de la primera llamada.",
      en: "A small business owner doesn't search for «accounting»: they look for someone to run payroll, register their LLC or get a license, and explain it in their language. The site had to answer that before the first call.",
    },
    work: {
      es: [
        "Ocho servicios con ficha propia, de bookkeeping y nómina a registro de negocios y licencias, para que cada cliente encuentre su trámite en segundos",
        "Sitio bilingüe español / inglés para el dueño de negocio hispano en Estados Unidos",
        "WhatsApp directo, llamada y un formulario que pregunta qué servicio necesita antes de la primera conversación",
        "Guía gratuita para pequeños negocios que convierte visitas en prospectos con nombre y correo",
        "Preguntas frecuentes del giro (LLC en Ohio, EIN, 1099) y SEO local con datos estructurados para Google",
      ],
      en: [
        "Eight services, each with its own card, from bookkeeping and payroll to business registration and licenses, so every client finds their task in seconds",
        "Bilingual Spanish / English site for Hispanic business owners in the U.S.",
        "Direct WhatsApp, a phone call and a form that asks which service they need before the first conversation",
        "A free small business guide that turns visits into leads with a name and email",
        "Industry FAQs (Ohio LLCs, EIN, 1099s) and local SEO with structured data for Google",
      ],
    },
    result: {
      es: "Hoy el sitio explica cada servicio en los dos idiomas, resuelve las dudas reales del giro y lleva al cliente a WhatsApp o a una consulta, en Cincinnati y en todo Ohio.",
      en: "Today the site explains every service in both languages, answers the industry's real questions and moves clients to WhatsApp or a consultation, in Cincinnati and across Ohio.",
    },
    metrics: [
      { value: "8", label: { es: "servicios con ficha propia", en: "services, each with its own card" } },
      { value: "ES / EN", label: { es: "sitio bilingüe", en: "bilingual site" } },
      { value: "11", label: { es: "preguntas frecuentes con marcado para Google", en: "FAQs marked up for Google" } },
    ],
    services: {
      es: ["Desarrollo web", "Sitio bilingüe", "SEO local", "Captación por WhatsApp"],
      en: ["Web development", "Bilingual site", "Local SEO", "WhatsApp lead capture"],
    },
  },
  {
    slug: "constructora-izcalli",
    client: "Constructora Izcalli",
    url: "https://constructoraizcalli.com/",
    domain: "constructoraizcalli.com",
    featured: true,
    imageAlt: {
      es: "Página de inicio de Constructora Izcalli con una obra en construcción",
      en: "Constructora Izcalli home page showing a building under construction",
    },
    industry: { es: "Construcción y desarrollo", en: "Construction & development" },
    location: { es: "Durango, México", en: "Durango, Mexico" },
    headline: {
      es: "De trabajar solo con gobierno a tener un portafolio digital que abre puertas privadas",
      en: "From government-only contracts to a digital portfolio that opens private doors",
    },
    before: {
      es: "Una constructora sólida, con obra entregada y capacidad técnica real, pero sin un solo metro de presencia digital. Todo su trabajo venía de licitaciones con gobierno. Cuando un cliente privado los buscaba, no encontraba nada: ni portafolio, ni datos, ni respaldo visible. Y la comunicación salía desde correos genéricos, lo que restaba seriedad en cada propuesta.",
      en: "A solid construction firm with delivered projects and real technical capacity, but zero digital presence. All their work came from government bids. When a private client looked them up, they found nothing: no portfolio, no company data, no visible track record. And every proposal went out from a generic email address, which quietly undercut their credibility.",
    },
    work: {
      es: [
        "Sitio institucional a medida con nueve obras documentadas y tres proyectos destacados con ficha individual",
        "Portafolio digital verificable: capacidad de ingeniería, alcance y datos formales de la empresa",
        "Correos empresariales con dominio propio para toda la operación",
        "Mantenimiento técnico continuo de los equipos y sistemas de la oficina",
      ],
      en: [
        "Custom institutional website with nine documented projects and three featured builds with individual case pages",
        "Verifiable digital portfolio: engineering capacity, project scope and formal company data",
        "Business email accounts on their own domain across the whole operation",
        "Ongoing technical maintenance for the office equipment and systems",
      ],
    },
    result: {
      es: "Hoy la constructora tiene un portafolio que puede enseñar en cualquier reunión y una imagen corporativa coherente de punta a punta: dominio propio, correos profesionales y respaldo técnico permanente. Dejaron de depender de un solo canal de clientes.",
      en: "Today the firm has a portfolio it can show in any meeting and a coherent corporate identity end to end: its own domain, professional email and permanent technical support. They no longer depend on a single client channel.",
    },
    metrics: [
      { value: "9", label: { es: "obras documentadas", en: "documented projects" } },
      { value: "3", label: { es: "proyectos destacados", en: "featured builds" } },
      { value: "100%", label: { es: "correos con dominio propio", en: "email on their own domain" } },
    ],
    testimonial: {
      quote: {
        es: "Nos resolvieron el correo profesional, algunas automatizaciones y el soporte técnico. Todo funciona sin que tengamos que estar pendientes, y cuando surge algo nos responden rápido. Un peso menos encima.",
        en: "They sorted out our professional email, some automations and the technical support. Everything runs without us having to keep an eye on it, and when something comes up they respond fast. One less weight on our shoulders.",
      },
      author: "Constructora Izcalli",
      role: { es: "Construcción y desarrollo", en: "Construction & development" },
    },
    services: {
      es: ["Desarrollo web", "Imagen corporativa", "Correo empresarial", "Soporte técnico"],
      en: ["Web development", "Corporate identity", "Business email", "Technical support"],
    },
  },
  {
    slug: "trejo-landscaping",
    client: "Trejo Landscaping",
    url: "https://tj-landscaping.com/",
    domain: "tj-landscaping.com",
    featured: true,
    imageAlt: {
      es: "Página de inicio de Trejo Landscaping con un jardín residencial",
      en: "Trejo Landscaping home page with a residential garden",
    },
    industry: { es: "Jardinería y paisajismo", en: "Landscaping" },
    location: { es: "Salinas, CA · EE. UU.", en: "Salinas, CA · U.S." },
    headline: {
      es: "De 20 visitas al mes a más de 1,000, con agenda en línea y chatbot que responde solo",
      en: "From 20 visits a month to over 1,000, with online booking and a chatbot that answers on its own",
    },
    before: {
      es: "Tenían página web, y ese era justamente el problema: un sitio anticuado que no funcionaba ni visualmente ni técnicamente. No transmitía la calidad del trabajo, no cargaba bien y no atraía tráfico. Rondaba las 20 visitas al mes, prácticamente invisible en búsquedas.",
      en: "They had a website, and that was exactly the problem: an outdated site that worked neither visually nor technically. It didn't convey the quality of their work, it didn't load well and it pulled in no traffic. It sat at around 20 visits a month, essentially invisible in search.",
    },
    work: {
      es: [
        "Rediseño completo del sitio con enfoque en calidad de trabajo y profesionalismo",
        "Reconstrucción técnica: velocidad, estructura y SEO desde el código",
        "Agenda en línea para que el cliente reserve sin llamadas de ida y vuelta",
        "Chatbot en la página que resuelve dudas frecuentes y captura solicitudes de cotización",
      ],
      en: [
        "Full redesign focused on work quality and professionalism",
        "Technical rebuild: speed, structure and SEO written into the code",
        "Online booking so clients schedule without back-and-forth calls",
        "On-site chatbot that answers common questions and captures quote requests",
      ],
    },
    result: {
      es: "El sitio pasó de 20 a entre 800 y 1,100 visitas al mes, con una tasa de conversión aproximada del 10%. Las solicitudes de cotización empezaron a llegar solas, sin perseguir a cada cliente.",
      en: "The site went from 20 to between 800 and 1,100 visits a month, with a conversion rate of roughly 10%. Quote requests started arriving on their own, without chasing every client.",
    },
    metrics: [
      { value: "20 → 1,100", label: { es: "visitas al mes", en: "monthly visits" } },
      { value: "~10%", label: { es: "tasa de conversión", en: "conversion rate" } },
      { value: "24/7", label: { es: "agenda y chatbot activos", en: "booking & chatbot live" } },
    ],
    testimonial: {
      quote: {
        es: "La página se ve profesional y eso cambió cómo nos ven los clientes. Empezamos a recibir solicitudes de cotización sin tener que andar detrás de cada persona. Muy contentos con el resultado.",
        en: "The site looks professional and that changed how clients see us. We started getting quote requests without having to chase every single person. Very happy with the result.",
      },
      author: "Trejo Landscaping",
      role: { es: "Servicios de jardinería y paisajismo", en: "Landscaping & garden services" },
    },
    services: {
      es: ["Rediseño web", "SEO técnico", "Agenda en línea", "Chatbot"],
      en: ["Web redesign", "Technical SEO", "Online booking", "Chatbot"],
    },
  },
  {
    slug: "fernanda-silva-nutricion",
    client: "Fernanda Silva — Nutrióloga",
    url: "https://fersilvanutricion.com/",
    domain: "fersilvanutricion.com",
    featured: true,
    imageAlt: {
      es: "Página de inicio de Fernanda Silva, nutrióloga, con un platillo saludable",
      en: "Home page of Fernanda Silva, nutritionist, with a healthy dish",
    },
    industry: { es: "Salud y nutrición", en: "Health & nutrition" },
    location: { es: "México", en: "Mexico" },
    headline: {
      es: "De uno o dos pacientes al mes a una media de 1,400 visitas mensuales y agenda automática",
      en: "From one or two patients a month to an average of 1,400 monthly visits and automatic booking",
    },
    before: {
      es: "Una nutrióloga con consulta propia que atendía uno o dos pacientes nuevos al mes. No le daba peso a su presencia digital, así que cada paciente potencial llegaba por mensaje y ella tenía que explicar su servicio desde cero, una y otra vez.",
      en: "A nutritionist with her own practice seeing one or two new patients a month. She gave little weight to her digital presence, so every potential patient arrived by message and she had to explain her service from scratch, over and over.",
    },
    work: {
      es: [
        "Sitio profesional que comunica el servicio, el método y genera confianza antes del primer contacto",
        "Agenda en línea automática: el paciente reserva su cita sin intermediarios",
        "Estructura orientada a búsquedas de nutrición y consulta nutricional",
        "Contenido que responde las dudas que antes contestaba manualmente por mensaje",
      ],
      en: [
        "Professional site that communicates the service and method and builds trust before first contact",
        "Automatic online booking: patients schedule their own appointment, no middleman",
        "Structure targeting nutrition and nutritional-consultation searches",
        "Content that answers the questions she used to reply to by hand, one message at a time",
      ],
    },
    result: {
      es: "El sitio alcanzó una media de 1,400 visitas al mes y los pacientes llegan a la consulta sabiendo ya cómo trabaja. La agenda se llena sola y ella recuperó las horas que gastaba explicando lo mismo.",
      en: "The site reached an average of 1,400 visits a month and patients arrive already knowing how she works. The calendar fills itself and she got back the hours she spent explaining the same thing.",
    },
    metrics: [
      { value: "1,400", label: { es: "visitas mensuales promedio", en: "average monthly visits" } },
      { value: "Automática", label: { es: "agenda de citas en línea", en: "online appointment booking" } },
      { value: "0", label: { es: "explicaciones repetidas por mensaje", en: "repeat explanations by message" } },
    ],
    testimonial: {
      quote: {
        es: "Antes explicaba mi servicio una y otra vez por mensaje. Ahora mi página lo hace por mí: los pacientes llegan ya sabiendo cómo trabajo y agendan solos. Me devolvió muchísimo tiempo.",
        en: "I used to explain my service over and over by message. Now my site does it for me: patients arrive already knowing how I work and book on their own. It gave me back a huge amount of time.",
      },
      author: "Fernanda Silva",
      role: { es: "Nutrióloga", en: "Nutritionist" },
    },
    services: {
      es: ["Desarrollo web", "SEO", "Agenda en línea"],
      en: ["Web development", "SEO", "Online booking"],
    },
  },
];

export const featuredCases = cases.filter((c) => c.featured);
