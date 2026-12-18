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
import salonChimenea from '../assets/photos/salon-chimenea.jpg';
import salonComedor from '../assets/photos/salon-comedor.jpg';
import salonOtono from '../assets/photos/salon-otono.jpg';
import dormitorioCuadroFlores from '../assets/photos/dormitorio-cuadro-flores.jpg';
import dormitorioDosCamas from '../assets/photos/dormitorio-dos-camas.jpg';
import casaJardin from '../assets/photos/casa-jardin.jpg';
import vistaPorche from '../assets/photos/vista-porche.jpg';
import porcheSierra from '../assets/photos/porche-sierra.jpg';
import jardinNevado from '../assets/photos/jardin-nevado.jpg';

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
  salonChimenea: { id: 'salon-chimenea', src: salonChimenea, alt: 'Salón con chimenea y ventanales al jardín', space: 'salon' },
  salonComedor: { id: 'salon-comedor', src: salonComedor, alt: 'Salón y comedor abiertos al porche y al jardín', space: 'salon' },
  salonOtono: { id: 'salon-otono', src: salonOtono, alt: 'Salón con luz de otoño y chimenea', space: 'salon' },
  dormitorioCuadroFlores: { id: 'dormitorio-cuadro-flores', src: dormitorioCuadroFlores, alt: 'Dormitorio con cama doble, cuadro de flores y salida al jardín', space: 'dormitorios' },
  dormitorioDosCamas: { id: 'dormitorio-dos-camas', src: dormitorioDosCamas, alt: 'Dormitorio con dos camas y ventanal al jardín', space: 'dormitorios' },
  casaJardin: { id: 'casa-jardin', src: casaJardin, alt: 'La casa vista desde el jardín, con la pérgola y los ventanales', space: 'exterior' },
  vistaPorche: { id: 'vista-porche', src: vistaPorche, alt: 'El porche y el jardín vistos desde el comedor', space: 'jardin' },
  porcheSierra: { id: 'porche-sierra', src: porcheSierra, alt: 'Porche bajo la pérgola con la sierra al fondo', space: 'jardin' },
  jardinNevado: { id: 'jardin-nevado', src: jardinNevado, alt: 'El jardín nevado en invierno', space: 'jardin' },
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
let cache: Promise<{ all: Photo[]; hero: Photo; bg: Photo }> | undefined;
export function loadPhotos() {
  cache ??= (async () => {
    const fallback = { all: allPhotos, hero: photos.porcheTerraza, bg: photos.fresnoFachada };
    try {
      const res = await fetch(
        `${site.supabaseUrl}/rest/v1/photos?select=id,storage_path,space,alt,is_hero,is_background,width,height&visible=eq.true&order=sort,id`,
        { headers: { apikey: site.supabaseKey } },
      );
      if (!res.ok) return fallback;
      const rows = (await res.json()) as {
        id: number; storage_path: string; space: Space; alt: string; is_hero: boolean; is_background: boolean; width: number | null; height: number | null;
      }[];
      const list: { p: Photo; hero: boolean; bg: boolean }[] = [];
      for (const r of rows) {
        if (!(r.space in spaceLabels)) continue;
        if (r.storage_path.startsWith('repo/')) {
          const local = byId.get(r.storage_path.slice(5));
          if (local) list.push({ p: { ...local, alt: r.alt, space: r.space }, hero: r.is_hero, bg: r.is_background });
          continue;
        }
        const src = `${site.supabaseUrl}/storage/v1/object/public/fotos/${r.storage_path.split('/').map(encodeURIComponent).join('/')}`;
        let { width, height } = r;
        if (!width || !height) ({ width, height } = await inferRemoteSize(src));
        list.push({ p: { id: `db-${r.id}`, src, width, height, alt: r.alt, space: r.space }, hero: r.is_hero, bg: r.is_background });
      }
      if (!list.length) return fallback;
      return {
        all: list.map((x) => x.p),
        hero: (list.find((x) => x.hero) ?? list[0]).p,
        bg: list.find((x) => x.bg)?.p ?? fallback.bg,
      };
    } catch {
      return fallback;
    }
  })();
  return cache;
}
