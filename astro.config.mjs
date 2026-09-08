// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://cristianposada.com',
  trailingSlash: 'never',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  // URLs antiguas -> nuevas (evita 404 en Search Console)
  redirects: {
    '/blog/como-convierto-ideas-en-sistemas': '/blog/como-convierto-ideas-en-sistemas-digitales',
    '/blog/lo-que-estoy-construyendo-con-procode': '/blog',
    '/blog/tecnologia-negocio-y-marca-personal': '/blog',
  },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
