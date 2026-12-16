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
  /** Respuesta del propietario, escrita en /gestion. */
  reply?: string | null;
  /** true = ejemplo de diseño, no es una reseña real. */
  demo?: boolean;
}

export interface ReviewRow {
  rating: number;
  body: string;
  author_name: string;
  stay_month: string | null;
  created_at: string;
  reply: string | null;
}

const monthFmt = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' });
export function fromRow(r: ReviewRow): Review {
  const m = monthFmt.format(new Date(r.stay_month ?? r.created_at));
  return {
    name: r.author_name,
    date: m.charAt(0).toUpperCase() + m.slice(1),
    rating: Math.min(5, Math.max(1, r.rating)) as Review['rating'],
    text: r.body,
    reply: r.reply,
  };
}

/** Consulta pública: solo devuelve valoraciones publicadas (lo garantizan las reglas de Supabase). */
export const REVIEWS_QUERY = 'reviews?select=rating,body,author_name,stay_month,created_at,reply&published=eq.true&order=created_at.desc';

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
