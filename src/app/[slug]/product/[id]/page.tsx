import Link from "next/link"
import { notFound } from "next/navigation"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { ProductDetailClient } from "./product-detail-client"
import { ProductCard } from "@/components/storefront/product-card"
import type { Product, Category, ProductVariant } from "@/types"

interface ProductDetailPageProps {
  params: Promise<{ slug: string; id: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug, id } = await params
  const supabase = await createServerSupabaseClient()

  const { data: tenant } = await supabase
    .from("tenants")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!tenant) notFound()

  const { data: product } = await supabase
    .from("products")
    .select("*, category:categories(*), variants:product_variants(*)")
    .eq("id", id)
    .eq("tenant_id", tenant.id)
    .single()

  if (!product) notFound()

  const { data: relatedProducts } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("tenant_id", tenant.id)
    .eq("status", "published")
    .eq("category_id", product.category_id)
    .neq("id", product.id)
    .order("created_at", { ascending: false })
    .limit(4)

  const currency = tenant.currency || "USD"
  const prod = product as Product & { variants: ProductVariant[] }
  const related = (relatedProducts || []) as (Product & { category: Category | null })[]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href={`/${slug}`} className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href={`/${slug}/products`} className="hover:text-foreground">Products</Link>
        {prod.category && (
          <>
            <span>/</span>
            <Link href={`/${slug}/category/${prod.category.slug}`} className="hover:text-foreground">
              {prod.category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-foreground">{prod.name}</span>
      </nav>

      <ProductDetailClient product={prod} tenantSlug={slug} currency={currency} />

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">Related Products</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {related.map((rp) => (
              <ProductCard key={rp.id} product={rp} tenantSlug={slug} currency={currency} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
