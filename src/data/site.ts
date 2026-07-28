export type Social = {
  name: string;
  handle: string;
  href: string;
  icon: string;
};

export const YOUTUBE_URL = "https://www.youtube.com/@CristianPosadaDigital";
export const YOUTUBE_HANDLE = "@CristianPosadaDigital";
export const YOUTUBE_NAME = "Cristian Posada | Negocios Digitales";

export const WHATSAPP_NUMBER = "526142414255";
export const WHATSAPP_URL = "https://wa.me/526142414255";
export const EMAIL = "info@cristianposada.com";
export const LOCATION = "Durango, México";
export const LOCATION_URL = "https://maps.app.goo.gl/surGt64Xet6Hgfr6A";

export const socials: Social[] = [
  {
    name: "YouTube",
    handle: YOUTUBE_HANDLE,
    href: YOUTUBE_URL,
    icon: "youtube",
  },
  {
    name: "Instagram",
    handle: "@cristian.pp",
    href: "https://www.instagram.com/cristian.pp/",
    icon: "instagram",
  },
  {
    name: "TikTok",
    handle: "@procode_systems",
    href: "https://www.tiktok.com/@procode_systems",
    icon: "tiktok",
  },
  {
    name: "LinkedIn",
    handle: "@CristianPosada",
    href: "https://www.linkedin.com/in/cristian-posada-891401291/",
    icon: "linkedin",
  },
  {
    name: "GitHub",
    handle: "@CristianPosada17",
    href: "https://github.com/CristianPosada17",
    icon: "github",
  },
  {
    name: "Kick",
    handle: "@CristianPosada",
    href: "https://kick.com/cristianposada",
    icon: "kick",
  },
  {
    name: "Twitch",
    handle: "@CristianPosada17",
    href: "https://www.twitch.tv/cristianposada17",
    icon: "twitch",
  },
];

export type Pillar = {
  title: string;
  description: string;
  icon: string;
};

export const pillars: Pillar[] = [
  {
    title: "Programación",
    description:
      "Desarrollo web y sistemas digitales. Convierto ideas en producto real que funciona y convierte.",
    icon: "code",
  },
  {
    title: "Negocios",
    description:
      "Emprendimiento y estrategia. Construyo ProCode y activos digitales pensados para crecer.",
    icon: "chart",
  },
  {
    title: "Fitness",
    description:
      "Disciplina física como base de todo. La misma constancia que aplico al gym la aplico a mis proyectos.",
    icon: "dumbbell",
  },
  {
    title: "Contenido",
    description:
      "Documento el proceso real en YouTube y redes: tecnología, negocios y estilo de vida.",
    icon: "play",
  },
];

export type Service = {
  number: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
};

export const services: Service[] = [
  {
    number: "01",
    title: "Desarrollo Web",
    description:
      "Sitios web, landing pages y experiencias digitales pensadas para verse bien, cargar rápido y convertir.",
    icon: "code",
    tags: ["Astro", "React", "SEO", "UX/UI"],
  },
  {
    number: "02",
    title: "Sistemas Digitales",
    description:
      "Plataformas, CRMs, formularios, cotizadores y herramientas que ayudan a ordenar procesos.",
    icon: "layers",
    tags: ["CRM", "Formularios", "Automatización"],
  },
  {
    number: "03",
    title: "Infraestructura Tecnológica",
    description:
      "Redes, cableado estructurado, soporte técnico, servidores y soluciones para entornos de trabajo.",
    icon: "server",
    tags: ["Redes", "Servidores", "Soporte"],
  },
  {
    number: "04",
    title: "Marketing & Estrategia",
    description:
      "Estrategias digitales, embudos, presencia online y comunicación enfocada en resultados reales.",
    icon: "target",
    tags: ["Embudos", "Presencia", "Estrategia"],
  },
  {
    number: "05",
    title: "Automatización",
    description:
      "Integración de herramientas, flujos de trabajo y procesos para ahorrar tiempo y mejorar operación.",
    icon: "bolt",
    tags: ["Workflows", "Integraciones", "IA"],
  },
  {
    number: "06",
    title: "Contenido & Marca Personal",
    description:
      "Contenido sobre tecnología, negocios, desarrollo personal, estilo de vida y construcción de proyectos.",
    icon: "play",
    tags: ["YouTube", "Reels", "Branding"],
  },
];

export type Project = {
  number: string;
  category: string;
  filter: string;
  title: string;
  description: string;
  href: string;
  external: boolean;
  image: string;
};

export const projects: Project[] = [
  {
    number: "01",
    category: "Desarrollo Web",
    filter: "web",
    title: "ProCode Dev",
    description:
      "Desarrollo de sitios web, landing pages y sistemas digitales enfocados en presencia profesional, conversión y crecimiento.",
    href: "https://procodedev.com",
    external: true,
    image: "/projects/proj-dev.svg",
  },
  {
    number: "02",
    category: "Infraestructura & Redes",
    filter: "sistemas",
    title: "ProCode Systems",
    description:
      "Soluciones de redes profesionales, cableado estructurado, soporte técnico e infraestructura tecnológica para empresas.",
    href: "https://systems.procodedev.com",
    external: true,
    image: "/projects/proj-systems.svg",
  },
  {
    number: "03",
    category: "Marca personal & Contenido",
    filter: "contenido",
    title: "Cristian Posada Digital",
    description:
      "Canal de YouTube sobre negocios digitales, tecnología, disciplina y estilo de vida. Documentando el proceso de construir desde cero.",
    href: YOUTUBE_URL,
    external: true,
    image: "/projects/proj-content.svg",
  },
];

export const stack: string[] = [
  "Astro",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "SEO técnico",
  "Redes & Infraestructura",
  "Automatización",
  "UX / UI",
];
