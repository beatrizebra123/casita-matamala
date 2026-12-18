-- Casita Matamala · foto de fondo elegible desde /gestion y 9 fotos nuevas (18/12/2026).

-- ── Foto de fondo (la que va detrás de la hoja blanca) ──────────────────────
alter table public.photos add column if not exists is_background boolean not null default false;
create unique index if not exists photos_un_fondo on public.photos (is_background) where is_background;
update public.photos set is_background = true
  where storage_path = 'repo/fresno-fachada'
    and not exists (select 1 from public.photos where is_background);

create or replace function public.set_fondo(photo_id bigint)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'sin permiso';
  end if;
  update public.photos set is_background = false, updated_at = now() where is_background and id <> photo_id;
  update public.photos set is_background = true, visible = true, updated_at = now() where id = photo_id;
end;
$$;
revoke all on function public.set_fondo(bigint) from public;
grant execute on function public.set_fondo(bigint) to authenticated;

-- ── Fotos nuevas (incluidas en la web: src/assets/photos) ───────────────────
insert into public.photos (storage_path, space, alt, sort) values
  ('repo/casa-jardin', 'exterior', 'La casa vista desde el jardín, con la pérgola y los ventanales', 110),
  ('repo/salon-chimenea', 'salon', 'Salón con chimenea y ventanales al jardín', 120),
  ('repo/salon-comedor', 'salon', 'Salón y comedor abiertos al porche y al jardín', 130),
  ('repo/salon-otono', 'salon', 'Salón con luz de otoño y chimenea', 140),
  ('repo/dormitorio-cuadro-flores', 'dormitorios', 'Dormitorio con cama doble, cuadro de flores y salida al jardín', 150),
  ('repo/dormitorio-dos-camas', 'dormitorios', 'Dormitorio con dos camas y ventanal al jardín', 160),
  ('repo/vista-porche', 'jardin', 'El porche y el jardín vistos desde el comedor', 170),
  ('repo/porche-sierra', 'jardin', 'Porche bajo la pérgola con la sierra al fondo', 180),
  ('repo/jardin-nevado', 'jardin', 'El jardín nevado en invierno', 190)
on conflict (storage_path) do nothing;
