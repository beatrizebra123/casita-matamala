/**
 * Datos generales de la web.
 * IMPORTANTE: aquí solo va información PÚBLICA. La dirección exacta, coordenadas
 * e instrucciones de acceso nunca se guardan en el repositorio.
 * Los campos `null` están pendientes de que los facilite la propiedad.
 */
export const site = {
  name: 'Casita Matamala',
  shortName: 'Matamala',
  location: 'Matamala', // Ubicación general permitida. Nada más preciso.
  email: 'casamatazuela@gmail.com',
  /** Teléfono en formato internacional sin espacios (WhatsApp y llamadas). */
  phone: '+34670641932' as string | null,
  /** Nombre del asistente de IA (decisión de Bea). */
  assistantName: 'IAlf',
  /** Muestra el botón flotante del asistente (ahora solo simulación visual). */
  chatbotEnabled: true,
  /**
   * Dirección del formulario de Brevo para la suscripción a ofertas (pública por diseño,
   * no es una clave). Vacía = modo demo. Se obtiene en Brevo → Contactos → Formularios.
   */
  newsletterAction: '' as string,
  /**
   * Supabase (proyecto "casa matamala", organización gratuita "Matazuela").
   * La clave publicable es pública por diseño: lo que se puede leer lo deciden
   * las reglas de acceso (RLS) de la base de datos. La clave secreta NUNCA va aquí.
   */
  supabaseUrl: 'https://mxslamcadltmucfeaprm.supabase.co',
  supabaseKey: 'sb_publishable_BKjlMdUGVqOBuRVoFFF9tg_ej_89zgQ',
  defaultLocale: 'es' as const,
  locales: ['es', 'en'] as const,
};

export const nav = [
  { href: url('/'), label: 'Inicio' },
  { href: url('/galeria'), label: 'Galería' },
  { href: url('/que-hacer'), label: 'Qué hacer' },
  { href: url('/contacto'), label: 'Contacto' },
];

/** Ancla del motor de reservas dentro de la landing. */
export const BOOKING_ANCHOR = url('/#reservar');

export const legalPages = [
  { slug: 'aviso-legal', title: 'Aviso legal' },
  { slug: 'privacidad', title: 'Política de privacidad' },
  { slug: 'cookies', title: 'Política de cookies' },
  { slug: 'terminos', title: 'Términos y condiciones de reserva' },
  { slug: 'cancelacion', title: 'Política de cancelación' },
] as const;

/**
 * Ruta interna respetando la base de la web (en GitHub Pages vive en /casita-matamala/;
 * con dominio propio la base vuelve a ser /). Usar siempre para enlaces internos.
 */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}` || '/';
}
