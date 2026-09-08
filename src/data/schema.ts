import type { Locale } from "../i18n/config";
import { SITE_URL, COMPANY_URL, COMPANY_NAME, PERSON_NAME, SCHEMA_AREA_SERVED } from "./site";
import { useContent } from "../i18n";
import { cases } from "./cases";
import type { BlogPost } from "./blog";

export function faqSchema(locale: Locale) {
  const t = useContent(locale);
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq-${locale}`,
    mainEntity: t.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function servicesSchema(locale: Locale) {
  const t = useContent(locale);
  return t.services.items.map((s) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/#service-${s.slug}`,
    name: s.title,
    serviceType: s.title,
    description: s.description,
    provider: { "@id": `${SITE_URL}/#service` },
    areaServed: SCHEMA_AREA_SERVED,
    availableLanguage: ["es", "en"],
  }));
}

export function breadcrumbSchema(
  items: { name: string; url: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.url === "/" ? "" : item.url}`,
    })),
  };
}

export function portfolioSchema(locale: Locale) {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#portfolio-${locale}`,
    itemListElement: cases.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: c.client,
        url: c.url,
        description: c.headline[locale],
        creator: { "@id": `${SITE_URL}/#cristian-posada` },
      },
    })),
  };
}

export function reviewsSchema(locale: Locale) {
  const withQuote = cases.filter((c) => c.testimonial);
  return withQuote.map((c) => ({
    "@type": "Review",
    itemReviewed: { "@id": `${SITE_URL}/#service` },
    author: { "@type": "Organization", name: c.testimonial!.author },
    reviewBody: c.testimonial!.quote[locale],
  }));
}

export function articleSchema(post: BlogPost, locale: Locale, url: string) {
  return {
    "@type": "BlogPosting",
    "@id": `${SITE_URL}${url}#article`,
    headline: post.title[locale],
    description: post.metaDescription[locale],
    inLanguage: locale === "es" ? "es-MX" : "en-US",
    datePublished: post.date,
    dateModified: post.date,
    author: { "@id": `${SITE_URL}/#cristian-posada` },
    publisher: { "@id": `${SITE_URL}/#service` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${url}` },
    image: `${SITE_URL}/og-image.jpg`,
    articleSection: post.category[locale],
    keywords: post.keywords[locale],
  };
}

export function organizationLink() {
  return {
    "@type": "Organization",
    "@id": `${COMPANY_URL}/#organization`,
    name: COMPANY_NAME,
    url: COMPANY_URL,
    founder: { "@id": `${SITE_URL}/#cristian-posada` },
    employee: { "@id": `${SITE_URL}/#cristian-posada` },
    areaServed: SCHEMA_AREA_SERVED,
  };
}

export function profilePageSchema(_locale: Locale, url: string) {
  return {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}${url}#profile`,
    mainEntity: { "@id": `${SITE_URL}/#cristian-posada` },
    name: PERSON_NAME,
  };
}
