// @ts-check
import { defineConfig } from 'astro/config';

// Configuración base de Astro para Casita Matamala.
// - Salida estática (compatible con Cloudflare Pages sin adaptador).
// - i18n preparado: español por defecto (sin prefijo) e inglés en /en/ cuando exista contenido.
// - `site` se definirá cuando tengamos el dominio definitivo (necesario para sitemap y canonical).
export default defineConfig({
  output: 'static',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  devToolbar: { enabled: false },
});
