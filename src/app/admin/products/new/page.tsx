import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { ProductForm } from "@/features/products/components/product-form"

export default async function NewProductPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, slug")
    .eq("tenant_id", tenantId!)
    .order("name", { ascending: true })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">New Product</h1>
        <p className="text-muted-foreground">Add a new product to your catalog</p>
      </div>
      <ProductForm categories={categories || []} />
    </div>
  )
}
