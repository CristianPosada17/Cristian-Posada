export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "como-convierto-ideas-en-sistemas",
    category: "Desarrollo",
    title: "Cómo convierto ideas en sistemas",
    excerpt:
      "Mi proceso para transformar ideas, necesidades y problemas reales en soluciones digitales útiles.",
    date: "12 may 2026",
    readTime: "5 min de lectura",
    author: "Cristian Posada",
    content: [
      "Una idea por sí sola no vale demasiado si no se convierte en algo que pueda ejecutarse, medirse y mejorar. Para mí, construir sistemas digitales significa tomar una necesidad real y convertirla en una estructura funcional.",
      "Cuando trabajo en un proyecto, no pienso solo en cómo se verá. Pienso en qué problema resuelve, qué proceso mejora y cómo puede generar un resultado concreto.",
      "Ese enfoque me ha llevado a construir sitios web, sistemas de captación, flujos de contacto y estructuras digitales que ayudan a ordenar negocios y proyectos.",
      "La clave está en no enamorarse solo de la idea. Hay que convertirla en un sistema que pueda sostenerse, probarse y mejorarse con el tiempo.",
    ],
  },
  {
    slug: "lo-que-estoy-construyendo-con-procode",
    category: "Negocios",
    title: "Lo que estoy construyendo con ProCode",
    excerpt:
      "Un vistazo al ecosistema de proyectos, aprendizajes y objetivos que estoy desarrollando paso a paso.",
    date: "18 may 2026",
    readTime: "6 min de lectura",
    author: "Cristian Posada",
    content: [
      "ProCode no nació solo como una agencia para hacer páginas web. La visión es construir sistemas digitales que ayuden a negocios reales a tener mejor presencia, captar oportunidades y operar con más claridad.",
      "Con ProCode Dev estoy desarrollando la parte enfocada en sitios web, landing pages y sistemas digitales. Con ProCode Systems estoy construyendo una línea enfocada en infraestructura, redes y soporte tecnológico.",
      "Ambos proyectos se conectan en una misma idea: ayudar a negocios a construir una base tecnológica más sólida.",
      "Estoy en una etapa de construcción, validación y mejora constante. Cada cliente, cada propuesta y cada proceso me ayuda a convertir ProCode en algo más estructurado y profesional.",
    ],
  },
  {
    slug: "tecnologia-negocio-y-marca-personal",
    category: "Marca personal",
    title: "Tecnología, negocio y marca personal",
    excerpt:
      "Cómo estoy conectando desarrollo web, contenido, disciplina y estrategia para construir una presencia real.",
    date: "25 may 2026",
    readTime: "4 min de lectura",
    author: "Cristian Posada",
    content: [
      "Durante mucho tiempo vi mis proyectos como cosas separadas: tecnología, negocio, contenido, fitness, streams y desarrollo personal. Pero con el tiempo entendí que todo puede vivir dentro de un mismo ecosistema si tiene una dirección clara.",
      "Mi marca personal no busca mostrar una versión perfecta. Busca documentar el proceso real: lo que estoy construyendo, lo que estoy aprendiendo y cómo estoy mejorando.",
      "La tecnología me da herramientas. El negocio me da dirección. La disciplina me da constancia. El contenido me permite compartir el proceso.",
      "CristianPosada.com existe para unir todo eso en un solo lugar.",
    ],
  },
];