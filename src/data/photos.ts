/**
 * Catálogo de fotografías reales de la casa.
 * Las imágenes originales viven en src/assets/photos (sin metadatos EXIF/GPS).
 * Astro las convierte automáticamente a AVIF/WebP en varios tamaños.
 *
 * Fotos excluidas a propósito (no publicar): la de la fachada a la calle con la
 * puerta señalada y la captura de mapa, porque permiten localizar la casa.
 */
import type { ImageMetadata } from 'astro';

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
  src: ImageMetadata;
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

export const photos = {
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
} satisfies Record<string, Photo>;

export const allPhotos: Photo[] = Object.values(photos);
