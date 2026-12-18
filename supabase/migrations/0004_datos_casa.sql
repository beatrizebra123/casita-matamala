-- Casita Matamala · datos de la casa editables desde /gestion (18/12/2026).
-- Una sola fila (id = 1). Lectura pública (son datos de la web); solo el propietario cambia.
create table if not exists public.house_settings (
  id smallint primary key default 1 check (id = 1),
  guests smallint,              -- huéspedes máximos
  bedrooms smallint,
  bathrooms smallint,
  pets boolean,                 -- null = pendiente
  price_night_cents integer,    -- precio por noche, en céntimos
  cleaning_cents integer,       -- limpieza (una vez por estancia), en céntimos
  min_nights smallint,          -- estancia mínima; null = sin mínimo
  updated_at timestamptz not null default now()
);
alter table public.house_settings enable row level security;

drop policy if exists "casa: lectura pública" on public.house_settings;
create policy "casa: lectura pública" on public.house_settings for select to anon, authenticated using (true);
drop policy if exists "casa: admin cambia" on public.house_settings;
create policy "casa: admin cambia" on public.house_settings for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
grant select on public.house_settings to anon, authenticated;
grant update on public.house_settings to authenticated;

-- Datos facilitados por Bea el 18/12/2026.
insert into public.house_settings (id, guests, bedrooms, bathrooms, pets, price_night_cents, cleaning_cents)
values (1, 6, 3, 2, true, 10000, 10000)
on conflict (id) do nothing;
