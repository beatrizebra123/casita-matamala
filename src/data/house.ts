/**
 * Datos de la casa: los decide el propietario en /gestion (tabla `house_settings` de Supabase)
 * y se leen al construir la web (se reconstruye sola cada 10 minutos).
 * `null` = pendiente de confirmar por la propiedad. No inventar cifras.
 */
import { site } from './site';

export interface House {
  guests: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  pets: boolean | null;
  /** Euros por noche */
  priceNight: number | null;
  /** Euros por estancia */
  cleaning: number | null;
  minNights: number | null;
}

const empty: House = {
  guests: null, bedrooms: null, bathrooms: null, pets: null, priceNight: null, cleaning: null, minNights: null,
};

let cache: Promise<House> | undefined;
export function loadHouse() {
  cache ??= (async () => {
    try {
      const res = await fetch(`${site.supabaseUrl}/rest/v1/house_settings?select=*&id=eq.1`, {
        headers: { apikey: site.supabaseKey },
      });
      if (!res.ok) return empty;
      const [r] = (await res.json()) as {
        guests: number | null; bedrooms: number | null; bathrooms: number | null; pets: boolean | null;
        price_night_cents: number | null; cleaning_cents: number | null; min_nights: number | null;
      }[];
      if (!r) return empty;
      const eur = (c: number | null) => (c == null ? null : c / 100);
      return {
        guests: r.guests, bedrooms: r.bedrooms, bathrooms: r.bathrooms, pets: r.pets,
        priceNight: eur(r.price_night_cents), cleaning: eur(r.cleaning_cents), minNights: r.min_nights,
      };
    } catch {
      return empty;
    }
  })();
  return cache;
}

const num = (n: number | null) => (n == null ? null : String(n));

/** Características de la portada. Solo se marca "Sí" lo que se ve en las fotos o confirma la propiedad. */
export async function houseFacts(): Promise<{ key?: string; label: string; value: string | null }[]> {
  const h = await loadHouse();
  return [
    { key: 'guests', label: 'Huéspedes', value: num(h.guests) },
    { key: 'bedrooms', label: 'Dormitorios', value: num(h.bedrooms) },
    { key: 'bathrooms', label: 'Baños', value: num(h.bathrooms) },
    { label: 'Jardín privado', value: 'Sí' },
    { label: 'Porche', value: 'Sí' },
    { key: 'pets', label: 'Mascotas', value: h.pets == null ? null : h.pets ? 'Permitidas' : 'No' },
  ];
}
