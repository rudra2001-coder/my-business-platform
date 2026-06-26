# MyBusiness Platform

A production-ready **multi-tenant SaaS platform** for creating and managing professional websites, online stores, and business management systems from a single admin portal.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Database:** Supabase PostgreSQL
- **Authentication:** Supabase Auth (Email, Magic Link, Google OAuth)
- **ORM:** Supabase JavaScript Client with RLS
- **Forms:** React Hook Form + Zod
- **Tables:** TanStack Table
- **Charts:** Recharts
- **Icons:** Lucide React
- **State:** TanStack Query + Zustand
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- Supabase account

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key
- `NEXT_PUBLIC_APP_URL` - Your application URL

### Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Database Setup

Run the migration file in `supabase/migrations/00001_initial_schema.sql` against your Supabase project's SQL editor.

## Architecture

### Feature-Based Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/             # Reusable UI components
│   ├── ui/                 # shadcn/ui components
│   └── shared/             # Shared business components
├── features/               # Feature-based modules
│   ├── auth/               # Authentication
│   ├── dashboard/          # Dashboard analytics
│   ├── products/           # Product management
│   ├── categories/         # Category management
│   ├── orders/             # Order management
│   ├── customers/          # Customer management
│   ├── staff/              # Staff management
│   ├── storefront/         # Storefront customization
│   ├── settings/           # Settings
│   └── reports/            # Reports & analytics
├── lib/                    # Utilities and configurations
├── hooks/                  # Custom React hooks
├── actions/                # Next.js Server Actions
├── types/                  # TypeScript type definitions
├── schemas/                # Zod validation schemas
└── middleware.ts           # Next.js middleware
```

### Multi-Tenant Architecture

- Each business is a **tenant** with complete data isolation
- RLS policies enforce tenant isolation at the database level
- Subdomain routing: `tenant.myplatform.com`
- Custom domain support: `business.com`

### Business Types

The platform supports 20+ business types:
Restaurant, Café, Bakery, Grocery Store, Electronics Store, Clothing & Fashion, Cosmetics, Pharmacy, Furniture Store, Book Store, Mobile Shop, Flower Shop, Pet Shop, Digital Products, Service Business, Facebook Seller, Instagram Seller, Home Business, Wholesale Business, Local Shop, Custom

## Features

### Admin Dashboard
- Revenue, orders, products, customers KPIs
- Recent orders and products tables
- Real-time updates

### Product Management
- Full CRUD with React Hook Form + Zod
- Rich text descriptions, images, variants
- Categories, inventory tracking
- Bulk actions (delete, archive, status change)

### Category Management
- Nested categories (unlimited depth)
- Drag-and-drop reordering
- SEO fields

### Order Management
- Full order lifecycle: Pending → Processing → Completed
- Payment tracking
- Customer details, items, totals

### Customer Management
- Customer profiles with order history
- Loyalty points system
- Tags and notes

### Staff Management
- Role-based access (Owner, Manager, Cashier, Staff)
- Permissions system

### Storefront Control
- Theme & branding customization
- Drag-and-drop page builder
- Navigation builder
- Blog & CMS
- SEO settings

### Restaurant Mode
- Digital menu, QR menu, table reservations
- POS, kitchen display, online ordering
- Loyalty program

### E-Commerce Mode
- Product catalog, shopping cart, checkout
- Wishlist, coupons, flash sales
- Product variants, reviews, related products

### Facebook Seller Mode
- Product catalog pages, social integration
- Messenger, WhatsApp ordering
- Quick order forms, QR code sharing

## Deployment

### Vercel

```bash
vercel deploy
```

Configure environment variables in Vercel dashboard.

## License

Private - All rights reserved.
