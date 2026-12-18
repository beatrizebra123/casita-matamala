/**
 * Versiones optimizadas de las fotos originales de la web (las mismas que ya usa <Photo>).
 * Las usa src/scripts/live.ts para mostrar al momento los cambios hechos en /gestion
 * (portada, fondo, galería) sin esperar a que la web se reconstruya.
 */
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { allPhotos } from '../data/photos';

export const GET: APIRoute = async () => {
  const out: Record<string, { w: number; h: number; s: string; f: string }> = {};
  for (const p of allPhotos) {
    if (typeof p.src === 'string') continue;
    const widths = [480, 768, 1080, 1440, 1920, 2560].filter((x) => x <= p.width);
    if (!widths.includes(p.width) && p.width < 2560) widths.push(p.width);
    const set = await Promise.all(
      widths.map(async (w) => `${(await getImage({ src: p.src as ImageMetadata, width: w, format: 'webp', quality: 78 })).src} ${w}w`),
    );
    const fw = Math.min(2400, p.width);
    const full = await getImage({ src: p.src, width: fw, format: 'webp', quality: 85 });
    out[p.id] = { w: p.width, h: p.height, s: set.join(', '), f: full.src };
  }
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
};
