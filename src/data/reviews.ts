/**
 * Valoraciones publicadas de huéspedes.
 * No se inventan reseñas: las reales llegarán del motor de reservas o de la
 * base de datos, ya moderadas.
 *
 * `demoReviews` es SOLO un ejemplo de diseño, marcado como "Ejemplo" en la web
 * y visible únicamente con el servidor local (`npm run dev`); nunca sale en la
 * versión publicada. Borrar antes de lanzar.
 */
export interface Review {
  name: string;
  /** Mes y año de la estancia, p. ej. "Julio 2027". */
  date: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** true = ejemplo de diseño, no es una reseña real. */
  demo?: boolean;
}

export const reviews: Review[] = [];

export const demoReviews: Review[] = [
  {
    name: 'Nombre del huésped',
    date: 'Mes y año',
    rating: 5,
    text: 'Aquí irá el texto que escriba el huésped sobre su estancia. Este es un ejemplo para ver el diseño.',
    demo: true,
  },
];
