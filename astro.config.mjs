// @ts-check
import { defineConfig } from 'astro/config';

// Configuración base de Astro para Casita Matamala.
// - Salida estática (compatible con Cloudflare Pages sin adaptador).
// - i18n preparado: español por defecto (sin prefijo) e inglés en /en/ cuando exista contenido.
// - `site` se definirá cuando tengamos el dominio definitivo (necesario para sitemap y canonical).
// - SITE_URL y BASE_PATH los pone el despliegue de GitHub Pages (vista previa en
//   https://beatrizebra123.github.io/casita-matamala/). En local y con dominio propio, base '/'.
/** Variables del entorno de build (sin depender de los tipos de Node). */
const env = /** @type {Record<string, string | undefined>} */ (/** @type {any} */ (globalThis).process?.env ?? {});

export default defineConfig({
  output: 'static',
  site: env.SITE_URL,
  base: env.BASE_PATH ?? '/',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  devToolbar: { enabled: false },
  // CSS dentro de cada página: GitHub Pages guarda el HTML en caché 10 min y, tras
  // cada publicación, los .css con nombre antiguo desaparecen y la web salía sin estilos.
  build: { inlineStylesheets: 'always' },
  // Fotos subidas desde /gestion (Supabase Storage): Astro las optimiza al construir.
  image: { domains: ['mxslamcadltmucfeaprm.supabase.co'] },
});
