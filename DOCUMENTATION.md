# MyBusiness Platform — Complete Documentation

## 1. Project Overview

MyBusiness is a **multi-tenant SaaS business commerce platform** that enables business owners to create and manage professional websites, online stores, and business management systems — all from a single admin portal. No coding required.

### Who It Serves

| Audience | Description |
|---|---|
| **Business Owners** | Create and manage their business storefront, products, orders, customers, inventory, and staff |
| **Super Admins** | Manage all tenants, users, subscriptions, and platform-wide settings |
| **Customers** | Browse storefronts, view products, place orders, and interact with businesses |

### Key Capabilities

- **Three-portal architecture**: Super Admin panel, Tenant Admin panel, Public Storefront
- **21 business types**: Restaurant, Café, Bakery, Grocery, Electronics, Clothing, Cosmetics, Pharmacy, Furniture, Bookstore, Mobile Shop, Flower Shop, Pet Shop, Digital Products, Service Business, Facebook Seller, Instagram Seller, Home Business, Wholesale, Local Shop, Custom
- **Dynamic storefronts**: Each tenant gets a branded, customizable public website
- **Role-based access control**: super_admin, owner, manager, cashier, staff
- **Full commerce features**: Products, categories, variants, orders, inventory, customers
- **Content management**: Page builder (JSONB), blogs, banners, announcements, testimonials
- **Modern tech stack**: Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui

---

## 2. Architecture

### 2.1 Multi-Tenant Architecture

The platform uses a **shared database with Row-Level Security (RLS)** approach to multi-tenancy:

- **Tenant isolation** is enforced via Supabase RLS policies that filter all queries by `tenant_id`
- Each tenant (business) is represented by a row in the `tenants` table
- All data tables carry a `tenant_id` foreign key
- RLS policies use JWT claims (`app_metadata.tenant_id` and `app_metadata.role`) to restrict data access
- **Super admins** bypass tenant isolation and can see all data across all tenants
- Owners and managers can only see data belonging to their tenant

**Tenant resolution flow:**
1. User signs in via Supabase Auth
2. JWT contains `app_metadata.tenant_id` and `app_metadata.role`
3. Middleware reads the JWT and redirects users to the appropriate portal
4. Server-side code reads `tenant_id` from the session to scope all queries
5. RLS policies enforce isolation at the database level

### 2.2 Tech Stack

| Category | Technology |
|---|---|
| **Framework** | Next.js 16.2.9 (App Router, Turbopack) |
| **UI Library** | React 19.2.4 |
| **Language** | TypeScript 5.x (strict mode) |
| **Styling** | Tailwind CSS v4 + `tailwindcss-animate` |
| **UI Components** | shadcn/ui (Radix UI primitives) |
| **Database** | Supabase (PostgreSQL) |
| **Authentication** | Supabase Auth (SSR cookie-based sessions) |
| **ORM/Client** | `@supabase/supabase-js` + `@supabase/ssr` |
| **Forms** | React Hook Form 7 + Zod 4 |
| **Tables** | TanStack Table 8 + TanStack Virtual |
| **Data Fetching** | TanStack Query 5 + Server Actions |
| **Charts** | Recharts 3 |
| **Icons** | Lucide React 1 |
| **Notifications** | Sonner (toast) |
| **Themes** | next-themes (light/dark/system) |
| **Animation** | Framer Motion 12 |
| **State** | Zustand 5 |
| **Date** | date-fns 4 |
| **Linting** | ESLint 9 + `eslint-config-next` |
| **Build** | Turbopack (dev), Next.js build (prod) |

### 2.3 Folder Structure

```
my-business-platform/
├── .env.example                  # Environment variables template
├── .env.local                    # Local environment variables
├── .gitignore                    # Git ignore rules
├── eslint.config.mjs             # ESLint configuration
├── next.config.ts                # Next.js configuration (images, server actions)
├── next-env.d.ts                 # Next.js TypeScript declarations
├── package.json                  # Dependencies and scripts
├── postcss.config.mjs            # PostCSS configuration
├── tsconfig.json                 # TypeScript strict configuration
├── vercel.json                   # Vercel deployment configuration
├── public/                       # Static assets
│   ├── next.svg
│   ├── vercel.svg
│   ├── globe.svg
│   ├── window.svg
│   ├── file.svg
│   └── favicon.ico
├── server/                       # Server-specific code
├── supabase/
│   └── migrations/
│       └── 00001_initial_schema.sql  # Complete DB schema with RLS
└── src/
    ├── middleware.ts              # Next.js middleware (auth routing)
    ├── app/                       # Next.js App Router
    │   ├── globals.css            # Tailwind v4 + CSS variables
    │   ├── layout.tsx             # Root layout (fonts, theme provider)
    │   ├── page.tsx               # Landing page
    │   ├── login/
    │   │   └── page.tsx           # Login page (super admin / regular)
    │   ├── admin/                 # Tenant Admin Portal
    │   │   ├── layout.tsx         # Admin layout (sidebar + topbar)
    │   │   ├── sidebar.tsx        # Collapsible sidebar navigation
    │   │   ├── topbar.tsx         # Top bar with user menu
    │   │   ├── admin-provider.tsx # Admin context (sidebar state)
    │   │   ├── dashboard/         # Dashboard with stats
    │   │   ├── products/          # Product list + new product
    │   │   ├── categories/        # Category management
    │   │   ├── inventory/         # Stock levels + movements
    │   │   ├── orders/            # Order management
    │   │   ├── customers/         # Customer management
    │   │   ├── staff/             # Team member management
    │   │   ├── storefront/        # Storefront content (banners, pages, etc.)
    │   │   ├── reports/           # Business analytics
    │   │   └── settings/          # Business configuration
    │   └── super-admin/           # Super Admin Portal
    │       ├── layout.tsx         # Super admin layout
    │       ├── sidebar.tsx        # Super admin sidebar
    │       ├── topbar.tsx         # Super admin top bar
    │       ├── dashboard/         # Platform-level dashboard
    │       ├── tenants/           # Tenant list, detail, create
    │       ├── users/             # All users across tenants
    │       ├── subscriptions/     # Plan management
    │       ├── analytics/         # Platform analytics
    │       ├── activity/          # Activity log
    │       └── settings/          # Platform settings
    ├── actions/                   # Server Actions
    │   ├── auth.ts                # Auth actions (signIn, signOut, tenant CRUD)
    │   └── products.ts            # Product/category CRUD actions
    ├── components/ui/             # shadcn/ui components (22 total)
    │   ├── avatar.tsx
    │   ├── badge.tsx
    │   ├── button.tsx
    │   ├── card.tsx
    │   ├── checkbox.tsx
    │   ├── collapsible.tsx
    │   ├── command.tsx
    │   ├── dialog.tsx
    │   ├── dropdown-menu.tsx
    │   ├── input.tsx
    │   ├── label.tsx
    │   ├── popover.tsx
    │   ├── scroll-area.tsx
    │   ├── select.tsx
    │   ├── separator.tsx
    │   ├── sheet.tsx
    │   ├── sonner.tsx
    │   ├── switch.tsx
    │   ├── table.tsx
    │   ├── tabs.tsx
    │   ├── textarea.tsx
    │   └── tooltip.tsx
    ├── features/                  # Feature modules
    │   ├── auth/components/sign-in-form.tsx
    │   ├── products/components/product-form.tsx
    │   ├── products/components/products-table.tsx
    │   ├── categories/components/categories-table.tsx
    │   ├── inventory/components/inventory-table.tsx
    │   ├── orders/components/orders-table.tsx
    │   ├── customers/components/customers-table.tsx
    │   ├── staff/components/staff-table.tsx
    │   ├── dashboard/components/dashboard-client.tsx
    │   ├── reports/components/reports-client.tsx
    │   ├── settings/components/settings-client.tsx
    │   └── storefront/components/storefront-client.tsx
    ├── lib/
    │   ├── constants.ts           # Business types, modules, nav items, enums
    │   ├── utils.ts               # cn(), formatCurrency(), slugify(), etc.
    │   └── supabase/
    │       ├── client.ts          # Browser Supabase client
    │       ├── server.ts          # Server Supabase client + helpers
    │       └── middleware.ts      # Session middleware for route protection
    ├── schemas/
    │   └── index.ts               # Zod validation schemas (all entities)
    └── types/
        ├── database.ts            # Database-type mapped types (all 18 tables)
        └── index.ts               # Application TypeScript interfaces
```

---

## 3. Three Portals

### 3.1 Super Admin Portal (`/super-admin/*`)

The Super Admin Portal is the command center for platform administrators. It is accessible only to users with the `super_admin` role.

**Credentials:** `rudra` / `rudra`

**Routes:**

| Route | Purpose |
|---|---|
| `/super-admin/dashboard` | Platform overview: total tenants, active/suspended counts, recent tenants |
| `/super-admin/tenants` | List all tenants with search and pagination |
| `/super-admin/tenants/new` | Create a new tenant account (owner email, password, business type, plan) |
| `/super-admin/tenants/[id]` | Tenant detail view: stats, team members, edit details, danger zone actions |
| `/super-admin/users` | View all users across all tenants with their roles |
| `/super-admin/subscriptions` | Plan distribution overview (Free/Basic/Pro/Enterprise) |
| `/super-admin/analytics` | Platform-wide metrics (new tenants, active users, churn, ARPU) |
| `/super-admin/activity` | Platform activity log |
| `/super-admin/settings` | Global platform configuration (name, support email, registration toggle, defaults) |

**Actions available:**

| Action | Function | Description |
|---|---|---|
| `createTenantAccount` | `auth.ts:79` | Creates auth user + tenant + profile in a transaction |
| `suspendTenant` | `auth.ts:145` | Sets tenant status to `suspended` |
| `activateTenant` | `auth.ts:159` | Sets tenant status to `active` |
| `deleteTenant` | `auth.ts:173` | Soft-deletes (sets `deleted_at` and `cancelled` status) |
| `updateTenant` | `auth.ts:213` | Updates name, business_type, plan, status |
| `resetUserPassword` | `auth.ts:201` | Resets any user's password via admin API |
| `changeTenantPlan` | `auth.ts:187` | Changes a tenant's subscription plan |

**Layout components:**
- `layout.tsx`: Checks session + super_admin role, renders sidebar + topbar
- `sidebar.tsx`: Shield icon branding, collapsible nav with 7 items, "Switch to Tenant View" link
- `topbar.tsx`: Shield icon, "Super Admin Panel" label, tenant search, user dropdown with settings/switch/signout

### 3.2 Admin / Tenant Portal (`/admin/*`)

The Admin Portal is the business owner's workspace. Every authenticated user who is not a super admin is redirected here. Each page automatically scopes data to the user's `tenant_id`.

**Roles:**

| Role | Description |
|---|---|
| `owner` | Full access to all features |
| `manager` | Can manage products, orders, and customers |
| `cashier` | Can process orders and payments |
| `staff` | Read-only access to most features |

**Routes:**

| Route | Roles | Purpose |
|---|---|---|
| `/admin/dashboard` | All | Business overview with revenue, orders, products, customers stats |
| `/admin/products` | owner, manager | Product catalog with table listing |
| `/admin/products/new` | owner, manager | Create new product with form |
| `/admin/categories` | owner, manager | Category management with table |
| `/admin/inventory` | owner, manager | Stock levels + inventory movements |
| `/admin/orders` | owner, manager, cashier | Order management with status tracking |
| `/admin/customers` | owner, manager | Customer management with loyalty points |
| `/admin/staff` | owner | Team member management and invitations |
| `/admin/storefront` | owner | Storefront content: banners, announcements, testimonials, pages |
| `/admin/settings` | owner | General settings, business details, notifications |
| `/admin/reports` | owner, manager | Business analytics and insights |

**Layout components:**
- `layout.tsx`: Checks session + non-super_admin role, wraps in `AdminProvider`
- `sidebar.tsx`: Collapsible sidebar with 10 nav items, icons from Lucide, collapses to icon-only
- `topbar.tsx`: Search bar, notification bell, user avatar dropdown (settings, sign out)
- `admin-provider.tsx`: React Context for sidebar open/close state

### 3.3 Public Storefront (`/[slug]/*`)

Each tenant gets a public-facing storefront accessible via URL slug. The storefront renders the tenant's branding, products, categories, and custom content dynamically.

**Routes (7 total):**

| Route | Purpose |
|---|---|
| `/[slug]` | Tenant home page with hero, featured products, announcements |
| `/[slug]/products` | Product catalog with filtering and search |
| `/[slug]/product/[id]` | Product detail page with variants |
| `/[slug]/category/[categorySlug]` | Category-specific product listing |
| `/[slug]/cart` | Shopping cart with quantity controls, remove items, order summary |
| `/[slug]/checkout` | Checkout flow with customer info form, order creation |

**Features:**
- Dynamic tenant lookup by slug from URL
- Renders tenant-specific theme colors, logo, and brand assets
- Displays products, categories, banners, announcements, testimonials
- Fully responsive and mobile-first design

---

## 4. Database Schema (18 Tables)

All tables are defined in `supabase/migrations/00001_initial_schema.sql` with full TypeScript types in `src/types/database.ts`.

### 4.1 `tenants`

The cornerstone of multi-tenancy. Each row represents a business.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Unique tenant identifier |
| `name` | `text` | NOT NULL | Business name |
| `slug` | `text` | NOT NULL, unique index (where deleted_at IS NULL) | URL-friendly identifier |
| `business_type` | `text` | | Type from BUSINESS_TYPES enum |
| `subdomain` | `text` | UNIQUE | Subdomain for tenant access |
| `custom_domain` | `text` | | Custom domain (e.g., store.example.com) |
| `logo_url` | `text` | | URL to tenant logo |
| `brand_colors` | `jsonb` | | Theme colors (primary, secondary, accent) |
| `plan` | `text` | (application-level) | Subscription plan: free, basic, pro, enterprise |
| `status` | `text` | (application-level) | active, suspended, trial, cancelled |
| `trial_ends_at` | `timestamptz` | (application-level) | Trial expiration date |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |
| `updated_at` | `timestamptz` | NOT NULL, default `now()` | Last update timestamp (auto-updated by trigger) |
| `deleted_at` | `timestamptz` | | Soft-delete timestamp |

**RLS:** Super admins can see all; regular users see only their own tenant.

### 4.2 `profiles`

Links `auth.users` to tenants with role assignments.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Profile identifier |
| `user_id` | `uuid` | NOT NULL, FK → `auth.users(id)` ON DELETE CASCADE | Supabase auth user |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Associated tenant |
| `role` | `text` | NOT NULL, CHECK IN (`super_admin`, `owner`, `manager`, `cashier`, `staff`) | User role |
| `full_name` | `text` | | Display name |
| `avatar_url` | `text` | | Avatar image URL |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |

**Indexes:** `user_id`, `tenant_id`

### 4.3 `categories`

Hierarchical product categories with self-referencing parent.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Category identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `name` | `text` | NOT NULL | Category name |
| `slug` | `text` | NOT NULL | URL-friendly name |
| `description` | `text` | | Category description |
| `image_url` | `text` | | Category image |
| `parent_id` | `uuid` | FK → `categories(id)` ON DELETE SET NULL | Self-referencing parent |
| `is_featured` | `boolean` | NOT NULL, default `false` | Featured flag for storefront |
| `sort_order` | `integer` | NOT NULL, default `0` | Display order |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |

### 4.4 `products`

Core product entity with comprehensive fields.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Product identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `name` | `text` | NOT NULL | Product name |
| `slug` | `text` | NOT NULL | URL-friendly name |
| `description` | `text` | | Full product description |
| `short_description` | `text` | | Brief listing description |
| `sku` | `text` | | Stock keeping unit |
| `barcode` | `text` | | UPC/EAN barcode |
| `cost_price` | `numeric` | | Wholesale/cost price |
| `selling_price` | `numeric` | NOT NULL | Retail price |
| `discount_percent` | `numeric` | | Discount percentage |
| `tax_rate` | `numeric` | | Applicable tax rate |
| `stock_quantity` | `integer` | NOT NULL, default `0` | Current stock count |
| `low_stock_threshold` | `integer` | | Alert threshold |
| `status` | `text` | NOT NULL, default `draft`, CHECK (`draft`, `published`, `archived`) | Product visibility |
| `is_featured` | `boolean` | NOT NULL, default `false` | Featured on storefront |
| `is_new_arrival` | `boolean` | NOT NULL, default `false` | New arrival badge |
| `is_best_seller` | `boolean` | NOT NULL, default `false` | Best seller badge |
| `category_id` | `uuid` | FK → `categories(id)` ON DELETE SET NULL | Product category |
| `brand` | `text` | | Brand name |
| `images` | `jsonb` | NOT NULL, default `[]` | Array of image URLs |
| `weight` | `numeric` | | Product weight |
| `dimensions` | `jsonb` | | `{length, width, height, unit}` |
| `product_type` | `text` | NOT NULL, default `physical` | physical, digital, food_menu, service, package, gift_card, booking |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |
| `updated_at` | `timestamptz` | NOT NULL, default `now()` | Last update timestamp |

### 4.5 `product_variants`

Supports product variations (size, color, etc.).

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Variant identifier |
| `product_id` | `uuid` | NOT NULL, FK → `products(id)` ON DELETE CASCADE | Parent product |
| `name` | `text` | | Variant name (e.g., "Large Red") |
| `sku` | `text` | | Variant-specific SKU |
| `price` | `numeric` | | Override price (null = use product price) |
| `stock` | `integer` | NOT NULL, default `0` | Variant-specific stock |
| `attributes` | `jsonb` | NOT NULL, default `{}` | `{"size": "L", "color": "Red"}` |

### 4.6 `product_types`

Custom product type definitions per tenant.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Type identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `name` | `text` | NOT NULL | Type name |
| `config` | `jsonb` | NOT NULL, default `{}` | Type configuration |

### 4.7 `orders`

Order records with financial breakdown.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Order identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `order_number` | `text` | NOT NULL, UNIQUE index | Human-readable order ID |
| `customer_id` | `uuid` | FK → `customers(id)` ON DELETE SET NULL | Associated customer |
| `status` | `text` | NOT NULL, default `pending` | pending, processing, preparing, ready, completed, cancelled, refunded |
| `payment_status` | `text` | NOT NULL, default `pending` | pending, paid, partially_paid, refunded, failed |
| `payment_method` | `text` | | cash, card, digital_wallet, bank_transfer, credit |
| `subtotal` | `numeric` | NOT NULL, default `0` | Subtotal before tax/discount |
| `tax_total` | `numeric` | NOT NULL, default `0` | Total tax |
| `discount_total` | `numeric` | NOT NULL, default `0` | Total discount |
| `total` | `numeric` | NOT NULL, default `0` | Grand total |
| `notes` | `text` | | Order notes |
| `delivery_address` | `jsonb` | | Delivery address object |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |
| `updated_at` | `timestamptz` | NOT NULL, default `now()` | Last update timestamp |

### 4.8 `order_items`

Line items belonging to orders.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Item identifier |
| `order_id` | `uuid` | NOT NULL, FK → `orders(id)` ON DELETE CASCADE | Parent order |
| `product_id` | `uuid` | NOT NULL, FK → `products(id)` ON DELETE SET NULL | Product reference |
| `variant_id` | `uuid` | FK → `product_variants(id)` ON DELETE SET NULL | Variant reference |
| `quantity` | `integer` | NOT NULL, default `1` | Quantity ordered |
| `unit_price` | `numeric` | | Price per unit at time of order |
| `total_price` | `numeric` | | Line item total |
| `special_instructions` | `text` | | Customer instructions |

### 4.9 `customers`

Customer records with loyalty tracking.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Customer identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `email` | `text` | | Email address |
| `phone` | `text` | | Phone number |
| `full_name` | `text` | | Customer name |
| `loyalty_points` | `integer` | NOT NULL, default `0` | Accumulated loyalty points |
| `notes` | `text` | | Staff notes |
| `tags` | `jsonb` | NOT NULL, default `[]` | Customer tags |
| `addresses` | `jsonb` | NOT NULL, default `[]` | Array of address objects |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |

### 4.10 `inventory_movements`

Audit trail for stock changes.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Movement identifier |
| `product_id` | `uuid` | NOT NULL, FK → `products(id)` ON DELETE CASCADE | Product reference |
| `quantity_change` | `integer` | NOT NULL | Positive = addition, negative = removal |
| `type` | `text` | NOT NULL, CHECK (`purchase`, `sale`, `adjustment`, `return`) | Movement type |
| `note` | `text` | | Reason/note |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Timestamp |

### 4.11 `suppliers`

Vendor/supplier management.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Supplier identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `name` | `text` | NOT NULL | Supplier name |
| `contact` | `text` | | Contact person |
| `email` | `text` | | Email address |
| `phone` | `text` | | Phone number |
| `address` | `text` | | Physical address |

### 4.12 `pages`

Custom pages with JSONB content for the page builder.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Page identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `title` | `text` | NOT NULL | Page title |
| `slug` | `text` | NOT NULL | URL slug |
| `content` | `jsonb` | NOT NULL, default `{}` | JSONB page content (page builder data) |
| `seo` | `jsonb` | | SEO metadata (meta_title, meta_description) |
| `is_published` | `boolean` | NOT NULL, default `false` | Published status |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |

### 4.13 `blogs`

Blog/post management.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Blog identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `title` | `text` | NOT NULL | Blog post title |
| `slug` | `text` | NOT NULL | URL slug |
| `content` | `text` | | Blog content (HTML/markdown) |
| `excerpt` | `text` | | Short summary |
| `featured_image` | `text` | | Featured image URL |
| `seo` | `jsonb` | | SEO metadata |
| `published_at` | `timestamptz` | | Publication date |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |

### 4.14 `banners`

Hero and promotional banners for the storefront.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Banner identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `title` | `text` | | Banner title |
| `image_url` | `text` | | Banner image URL |
| `link_url` | `text` | | Click-through URL |
| `position` | `text` | NOT NULL, default `hero` | Display position (hero, sidebar, etc.) |
| `sort_order` | `integer` | NOT NULL, default `0` | Display order |
| `is_active` | `boolean` | NOT NULL, default `true` | Active toggle |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |

### 4.15 `announcements`

Site-wide announcement bars.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Announcement identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `message` | `text` | NOT NULL | Announcement text |
| `is_active` | `boolean` | NOT NULL, default `true` | Active toggle |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |

### 4.16 `testimonials`

Customer reviews and testimonials.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Testimonial identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `customer_name` | `text` | NOT NULL | Review author name |
| `content` | `text` | NOT NULL | Testimonial content |
| `rating` | `integer` | CHECK (1-5) | Star rating |
| `image_url` | `text` | | Customer photo URL |

### 4.17 `settings`

Key-value configuration store per tenant.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Setting identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `key` | `text` | NOT NULL | Setting key |
| `value` | `jsonb` | | Setting value (any JSON) |
| `category` | `text` | | Setting category |

**Unique index:** `(tenant_id, key)` — prevents duplicate keys per tenant.

### 4.18 `invitations`

Staff invitation system.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Invitation identifier |
| `tenant_id` | `uuid` | NOT NULL, FK → `tenants(id)` ON DELETE CASCADE | Tenant scope |
| `email` | `text` | NOT NULL | Invitee email |
| `role` | `text` | | Intended role |
| `token` | `text` | NOT NULL, UNIQUE index | Secure invitation token |
| `expires_at` | `timestamptz` | NOT NULL | Expiration timestamp |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | Creation timestamp |

---

## 5. Business Types (21 Supported)

The platform supports 21 business types, each with an associated set of modules. Defined in `src/lib/constants.ts:3-25`.

| # | Value | Label | Icon | Enabled Modules |
|---|---|---|---|---|
| 1 | `restaurant` | Restaurant | `Utensils` | pos, inventory, kitchen, reservations, delivery, coupons, loyalty, crm |
| 2 | `cafe` | Café | `Coffee` | pos, inventory, kitchen, loyalty, crm |
| 3 | `bakery` | Bakery | `Cake` | pos, inventory, crm, delivery |
| 4 | `grocery` | Grocery Store | `ShoppingCart` | inventory, coupons, delivery, crm |
| 5 | `electronics` | Electronics Store | `Monitor` | inventory, coupons, delivery, crm |
| 6 | `clothing` | Clothing & Fashion | `Shirt` | inventory, coupons, delivery, crm |
| 7 | `cosmetics` | Cosmetics | `Sparkles` | inventory, coupons, crm |
| 8 | `pharmacy` | Pharmacy | `Pill` | inventory, delivery, crm |
| 9 | `furniture` | Furniture Store | `Sofa` | inventory, delivery, crm |
| 10 | `bookstore` | Book Store | `BookOpen` | inventory, crm |
| 11 | `mobileshop` | Mobile Shop | `Smartphone` | inventory, crm |
| 12 | `flowershop` | Flower Shop | `Flower2` | inventory, delivery, crm |
| 13 | `petshop` | Pet Shop | `PawPrint` | inventory, crm |
| 14 | `digital` | Digital Products | `Download` | crm, coupons |
| 15 | `service` | Service Business | `Briefcase` | booking, crm, marketing |
| 16 | `facebook_seller` | Facebook Seller | `MessageCircle` | crm, marketing, coupons |
| 17 | `instagram_seller` | Instagram Seller | `Camera` | crm, marketing |
| 18 | `home_business` | Home Business | `Home` | crm |
| 19 | `wholesale` | Wholesale Business | `Package` | inventory, crm |
| 20 | `localshop` | Local Shop | `Store` | pos, inventory, crm |
| 21 | `custom` | Custom | `Settings` | crm |

### Available Modules (16 total)

Defined in `src/lib/constants.ts:70-87`:

- `pos` — Point of Sale system
- `inventory` — Inventory Management
- `crm` — Customer Relationship Management
- `accounting` — Financial Management
- `kitchen` — Kitchen Display System
- `reservations` — Table Reservations
- `booking` — Service Appointment Booking
- `blog` — Blog Management
- `cms` — Content Management System
- `marketing` — Marketing Tools
- `coupons` — Coupons & Discounts
- `affiliate` — Affiliate Marketing
- `loyalty` — Customer Loyalty & Rewards
- `subscriptions` — Recurring Payments
- `delivery` — Delivery Management
- `marketplace` — Multi-Vendor Marketplace

---

## 6. Authentication & Authorization

### 6.1 How Auth Works

Authentication is handled by **Supabase Auth** with server-side cookie-based sessions using `@supabase/ssr`.

**Auth flow:**
1. User submits credentials via `SignInForm` (client component)
2. Form calls `signIn()` server action (`src/actions/auth.ts:12`)
3. Server action validates input with Zod (`signInSchema`), calls `supabase.auth.signInWithPassword()`
4. On success, the Supabase session is stored in HTTP-only cookies
5. JWT contains `app_metadata.tenant_id` and `app_metadata.role`
6. Middleware (`src/middleware.ts`) runs on every request to:
   - Refresh the session cookie
   - Redirect unauthenticated users to `/login`
   - Redirect super_admin users to `/super-admin/*`
   - Redirect regular users to `/admin/*`
   - Super_admin can access `/admin/*` routes (tenant selector dropdown appears in sidebar)

### 6.2 Role System

| Role | Level | Description |
|---|---|---|
| `super_admin` | Platform | Full access to all tenants, users, settings. Can create/suspend/delete tenants |
| `owner` | Tenant | Full access to all features within their tenant |
| `manager` | Tenant | Can manage products, orders, and customers (no staff management) |
| `cashier` | Tenant | Can process orders and payments |
| `staff` | Tenant | Read-only access to most features |

### 6.3 Middleware Routing Logic (`src/middleware.ts:4-80`)

```
Request → Middleware
  ├─ No user session →
  │   ├─ Requested /super-admin/* → Redirect to /login?role=super_admin
  │   ├─ Requested /admin/* → Redirect to /login
  │   └─ Otherwise → Allow (public routes, storefront)
  ├─ Has user session →
  │   ├─ Requested /super-admin/* but role ≠ super_admin → Redirect to /admin/dashboard
  │   ├─ Requested /admin/* → Allow (super_admin sees tenant selector in sidebar)
  │   └─ Requested /login or /reset-password →
  │       ├─ role = super_admin → Redirect to /super-admin/dashboard
  │       └─ Otherwise → Redirect to /admin/dashboard
  └─ Otherwise → Allow request
```

### 6.4 RLS Policies

All 18 tables have RLS enabled. The migration (`00001_initial_schema.sql`) defines:

**Helper functions (created in database, `public` schema):**
- `public.current_tenant_id()` — Extracts `tenant_id` from JWT `app_metadata`
- `public.current_user_role()` — Extracts `role` from JWT `app_metadata`
- `public.is_super_admin()` — Returns `true` if role is `super_admin`

> **Note:** These were moved from `auth.` to `public.` schema because the Supabase SQL editor denies writes to `auth.` schema. All RLS policies reference `public.` versions.

**Tenant table policies:**
- SELECT: super_admin OR id = own tenant_id
- INSERT: super_admin OR owner role
- UPDATE: super_admin OR (own tenant AND owner/manager)
- DELETE: super_admin only

**Tenant-scoped tables (profiles, categories, products, etc.):**
Generated dynamically via PL/pgSQL loop:
- SELECT: super_admin OR tenant_id = current_tenant_id()
- INSERT: super_admin OR (tenant_id = current_tenant_id() AND role IN ('owner', 'manager'))
- UPDATE: super_admin OR tenant_id = current_tenant_id()
- DELETE: super_admin OR (tenant_id = current_tenant_id() AND role IN ('owner', 'manager'))

**Indirectly-scoped tables:**
- `order_items` — Scoped via JOIN to `orders.tenant_id`
- `product_variants` — Scoped via JOIN to `products.tenant_id`
- `inventory_movements` — Scoped via JOIN to `products.tenant_id`

---

## 7. Server Actions

All server actions are defined in `src/actions/`. They are marked with `"use server"` and can be called directly from client components.

> **Note on Admin API access:** Operations that modify `auth.users` or bypass RLS use `createServiceRoleClient()` (defined in `src/lib/supabase/server.ts`) which authenticates with `SUPABASE_SERVICE_ROLE_KEY`. Regular session-based operations use `createServerSupabaseClient()`.

### 7.1 Auth Actions (`src/actions/auth.ts`)

#### `signIn(formData: FormData)`
- **Purpose:** Authenticate user with email/password
- **Validation:** `signInSchema` (email + password min 8 chars)
- **Returns:** `{ error: string | null, data: AuthResponse | null }`

#### `signOut()`
- **Purpose:** Sign out the current user
- **Returns:** Redirects to `/login`

#### `resetPassword(formData: FormData)`
- **Purpose:** Send password reset email via Supabase Auth
- **Returns:** `{ error: string | null, message?: string }`

#### `updateProfile(formData: FormData)`
- **Purpose:** Update the current user's profile (full_name, avatar_url)
- **Auth:** Requires session
- **Returns:** `{ error: string | null }`

#### `createTenantAccount(formData: FormData)`
- **Purpose:** Create a new tenant with owner account
- **Auth:** Requires `super_admin`
- **Process:**
  1. Validate required fields (email, password, fullName, businessName, businessType)
  2. Create tenant row first (to get `tenant_id`)
  3. Create auth user via `createServiceRoleClient().auth.admin.createUser()` with `email_confirm: true` and `app_metadata` containing `tenant_id` and `role: owner`
  4. Create profile row for the new owner
  5. On any failure, roll back previous operations
- **Returns:** `{ error: string | null, data?: { user, tenant } }`

#### `suspendTenant(tenantId: string)`
- **Purpose:** Set tenant status to `suspended`
- **Auth:** Requires `super_admin`

#### `activateTenant(tenantId: string)`
- **Purpose:** Set tenant status to `active`
- **Auth:** Requires `super_admin`

#### `deleteTenant(tenantId: string)`
- **Purpose:** Soft-delete a tenant by setting `deleted_at` and `status: cancelled`
- **Auth:** Requires `super_admin`

#### `changeTenantPlan(tenantId: string, plan: string)`
- **Purpose:** Change a tenant's subscription plan
- **Auth:** Requires `super_admin`

#### `resetUserPassword(userId: string, newPassword: string)`
- **Purpose:** Reset any user's password via `createServiceRoleClient()`
- **Auth:** Requires `super_admin`
- **Returns:** `{ error: string | null }`

#### `updateTenant(formData: FormData)`
- **Purpose:** Update tenant name, business_type, plan, status
- **Auth:** Requires `super_admin`
- **Returns:** `{ error: string | null }`

### 7.2 Product & Category Actions (`src/actions/products.ts`)

| Action | Purpose |
|---|---|
| `createProduct(formData)` | Create a new product with Zod validation |
| `updateProduct(id, formData)` | Update product fields |
| `deleteProduct(id)` | Delete product (cascades to variants & inventory) |
| `createCategory(formData)` | Create a new category |

### 7.3 Settings Actions (`src/actions/settings.ts`)

| Action | Purpose |
|---|---|
| `updateBusinessName(formData)` | Update tenant business name |
| `updateContactInfo(formData)` | Update email, phone, address |

### 7.4 Storefront Actions (`src/actions/storefront.ts`)

| Action | Purpose |
|---|---|
| `createBanner(formData)` | Add hero banner |
| `toggleBanner(id, isActive)` | Activate/deactivate banner |
| `deleteBanner(id)` | Delete banner |
| `createAnnouncement(formData)` | Add site-wide announcement |
| `toggleAnnouncement(id, isActive)` | Activate/deactivate announcement |
| `deleteAnnouncement(id)` | Delete announcement |
| `createTestimonial(formData)` | Add customer testimonial |
| `deleteTestimonial(id)` | Delete testimonial |
| `createPage(formData)` | Create static page |
| `togglePage(id, isPublished)` | Publish/unpublish page |
| `deletePage(id)` | Delete page |

### 7.5 Order Actions (`src/actions/orders.ts`)

| Action | Purpose |
|---|---|
| `updateOrderStatus(orderId, status)` | Update order status (pending→processing→ready→completed) |
| `updatePaymentStatus(orderId, paymentStatus)` | Update payment status (pending→paid→failed→refunded) |

### 7.6 Setup Actions (`src/actions/setup.ts`)

| Action | Purpose |
|---|---|
| `setupSuperAdmin()` | One-click super admin creation via `createServiceRoleClient()` |
| `checkSuperAdminExists()` | Check if super admin profile exists |

### 7.7 Login Page (`/login`)

The login form has a **"User ID / Email"** field (not restricted to email format) so super admins can sign in with `rudra`, `rudr@Rudra.com`, or any identifier stored in `auth.users.email`.

### 7.8 Server Utilities (`src/lib/supabase/server.ts`)

| Function | Purpose |
|---|---|
| `createServerSupabaseClient()` | Session-based client using anon key + cookies |
| `createServiceRoleClient()` | Admin client using `SUPABASE_SERVICE_ROLE_KEY` (bypasses RLS) |
| `getSession()` | Get current user session |
| `getUserRole()` | Extract role from `app_metadata` |
| `isSuperAdmin()` | Check if current user is super_admin |
- **Validation:** `categorySchema`

### 7.3 Zod Validation Schemas (`src/schemas/index.ts`)

| Schema | Fields | Used By |
|---|---|---|
| `signUpSchema` | email, password, fullName, businessName, businessType | Registration |
| `signInSchema` | email, password | Sign in |
| `resetPasswordSchema` | email | Password reset |
| `productSchema` | name, slug, description, selling_price, stock_quantity, status, images, product_type, etc. | createProduct, updateProduct |
| `categorySchema` | name, slug, description, image_url, parent_id, is_featured | createCategory |
| `customerSchema` | full_name, email, phone, notes, tags | Customer CRUD |
| `orderSchema` | customer_id, status, payment_status, payment_method, notes, delivery_address, items | Order CRUD |
| `staffSchema` | email, full_name, role | Staff invitation |
| `bannerSchema` | title, image_url, link_url, position, sort_order, is_active | Banner management |
| `blogSchema` | title, slug, content, excerpt, featured_image, seo, published_at | Blog management |
| `pageSchema` | title, slug, content, seo, is_published | Page builder |
| `settingSchema` | key, value, category | Settings |
| `profileSchema` | full_name, avatar_url | Profile update |

---

## 8. UI Components (shadcn/ui)

22 reusable UI components in `src/components/ui/`, built on Radix UI primitives:

| Component | Primitive | Description |
|---|---|---|
| `avatar.tsx` | `@radix-ui/react-avatar` | User avatar with fallback initials |
| `badge.tsx` | — | Status/information badge with variants (default, secondary, success, warning, destructive) |
| `button.tsx` | `@radix-ui/react-slot` | Button with variants (default, destructive, outline, secondary, ghost, link) and sizes |
| `card.tsx` | — | Card container with header, content, description, title, footer |
| `checkbox.tsx` | `@radix-ui/react-checkbox` | Checkbox input |
| `collapsible.tsx` | `@radix-ui/react-collapsible` | Collapsible/expandable section |
| `command.tsx` | `cmdk` | Command palette / search input |
| `dialog.tsx` | `@radix-ui/react-dialog` | Modal dialog |
| `dropdown-menu.tsx` | `@radix-ui/react-dropdown-menu` | Dropdown menu with items, separators, labels |
| `input.tsx` | — | Text input with styling |
| `label.tsx` | `@radix-ui/react-label` | Form label |
| `popover.tsx` | `@radix-ui/react-popover` | Popover overlay |
| `scroll-area.tsx` | `@radix-ui/react-scroll-area` | Custom scrollable area |
| `select.tsx` | `@radix-ui/react-select` | Select dropdown with groups and items |
| `separator.tsx` | `@radix-ui/react-separator` | Visual separator |
| `sheet.tsx` | `@radix-ui/react-dialog` | Slide-in panel (mobile drawer) |
| `sonner.tsx` | `sonner` | Toast notification component |
| `switch.tsx` | `@radix-ui/react-switch` | Toggle switch |
| `table.tsx` | — | Table with header, body, row, cell, head |
| `tabs.tsx` | `@radix-ui/react-tabs` | Tabbed interface |
| `textarea.tsx` | — | Multi-line text input |
| `tooltip.tsx` | `@radix-ui/react-tooltip` | Tooltip on hover |

### Utility Libraries
- `class-variance-authority` (cva) — Component variant management
- `clsx` + `tailwind-merge` — Class name merging (`cn()` utility)
- `tailwindcss-animate` — Animation plugin

---

## 9. Business Type Engine

The Business Type Engine is a configuration-driven system that maps business types to feature modules.

### Definition (`src/lib/constants.ts`)

```typescript
export const BUSINESS_TYPES = [
  { value: "restaurant", label: "Restaurant", description: "...", icon: "Utensils" },
  // ... 20 more
]

export const BUSINESS_TYPE_MODULES: Record<string, string[]> = {
  restaurant: ["pos", "inventory", "kitchen", "reservations", "delivery", "coupons", "loyalty", "crm"],
  cafe: ["pos", "inventory", "kitchen", "loyalty", "crm"],
  // ...
}
```

### How It Works

1. When a super admin creates a tenant, they select a business type
2. The type is stored in `tenants.business_type`
3. The UI can use `BUSINESS_TYPE_MODULES[businessType]` to determine which modules to show/hide
4. Modules control which features are available in the admin panel and storefront
5. The engine allows the platform to be relevant for diverse business verticals while maintaining a single codebase

### Module Mapping

See Section 5 for the complete matrix of 21 business types → 16 module mappings.

---

## 10. Page Builder Concept

The platform includes a JSONB-based page builder for creating custom storefront pages.

### Storage

Pages are stored in the `pages` table:
- `content` column is `jsonb` — stores the page structure as a JSON tree of sections/blocks
- `seo` column is `jsonb` — stores SEO metadata (meta_title, meta_description)

### Example JSONB Content Structure

```json
{
  "sections": [
    {
      "type": "hero",
      "props": {
        "title": "Welcome to Our Store",
        "subtitle": "Discover amazing products",
        "backgroundImage": "https://..."
      }
    },
    {
      "type": "features",
      "props": {
        "columns": 3,
        "items": [
          { "title": "Free Shipping", "description": "..." },
          { "title": "24/7 Support", "description": "..." },
          { "title": "Easy Returns", "description": "..." }
        ]
      }
    },
    {
      "type": "cta",
      "props": {
        "title": "Get Started Today",
        "buttonText": "Shop Now",
        "buttonUrl": "/products"
      }
    }
  ]
}
```

### Rendering

The storefront renders pages by:
1. Looking up the page by slug
2. Parsing the JSONB content
3. Rendering each section component based on its `type` field
4. Applying any custom CSS/styling defined in the content

### Current Status

The page builder infrastructure (storage, schema, admin UI list) is in place. The visual drag-and-drop builder UI and storefront renderer are under development.

---

## 11. Security

### 11.1 Row-Level Security (RLS)

RLS is the primary data isolation mechanism. Key points:
- Enabled on all 18 tables
- Uses JWT claims (`tenant_id`, `role`) from Supabase Auth
- Super admin bypasses all tenant restrictions
- Owners/managers can only access their own tenant's data
- Staff and cashiers have more restrictive write permissions
- `order_items`, `product_variants`, `inventory_movements` use JOIN-based scoping

### 11.2 Input Validation with Zod

All server actions validate input using Zod schemas defined in `src/schemas/index.ts`:
- Type coercion and sanitization
- Error messages returned to client for display in toast notifications
- Prevents malformed or malicious data from reaching the database

### 11.3 Server-Side Auth Checks

Every server action performs auth checks:
- `getSession()` or `getTenantId()` at the top of each action
- `isSuperAdmin()` check for privileged operations
- Tenant ID extraction from session metadata for data scoping
- Middleware enforces route-level access control

### 11.4 Environment Variables

Required variables (see `.env.example`):
```
NEXT_PUBLIC_SUPABASE_URL=          # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=     # Supabase anonymous/public key
SUPABASE_SERVICE_ROLE_KEY=         # Service role key (admin operations)
NEXT_PUBLIC_APP_URL=               # Application URL (for redirects)
```

**Security practices:**
- `.env.local` is gitignored
- Service role key is server-only (never exposed to client)
- Anonymous key is safe for client-side use (RLS enforces permissions)
- Server actions run exclusively on the server

### 11.5 Additional Measures
- Server Action `bodySizeLimit: "2mb"` prevents large payload attacks
- Soft-delete pattern for tenant deletion (prevents accidental data loss)
- Passwords handled entirely by Supabase Auth (never stored in application database)
- Password reset uses Supabase's built-in email flow

---

## 12. Deployment

### 12.1 Vercel Deployment

The project is configured for Vercel deployment via `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["iad1"],
  "functions": {
    "app/**/*.ts": {
      "maxDuration": 10
    }
  }
}
```

**Deployment steps:**
1. Push code to a Git repository (GitHub, GitLab, Bitbucket)
2. Import project in Vercel dashboard
3. Configure environment variables
4. Deploy — Vercel detects Next.js automatically

### 12.2 Required Environment Variables

| Variable | Description | Required |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service_role key | Yes |
| `NEXT_PUBLIC_APP_URL` | Production URL (e.g., https://mybusiness.vercel.app) | Yes |

### 12.3 Database Migration Steps

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Go to SQL Editor in Supabase dashboard
3. Copy and execute each migration file **in order**:
   - `supabase/migrations/00001_initial_schema.sql` — Core tables + RLS + helper functions
   - `supabase/migrations/00002_storefront_schema.sql` — Storefront tables + public policies
   - `supabase/migrations/00003_seed_super_admin.sql` — Super admin account + `create_tenant_account()` function
4. Verify all tables, indexes, triggers, RLS policies, and helper functions are created
5. The super admin user (`rudra`) is created by `00003_seed_super_admin.sql`. If the SQL editor can't insert into `auth.users` directly, run the raw SQL or use the `/setup` page (after starting the app).

---

## 13. Development Guide

### 13.1 How to Run Locally

**Prerequisites:**
- Node.js 20+ (LTS)
- npm 10+
- A Supabase project (free tier works)

**Steps:**

```bash
# 1. Clone the repository
git clone <repository-url>
cd my-business-platform

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials:
#   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
#   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
#   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
#   NEXT_PUBLIC_APP_URL=http://localhost:3000

# 4. Run database migrations (in order)
# Open Supabase SQL Editor and execute:
#   supabase/migrations/00001_initial_schema.sql
#   supabase/migrations/00002_storefront_schema.sql
#   supabase/migrations/00003_seed_super_admin.sql

# 5. Start the development server
npm run dev
```

**Access the application:**
- Landing page: http://localhost:3000
- Login: http://localhost:3000/login (field accepts "User ID / Email")
- Setup (if seed SQL didn't run): http://localhost:3000/setup
- Super Admin: http://localhost:3000/super-admin/dashboard (sign in as rudra/rudra)
- Tenant Admin: http://localhost:3000/admin/dashboard (sign in as a tenant user)
- Storefront: http://localhost:3000/[tenant-slug] (e.g., /demo-store)

### 13.2 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

### 13.3 How to Add New Features

**Adding a new route:**

1. Create a new directory under `src/app/` following Next.js App Router conventions
2. For admin features, add the route under `src/app/admin/`
3. For super admin features, add under `src/app/super-admin/`
4. Create `page.tsx` (server component) and optional client components in `src/features/`

**Adding a new feature module:**

1. Define business logic in `src/actions/` (server actions)
2. Add validation schema in `src/schemas/` (Zod)
3. Create client components in `src/features/<feature-name>/components/`
4. Add database table if needed (create migration in `supabase/migrations/`)
5. Update TypeScript types in `src/types/database.ts` and `src/types/index.ts`
6. Update RLS policies in migration file if adding new tables

### 13.4 How to Add New Business Types

1. Add the type to the `BusinessType` union in `src/types/index.ts:1-22`
2. Add the type definition to `BUSINESS_TYPES` array in `src/lib/constants.ts:3-25`
3. Add module mapping in `BUSINESS_TYPE_MODULES` in `src/lib/constants.ts:89-111`

### 13.5 Code Conventions

**TypeScript:**
- Strict mode enabled (`strict: true` in tsconfig)
- Prefer interfaces over types for object shapes
- Use `type` for unions and utility types
- All files use `"` (double quotes) for strings (configured in ESLint)
- All files end with semicolons

**File naming:**
- Components: PascalCase (`ProductForm.tsx`, `OrdersTable.tsx`)
- Utilities: camelCase (`utils.ts`, `constants.ts`)
- Actions: camelCase (`auth.ts`, `products.ts`)
- Routes: kebab-case for directories, `page.tsx` for pages

**Component patterns:**
- Server Components by default (fetch data directly)
- Client Components when interactivity is needed (`"use client"`)
- Use React Hook Form + Zod for form validation
- Use Sonner toast for user notifications
- Use Lucide icons consistently
- All data tables follow the TanStack Table pattern

**Database conventions:**
- All table IDs are UUID v4 (`gen_random_uuid()`)
- All timestamps use `timestamptz`
- All tables with mutable data have `updated_at` with auto-update trigger
- Foreign keys use `ON DELETE CASCADE` or `ON DELETE SET NULL` as appropriate

**State management:**
- Server state: TanStack Query (React Query v5)
- Form state: React Hook Form
- UI state: React Context (e.g., `AdminProvider`) or Zustand for complex state
- URL state: Next.js search params

### 13.6 Utility Functions (`src/lib/utils.ts`)

| Function | Description |
|---|---|
| `cn(...inputs)` | Merge Tailwind classes (clsx + tailwind-merge) |
| `formatCurrency(amount, currency?)` | Format number as currency string |
| `formatDate(date, options?)` | Format date as human-readable string |
| `slugify(str)` | Convert string to URL-friendly slug |
| `generateOrderNumber()` | Generate unique order number (ORD-{timestamp}-{random}) |
| `truncate(str, length)` | Truncate string with ellipsis |
| `getInitials(name)` | Extract initials from name (max 2 chars) |

---

## 14. Complete Route Map

### Public Routes
| Path | File | Type |
|---|---|---|
| `/` | `src/app/page.tsx` | Server Component |
| `/login` | `src/app/login/page.tsx` | Server Component + Client Form |

### Super Admin Routes
| Path | File | Type |
|---|---|---|
| `/super-admin/dashboard` | `src/app/super-admin/dashboard/page.tsx` | Server Component |
| `/super-admin/tenants` | `src/app/super-admin/tenants/page.tsx` | Server + Client Table |
| `/super-admin/tenants/new` | `src/app/super-admin/tenants/new/page.tsx` | Client Component |
| `/super-admin/tenants/[id]` | `src/app/super-admin/tenants/[id]/page.tsx` | Server + Client Detail |
| `/super-admin/users` | `src/app/super-admin/users/page.tsx` | Server Component |
| `/super-admin/subscriptions` | `src/app/super-admin/subscriptions/page.tsx` | Server Component |
| `/super-admin/analytics` | `src/app/super-admin/analytics/page.tsx` | Server Component |
| `/super-admin/activity` | (pending) | — |
| `/super-admin/settings` | `src/app/super-admin/settings/page.tsx` | Client Component |

### Tenant Admin Routes
| Path | File | Type |
|---|---|---|
| `/admin/dashboard` | `src/app/admin/dashboard/page.tsx` | Server + Client |
| `/admin/products` | `src/app/admin/products/page.tsx` | Server + Client Table |
| `/admin/products/new` | `src/app/admin/products/new/page.tsx` | Server + Client Form |
| `/admin/categories` | `src/app/admin/categories/page.tsx` | Server + Client Table |
| `/admin/inventory` | `src/app/admin/inventory/page.tsx` | Server + Client Table |
| `/admin/orders` | `src/app/admin/orders/page.tsx` | Server + Client Table |
| `/admin/customers` | `src/app/admin/customers/page.tsx` | Server + Client Table |
| `/admin/staff` | `src/app/admin/staff/page.tsx` | Server + Client Table |
| `/admin/storefront` | `src/app/admin/storefront/page.tsx` | Server + Client |
| `/admin/settings` | `src/app/admin/settings/page.tsx` | Server + Client |
| `/admin/reports` | `src/app/admin/reports/page.tsx` | Server + Client |

### Storefront Routes (planned)
| Path | Status |
|---|---|
| `/[slug]` | Planned |
| `/[slug]/products` | Planned |
| `/[slug]/product/[id]` | Planned |
| `/[slug]/category/[slug]` | Planned |
| `/[slug]/cart` | Planned |
| `/[slug]/checkout` | Planned |

---

## 15. Dependencies

### Production Dependencies (30 packages)

```
@hookform/resolvers          ^5.4.0     — Zod resolver for React Hook Form
@radix-ui/react-avatar       ^1.2.0     — Avatar primitive
@radix-ui/react-checkbox     ^1.3.5     — Checkbox primitive
@radix-ui/react-collapsible  ^1.1.14    — Collapsible primitive
@radix-ui/react-dialog       ^1.1.17    — Dialog primitive
@radix-ui/react-dropdown-menu ^2.1.18   — Dropdown menu primitive
@radix-ui/react-label        ^2.1.10    — Label primitive
@radix-ui/react-popover      ^1.1.17    — Popover primitive
@radix-ui/react-scroll-area  ^1.2.12    — Scroll area primitive
@radix-ui/react-select       ^2.3.1     — Select primitive
@radix-ui/react-separator    ^1.1.10    — Separator primitive
@radix-ui/react-slot         ^1.3.0     — Slot/as-child primitive
@radix-ui/react-switch       ^1.3.1     — Switch primitive
@radix-ui/react-tabs         ^1.1.15    — Tabs primitive
@radix-ui/react-toast        ^1.2.17    — Toast primitive
@radix-ui/react-tooltip      ^1.2.10    — Tooltip primitive
@supabase/ssr                ^0.12.0    — Supabase SSR auth helpers
@supabase/supabase-js        ^2.108.2   — Supabase JS client
@tanstack/react-query        ^5.101.1   — Async state management
@tanstack/react-table        ^8.21.3    — Table UI + logic
@tanstack/react-virtual      ^3.14.4    — Virtual scrolling
class-variance-authority     ^0.7.1     — Component variants
clsx                         ^2.1.1     — Class name utility
cmdk                         ^1.1.1     — Command menu
date-fns                     ^4.4.0     — Date utilities
framer-motion                ^12.42.0   — Animation library
lucide-react                 ^1.21.0    — Icon library
next                         ^16.2.9    — React framework
next-themes                  ^0.4.6     — Dark mode support
react                        ^19.2.4    — UI library
react-dom                    ^19.2.4    — DOM renderer
react-hook-form              ^7.80.0    — Form state management
recharts                     ^3.9.0     — Charting library
sonner                       ^2.0.7     — Toast notifications
tailwind-merge               ^3.6.0     — Tailwind class merger
tailwindcss-animate          ^1.0.7     — Tailwind animation plugin
zod                          ^4.4.3     — Schema validation
zustand                      ^5.0.14    — State management
```

### Dev Dependencies (5 packages)
```
@tailwindcss/postcss          ^4         — PostCSS plugin for Tailwind v4
@types/node                  ^20        — Node.js type definitions
@types/react                 ^19        — React type definitions
@types/react-dom             ^19        — React DOM type definitions
eslint                       ^9         — Linter
eslint-config-next           ^16.2.9    — Next.js ESLint config
tailwindcss                  ^4         — CSS framework
typescript                   ^5         — TypeScript compiler
```

---

*This documentation covers MyBusiness Platform v0.1.0. Last updated: June 2026.*
