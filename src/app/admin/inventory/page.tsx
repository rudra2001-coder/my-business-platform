import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { InventoryTable } from "@/features/inventory/components/inventory-table"
import type { InventoryMovement } from "@/types"

export default async function InventoryPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: products } = await supabase
    .from("products")
    .select("id, name, sku, stock_quantity, low_stock_threshold")
    .eq("tenant_id", tenantId!)
    .order("name", { ascending: true })

  const productIds: string[] = (products as unknown as { id: string }[] | null)?.map((p) => p.id) ?? []

  let movements: InventoryMovement[] = []
  if (productIds.length > 0) {
    const result = await supabase
      .from("inventory_movements")
      .select("*, product:products(name, sku)")
      .in("product_id", productIds)
      .order("created_at", { ascending: false })
    movements = (result.data || []) as unknown as InventoryMovement[]
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
        <p className="text-muted-foreground">Track stock levels and inventory movements</p>
      </div>
      <InventoryTable products={products || []} movements={movements} />
    </div>
  )
}
