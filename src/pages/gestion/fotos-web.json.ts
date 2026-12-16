/**
 * Miniaturas de las fotos originales incluidas en la web, para verlas en /gestion
 * (en la base de datos aparecen como 'repo/<id>'). Solo fotos ya públicas en la web.
 */
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { allPhotos } from '../../data/photos';

export const GET: APIRoute = async () => {
  const out: Record<string, string> = {};
  for (const p of allPhotos) {
    if (typeof p.src === 'string') continue;
    const img = await getImage({ src: p.src, width: 600, format: 'webp', quality: 75 });
    out[p.id] = img.src;
  }
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
};
