import Link from "next/link"
import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { ProductsTable } from "@/features/products/components/products-table"

export default async function ProductsPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: products } = await supabase
    .from("products")
    .select("*, category:categories(name)")
    .eq("tenant_id", tenantId!)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">Manage your product catalog</p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      <ProductsTable products={products || []} />
    </div>
  )
}
