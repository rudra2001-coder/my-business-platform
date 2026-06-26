-- ============================================================================
-- Multi-Tenant SaaS Platform — Initial Schema
-- Migration 00001_initial_schema
-- ============================================================================

-- 0. Extensions
-- ============================================================================
create extension if not exists "pgcrypto";

-- 1. Updated-at trigger function
-- ============================================================================
create or replace function set_updated_at()
returns trigger
language plpgsql
security definer
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Tenants
-- ============================================================================
create table tenants (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  slug          text not null,
  business_type text,
  subdomain     text unique,
  custom_domain text,
  logo_url      text,
  brand_colors  jsonb,
  status        text not null default 'active',
  plan          text not null default 'free',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  deleted_at    timestamptz
);

create unique index idx_tenants_slug on tenants (slug) where deleted_at is null;
create index idx_tenants_deleted_at on tenants (deleted_at);

create trigger trg_tenants_updated_at
  before update on tenants
  for each row execute function set_updated_at();

-- 3. Profiles
-- ============================================================================
create table profiles (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  tenant_id  uuid references tenants (id) on delete cascade,
  role       text not null check (role in ('super_admin', 'owner', 'manager', 'cashier', 'staff')),
  full_name  text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create index idx_profiles_user_id   on profiles (user_id);
create index idx_profiles_tenant_id on profiles (tenant_id);

-- 4. Categories
-- ============================================================================
create table categories (
  id          uuid primary key default gen_random_uuid(),
  tenant_id   uuid not null references tenants (id) on delete cascade,
  name        text not null,
  slug        text not null,
  description text,
  image_url   text,
  parent_id   uuid references categories (id) on delete set null,
  is_featured boolean not null default false,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

create index idx_categories_tenant_id  on categories (tenant_id);
create index idx_categories_parent_id  on categories (parent_id);
create index idx_categories_slug       on categories (slug);

-- 5. Products
-- ============================================================================
create table products (
  id                 uuid primary key default gen_random_uuid(),
  tenant_id          uuid not null references tenants (id) on delete cascade,
  name               text not null,
  slug               text not null,
  description        text,
  short_description  text,
  sku                text,
  barcode            text,
  cost_price         numeric,
  selling_price      numeric,
  discount_percent   numeric,
  tax_rate           numeric,
  stock_quantity     integer not null default 0,
  low_stock_threshold integer,
  status             text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_featured        boolean not null default false,
  is_new_arrival     boolean not null default false,
  is_best_seller     boolean not null default false,
  category_id        uuid references categories (id) on delete set null,
  brand              text,
  images             jsonb not null default '[]'::jsonb,
  weight             numeric,
  dimensions         jsonb,
  product_type       text not null default 'physical',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index idx_products_tenant_id   on products (tenant_id);
create index idx_products_category_id on products (category_id);
create index idx_products_slug        on products (slug);
create index idx_products_sku         on products (sku);
create index idx_products_status      on products (status);
create index idx_products_created_at  on products (created_at);

create trigger trg_products_updated_at
  before update on products
  for each row execute function set_updated_at();

-- 6. Product Variants
-- ============================================================================
create table product_variants (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  name       text,
  sku        text,
  price      numeric,
  stock      integer not null default 0,
  attributes jsonb not null default '{}'::jsonb
);

create index idx_product_variants_product_id on product_variants (product_id);
create index idx_product_variants_sku        on product_variants (sku);

-- 7. Product Types
-- ============================================================================
create table product_types (
  id        uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants (id) on delete cascade,
  name      text not null,
  config    jsonb not null default '{}'::jsonb
);

create index idx_product_types_tenant_id on product_types (tenant_id);

-- 8. Customers
-- ============================================================================
create table customers (
  id             uuid primary key default gen_random_uuid(),
  tenant_id      uuid not null references tenants (id) on delete cascade,
  email          text,
  phone          text,
  full_name      text,
  loyalty_points integer not null default 0,
  notes          text,
  tags           jsonb not null default '[]'::jsonb,
  addresses      jsonb not null default '[]'::jsonb,
  created_at     timestamptz not null default now()
);

create index idx_customers_tenant_id on customers (tenant_id);

-- 9. Orders
-- ============================================================================
create table orders (
  id              uuid primary key default gen_random_uuid(),
  tenant_id       uuid not null references tenants (id) on delete cascade,
  order_number    text not null,
  customer_id     uuid references customers (id) on delete set null,
  status          text not null default 'pending',
  payment_status  text not null default 'pending',
  payment_method  text,
  subtotal        numeric not null default 0,
  tax_total       numeric not null default 0,
  discount_total  numeric not null default 0,
  total           numeric not null default 0,
  notes           text,
  delivery_address jsonb,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create unique index idx_orders_order_number on orders (order_number);
create index idx_orders_tenant_id          on orders (tenant_id);
create index idx_orders_customer_id        on orders (customer_id);
create index idx_orders_status             on orders (status);
create index idx_orders_created_at         on orders (created_at);

create trigger trg_orders_updated_at
  before update on orders
  for each row execute function set_updated_at();

-- 10. Order Items
-- ============================================================================
create table order_items (
  id                 uuid primary key default gen_random_uuid(),
  order_id           uuid not null references orders (id) on delete cascade,
  product_id         uuid not null references products (id) on delete set null,
  variant_id         uuid references product_variants (id) on delete set null,
  quantity           integer not null default 1,
  unit_price         numeric,
  total_price        numeric,
  special_instructions text
);

create index idx_order_items_order_id   on order_items (order_id);
create index idx_order_items_product_id on order_items (product_id);

-- 11. Inventory Movements
-- ============================================================================
create table inventory_movements (
  id              uuid primary key default gen_random_uuid(),
  product_id      uuid not null references products (id) on delete cascade,
  quantity_change integer not null,
  type            text not null check (type in ('purchase', 'sale', 'adjustment', 'return')),
  note            text,
  created_at      timestamptz not null default now()
);

create index idx_inventory_movements_product_id on inventory_movements (product_id);
create index idx_inventory_movements_type       on inventory_movements (type);
create index idx_inventory_movements_created_at on inventory_movements (created_at);

-- 12. Suppliers
-- ============================================================================
create table suppliers (
  id        uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants (id) on delete cascade,
  name      text not null,
  contact   text,
  email     text,
  phone     text,
  address   text
);

create index idx_suppliers_tenant_id on suppliers (tenant_id);

-- 13. Pages
-- ============================================================================
create table pages (
  id           uuid primary key default gen_random_uuid(),
  tenant_id    uuid not null references tenants (id) on delete cascade,
  title        text not null,
  slug         text not null,
  content      jsonb not null default '{}'::jsonb,
  seo          jsonb,
  is_published boolean not null default false,
  created_at   timestamptz not null default now()
);

create index idx_pages_tenant_id on pages (tenant_id);
create index idx_pages_slug      on pages (slug);

-- 14. Blogs
-- ============================================================================
create table blogs (
  id            uuid primary key default gen_random_uuid(),
  tenant_id     uuid not null references tenants (id) on delete cascade,
  title         text not null,
  slug          text not null,
  content       text,
  excerpt       text,
  featured_image text,
  seo           jsonb,
  published_at  timestamptz,
  created_at    timestamptz not null default now()
);

create index idx_blogs_tenant_id on blogs (tenant_id);
create index idx_blogs_slug      on blogs (slug);
create index idx_blogs_created_at on blogs (created_at);

-- 15. Banners
-- ============================================================================
create table banners (
  id         uuid primary key default gen_random_uuid(),
  tenant_id  uuid not null references tenants (id) on delete cascade,
  title      text,
  image_url  text,
  link_url   text,
  position   text not null default 'hero',
  sort_order integer not null default 0,
  is_active  boolean not null default true,
  created_at timestamptz not null default now()
);

create index idx_banners_tenant_id on banners (tenant_id);

-- 16. Announcements
-- ============================================================================
create table announcements (
  id         uuid primary key default gen_random_uuid(),
  tenant_id  uuid not null references tenants (id) on delete cascade,
  message    text not null,
  is_active  boolean not null default true,
  created_at timestamptz not null default now()
);

create index idx_announcements_tenant_id on announcements (tenant_id);

-- 17. Testimonials
-- ============================================================================
create table testimonials (
  id            uuid primary key default gen_random_uuid(),
  tenant_id     uuid not null references tenants (id) on delete cascade,
  customer_name text not null,
  content       text not null,
  rating        integer check (rating >= 1 and rating <= 5),
  image_url     text
);

create index idx_testimonials_tenant_id on testimonials (tenant_id);

-- 18. Settings
-- ============================================================================
create table settings (
  id        uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants (id) on delete cascade,
  key       text not null,
  value     jsonb,
  category  text
);

create index idx_settings_tenant_id on settings (tenant_id);
create unique index idx_settings_tenant_key on settings (tenant_id, key);

-- 19. Invitations
-- ============================================================================
create table invitations (
  id         uuid primary key default gen_random_uuid(),
  tenant_id  uuid not null references tenants (id) on delete cascade,
  email      text not null,
  role       text,
  token      text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create unique index idx_invitations_token on invitations (token);
create index idx_invitations_tenant_id    on invitations (tenant_id);

-- ============================================================================
-- Row-Level Security
-- ============================================================================

-- Helper: current tenant id from JWT
create or replace function public.current_tenant_id()
returns uuid
language sql
stable
as $$
  select (auth.jwt() -> 'app_metadata' ->> 'tenant_id')::uuid;
$$;

-- Helper: current user role from JWT
create or replace function public.current_user_role()
returns text
language sql
stable
as $$
  select (auth.jwt() -> 'app_metadata' ->> 'role')::text;
$$;

-- Helper: is super_admin
create or replace function public.is_super_admin()
returns boolean
language sql
stable
as $$
  select public.current_user_role() = 'super_admin';
$$;

-- Enable RLS on all tables
alter table tenants             enable row level security;
alter table profiles            enable row level security;
alter table categories          enable row level security;
alter table products            enable row level security;
alter table product_variants    enable row level security;
alter table product_types       enable row level security;
alter table customers           enable row level security;
alter table orders              enable row level security;
alter table order_items         enable row level security;
alter table inventory_movements enable row level security;
alter table suppliers           enable row level security;
alter table pages               enable row level security;
alter table blogs               enable row level security;
alter table banners             enable row level security;
alter table announcements       enable row level security;
alter table testimonials        enable row level security;
alter table settings            enable row level security;
alter table invitations         enable row level security;

-- ============================================================================
-- RLS Policies — Tenant Scoped Tables
-- ============================================================================

create policy "Tenant isolation — select"
  on tenants
  for select
  using (
    public.is_super_admin()
    or id = public.current_tenant_id()
  );

create policy "Tenant isolation — insert"
  on tenants
  for insert
  with check (
    public.is_super_admin()
    or public.current_user_role() in ('owner')
  );

create policy "Tenant isolation — update"
  on tenants
  for update
  using (
    public.is_super_admin()
    or (id = public.current_tenant_id() and public.current_user_role() in ('owner', 'manager'))
  )
  with check (
    public.is_super_admin()
    or (id = public.current_tenant_id() and public.current_user_role() in ('owner', 'manager'))
  );

create policy "Tenant isolation — delete"
  on tenants
  for delete
  using (
    public.is_super_admin()
  );

-- --------------------------------------------------------------------------
-- Generic helper policy generator for tenant-scoped tables
-- Usage: applies to all tables that carry a tenant_id column
-- --------------------------------------------------------------------------

do $$
declare
  tbl text;
  tables_with_tenant text[] := array[
    'profiles', 'categories', 'products', 'product_types', 'customers',
    'orders', 'suppliers', 'pages', 'blogs', 'banners', 'announcements',
    'testimonials', 'settings', 'invitations'
  ];
begin
  foreach tbl in array tables_with_tenant
  loop
    execute format(
      'create policy "Tenant isolation — select"
         on %I
         for select
         using (
           public.is_super_admin()
           or tenant_id = public.current_tenant_id()
         );',
      tbl
    );

    execute format(
      'create policy "Tenant isolation — insert"
         on %I
         for insert
         with check (
           public.is_super_admin()
           or (
             tenant_id = public.current_tenant_id()
             and public.current_user_role() in (''owner'', ''manager'')
           )
         );',
      tbl
    );

    execute format(
      'create policy "Tenant isolation — update"
         on %I
         for update
         using (
           public.is_super_admin()
           or tenant_id = public.current_tenant_id()
         )
         with check (
           public.is_super_admin()
           or (
             tenant_id = public.current_tenant_id()
             and public.current_user_role() in (''owner'', ''manager'')
           )
         );',
      tbl
    );

    execute format(
      'create policy "Tenant isolation — delete"
         on %I
         for delete
         using (
           public.is_super_admin()
           or (
             tenant_id = public.current_tenant_id()
             and public.current_user_role() in (''owner'', ''manager'')
           )
         );',
      tbl
    );
  end loop;
end;
$$;

-- --------------------------------------------------------------------------
-- Order items — scoped via order join
-- --------------------------------------------------------------------------
create policy "Order items — select"
  on order_items
  for select
  using (
    public.is_super_admin()
    or exists (
      select 1 from orders o
      where o.id = order_items.order_id
        and o.tenant_id = public.current_tenant_id()
    )
  );

create policy "Order items — insert"
  on order_items
  for insert
  with check (
    public.is_super_admin()
    or (
      exists (
        select 1 from orders o
        where o.id = order_items.order_id
          and o.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );

create policy "Order items — update"
  on order_items
  for update
  using (
    public.is_super_admin()
    or exists (
      select 1 from orders o
      where o.id = order_items.order_id
        and o.tenant_id = public.current_tenant_id()
    )
  )
  with check (
    public.is_super_admin()
    or (
      exists (
        select 1 from orders o
        where o.id = order_items.order_id
          and o.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );

create policy "Order items — delete"
  on order_items
  for delete
  using (
    public.is_super_admin()
    or (
      exists (
        select 1 from orders o
        where o.id = order_items.order_id
          and o.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );

-- --------------------------------------------------------------------------
-- Product variants — scoped via product join
-- --------------------------------------------------------------------------
create policy "Product variants — select"
  on product_variants
  for select
  using (
    public.is_super_admin()
    or exists (
      select 1 from products p
      where p.id = product_variants.product_id
        and p.tenant_id = public.current_tenant_id()
    )
  );

create policy "Product variants — insert"
  on product_variants
  for insert
  with check (
    public.is_super_admin()
    or (
      exists (
        select 1 from products p
        where p.id = product_variants.product_id
          and p.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );

create policy "Product variants — update"
  on product_variants
  for update
  using (
    public.is_super_admin()
    or exists (
      select 1 from products p
      where p.id = product_variants.product_id
        and p.tenant_id = public.current_tenant_id()
    )
  )
  with check (
    public.is_super_admin()
    or (
      exists (
        select 1 from products p
        where p.id = product_variants.product_id
          and p.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );

create policy "Product variants — delete"
  on product_variants
  for delete
  using (
    public.is_super_admin()
    or (
      exists (
        select 1 from products p
        where p.id = product_variants.product_id
          and p.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );

-- --------------------------------------------------------------------------
-- Inventory movements — scoped via product join
-- --------------------------------------------------------------------------
create policy "Inventory movements — select"
  on inventory_movements
  for select
  using (
    public.is_super_admin()
    or exists (
      select 1 from products p
      where p.id = inventory_movements.product_id
        and p.tenant_id = public.current_tenant_id()
    )
  );

create policy "Inventory movements — insert"
  on inventory_movements
  for insert
  with check (
    public.is_super_admin()
    or (
      exists (
        select 1 from products p
        where p.id = inventory_movements.product_id
          and p.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );

create policy "Inventory movements — update"
  on inventory_movements
  for update
  using (
    public.is_super_admin()
    or exists (
      select 1 from products p
      where p.id = inventory_movements.product_id
        and p.tenant_id = public.current_tenant_id()
    )
  )
  with check (
    public.is_super_admin()
    or (
      exists (
        select 1 from products p
        where p.id = inventory_movements.product_id
          and p.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );

create policy "Inventory movements — delete"
  on inventory_movements
  for delete
  using (
    public.is_super_admin()
    or (
      exists (
        select 1 from products p
        where p.id = inventory_movements.product_id
          and p.tenant_id = public.current_tenant_id()
      )
      and public.current_user_role() in ('owner', 'manager')
    )
  );
