-- Casita Matamala · fotos gestionables, facturas por reserva y respuestas visibles.

-- ── Reservas: factura ────────────────────────────────────────────────────────
alter table public.bookings add column if not exists invoice_path text; -- ruta en el bucket privado "facturas"

-- ── Fotos ────────────────────────────────────────────────────────────────────
-- storage_path: 'repo/<id>' = foto original incluida en la web (src/assets/photos);
--               cualquier otra ruta = foto subida desde /gestion al bucket público "fotos".
alter table public.photos add column if not exists is_hero boolean not null default false;
alter table public.photos add column if not exists width integer;
alter table public.photos add column if not exists height integer;
alter table public.photos add column if not exists updated_at timestamptz not null default now();
create unique index if not exists photos_una_portada on public.photos (is_hero) where is_hero;

-- Fotos actuales de la web, en su orden.
insert into public.photos (storage_path, space, alt, sort, is_hero) values
  ('repo/fachada-piedra', 'exterior', 'Fachada de piedra con grandes ventanales de madera', 10, false),
  ('repo/fachada-cielo', 'exterior', 'Muro de piedra y ventanales bajo un cielo azul intenso', 20, false),
  ('repo/fresno-patio', 'exterior', 'Gran árbol frente a la casa de piedra', 30, false),
  ('repo/fresno-fachada', 'exterior', 'Ramas del árbol enmarcando la fachada', 40, false),
  ('repo/patio-arbol', 'exterior', 'Patio con césped, árbol y muro de piedra seca', 50, false),
  ('repo/porche-terraza', 'jardin', 'Terraza bajo pérgola de cañizo con mesa y sillas', 60, true),
  ('repo/jardin', 'jardin', 'Jardín de césped rodeado de pinos y muros de piedra', 70, false),
  ('repo/dormitorio-principal', 'dormitorios', 'Dormitorio con cama doble y ventanal al jardín', 80, false),
  ('repo/dormitorio-doble', 'dormitorios', 'Dormitorio con dos camas y vistas al jardín', 90, false),
  ('repo/entorno-sierra', 'entorno', 'Vista desde la sierra con un parapente sobre la llanura', 100, false)
on conflict (storage_path) do nothing;

-- Marcar la portada de forma atómica (quita la anterior y pone la nueva).
create or replace function public.set_portada(photo_id bigint)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'sin permiso';
  end if;
  update public.photos set is_hero = false, updated_at = now() where is_hero and id <> photo_id;
  update public.photos set is_hero = true, visible = true, updated_at = now() where id = photo_id;
end;
$$;
revoke all on function public.set_portada(bigint) from public;
grant execute on function public.set_portada(bigint) to authenticated;

-- ── Almacenamiento ───────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('fotos', 'fotos', true, 15728640, array['image/jpeg', 'image/webp', 'image/avif', 'image/png']),
  ('facturas', 'facturas', false, 10485760, array['application/pdf', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

-- Fotos: cualquiera puede verlas (son las de la web); solo el propietario sube o borra.
create policy "fotos: admin sube" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and (select public.is_admin()));
create policy "fotos: admin cambia" on storage.objects for update to authenticated
  using (bucket_id = 'fotos' and (select public.is_admin()));
create policy "fotos: admin borra" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and (select public.is_admin()));

-- Facturas: privadas, solo el propietario.
create policy "facturas: admin lee" on storage.objects for select to authenticated
  using (bucket_id = 'facturas' and (select public.is_admin()));
create policy "facturas: admin sube" on storage.objects for insert to authenticated
  with check (bucket_id = 'facturas' and (select public.is_admin()));
create policy "facturas: admin borra" on storage.objects for delete to authenticated
  using (bucket_id = 'facturas' and (select public.is_admin()));

-- El propietario puede listar las fotos subidas (las subidas de Storage lo necesitan).
create policy "fotos: admin lista" on storage.objects for select to authenticated
  using (bucket_id = 'fotos' and (select public.is_admin()));
