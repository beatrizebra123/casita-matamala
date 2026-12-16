/**
 * Catálogo de fotografías reales de la casa.
 * Las imágenes originales viven en src/assets/photos (sin metadatos EXIF/GPS).
 * Astro las convierte automáticamente a AVIF/WebP en varios tamaños.
 *
 * Fotos excluidas a propósito (no publicar): la de la fachada a la calle con la
 * puerta señalada y la captura de mapa, porque permiten localizar la casa.
 */
import type { ImageMetadata } from 'astro';
import { inferRemoteSize } from 'astro:assets';
import { site } from './site';

import fachadaPiedra from '../assets/photos/fachada-piedra.jpg';
import fachadaCielo from '../assets/photos/fachada-cielo.jpg';
import fresnoPatio from '../assets/photos/fresno-patio.jpg';
import fresnoFachada from '../assets/photos/fresno-fachada.jpg';
import patioArbol from '../assets/photos/patio-arbol.jpg';
import porcheTerraza from '../assets/photos/porche-terraza.avif';
import dormitorioPrincipal from '../assets/photos/dormitorio-principal.avif';
import dormitorioDoble from '../assets/photos/dormitorio-doble.avif';
import jardin from '../assets/photos/jardin.avif';
import entornoSierra from '../assets/photos/entorno-sierra.avif';

export type Space = 'exterior' | 'salon' | 'cocina' | 'dormitorios' | 'bano' | 'jardin' | 'entorno';

export interface Photo {
  id: string;
  /** Foto incluida en la web, o URL de una foto subida desde /gestion (Supabase Storage). */
  src: ImageMetadata | string;
  width: number;
  height: number;
  alt: string;
  space: Space;
}

/** Orden en que aparecen los espacios en la galería. Los que no tienen fotos no se muestran. */
export const spaceLabels: Record<Space, string> = {
  exterior: 'Exterior',
  salon: 'Salón',
  cocina: 'Cocina',
  dormitorios: 'Dormitorios',
  bano: 'Baño',
  jardin: 'Jardín',
  entorno: 'Entorno',
};

const base = {
  fachadaPiedra: { id: 'fachada-piedra', src: fachadaPiedra, alt: 'Fachada de piedra con grandes ventanales de madera', space: 'exterior' },
  fachadaCielo: { id: 'fachada-cielo', src: fachadaCielo, alt: 'Muro de piedra y ventanales bajo un cielo azul intenso', space: 'exterior' },
  fresnoPatio: { id: 'fresno-patio', src: fresnoPatio, alt: 'Gran árbol frente a la casa de piedra', space: 'exterior' },
  fresnoFachada: { id: 'fresno-fachada', src: fresnoFachada, alt: 'Ramas del árbol enmarcando la fachada', space: 'exterior' },
  patioArbol: { id: 'patio-arbol', src: patioArbol, alt: 'Patio con césped, árbol y muro de piedra seca', space: 'exterior' },
  porcheTerraza: { id: 'porche-terraza', src: porcheTerraza, alt: 'Terraza bajo pérgola de cañizo con mesa y sillas', space: 'jardin' },
  jardin: { id: 'jardin', src: jardin, alt: 'Jardín de césped rodeado de pinos y muros de piedra', space: 'jardin' },
  dormitorioPrincipal: { id: 'dormitorio-principal', src: dormitorioPrincipal, alt: 'Dormitorio con cama doble y ventanal al jardín', space: 'dormitorios' },
  dormitorioDoble: { id: 'dormitorio-doble', src: dormitorioDoble, alt: 'Dormitorio con dos camas y vistas al jardín', space: 'dormitorios' },
  entornoSierra: { id: 'entorno-sierra', src: entornoSierra, alt: 'Vista desde la sierra con un parapente sobre la llanura', space: 'entorno' },
} satisfies Record<string, Omit<Photo, 'width' | 'height'> & { src: ImageMetadata }>;

const withSize = <T extends { src: ImageMetadata }>(p: T) => ({ ...p, width: p.src.width, height: p.src.height });
export const photos = Object.fromEntries(Object.entries(base).map(([k, p]) => [k, withSize(p)])) as {
  [K in keyof typeof base]: Photo;
};
export const allPhotos: Photo[] = Object.values(photos);
const byId = new Map(allPhotos.map((p) => [p.id, p]));

/**
 * Fotos de la web según /gestion (tabla `photos` de Supabase), leídas al construir la web.
 * - 'repo/<id>' = foto original incluida en la web; otra ruta = foto subida al bucket "fotos".
 * - Si Supabase no responde, se usan las fotos originales (la web nunca se queda sin fotos).
 * La web se reconstruye sola cada poco (GitHub Actions) para recoger los cambios.
 */
let cache: Promise<{ all: Photo[]; hero: Photo }> | undefined;
export function loadPhotos() {
  cache ??= (async () => {
    const fallback = { all: allPhotos, hero: photos.porcheTerraza };
    try {
      const res = await fetch(
        `${site.supabaseUrl}/rest/v1/photos?select=id,storage_path,space,alt,is_hero,width,height&visible=eq.true&order=sort,id`,
        { headers: { apikey: site.supabaseKey } },
      );
      if (!res.ok) return fallback;
      const rows = (await res.json()) as {
        id: number; storage_path: string; space: Space; alt: string; is_hero: boolean; width: number | null; height: number | null;
      }[];
      const list: { p: Photo; hero: boolean }[] = [];
      for (const r of rows) {
        if (!(r.space in spaceLabels)) continue;
        if (r.storage_path.startsWith('repo/')) {
          const local = byId.get(r.storage_path.slice(5));
          if (local) list.push({ p: { ...local, alt: r.alt, space: r.space }, hero: r.is_hero });
          continue;
        }
        const src = `${site.supabaseUrl}/storage/v1/object/public/fotos/${r.storage_path.split('/').map(encodeURIComponent).join('/')}`;
        let { width, height } = r;
        if (!width || !height) ({ width, height } = await inferRemoteSize(src));
        list.push({ p: { id: `db-${r.id}`, src, width, height, alt: r.alt, space: r.space }, hero: r.is_hero });
      }
      if (!list.length) return fallback;
      return { all: list.map((x) => x.p), hero: (list.find((x) => x.hero) ?? list[0]).p };
    } catch {
      return fallback;
    }
  })();
  return cache;
}
