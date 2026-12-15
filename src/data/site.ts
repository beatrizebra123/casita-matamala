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
  defaultLocale: 'es' as const,
  locales: ['es', 'en'] as const,
};

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/galeria', label: 'Galería' },
  { href: '/que-hacer', label: 'Qué hacer' },
  { href: '/contacto', label: 'Contacto' },
];

/** Ancla del motor de reservas dentro de la landing. */
export const BOOKING_ANCHOR = '/#reservar';

export const legalPages = [
  { slug: 'aviso-legal', title: 'Aviso legal' },
  { slug: 'privacidad', title: 'Política de privacidad' },
  { slug: 'cookies', title: 'Política de cookies' },
  { slug: 'terminos', title: 'Términos y condiciones de reserva' },
  { slug: 'cancelacion', title: 'Política de cancelación' },
] as const;
