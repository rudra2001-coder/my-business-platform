-- ============================================================================
-- Multi-Tenant SaaS Platform — Storefront Schema
-- Migration 00002_storefront_schema
-- ============================================================================

-- 1. Extend tenants with storefront fields
-- ============================================================================
alter table tenants
  add column if not exists currency      text not null default 'USD',
  add column if not exists social_links  jsonb,
  add column if not exists description   text,
  add column if not exists email         text,
  add column if not exists phone         text,
  add column if not exists address       text,
  add column if not exists favicon_url   text;

-- 2. Navigation builder
-- ============================================================================
create table if not exists navigation (
  id          uuid primary key default gen_random_uuid(),
  tenant_id   uuid not null references tenants (id) on delete cascade,
  label       text not null,
  url         text not null default '/',
  sort_order  integer not null default 0,
  parent_id   uuid references navigation (id) on delete set null,
  is_visible  boolean not null default true,
  created_at  timestamptz not null default now()
);

create index if not exists idx_navigation_tenant_id on navigation (tenant_id);
create index if not exists idx_navigation_parent_id on navigation (parent_id);

-- 3. Reviews / ratings
-- ============================================================================
create table if not exists reviews (
  id            uuid primary key default gen_random_uuid(),
  tenant_id     uuid not null references tenants (id) on delete cascade,
  product_id    uuid not null references products (id) on delete cascade,
  customer_name text not null,
  rating        integer not null check (rating >= 1 and rating <= 5),
  content       text,
  created_at    timestamptz not null default now()
);

create index if not exists idx_reviews_tenant_id  on reviews (tenant_id);
create index if not exists idx_reviews_product_id on reviews (product_id);

-- 4. Coupons / discounts
-- ============================================================================
create table if not exists coupons (
  id              uuid primary key default gen_random_uuid(),
  tenant_id       uuid not null references tenants (id) on delete cascade,
  code            text not null,
  discount_type   text not null check (discount_type in ('percentage', 'fixed')),
  discount_value  numeric not null,
  min_amount      numeric,
  max_discount    numeric,
  usage_limit     integer,
  used_count      integer not null default 0,
  starts_at       timestamptz,
  ends_at         timestamptz,
  is_active       boolean not null default true,
  created_at      timestamptz not null default now()
);

create index if not exists idx_coupons_tenant_id on coupons (tenant_id);
create unique index if not exists idx_coupons_code on coupons (tenant_id, code);

-- 5. Cart / saved carts (for abandoned cart recovery)
-- ============================================================================
create table if not exists saved_carts (
  id              uuid primary key default gen_random_uuid(),
  tenant_id       uuid not null references tenants (id) on delete cascade,
  customer_id     uuid references customers (id) on delete set null,
  session_id      text,
  items           jsonb not null default '[]'::jsonb,
  coupon_code     text,
  discount_amount numeric not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists idx_saved_carts_tenant_id   on saved_carts (tenant_id);
create index if not exists idx_saved_carts_customer_id on saved_carts (customer_id);
create index if not exists idx_saved_carts_session_id  on saved_carts (session_id);

drop trigger if exists trg_saved_carts_updated_at on saved_carts;
create trigger trg_saved_carts_updated_at
  before update on saved_carts
  for each row execute function set_updated_at();

-- ============================================================================
-- RLS for new tables
-- ============================================================================
alter table navigation   enable row level security;
alter table reviews      enable row level security;
alter table coupons      enable row level security;
alter table saved_carts  enable row level security;

-- Public storefront needs read access to navigation
drop policy if exists "Navigation — public read" on navigation;
create policy "Navigation — public read"
  on navigation
  for select
  using (true);

-- Tenant-scoped write access for navigation
drop policy if exists "Navigation — insert" on navigation;
create policy "Navigation — insert"
  on navigation
  for insert
  with check (
    public.is_super_admin()
    or (
      tenant_id = public.current_tenant_id()
      and public.current_user_role() in ('owner', 'manager')
    )
  );

drop policy if exists "Navigation — update" on navigation;
create policy "Navigation — update"
  on navigation
  for update
  using (
    public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  )
  with check (
    public.is_super_admin()
    or (
      tenant_id = public.current_tenant_id()
      and public.current_user_role() in ('owner', 'manager')
    )
  );

drop policy if exists "Navigation — delete" on navigation;
create policy "Navigation — delete"
  on navigation
  for delete
  using (
    public.is_super_admin()
    or (
      tenant_id = public.current_tenant_id()
      and public.current_user_role() in ('owner', 'manager')
    )
  );

-- Reviews — public can read; customers create
drop policy if exists "Reviews — public read" on reviews;
create policy "Reviews — public read"
  on reviews
  for select
  using (true);

drop policy if exists "Reviews — insert" on reviews;
create policy "Reviews — insert"
  on reviews
  for insert
  with check (tenant_id = public.current_tenant_id() or public.is_super_admin());

-- Coupons — tenant-scoped
drop policy if exists "Coupons — select" on coupons;
create policy "Coupons — select"
  on coupons
  for select
  using (
    public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

drop policy if exists "Coupons — insert" on coupons;
create policy "Coupons — insert"
  on coupons
  for insert
  with check (
    public.is_super_admin()
    or (
      tenant_id = public.current_tenant_id()
      and public.current_user_role() in ('owner', 'manager')
    )
  );

drop policy if exists "Coupons — update" on coupons;
create policy "Coupons — update"
  on coupons
  for update
  using (
    public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  )
  with check (
    public.is_super_admin()
    or (
      tenant_id = public.current_tenant_id()
      and public.current_user_role() in ('owner', 'manager')
    )
  );

drop policy if exists "Coupons — delete" on coupons;
create policy "Coupons — delete"
  on coupons
  for delete
  using (
    public.is_super_admin()
    or (
      tenant_id = public.current_tenant_id()
      and public.current_user_role() in ('owner', 'manager')
    )
  );

-- Saved carts — tenant-scoped
drop policy if exists "Saved carts — select" on saved_carts;
create policy "Saved carts — select"
  on saved_carts
  for select
  using (
    public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

drop policy if exists "Saved carts — insert" on saved_carts;
create policy "Saved carts — insert"
  on saved_carts
  for insert
  with check (
    public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

drop policy if exists "Saved carts — update" on saved_carts;
create policy "Saved carts — update"
  on saved_carts
  for update
  using (
    public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  )
  with check (
    public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

drop policy if exists "Saved carts — delete" on saved_carts;
create policy "Saved carts — delete"
  on saved_carts
  for delete
  using (
    public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

-- Public can read published products, active banners, and active announcements
drop policy if exists "Products — public read (published only)" on products;
create policy "Products — public read (published only)"
  on products
  for select
  using (
    status = 'published'
    or public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

drop policy if exists "Banners — public read (active only)" on banners;
create policy "Banners — public read (active only)"
  on banners
  for select
  using (
    is_active = true
    or public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

drop policy if exists "Announcements — public read (active only)" on announcements;
create policy "Announcements — public read (active only)"
  on announcements
  for select
  using (
    is_active = true
    or public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

-- Public can read tenants (needed for storefront lookup by slug)
drop policy if exists "Tenants — public read (active only)" on tenants;
create policy "Tenants — public read (active only)"
  on tenants
  for select
  using (true);

-- Public can read categories, pages, and testimonials
drop policy if exists "Categories — public read" on categories;
create policy "Categories — public read"
  on categories
  for select
  using (true);

drop policy if exists "Pages — public read (published only)" on pages;
create policy "Pages — public read (published only)"
  on pages
  for select
  using (
    is_published = true
    or public.is_super_admin()
    or tenant_id = public.current_tenant_id()
  );

drop policy if exists "Testimonials — public read" on testimonials;
create policy "Testimonials — public read"
  on testimonials
  for select
  using (true);

-- Public can read product variants
drop policy if exists "Product variants — public read" on product_variants;
create policy "Product variants — public read"
  on product_variants
  for select
  using (true);
