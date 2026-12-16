-- Casita Matamala · estructura inicial de la base de datos (Supabase / Postgres)
-- Reglas:
--   * Los datos de huéspedes y reservas solo los ve el propietario (tabla `admins`).
--   * El público solo puede consultar qué noches están ocupadas (sin saber por qué),
--     las valoraciones publicadas y las fotos visibles.
--   * Las reservas y valoraciones nuevas entran por funciones del servidor (Edge Functions)
--     con la clave de servicio, nunca directamente desde el navegador.

create extension if not exists btree_gist;

-- ── Administradores (el propietario y, si se quiere, Bea) ─────────────────────
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

create policy "admins: cada uno se ve a sí mismo"
  on public.admins for select to authenticated
  using (user_id = (select auth.uid()));

-- ── Fechas bloqueadas por el propietario ─────────────────────────────────────
create table public.blocked_dates (
  id bigint generated always as identity primary key,
  start_date date not null,
  end_date date not null,               -- noche final excluida (como una reserva)
  note text,                            -- privada, solo la ve el propietario
  created_at timestamptz not null default now(),
  constraint blocked_dates_orden check (end_date > start_date)
);
alter table public.blocked_dates enable row level security;

create policy "blocked_dates: solo admin"
  on public.blocked_dates for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ── Reservas ─────────────────────────────────────────────────────────────────
create type public.booking_status as enum ('pendiente', 'confirmada', 'cancelada');

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  check_in date not null,
  check_out date not null,
  guests_count smallint not null check (guests_count > 0),
  status public.booking_status not null default 'pendiente',
  total_cents integer check (total_cents >= 0),
  contact_email text not null,
  contact_phone text,
  payment_ref text,                     -- referencia de la pasarela de pago
  hold_until timestamptz,               -- una reserva pendiente caduca si no se paga
  notes text,
  created_at timestamptz not null default now(),
  constraint bookings_orden check (check_out > check_in),
  -- Dos reservas activas no pueden pisarse nunca, ni aunque lleguen a la vez.
  constraint bookings_sin_solapes exclude using gist (
    daterange(check_in, check_out, '[)') with &&
  ) where (status <> 'cancelada')
);
alter table public.bookings enable row level security;

create policy "bookings: solo admin"
  on public.bookings for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ── Huéspedes (registro de viajeros, RD 933/2021) ────────────────────────────
-- Datos personales: solo admin. Se borran a los 3 años (tarea programada, pendiente).
create table public.booking_guests (
  id bigint generated always as identity primary key,
  booking_id uuid not null references public.bookings (id) on delete cascade,
  position smallint not null,           -- 1 = titular
  data jsonb not null,                  -- nombre, apellidos, documento, etc.
  created_at timestamptz not null default now(),
  unique (booking_id, position)
);
alter table public.booking_guests enable row level security;

create policy "booking_guests: solo admin"
  on public.booking_guests for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ── Valoraciones ─────────────────────────────────────────────────────────────
create table public.reviews (
  id bigint generated always as identity primary key,
  booking_id uuid unique references public.bookings (id) on delete set null,
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) <= 2000),
  author_name text not null check (char_length(author_name) <= 80),
  stay_month date,                      -- mes de la estancia, para mostrar "marzo 2027"
  published boolean not null default false,
  reply text check (char_length(reply) <= 2000),
  replied_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;

create policy "reviews: el público ve las publicadas"
  on public.reviews for select to anon, authenticated
  using (published or (select public.is_admin()));

create policy "reviews: admin edita"
  on public.reviews for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "reviews: admin borra"
  on public.reviews for delete to authenticated
  using ((select public.is_admin()));

-- ── Fotos (gestionadas desde /gestion) ───────────────────────────────────────
create table public.photos (
  id bigint generated always as identity primary key,
  storage_path text not null unique,    -- ruta en Supabase Storage (bucket "fotos")
  space text not null,                  -- Exterior, Salón, Cocina…
  alt text not null,
  sort integer not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.photos enable row level security;

create policy "photos: el público ve las visibles"
  on public.photos for select to anon, authenticated
  using (visible or (select public.is_admin()));

create policy "photos: admin gestiona"
  on public.photos for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ── Disponibilidad pública ───────────────────────────────────────────────────
-- Devuelve solo las noches ocupadas entre dos fechas, sin ningún otro dato.
create or replace function public.noches_ocupadas(desde date, hasta date)
returns setof date
language sql
stable
security definer
set search_path = ''
as $$
  select distinct d::date
  from (
    select check_in as s, check_out as e from public.bookings
      where status = 'confirmada'
         or (status = 'pendiente' and hold_until > now())
    union all
    select start_date, end_date from public.blocked_dates
  ) r,
  generate_series(greatest(r.s, desde), least(r.e, hasta) - 1, interval '1 day') d
  where r.e > desde and r.s < hasta and hasta - desde <= 400
  order by 1;
$$;

revoke all on function public.noches_ocupadas(date, date) from public;
grant execute on function public.noches_ocupadas(date, date) to anon, authenticated;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;
