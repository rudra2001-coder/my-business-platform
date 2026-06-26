import Link from "next/link"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { HeroBanner } from "@/components/storefront/hero-banner"
import { ProductCard } from "@/components/storefront/product-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Package } from "lucide-react"
import type { Banner, Category, Product } from "@/types"

interface StorefrontPageProps {
  params: Promise<{ slug: string }>
}

export default async function StorefrontHomePage({ params }: StorefrontPageProps) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()

  const { data: tenant } = await supabase
    .from("tenants")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!tenant) return null

  const [
    { data: banners },
    { data: featuredProducts },
    { data: featuredCategories },
  ] = await Promise.all([
    supabase
      .from("banners")
      .select("*")
      .eq("tenant_id", tenant.id)
      .eq("is_active", true)
      .eq("position", "hero")
      .order("sort_order", { ascending: true }),
    supabase
      .from("products")
      .select("*, category:categories(*)")
      .eq("tenant_id", tenant.id)
      .eq("status", "published")
      .eq("is_featured", true)
      .order("created_at", { ascending: false })
      .limit(8),
    supabase
      .from("categories")
      .select("*")
      .eq("tenant_id", tenant.id)
      .eq("is_featured", true)
      .order("sort_order", { ascending: true })
      .limit(6),
  ])

  const currency = tenant.currency || "USD"
  const heroBanners = (banners || []) as Banner[]
  const products = (featuredProducts || []) as (Product & { category: Category | null })[]
  const categories = (featuredCategories || []) as Category[]

  return (
    <>
      <HeroBanner banners={heroBanners} />

      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Shop by Category</h2>
            <Link href={`/${slug}/products`}>
              <Button variant="ghost" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/${slug}/category/${category.slug}`}>
                <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
                  <CardContent className="p-4 text-center">
                    <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                      {category.image_url ? (
                        <img src={category.image_url} alt={category.name} className="h-full w-full rounded-full object-cover" />
                      ) : (
                        <Package className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>
                    <h3 className="text-sm font-medium group-hover:text-primary">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {products.length > 0 && (
        <section className="bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">Featured Products</h2>
              <Link href={`/${slug}/products`}>
                <Button variant="ghost" className="gap-2">
                  View All <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} tenantSlug={slug} currency={currency} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-8 text-center sm:p-12 lg:p-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            {tenant.name}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
            {tenant.description || "Discover our latest collection. Quality products at great prices."}
          </p>
          <Link href={`/${slug}/products`}>
            <Button size="lg" variant="secondary" className="mt-8 gap-2">
              Browse All Products <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
