# Checklist de lanzamiento y SEO — cristianposada.com

Lo que ya quedó hecho en el código y lo que falta hacer fuera de él.

---

## 1. Ya está implementado (no requiere acción)

- [x] Google Analytics 4 (`G-BWM31XCLDJ`) cargando en todas las páginas
- [x] Eventos GA4: `schedule_click`, `contact_whatsapp`, `contact_email`, `contact_form_submit`, `outbound_procode`
- [x] `canonical` correcto en cada URL
- [x] `hreflang` es / en / x-default en todas las rutas, incluidos los artículos
- [x] JSON-LD válido: Person, ProfessionalService, WebSite, Organization, Service ×4, FAQPage, BreadcrumbList, ItemList, Review ×3, BlogPosting, ProfilePage, ContactPage
- [x] Señales de SEO local: `geo.region MX-DUR`, `geo.position`, `areaServed` (MX + Texas, California, Florida), horario de atención
- [x] `sitemap.xml` con alternancias por idioma y prioridades
- [x] `robots.txt` apuntando al sitemap y bloqueando parámetros de rastreo
- [x] Redirecciones de las tres URLs viejas del blog (evita 404 en Search Console)
- [x] Open Graph + Twitter Card en todas las páginas
- [x] `site.webmanifest` y theme-color actualizados al navy de marca

---

## 2. Hacer en Google Search Console (esta semana)

1. **Enviar el sitemap.** Search Console → Sitemaps → `https://cristianposada.com/sitemap.xml`
2. **Solicitar indexación manual** de las seis páginas principales:
   - `/`, `/servicios`, `/sobre-mi`, `/contacto`, `/blog`, `/en`
3. **Revisar Cobertura a los 7 días.** Si aparecen las URLs viejas del blog como error, marcar como corregido (ya hay redirección).
4. **Comprobar la segmentación internacional.** Con hreflang implementado no hace falta tocar nada, pero verifica que no haya errores en el informe de "Segmentación internacional".

## 3. Hacer en Google Analytics 4

1. **Marcar como conversiones** (Admin → Eventos → Marcar como evento clave):
   - `schedule_click` — la más importante
   - `contact_whatsapp`
   - `contact_form_submit`
2. **Enlazar GA4 con Search Console** (Admin → Vínculos de productos → Search Console). Sin esto no verás qué búsquedas traen tráfico dentro de GA4.
3. **Excluir tu propio tráfico** (Admin → Flujos de datos → Configurar etiqueta → Definir tráfico interno) con tu IP.

## 4. Perfil de Empresa en Google (la palanca más grande para SEO local)

Esto es lo que más va a mover el resultado en Durango y no depende del sitio web.

- [ ] Crear o reclamar el perfil como **prestador de servicios** (sin dirección pública si trabajas desde casa, con área de servicio)
- [ ] Categoría principal: **Diseñador de páginas web** o **Servicio de marketing en internet** — solo una, la más exacta
- [ ] Categorías secundarias: consultor de SEO, servicio de marketing digital
- [ ] Área de servicio: Durango y las ciudades que quieras atacar
- [ ] Servicios listados uno por uno con descripción (desarrollo web, SEO técnico, SEO local, automatización)
- [ ] Enlace del sitio: `https://cristianposada.com`
- [ ] Fotos reales: tú trabajando, capturas de proyectos entregados, logo
- [ ] **Reseñas:** pide una a Constructora Izcalli, Fernanda Silva y Trejo Landscaping. Tres reseñas reales al inicio valen más que cualquier otra cosa que hagas este mes.
- [ ] Responde todas las reseñas, incluidas las negativas

## 5. Consistencia NAP (nombre, dirección, teléfono)

El nombre, el teléfono y la ciudad deben ser **idénticos** en todos lados:

```
Cristian Posada — ProCode Systems
Durango, Dgo., México
+52 618 806 2226
info@cristianposada.com
```

- [ ] Perfil de Empresa en Google
- [ ] LinkedIn
- [ ] Facebook / Instagram
- [ ] procodedev.com
- [ ] Directorios locales de Durango

## 6. Enlaces entre tus dos sitios

- [x] cristianposada.com → procodedev.com (hero, sección de empresa, footer, casos)
- [ ] **Pendiente en el otro repo:** en procodedev.com, en la sección "El dueño de la agencia es quien hace el trabajo", enlazar a `https://cristianposada.com/sobre-mi`. El enlace recíproco entre los dos dominios refuerza la señal de entidad para Google y es lo que conecta tu marca personal con la empresa.
- [ ] Añadir `https://cristianposada.com` al `sameAs` del JSON-LD de procodedev.com

## 7. Contenido a publicar (por orden de impacto)

Los cuatro artículos actuales ya cubren las búsquedas más comerciales. Los siguientes que más valen:

1. **"Diseño de páginas web en Durango"** — página de ciudad, no artículo. Es la keyword local con más intención de compra.
2. **"Cómo elegir un desarrollador web"** — captura a quien está comparando proveedores.
3. **"Qué es el SEO técnico y por qué tu agencia no lo hace"** — refuerza la autoridad y diferencia de la competencia local.
4. **Caso de estudio ampliado de Trejo Landscaping** — es el que tiene los números más fuertes (20 → 1,100 visitas, 10% conversión).

## 8. Después del despliegue (verificar en vivo)

- [ ] Abrir `https://cristianposada.com/sitemap.xml` y confirmar que carga como XML
- [ ] Pasar la home por [PageSpeed Insights](https://pagespeed.web.dev/) en móvil
- [ ] Validar el JSON-LD en la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results)
- [ ] Comprobar el conmutador de idioma ES ↔ EN en las seis rutas
- [ ] Probar el formulario de contacto (debe abrir WhatsApp con el mensaje ya escrito)
- [ ] Confirmar en GA4 → Tiempo real que la visita se registra

---

## Nota sobre métricas

Todas las cifras publicadas en los casos de estudio vienen de datos que proporcionaste. No se inventó ninguna. Si en algún momento cambian los números de Trejo Landscaping o Fernanda Silva, actualiza `src/data/cases.ts` — es la única fuente.
