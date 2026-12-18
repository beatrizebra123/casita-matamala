/**
 * Cambios de /gestion al momento.
 * La web se construye con los datos de Supabase, pero se reconstruye cada cierto tiempo.
 * Al abrir cada página se leen los datos actuales (foto de portada, fondo, galería,
 * datos de la casa y precios) y, si algo ha cambiado desde la última construcción,
 * se actualiza en el navegador. Si Supabase no responde, se queda lo construido.
 */
import { site, url } from '../data/site';

interface Row {
  id: number; storage_path: string; space: string; alt: string; is_hero: boolean; is_background: boolean;
}
interface Pic { key: string; alt: string; space: string; srcset?: string; src: string; full: string }

const SPACES = ['exterior', 'salon', 'cocina', 'dormitorios', 'bano', 'jardin', 'entorno'];
const headers = { apikey: site.supabaseKey };
const get = (path: string) =>
  fetch(`${site.supabaseUrl}/rest/v1/${path}`, { headers, cache: 'no-store' }).then((r) => (r.ok ? r.json() : null));

function img(p: Pic, sizes: string, cls = '') {
  const i = document.createElement('img');
  i.className = `cover ${cls}`.trim();
  i.alt = p.alt;
  i.decoding = 'async';
  if (p.srcset) {
    i.srcset = p.srcset;
    i.sizes = sizes;
  }
  i.src = p.src;
  return i;
}

/** Copia el atributo de estilos con ámbito de Astro del contenedor a los elementos nuevos. */
function scope(from: HTMLElement, root: Element) {
  const attrs = [...from.attributes].filter((a) => a.name.startsWith('data-astro-cid'));
  if (!attrs.length) return;
  for (const el of [root, ...root.querySelectorAll('*')]) for (const a of attrs) el.setAttribute(a.name, '');
}
function put(box: HTMLElement, kids: Element[]) {
  kids.forEach((k) => scope(box, k));
  box.replaceChildren(...kids);
}

async function photosLive() {
  const marks = document.querySelectorAll<HTMLElement>('[data-live-bg],[data-live-hero],[data-live-strip],[data-live-gallery]');
  if (!marks.length) return;
  const rows = (await get(
    'photos?select=id,storage_path,space,alt,is_hero,is_background&visible=eq.true&order=sort,id',
  )) as Row[] | null;
  if (!rows?.length) return;
  let local: Record<string, { s: string; f: string }> | null = null;
  const pics: (Pic & { hero: boolean; bg: boolean })[] = [];
  for (const r of rows) {
    if (!SPACES.includes(r.space)) continue;
    if (r.storage_path.startsWith('repo/')) {
      local ??= await fetch(url('/fotos.json')).then((x) => (x.ok ? x.json() : {}));
      const l = local![r.storage_path.slice(5)];
      if (!l) continue;
      const src = l.s.split(', ').at(-1)!.split(' ')[0];
      pics.push({ key: r.storage_path.slice(5), alt: r.alt, space: r.space, srcset: l.s, src, full: l.f, hero: r.is_hero, bg: r.is_background });
    } else {
      const src = `${site.supabaseUrl}/storage/v1/object/public/fotos/${r.storage_path.split('/').map(encodeURIComponent).join('/')}`;
      pics.push({ key: `db-${r.id}`, alt: r.alt, space: r.space, src, full: src, hero: r.is_hero, bg: r.is_background });
    }
  }
  if (!pics.length) return;
  const hero = pics.find((p) => p.hero) ?? pics[0];
  const bg = pics.find((p) => p.bg);

  const bgEl = document.querySelector<HTMLElement>('[data-live-bg]');
  if (bgEl && bg && bgEl.dataset.liveBg !== bg.key) {
    put(bgEl, [img(bg, '100vw')]);
    bgEl.dataset.liveBg = bg.key;
  }
  const heroEl = document.querySelector<HTMLElement>('[data-live-hero]');
  if (heroEl && heroEl.dataset.liveHero !== hero.key) {
    put(heroEl, [img(hero, '(max-width: 800px) 100vw, 70vw')]);
    heroEl.dataset.liveHero = hero.key;
  }
  const strip = document.querySelector<HTMLElement>('[data-live-strip]');
  const rest = pics.filter((p) => p !== hero);
  const stripSig = rest.map((p) => p.key).join(',');
  if (strip && strip.dataset.liveStrip !== stripSig) {
    put(strip, rest.map((p) => img(p, '(max-width: 800px) 60vw, 20vw', 'strip__img')));
    strip.dataset.liveStrip = stripSig;
  }
  const gal = document.querySelector<HTMLElement>('[data-live-gallery]');
  const galSig = pics.map((p) => `${p.key}|${p.space}|${p.alt}`).join(';');
  if (gal && gal.dataset.liveGallery !== galSig) {
    const labels = Object.fromEntries(
      [...gal.querySelectorAll<HTMLElement>('[data-space-label]')].map((h) => [h.dataset.spaceLabel!, h.textContent!]),
    );
    const names: Record<string, string> = {
      exterior: 'Exterior', salon: 'Salón', cocina: 'Cocina', dormitorios: 'Dormitorios', bano: 'Baño', jardin: 'Jardín', entorno: 'Entorno',
      ...labels,
    };
    const sections = SPACES.filter((s) => pics.some((p) => p.space === s)).map((s) => {
      const sec = document.createElement('section');
      sec.className = 'gl__group';
      const h = document.createElement('h2');
      h.className = 'gl__label';
      h.dataset.spaceLabel = s;
      h.textContent = names[s];
      const ul = document.createElement('ul');
      ul.className = 'gl';
      for (const p of pics.filter((x) => x.space === s)) {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'gl__btn';
        b.dataset.full = p.full;
        b.dataset.alt = p.alt;
        b.append(img(p, '(max-width: 700px) 100vw, 50vw'));
        li.append(b);
        ul.append(li);
      }
      sec.append(h, ul);
      return sec;
    });
    put(gal, sections);
    gal.dataset.liveGallery = galSig;
  }
}

async function houseLive() {
  const facts = document.querySelectorAll<HTMLElement>('[data-fact]');
  const cal = document.querySelector<HTMLElement>('[data-cal]');
  const dlg = document.querySelector<HTMLElement>('[data-bf]');
  if (!facts.length && !cal && !dlg) return;
  const rows = (await get('house_settings?select=*&id=eq.1')) as Record<string, number | boolean | null>[] | null;
  const h = rows?.[0];
  if (!h) return;
  const text: Record<string, string | null> = {
    guests: h.guests == null ? null : String(h.guests),
    bedrooms: h.bedrooms == null ? null : String(h.bedrooms),
    bathrooms: h.bathrooms == null ? null : String(h.bathrooms),
    pets: h.pets == null ? null : h.pets ? 'Permitidas' : 'No',
  };
  facts.forEach((dd) => {
    const v = text[dd.dataset.fact!];
    dd.textContent = v ?? 'Pendiente';
    dd.classList.toggle('is-pending', v == null);
  });
  const s = (v: unknown) => (v == null ? '' : String(v));
  const eur = (v: unknown) => (v == null ? '' : String(Number(v) / 100));
  if (cal) {
    cal.dataset.maxGuests = s(h.guests);
    cal.dataset.minNights = s(h.min_nights);
  }
  if (dlg) {
    dlg.dataset.price = eur(h.price_night_cents);
    dlg.dataset.cleaning = eur(h.cleaning_cents);
  }
}

photosLive().catch(() => {});
houseLive().catch(() => {});
