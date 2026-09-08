# Cristian Posada — Sitio de marca personal

Sitio bilingüe (ES/EN) de **Cristian Posada**: desarrollador web y consultor SEO, fundador de **ProCode Systems**.

Funciona como la cara personal del ecosistema: aquí se proyecta autoridad y confianza, y desde aquí se enlaza a [procodedev.com](https://procodedev.com), que es la operación de la empresa.

---

## Stack

- [Astro 6](https://astro.build/) — salida estática, cero JS innecesario
- [Tailwind CSS 4](https://tailwindcss.com/) vía `@tailwindcss/vite`
- TypeScript
- Sin dependencias de terceros en el cliente

## Comandos

```bash
npm install
npm run dev       # servidor local
npm run build     # build de producción -> dist/
npm run preview   # previsualizar el build
npx astro check   # comprobación de tipos
```

---

## Identidad visual

El sistema de diseño replica el de ProCode Systems y añade el dorado como firma personal.

| Token | Oscuro (por defecto) | Claro |
| --- | --- | --- |
| `--bg` | `#060b18` | `#f6f8fc` |
| `--surface` | `#0d1730` | `#ffffff` |
| `--brand` | `#2563eb` | `#1d4ed8` |
| `--accent` | `#38bdf8` | `#0369a1` |
| `--gold` | `#d6a84f` | `#a97c25` |

- **Títulos:** Space Grotesk
- **Texto:** Inter
- **Kickers y datos:** JetBrains Mono
- **Radio base:** `1.25rem`

El tema oscuro es el predeterminado. El claro solo se aplica si el visitante lo elige (se guarda en `localStorage` bajo `cp-theme`).

Todo el CSS propio vive en `src/styles/global.css` dentro de `@layer base` y `@layer components`, para que las utilidades de Tailwind siempre puedan sobrescribirlo.

---

## Arquitectura

```txt
src/
├── i18n/
│   ├── config.ts        # locales, mapa de rutas, hreflang, helpers de URL
│   ├── types.ts         # forma del contenido (contrato ES = EN)
│   ├── es.ts / en.ts    # todo el copy del sitio
│   └── index.ts         # useContent(locale)
│
├── data/
│   ├── site.ts          # contacto, redes, cobertura, GA4, ProCode
│   ├── cases.ts         # casos de estudio reales + testimonios
│   ├── blog.ts          # artículos bilingües con slugs por idioma
│   └── schema.ts        # constructores de JSON-LD
│
├── components/
│   ├── pages/           # composición de cada página
│   └── *.astro          # secciones y piezas reutilizables
│
├── layouts/Layout.astro # SEO, JSON-LD, GA4, scripts globales
└── pages/               # rutas ES en la raíz, EN bajo /en/
```

### Rutas

| Español | Inglés |
| --- | --- |
| `/` | `/en` |
| `/servicios` | `/en/services` |
| `/sobre-mi` | `/en/about` |
| `/contacto` | `/en/contact` |
| `/blog` | `/en/blog` |
| `/blog/[slug]` | `/en/blog/[slug]` |

Los slugs del blog están traducidos. El emparejamiento hreflang de cada artículo se pasa explícitamente al layout con `alternateOverride`.

---

## SEO

- Meta title, description y keywords por página y por idioma
- `canonical` + `hreflang` (`es`, `en`, `x-default`) en todas las rutas
- Open Graph y Twitter Card completos
- JSON-LD: `Person`, `ProfessionalService`, `WebSite`, `Organization`, `Service`, `FAQPage`, `BreadcrumbList`, `ItemList`, `Review`, `BlogPosting`, `ProfilePage`, `ContactPage`
- Señales locales: `geo.region`, `geo.position`, `areaServed`, `openingHoursSpecification`
- `sitemap.xml` generado en `src/pages/sitemap.xml.ts` con alternancias por idioma
- `robots.txt` apuntando al sitemap
- Redirecciones de las URLs antiguas del blog en `astro.config.mjs`

## Medición

Google Analytics 4 (`G-BWM31XCLDJ`) se carga desde el layout. Eventos personalizados enviados automáticamente:

| Evento | Se dispara al… |
| --- | --- |
| `schedule_click` | pulsar cualquier enlace a Calendly |
| `contact_whatsapp` | pulsar cualquier enlace de WhatsApp |
| `contact_email` | pulsar cualquier `mailto:` |
| `contact_form_submit` | enviar el formulario de contacto |
| `outbound_procode` | salir hacia procodedev.com |

Search Console ya está verificado para el dominio.

---

## Añadir contenido

**Un artículo nuevo:** añade una entrada a `blogPosts` en `src/data/blog.ts` con sus versiones `es` y `en`. Las rutas, el sitemap y el JSON-LD se generan solos.

**Un caso de estudio:** añade una entrada a `cases` en `src/data/cases.ts`. Solo métricas verificadas.

**Cambiar copy:** todo el texto está en `src/i18n/es.ts` y `src/i18n/en.ts`. Los dos archivos comparten el tipo `SiteContent`, así que `astro check` avisa si a uno le falta algo.

---

## Contacto

Cristian Posada — Durango, México
[cristianposada.com](https://cristianposada.com) · info@cristianposada.com · +52 614 241 4255
[ProCode Systems](https://procodedev.com)
