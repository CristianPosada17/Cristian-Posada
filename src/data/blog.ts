export type Localized = { es: string; en: string };

export type BlogPost = {
  id: string;
  slug: Localized;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  metaDescription: Localized;
  keywords: Localized;
  date: string;          // ISO
  dateLabel: Localized;
  readTime: Localized;
  content: { es: string[]; en: string[] };
};

export const blogPosts: BlogPost[] = [
  {
    id: "cuanto-cuesta-pagina-web",
    slug: {
      es: "cuanto-cuesta-una-pagina-web-en-mexico",
      en: "how-much-does-a-website-cost",
    },
    category: { es: "Negocio", en: "Business" },
    title: {
      es: "¿Cuánto cuesta una página web en México? Precios reales y qué estás pagando",
      en: "How much does a website cost? Real pricing and what you're actually paying for",
    },
    excerpt: {
      es: "Rangos de precio reales, qué incluye cada nivel y las tres señales de que te están cobrando de más por menos.",
      en: "Real price ranges, what each tier includes, and the three signs you're being overcharged for less.",
    },
    metaDescription: {
      es: "Cuánto cuesta realmente una página web en México en 2026: rangos por tipo de sitio, qué incluye cada nivel y cómo detectar un presupuesto inflado.",
      en: "What a website really costs in 2026: price ranges by type of site, what each tier includes, and how to spot an inflated quote.",
    },
    keywords: {
      es: "cuánto cuesta una página web, precio página web México, presupuesto sitio web, costo diseño web",
      en: "how much does a website cost, website pricing, web design cost, website quote",
    },
    date: "2026-08-18",
    dateLabel: { es: "18 de agosto de 2026", en: "August 18, 2026" },
    readTime: { es: "6 min de lectura", en: "6 min read" },
    content: {
      es: [
        "La primera pregunta de casi todo dueño de negocio es cuánto cuesta. La respuesta honesta es incómoda: depende, pero no tanto como te quieren hacer creer. El rango real es bastante predecible cuando entiendes qué estás comprando.",
        "## Los tres niveles de precio",
        "**Landing page (una sola página).** Entre 300 y 900 USD. Sirve cuando vendes un solo servicio, necesitas presencia rápida o vas a mandar tráfico de anuncios a un solo lugar. Debe incluir diseño a medida, formulario o WhatsApp conectado y SEO técnico básico.",
        "**Sitio de negocio (4 a 8 páginas).** Entre 900 y 2,500 USD. Es el punto donde caen la mayoría de los negocios: inicio, servicios, nosotros, contacto y una o dos páginas orientadas a búsqueda. Aquí ya debe haber estructura SEO, datos estructurados y medición.",
        "**Sitio con sistema (catálogo, reservas, portal).** De 2,500 USD hacia arriba. Cuando el sitio deja de ser un folleto y pasa a operar algo: agenda, cotizador, catálogo, integraciones con CRM.",
        "## Qué debería incluir siempre, sin costo extra",
        "Hay cosas que no son un extra, son el mínimo: HTML semántico, velocidad razonable, diseño responsive real, títulos y descripciones escritos a mano, sitemap, robots.txt y Google Analytics conectado. Si te lo cobran aparte, te están vendiendo la mitad de un sitio.",
        "## Las tres señales de un presupuesto inflado",
        "**No hay alcance por escrito.** Si no puedes leer exactamente cuántas páginas, cuántas rondas de cambios y qué pasa después del lanzamiento, el precio es un número al aire.",
        "**Cobro mensual por 'mantener el sitio' sin decir qué se mantiene.** Hosting y dominio cuestan lo que cuestan y son públicos. Si hay una cuota mensual, debe corresponder a trabajo real: contenido, SEO, reportes, cambios.",
        "**El sitio no queda a tu nombre.** Si el dominio, el hosting o el código quedan en la cuenta de la agencia, no compraste un sitio: rentaste uno con contrato de rehén.",
        "## El costo que nadie te dice",
        "El sitio más caro es el que no aparece en Google. Puedes pagar 400 USD por algo bonito que nadie encuentra, o pagar 1,200 por algo que trae clientes cada mes. El primero es un gasto; el segundo es un activo. La diferencia no está en el diseño, está en si alguien pensó en cómo va a llegar la gente.",
        "Antes de aprobar cualquier presupuesto, pide dos cosas: el alcance por escrito y un enlace a tres sitios que esa persona haya hecho. Ábrelos, míralos en tu teléfono y revisa cuánto tardan en cargar. Eso te dice más que cualquier propuesta en PDF.",
      ],
      en: [
        "The first question almost every business owner asks is what it costs. The honest answer is uncomfortable: it depends — but far less than you're led to believe. The real range is fairly predictable once you understand what you're buying.",
        "## The three pricing tiers",
        "**Landing page (single page).** Between $300 and $900. Right when you sell one service, need presence fast, or you're sending ad traffic to a single destination. It should include custom design, a connected form or WhatsApp, and basic technical SEO.",
        "**Business site (4 to 8 pages).** Between $900 and $2,500. This is where most businesses land: home, services, about, contact, and one or two search-driven pages. At this tier you should already get SEO structure, structured data and measurement.",
        "**Site with a system (catalog, booking, portal).** $2,500 and up. When the site stops being a brochure and starts operating something: scheduling, quote calculators, catalogs, CRM integrations.",
        "## What should always be included, at no extra cost",
        "Some things aren't add-ons, they're the floor: semantic HTML, reasonable speed, genuinely responsive design, hand-written titles and descriptions, a sitemap, robots.txt and Google Analytics connected. If those are line items, you're being sold half a website.",
        "## Three signs of an inflated quote",
        "**No written scope.** If you can't read exactly how many pages, how many revision rounds and what happens after launch, the price is a number pulled from the air.",
        "**A monthly fee to 'maintain the site' with no definition of maintenance.** Hosting and domains cost what they cost, and those prices are public. A monthly fee should map to real work: content, SEO, reports, changes.",
        "**The site isn't in your name.** If the domain, hosting or code live in the agency's account, you didn't buy a website — you rented one with a hostage clause.",
        "## The cost nobody mentions",
        "The most expensive site is the one that never shows up on Google. You can pay $400 for something pretty that nobody finds, or $1,200 for something that brings customers every month. The first is an expense; the second is an asset. The difference isn't the design — it's whether anyone thought about how people would arrive.",
        "Before approving any quote, ask for two things: the scope in writing, and links to three sites that person actually built. Open them, look at them on your phone, and time how long they take to load. That tells you more than any PDF proposal.",
      ],
    },
  },
  {
    id: "seo-local-mapa-google",
    slug: {
      es: "seo-local-como-aparecer-en-el-mapa-de-google",
      en: "local-seo-how-to-show-up-on-google-maps",
    },
    category: { es: "SEO", en: "SEO" },
    title: {
      es: "SEO local: cómo aparecer en el mapa de Google cuando buscan tu servicio",
      en: "Local SEO: how to show up on Google Maps when people search your service",
    },
    excerpt: {
      es: "Para un negocio local, el paquete de mapas trae más clientes que la página web. Así se trabaja, paso a paso.",
      en: "For a local business, the map pack brings more customers than the website does. Here's how to work it, step by step.",
    },
    metaDescription: {
      es: "Guía práctica de SEO local: cómo optimizar tu Perfil de Empresa en Google, qué señales importan y cómo posicionar por ciudad y servicio.",
      en: "A practical local SEO guide: how to optimize your Google Business Profile, which signals matter, and how to rank by city and service.",
    },
    keywords: {
      es: "SEO local, Perfil de Empresa en Google, aparecer en Google Maps, posicionamiento local México",
      en: "local SEO, Google Business Profile, rank on Google Maps, local search ranking",
    },
    date: "2026-08-30",
    dateLabel: { es: "30 de agosto de 2026", en: "August 30, 2026" },
    readTime: { es: "7 min de lectura", en: "7 min read" },
    content: {
      es: [
        "Cuando alguien busca «plomero cerca de mí» o «nutrióloga en Durango», Google no muestra primero páginas web: muestra tres negocios en un mapa. Ese bloque se lleva la mayoría de los clics con intención de compra. Si tu negocio es local, ahí es donde se pelea el partido.",
        "## Tu Perfil de Empresa es el activo, no la página",
        "El Perfil de Empresa en Google es gratuito y la mayoría lo tiene a medias: sin categoría correcta, sin fotos, sin horarios, sin servicios listados. Completarlo bien suele mover más el resultado que cualquier cambio en el sitio web.",
        "La categoría principal es la decisión más importante de todo el perfil. Google la usa para decidir en qué búsquedas apareces. Elige la que describe exactamente lo que vendes, no la más general.",
        "## Las señales que Google realmente pesa",
        "**Proximidad.** Qué tan cerca está el buscador de tu dirección. No la controlas, pero explica por qué apareces en una colonia y no en otra.",
        "**Relevancia.** Qué tanto coincide tu perfil y tu sitio con lo que buscan. Aquí sí puedes trabajar: categorías, servicios, descripción y contenido en el sitio que use las mismas palabras que usa tu cliente.",
        "**Prominencia.** Qué tan conocido eres: reseñas, menciones, enlaces y consistencia de tus datos en otros directorios. El nombre, la dirección y el teléfono deben ser idénticos en todos lados, hasta la abreviatura de la calle.",
        "## Reseñas: cantidad, frecuencia y respuesta",
        "No basta con tener muchas reseñas viejas. Google premia el flujo constante. Un negocio con dos reseñas nuevas al mes suele superar a uno con cuarenta de hace tres años.",
        "Responde todas, incluidas las malas, y hazlo sin defensiva. La respuesta no es para quien se quejó: es para los siguientes veinte que van a leerla.",
        "## Páginas por ciudad y servicio",
        "Si atiendes varias ciudades, una sola página de «servicios» no alcanza. Necesitas una página por combinación de servicio y ciudad, con contenido real: casos de esa zona, referencias locales, preguntas específicas. Sin contenido propio, esas páginas son relleno y Google las trata como tal.",
        "## Cómo saber si está funcionando",
        "Conecta Search Console y revisa las estadísticas del Perfil de Empresa: cuántas veces apareciste en búsqueda contra en mapas, cuántas llamadas, cuántas solicitudes de ruta. Si el perfil sube pero el sitio no recibe visitas, el problema es el sitio. Si nada se mueve, el problema es la categoría o la competencia. Los números te dicen dónde meter el esfuerzo.",
      ],
      en: [
        "When someone searches \"plumber near me\" or \"nutritionist in Dallas,\" Google doesn't show web pages first — it shows three businesses on a map. That block takes most of the purchase-intent clicks. If your business is local, that's where the game is played.",
        "## Your Business Profile is the asset, not the website",
        "The Google Business Profile is free, and most businesses have it half-filled: wrong category, no photos, no hours, no services listed. Completing it properly usually moves the needle more than any change to the website.",
        "The primary category is the single most important decision in the whole profile. Google uses it to decide which searches you appear in. Pick the one that describes exactly what you sell, not the broadest one.",
        "## The signals Google actually weighs",
        "**Proximity.** How close the searcher is to your address. You don't control it, but it explains why you show up in one neighborhood and not another.",
        "**Relevance.** How well your profile and site match what's being searched. This you can work on: categories, services, description, and site content that uses the same words your customer uses.",
        "**Prominence.** How well known you are: reviews, mentions, links and consistency of your details across other directories. Name, address and phone must be identical everywhere, down to the street abbreviation.",
        "## Reviews: volume, cadence and replies",
        "Having lots of old reviews isn't enough. Google rewards a steady flow. A business with two new reviews a month usually beats one with forty from three years ago.",
        "Reply to all of them, bad ones included, and do it without defensiveness. The reply isn't for the person who complained — it's for the next twenty people who will read it.",
        "## City and service pages",
        "If you serve several cities, one \"services\" page isn't enough. You need a page per service-and-city combination, with real content: cases from that area, local references, specific questions. Without original content those pages are filler, and Google treats them as such.",
        "## How to know it's working",
        "Connect Search Console and check your Business Profile stats: how often you appeared in search versus maps, how many calls, how many direction requests. If the profile climbs but the site gets no visits, the site is the problem. If nothing moves, the category or the competition is. The numbers tell you where to spend the effort.",
      ],
    },
  },
  {
    id: "sitio-lento-pierde-clientes",
    slug: {
      es: "por-que-un-sitio-lento-te-cuesta-clientes",
      en: "why-a-slow-website-costs-you-customers",
    },
    category: { es: "Desarrollo", en: "Development" },
    title: {
      es: "Por qué un sitio lento te está costando clientes (y cómo se arregla)",
      en: "Why a slow website is costing you customers (and how to fix it)",
    },
    excerpt: {
      es: "Core Web Vitals explicados sin tecnicismos, y las cinco causas que provocan casi todos los sitios lentos.",
      en: "Core Web Vitals explained without jargon, and the five causes behind almost every slow site.",
    },
    metaDescription: {
      es: "Qué son los Core Web Vitals, por qué afectan tus ventas y tu posicionamiento, y las cinco causas más comunes de un sitio web lento.",
      en: "What Core Web Vitals are, why they affect your sales and rankings, and the five most common causes of a slow website.",
    },
    keywords: {
      es: "sitio web lento, Core Web Vitals, velocidad de carga, optimización web, LCP CLS INP",
      en: "slow website, Core Web Vitals, page speed, web performance optimization, LCP CLS INP",
    },
    date: "2026-07-22",
    dateLabel: { es: "22 de julio de 2026", en: "July 22, 2026" },
    readTime: { es: "5 min de lectura", en: "5 min read" },
    content: {
      es: [
        "Un visitante decide si se queda en tu sitio antes de leer una sola palabra. Si la página tarda en pintar, se va. No lo piensa, no lo razona: cierra la pestaña. Y la mayoría de los dueños de negocio nunca lo ven porque prueban su propio sitio desde la computadora de la oficina, con caché y buena conexión.",
        "## Los tres números que importan",
        "**LCP (Largest Contentful Paint).** Cuánto tarda en aparecer el elemento principal, casi siempre la imagen grande del inicio. Debe estar por debajo de 2.5 segundos.",
        "**INP (Interaction to Next Paint).** Cuánto tarda la página en responder cuando alguien toca un botón. Por debajo de 200 milisegundos.",
        "**CLS (Cumulative Layout Shift).** Cuánto se mueve el contenido mientras carga. Es lo que provoca que le des clic al botón equivocado. Por debajo de 0.1.",
        "Google usa estos tres como señal de posicionamiento, pero eso es lo de menos: son la diferencia entre alguien que te escribe y alguien que se va con el siguiente resultado.",
        "## Las cinco causas de casi todos los sitios lentos",
        "**Imágenes sin optimizar.** Una foto de 4 MB subida tal como salió del celular. Es la causa número uno y la más fácil de arreglar: formato moderno, tamaño correcto y carga diferida en lo que no se ve.",
        "**Constructores visuales con exceso de código.** Plantillas que cargan diez librerías para mostrar tres botones. El código que no usas igual se descarga.",
        "**Plugins acumulados.** Cada uno agrega peticiones, scripts y hojas de estilo. Muchos siguen instalados años después de dejar de usarse.",
        "**Fuentes mal cargadas.** Cinco tipografías con todos sus pesos bloquean el pintado del texto. Con dos familias bien configuradas alcanza y sobra.",
        "**Hosting barato compartido.** Si el servidor tarda un segundo en responder, ninguna optimización del lado del navegador te salva.",
        "## Cómo se arregla de verdad",
        "Medir primero: PageSpeed Insights con datos de campo, no de laboratorio, y siempre en móvil. Después atacar en orden de impacto, no de facilidad.",
        "En la práctica, cuando un sitio está construido sobre capas de plantilla y plugins, optimizarlo cuesta más que rehacerlo. Un sitio programado a medida arranca en verde y se queda ahí, porque no carga nada que no necesite. Esa es la diferencia entre parchar y construir bien desde el principio.",
      ],
      en: [
        "A visitor decides whether to stay on your site before reading a single word. If the page takes too long to paint, they leave. They don't think it through — they close the tab. And most business owners never see it, because they test their own site from the office computer, cached and on a good connection.",
        "## The three numbers that matter",
        "**LCP (Largest Contentful Paint).** How long the main element takes to appear, almost always the big hero image. Should be under 2.5 seconds.",
        "**INP (Interaction to Next Paint).** How long the page takes to respond when someone taps a button. Under 200 milliseconds.",
        "**CLS (Cumulative Layout Shift).** How much the content jumps around while loading. It's what makes you tap the wrong button. Under 0.1.",
        "Google uses all three as ranking signals, but that's the smaller point: they're the difference between someone messaging you and someone leaving for the next result.",
        "## The five causes behind almost every slow site",
        "**Unoptimized images.** A 4 MB photo uploaded straight off a phone. It's the number one cause and the easiest to fix: modern format, correct dimensions, lazy loading for anything below the fold.",
        "**Page builders with bloated output.** Templates that load ten libraries to render three buttons. Code you don't use still gets downloaded.",
        "**Accumulated plugins.** Each one adds requests, scripts and stylesheets. Many stay installed years after anyone stopped using them.",
        "**Badly loaded fonts.** Five typefaces with every weight will block text from painting. Two well-configured families are plenty.",
        "**Cheap shared hosting.** If the server takes a full second to respond, no amount of browser-side optimization saves you.",
        "## How it actually gets fixed",
        "Measure first: PageSpeed Insights with field data, not lab data, and always on mobile. Then attack in order of impact, not order of ease.",
        "In practice, when a site is built on layers of template and plugins, optimizing it costs more than rebuilding it. A hand-coded site starts in the green and stays there, because it never loads anything it doesn't need. That's the difference between patching and building it right the first time.",
      ],
    },
  },
  {
    id: "convertir-ideas-en-sistemas",
    slug: {
      es: "como-convierto-ideas-en-sistemas-digitales",
      en: "how-i-turn-ideas-into-digital-systems",
    },
    category: { es: "Proceso", en: "Process" },
    title: {
      es: "Cómo convierto una idea en un sistema digital que se sostiene",
      en: "How I turn an idea into a digital system that holds up",
    },
    excerpt: {
      es: "Mi proceso para pasar de «necesito una página» a una estructura que se puede medir, probar y mejorar.",
      en: "My process for going from \"I need a website\" to a structure you can measure, test and improve.",
    },
    metaDescription: {
      es: "El proceso completo para convertir una necesidad de negocio en un sistema digital medible: diagnóstico, alcance, construcción y medición.",
      en: "The full process for turning a business need into a measurable digital system: diagnosis, scope, build and measurement.",
    },
    keywords: {
      es: "sistemas digitales, proceso de desarrollo web, automatización de negocio, metodología",
      en: "digital systems, web development process, business automation, methodology",
    },
    date: "2026-06-14",
    dateLabel: { es: "14 de junio de 2026", en: "June 14, 2026" },
    readTime: { es: "5 min de lectura", en: "5 min read" },
    content: {
      es: [
        "Casi nadie llega pidiendo un sistema. Llegan pidiendo una página. Pero cuando preguntas qué esperan que pase después de tenerla, la respuesta siempre describe un sistema: que la gente los encuentre, que entienda qué hacen y que les escriba.",
        "## Primero el problema, no la solución",
        "La primera conversación no es sobre diseño. Es sobre de dónde vienen hoy sus clientes, cuánto tarda en responder, qué pierde por el camino y qué pasa cuando alguien sí escribe. Muchas veces el cuello de botella no está en la web: está en que nadie contesta el mensaje en dos días.",
        "Si ese es el caso, lo digo. Una página nueva no arregla un proceso roto, solo lo hace más visible.",
        "## Definir qué significa que funcione",
        "Antes de escribir una línea de código, defino con el cliente cuál es el resultado observable: cuántas solicitudes al mes, qué porcentaje de visitas que agendan, cuánto tiempo se ahorra en tareas manuales. Sin ese número, cualquier entrega es discutible y cualquier resultado es opinable.",
        "## Construir la pieza más pequeña que ya sirve",
        "No lanzo el sistema completo de golpe. Lanzo la parte que ya genera valor y se puede medir: normalmente el sitio con captación y medición. Lo demás se agrega cuando los datos dicen dónde está el freno.",
        "Esto evita el error más caro que veo: proyectos gigantes que tardan seis meses y salen al mundo sin que nadie sepa si algo de eso servía.",
        "## Medir y ajustar",
        "Analytics y Search Console van desde el día uno. La primera revisión seria es al mes: qué páginas traen gente, dónde abandona, qué búsquedas ya te están mostrando. A partir de ahí se ajusta contenido, estructura o mensaje.",
        "Un sistema digital no se entrega, se sostiene. La diferencia entre un sitio que envejece bien y uno que se abandona es si alguien está mirando los números cada mes.",
      ],
      en: [
        "Almost nobody comes asking for a system. They come asking for a website. But when you ask what they expect to happen once they have it, the answer always describes a system: people find them, understand what they do, and get in touch.",
        "## The problem first, not the solution",
        "The first conversation isn't about design. It's about where their customers come from today, how fast they reply, what falls through the cracks, and what happens when someone does reach out. Often the bottleneck isn't the website — it's that nobody answers the message for two days.",
        "If that's the case, I say so. A new site doesn't fix a broken process; it just makes it more visible.",
        "## Define what 'working' means",
        "Before a line of code, I define with the client what the observable result is: how many requests a month, what share of visitors book, how much manual time gets saved. Without that number, every deliverable is debatable and every result is a matter of opinion.",
        "## Build the smallest piece that already helps",
        "I don't ship the whole system at once. I ship the part that already creates value and can be measured: usually the site with lead capture and analytics. The rest gets added when the data says where the brake is.",
        "This avoids the most expensive mistake I see: giant projects that take six months and reach the world without anyone knowing whether any of it worked.",
        "## Measure and adjust",
        "Analytics and Search Console go live on day one. The first serious review is at one month: which pages bring people, where they drop off, which searches you're already showing up for. From there you adjust content, structure or message.",
        "A digital system isn't delivered, it's maintained. The difference between a site that ages well and one that gets abandoned is whether someone is reading the numbers every month.",
      ],
    },
  },
];

export function postsFor(_locale: "es" | "en"): BlogPost[] {
  return [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function findPost(slug: string, locale: "es" | "en"): BlogPost | undefined {
  return blogPosts.find((p) => p.slug[locale] === slug);
}
