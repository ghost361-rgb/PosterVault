-- PosterVault — Supabase PostgreSQL Schema
-- Run this script inside the Supabase SQL Editor to provision tables,
-- indexes, Row Level Security policies, and initial catalog data.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1. Posters Catalog
-- ---------------------------------------------------------------------------
create table if not exists public.posters (
  id text primary key,
  title text not null,
  category text not null check (
    category in ('Supercars', 'Superhero Art', 'Anime Art', 'Sports', 'Quotes', 'Nature')
  ),
  image_url text not null,
  description text not null default '',
  price_a4 integer not null default 1500 check (price_a4 > 0),
  price_a3 integer not null default 2200 check (price_a3 > 0),
  price_a2 integer not null default 3200 check (price_a2 > 0),
  featured boolean not null default false,
  quote_overlay jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_posters_category on public.posters (category);
create index if not exists idx_posters_featured on public.posters (featured);

-- ---------------------------------------------------------------------------
-- 2. Orders (Cash on Delivery)
-- ---------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  address text not null,
  city text not null,
  notes text,
  items jsonb not null,
  subtotal integer not null check (subtotal >= 0),
  delivery_charge integer not null default 300 check (delivery_charge >= 0),
  total integer not null check (total >= 0),
  payment_method text not null default 'Cash on Delivery' check (payment_method = 'Cash on Delivery'),
  status text not null default 'Pending' check (
    status in ('Pending', 'Confirmed', 'Delivered', 'Cancelled')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_status on public.orders (status);

-- ---------------------------------------------------------------------------
-- 3. Automatic updated_at Trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_posters_updated_at on public.posters;
create trigger trg_posters_updated_at
before update on public.posters
for each row execute function public.set_updated_at();

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 4. Row Level Security (RLS)
-- ---------------------------------------------------------------------------
alter table public.posters enable row level security;
alter table public.orders enable row level security;

-- Storefront visitors can browse all posters.
drop policy if exists "Public can read posters" on public.posters;
create policy "Public can read posters"
  on public.posters
  for select
  to anon, authenticated
  using (true);

-- Authenticated store admins can manage the catalog.
drop policy if exists "Authenticated admins manage posters" on public.posters;
create policy "Authenticated admins manage posters"
  on public.posters
  for all
  to authenticated
  using (true)
  with check (true);

-- Storefront visitors can submit new Cash on Delivery orders.
drop policy if exists "Public can create orders" on public.orders;
create policy "Public can create orders"
  on public.orders
  for insert
  to anon, authenticated
  with check (payment_method = 'Cash on Delivery' and status = 'Pending');

-- Authenticated store admins can view and update order statuses.
drop policy if exists "Authenticated admins read orders" on public.orders;
create policy "Authenticated admins read orders"
  on public.orders
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated admins update orders" on public.orders;
create policy "Authenticated admins update orders"
  on public.orders
  for update
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------------
-- 5. Initial 12 Sample Posters (Default: A4 Rs 1,500 | A3 Rs 2,200 | A2 Rs 3,200)
-- ---------------------------------------------------------------------------
insert into public.posters (id, title, category, image_url, description, price_a4, price_a3, price_a2, featured)
values
  ('pv-supercar-obsidian-gt', 'Obsidian Apex GT', 'Supercars', '/src/assets/images/poster_supercar_gt_1797512113984.jpg', 'Matte carbon hypercar study with razor-sharp electric-blue rim reflections.', 1500, 2200, 3200, true),
  ('pv-supercar-v12-blueprint', 'V12 Aero Blueprint', 'Supercars', 'art://v12-blueprint', 'Technical side-elevation aerodynamic schematic in silver and electric blue.', 1500, 2200, 3200, false),
  ('pv-superhero-stormwatch', 'Stormwatch Vigilante', 'Superhero Art', '/src/assets/images/poster_superhero_vigilante_1797512114107.jpg', 'High-contrast gothic graphic-novel print above a lightning-lit skyline.', 1500, 2200, 3200, true),
  ('pv-superhero-nocturne-signal', 'Nocturne Signal', 'Superhero Art', 'art://nocturne-signal', 'Art-deco neo-noir illustration of searchlight beams above a shadowed metropolis.', 1500, 2200, 3200, false),
  ('pv-anime-crescent-ronin', 'Crescent Ronin', 'Anime Art', '/src/assets/images/poster_anime_ronin_1797512114181.jpg', 'Wandering ronin crossing a misty wooden bridge beneath a luminous crescent moon.', 1500, 2200, 3200, true),
  ('pv-anime-midnight-torii', 'Midnight Torii', 'Anime Art', 'art://midnight-torii', 'Contemporary ukiyo-e inspired print of a crimson shrine gate over indigo waves.', 1500, 2200, 3200, false),
  ('pv-sports-floodlights', 'Under the Floodlights', 'Sports', '/src/assets/images/poster_sports_stadium_1797512115031.jpg', 'Solitary match-night silhouette framed against blazing stadium towers in evening mist.', 1500, 2200, 3200, true),
  ('pv-sports-apex-circuit', 'Apex Circuit 01', 'Sports', 'art://apex-circuit', 'Minimalist racing-line diagram charting high-speed chicanes across a matte grid.', 1500, 2200, 3200, false),
  ('pv-quotes-discipline', 'Discipline Monolith', 'Quotes', '/src/assets/images/poster_quotes_monolith_1797512114972.jpg', 'Brutalist basalt monolith paired with crisp stoic editorial typography.', 1500, 2200, 3200, true),
  ('pv-quotes-build-quiet', 'Build in Quiet', 'Quotes', 'art://build-quiet', 'Swiss-grid typographic print balancing sharp monochrome proportions.', 1500, 2200, 3200, false),
  ('pv-nature-karakoram', 'Karakoram Blue Hour', 'Nature', '/src/assets/images/poster_nature_karakoram_1797512116345.jpg', 'Towering snow-dusted Karakoram granite spire catching twilight alpenglow.', 1500, 2200, 3200, true),
  ('pv-nature-k2-contour', 'K2 Contour 8611m', 'Nature', 'art://k2-contour', 'Precision topographic elevation lines tracing the ridge of K2 (Chhogori).', 1500, 2200, 3200, false)
on conflict (id) do nothing;
