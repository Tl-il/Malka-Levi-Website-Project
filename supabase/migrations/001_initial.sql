-- 001_initial.sql: Malka Levi B2B Catalog, Leads Mini-CRM & Site Settings

create extension if not exists "pgcrypto";

-- 1. Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  legacy_path text not null,
  name_he text not null,
  h1_he text not null,
  seo_title text not null,
  seo_description text not null,
  intro_he text not null default '',
  cover_image_url text not null default '',
  display_order integer not null default 0,
  faqs_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  slug text not null unique,
  name_he text not null,
  category_id uuid not null references public.categories(id) on delete restrict,
  short_desc_he text not null default '',
  full_desc_he text not null default '',
  images_json jsonb not null default '[]'::jsonb,
  colors_json jsonb not null default '[]'::jsonb,
  branding_methods text[] not null default '{}',
  min_order_qty integer not null default 50,
  lead_time_he text not null default '7-10 ימי עסקים',
  specs_json jsonb not null default '{}'::jsonb,
  audience_tags text[] not null default '{}',
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category_id on public.products(category_id);
create index if not exists idx_products_is_active on public.products(is_active);
create index if not exists idx_products_is_featured on public.products(is_featured);

-- 3. Leads (Contact & B2B Quote Requests)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('contact', 'quote')),
  full_name text not null,
  company_name text,
  phone text,
  email text,
  message text,
  items_json jsonb not null default '[]'::jsonb,
  logo_file_path text,
  status text not null default 'new' check (status in ('new', 'in_progress', 'quoted', 'won', 'archived')),
  source_url text,
  utm_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_leads_status on public.leads(status);
create index if not exists idx_leads_created_at on public.leads(created_at desc);

-- 4. Site Settings
create table if not exists public.site_settings (
  key text primary key,
  value_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Enable Row-Level Security (RLS)
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.leads enable row level security;
alter table public.site_settings enable row level security;

-- Public read policies for catalog & settings
create policy "Public read categories"
  on public.categories for select
  to anon, authenticated
  using (true);

create policy "Public read active products"
  on public.products for select
  to anon
  using (is_active = true);

create policy "Authenticated read all products"
  on public.products for select
  to authenticated
  using (true);

create policy "Public read site_settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

-- Authenticated admin write policies
create policy "Authenticated manage categories"
  on public.categories for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

-- Leads: ZERO anon read access! Only authenticated admins can read/update/delete.
create policy "Authenticated manage leads"
  on public.leads for all
  to authenticated
  using (true)
  with check (true);
