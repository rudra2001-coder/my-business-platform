import Link from "next/link"
import { notFound } from "next/navigation"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { ProductCard } from "@/components/storefront/product-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, SlidersHorizontal } from "lucide-react"
import type { Product, Category } from "@/types"

interface CategoryPageProps {
  params: Promise<{ slug: string; categorySlug: string }>
  searchParams: Promise<{ search?: string }>
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug, categorySlug } = await params
  const { search } = await searchParams
  const supabase = await createServerSupabaseClient()

  const { data: tenant } = await supabase
    .from("tenants")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!tenant) notFound()

  const { data: category } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", categorySlug)
    .eq("tenant_id", tenant.id)
    .single()

  if (!category) notFound()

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
    .eq("category_id", category.id)
    .order("created_at", { ascending: false })

  if (search) {
    productQuery = productQuery.ilike("name", `%${search}%`)
  }

  const { data: products } = await productQuery

  const currency = tenant.currency || "USD"
  const cats = (categories || []) as Category[]
  const prods = (products || []) as (Product & { category: Category | null })[]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href={`/${slug}`} className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href={`/${slug}/products`} className="hover:text-foreground">Products</Link>
        <span>/</span>
        <span className="text-foreground">{category.name}</span>
      </nav>

      <div className="mb-8">
        {category.image_url && (
          <div className="relative mb-6 aspect-[3/1] overflow-hidden rounded-xl">
            <img src={category.image_url} alt={category.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            <div className="absolute inset-0 flex items-center px-8">
              <div>
                <h1 className="text-3xl font-bold text-white sm:text-4xl">{category.name}</h1>
                {category.description && (
                  <p className="mt-2 max-w-xl text-white/80">{category.description}</p>
                )}
              </div>
            </div>
          </div>
        )}
        {!category.image_url && (
          <h1 className="text-3xl font-bold tracking-tight">{category.name}</h1>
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
                className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent"
              >
                All Products
              </Link>
              {cats.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/${slug}/category/${cat.slug}`}
                  className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                    cat.id === category.id ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-accent"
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
                placeholder={`Search in ${category.name}...`}
                defaultValue={search || ""}
                className="pl-9"
              />
            </div>
            <Button type="submit">Search</Button>
          </form>

          {prods.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-lg font-medium">No products in this category</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Check back later for new arrivals.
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
