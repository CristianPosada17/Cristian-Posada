export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

export const LOCALE_META: Record<Locale, { label: string; htmlLang: string; ogLocale: string; hreflang: string }> = {
  es: { label: "ES", htmlLang: "es-MX", ogLocale: "es_MX", hreflang: "es" },
  en: { label: "EN", htmlLang: "en-US", ogLocale: "en_US", hreflang: "en" },
};

/** Clave de página -> ruta por idioma. Fuente única para nav, hreflang y sitemap. */
export const ROUTES = {
  home: { es: "/", en: "/en" },
  services: { es: "/servicios", en: "/en/services" },
  about: { es: "/sobre-mi", en: "/en/about" },
  contact: { es: "/contacto", en: "/en/contact" },
  blog: { es: "/blog", en: "/en/blog" },
} as const;

export type RouteKey = keyof typeof ROUTES;

export const SITE_URL = "https://cristianposada.com";

/** Devuelve el locale a partir de la URL (`/en/...` => en). */
export function getLocaleFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

export function path(key: RouteKey, locale: Locale): string {
  return ROUTES[key][locale];
}

export function absolute(pathname: string): string {
  return `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
}

/**
 * Ruta equivalente en el otro idioma. Soporta rutas de blog dinámicas.
 */
export function alternatePath(pathname: string, target: Locale): string {
  const clean = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const current = getLocaleFromPath(clean);
  if (current === target) return clean;

  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (ROUTES[key][current] === clean) return ROUTES[key][target];
  }

  // Rutas dinámicas de blog: /blog/slug <-> /en/blog/slug
  if (target === "en" && clean.startsWith("/blog/")) return `/en${clean}`;
  if (target === "es" && clean.startsWith("/en/blog/")) return clean.replace("/en", "");

  return ROUTES.home[target];
}

/** Todas las alternativas hreflang para una ruta dada. */
export function hreflangs(pathname: string): { hreflang: string; href: string }[] {
  return [
    { hreflang: "es", href: absolute(alternatePath(pathname, "es")) },
    { hreflang: "en", href: absolute(alternatePath(pathname, "en")) },
    { hreflang: "x-default", href: absolute(alternatePath(pathname, "es")) },
  ];
}
