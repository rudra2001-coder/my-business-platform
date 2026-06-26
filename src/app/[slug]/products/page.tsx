import Link from "next/link"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { ProductCard } from "@/components/storefront/product-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, SlidersHorizontal } from "lucide-react"
import type { Product, Category } from "@/types"

interface ProductsPageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ search?: string; category?: string }>
}

export default async function ProductsPage({ params, searchParams }: ProductsPageProps) {
  const { slug } = await params
  const { search, category: categoryFilter } = await searchParams
  const supabase = await createServerSupabaseClient()

  const { data: tenant } = await supabase
    .from("tenants")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!tenant) return null

  const [{ data: categories }] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .eq("tenant_id", tenant.id)
      .order("sort_order", { ascending: true }),
  ])

  let productQuery = supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("tenant_id", tenant.id)
    .eq("status", "published")
    .order("created_at", { ascending: false })

  if (search) {
    productQuery = productQuery.ilike("name", `%${search}%`)
  }

  if (categoryFilter) {
    productQuery = productQuery.eq("category_id", categoryFilter)
  }

  const { data: products } = await productQuery

  const currency = tenant.currency || "USD"
  const cats = (categories || []) as Category[]
  const prods = (products || []) as (Product & { category: Category | null })[]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
        {search && (
          <p className="mt-2 text-muted-foreground">
            Search results for &ldquo;{search}&rdquo;
          </p>
        )}
      </div>

      <div className="lg:grid lg:grid-cols-4 lg:gap-8">
        <aside className="mb-8 lg:mb-0">
          <div className="rounded-lg border p-4">
            <div className="mb-4 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              <h2 className="font-semibold">Categories</h2>
            </div>
            <nav className="space-y-1">
              <Link
                href={`/${slug}/products`}
                className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                  !categoryFilter ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-accent"
                }`}
              >
                All Products
              </Link>
              {cats.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/${slug}/products?category=${cat.id}`}
                  className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                    categoryFilter === cat.id ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        <div className="lg:col-span-3">
          <form className="mb-6 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                name="search"
                placeholder="Search products..."
                defaultValue={search || ""}
                className="pl-9"
              />
            </div>
            <Button type="submit">Search</Button>
          </form>

          {prods.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-lg font-medium">No products found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {prods.map((product) => (
                <ProductCard key={product.id} product={product} tenantSlug={slug} currency={currency} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
