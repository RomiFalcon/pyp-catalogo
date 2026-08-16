-- P&P Distribuidora — esquema de Supabase para catálogo + panel de admin.
-- Correr esto una sola vez en el SQL Editor de Supabase (Project > SQL Editor > New query).

create extension if not exists pgcrypto;

-- ---------- products ----------
create table if not exists products (
  id          text primary key,
  cat         text not null,
  brand       text not null,
  name        text not null,
  img         text,
  description text not null default '',
  tags        jsonb not null default '[]'::jsonb,
  price       numeric,
  variants    jsonb,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

alter table products enable row level security;

-- Cualquiera puede ver los productos activos (catálogo público).
create policy "public can read active products"
  on products for select
  to anon
  using (active = true);

-- El admin autenticado puede ver todo (incluye inactivos).
create policy "admin can read all products"
  on products for select
  to authenticated
  using (true);

-- Solo el admin autenticado puede crear/editar productos.
create policy "admin can insert products"
  on products for insert
  to authenticated
  with check (true);

create policy "admin can update products"
  on products for update
  to authenticated
  using (true)
  with check (true);

-- ---------- orders ----------
create table if not exists orders (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  items       jsonb not null,
  total       numeric not null,
  comercio    text,
  zona        text,
  comentario  text
);

alter table orders enable row level security;

-- Cualquiera puede registrar un pedido (se dispara al enviar por WhatsApp, sin login).
create policy "public can insert orders"
  on orders for insert
  to anon
  with check (true);

-- Solo el admin autenticado puede ver los pedidos.
create policy "admin can read orders"
  on orders for select
  to authenticated
  using (true);

-- ---------- storage: fotos de producto ----------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "public can read product images"
  on storage.objects for select
  to public
  using (bucket_id = 'product-images');

create policy "admin can upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

create policy "admin can update product images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images');
