/* =====================================================================
   Datos de marca compartidos entre idiomas.
   Fuente única de verdad para contacto, redes y el vínculo con ProCode.
   ===================================================================== */

export const PERSON_NAME = "Cristian Posada";
export const PERSON_ROLE_ES = "Desarrollador web y consultor SEO";
export const PERSON_ROLE_EN = "Web developer & SEO consultant";

export const SITE_URL = "https://cristianposada.com";
export const GA_MEASUREMENT_ID = "G-BWM31XCLDJ";

/* --- Empresa --- */
export const COMPANY_NAME = "ProCode Systems";
export const COMPANY_URL = "https://procodedev.com";
export const COMPANY_TAGLINE_ES = "Sistemas digitales de crecimiento";
export const COMPANY_TAGLINE_EN = "Digital growth systems";

/* --- Contacto --- */
export const EMAIL = "info@cristianposada.com";
export const EMAIL_COMPANY = "info@procodedev.com";
export const PHONE_E164 = "+526142414255";
export const PHONE_DISPLAY = "+52 614 241 4255";
export const WHATSAPP_NUMBER = "526142414255";

export const CALENDLY_URL = "https://calendly.com/procodedev/revision-express";
export const CALENDLY_DURATION_MIN = 20;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* --- Ubicación y cobertura (SEO local) --- */
export const CITY = "Durango";
export const REGION = "Durango";
export const REGION_CODE = "MX-DUR";
export const COUNTRY = "MX";
export const GEO = { lat: 24.0277, lng: -104.6532 };
export const LOCATION_URL = "https://maps.app.goo.gl/surGt64Xet6Hgfr6A";

export const SERVICE_AREAS_ES = [
  "Durango, Dgo.",
  "Chihuahua, Chih.",
  "Torreón, Coah.",
  "Zacatecas, Zac.",
  "Monterrey, N.L.",
  "Ciudad de México",
  "Texas, EE. UU.",
  "California, EE. UU.",
  "Florida, EE. UU.",
];

export const SERVICE_AREAS_EN = [
  "Texas, USA",
  "California, USA",
  "Florida, USA",
  "Arizona, USA",
  "Illinois, USA",
  "Durango, Mexico",
  "Chihuahua, Mexico",
  "Monterrey, Mexico",
  "Mexico City, Mexico",
];

export const SCHEMA_AREA_SERVED = [
  { "@type": "Country", name: "Mexico" },
  { "@type": "Country", name: "United States" },
  { "@type": "State", name: "Durango" },
  { "@type": "State", name: "Chihuahua" },
  { "@type": "State", name: "Texas" },
  { "@type": "State", name: "California" },
  { "@type": "State", name: "Florida" },
];

/* --- Redes --- */
export type Social = {
  name: string;
  handle: string;
  href: string;
  icon: "youtube" | "instagram" | "tiktok" | "linkedin" | "github" | "kick" | "twitch";
};

export const YOUTUBE_URL = "https://www.youtube.com/@CristianPosadaDigital";

export const socials: Social[] = [
  { name: "YouTube", handle: "@CristianPosadaDigital", href: YOUTUBE_URL, icon: "youtube" },
  { name: "LinkedIn", handle: "Cristian Posada", href: "https://www.linkedin.com/in/cristian-posada-891401291/", icon: "linkedin" },
  { name: "GitHub", handle: "@CristianPosada17", href: "https://github.com/CristianPosada17", icon: "github" },
  { name: "Instagram", handle: "@cristian.pp", href: "https://www.instagram.com/cristian.pp/", icon: "instagram" },
  { name: "TikTok", handle: "@procode_systems", href: "https://www.tiktok.com/@procode_systems", icon: "tiktok" },
  { name: "Kick", handle: "cristianposada", href: "https://kick.com/cristianposada", icon: "kick" },
  { name: "Twitch", handle: "cristianposada17", href: "https://www.twitch.tv/cristianposada17", icon: "twitch" },
];

export const SAME_AS = [
  COMPANY_URL,
  YOUTUBE_URL,
  "https://www.linkedin.com/in/cristian-posada-891401291/",
  "https://github.com/CristianPosada17",
  "https://www.instagram.com/cristian.pp/",
  "https://www.tiktok.com/@procode_systems",
];

/* --- Stack técnico --- */
export const stack: string[] = [
  "Astro",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "SEO técnico",
  "Core Web Vitals",
  "Google Analytics 4",
  "Search Console",
  "Schema.org",
  "Google Business Profile",
  "Automatización",
];
