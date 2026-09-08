import type { APIRoute } from "astro";
import { ROUTES, SITE_URL, type RouteKey } from "../i18n/config";
import { blogPosts } from "../data/blog";

const abs = (p: string) => `${SITE_URL}${p === "/" ? "/" : p}`;

type Entry = {
  es: string;
  en: string;
  priority: string;
  changefreq: string;
  lastmod: string;
};

const today = new Date().toISOString().split("T")[0];

const priorities: Record<RouteKey, string> = {
  home: "1.0",
  services: "0.9",
  about: "0.8",
  contact: "0.8",
  blog: "0.7",
};

const entries: Entry[] = (Object.keys(ROUTES) as RouteKey[]).map((key) => ({
  es: ROUTES[key].es,
  en: ROUTES[key].en,
  priority: priorities[key],
  changefreq: key === "blog" ? "weekly" : "monthly",
  lastmod: today,
}));

for (const post of blogPosts) {
  entries.push({
    es: `${ROUTES.blog.es}/${post.slug.es}`,
    en: `${ROUTES.blog.en}/${post.slug.en}`,
    priority: "0.6",
    changefreq: "monthly",
    lastmod: post.date,
  });
}

function urlBlock(loc: string, e: Entry) {
  return `  <url>
    <loc>${abs(loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${abs(e.es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(e.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(e.es)}"/>
  </url>`;
}

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.flatMap((e) => [urlBlock(e.es, e), urlBlock(e.en, e)]).join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
