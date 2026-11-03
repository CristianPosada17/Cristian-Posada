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

Alineada al **Manual de Identidad v1.0 (noviembre 2026)**. El kit completo (`CristianPosada_Brand_Kit/`, ~10 MB) no se versiona; el sitio usa copias de sus SVG en `public/brand/` (lienzo ajustado al arte, sin tocar el dibujo) y sus favicons en la raíz de `public/`. `public/og-image.jpg` se generó con el logotipo blanco + dorado y las tipografías del kit.

| Token | Claro (por defecto) | Oscuro (navy noche) |
| --- | --- | --- |
| `--bg` | `#f7f6f2` Hueso | `#0b1f3a` Navy Noche |
| `--surface` | `#ffffff` Blanco | `#102a4d` |
| `--text` | `#111111` Negro Tinta | `#f7f6f2` |
| `--muted` | `#6b6f76` Gris Pizarra | `#aeb7c4` |
| `--border` | `#dedbd3` Gris Niebla | niebla al 13 % |
| `--brand` | `#123b6d` Azul Profundo | `#2a5a94` Azul Medio |
| `--gold` | `#c8a96b` Dorado Suave | `#c8a96b` |

- **Proporción:** blanco/hueso 55 % · negro 20 % · azul 17 % · dorado 8 %.
- **Dorado:** es una firma (filetes, puntos, bordes). Nunca rellenos ni texto largo. Sobre fondo claro, el texto dorado usa `--gold-light` (`#86672c`) para cumplir AA.
- **Botones:** Azul Profundo, con hover en Azul Medio.
- **Titulares y etiquetas:** Montserrat (SemiBold; etiquetas en mayúsculas con tracking amplio).
- **Texto:** Inter.
- **Logotipo:** `src/components/Logo.astro` muestra la versión azul en el tema claro y la blanco + dorado en el oscuro. Tamaños mínimos: horizontal 160 px, principal 180 px.
- **Radio base:** `1.25rem`.

El tema claro es el predeterminado. El oscuro solo se aplica si el visitante lo elige (se guarda en `localStorage` bajo `cp-theme`).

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
