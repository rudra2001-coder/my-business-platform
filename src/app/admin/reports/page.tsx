import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { ReportsClient } from "@/features/reports/components/reports-client"

export default async function ReportsPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: orders } = await supabase
    .from("orders")
    .select("created_at, total, status, payment_status")
    .eq("tenant_id", tenantId!)
    .order("created_at", { ascending: false })

  const { data: products } = await supabase
    .from("products")
    .select("id, name, selling_price, stock_quantity, status")
    .eq("tenant_id", tenantId!)

  const { count: totalOrders } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })
    .eq("tenant_id", tenantId!)

  const { count: totalCustomers } = await supabase
    .from("customers")
    .select("*", { count: "exact", head: true })
    .eq("tenant_id", tenantId!)

  const { count: totalProducts } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("tenant_id", tenantId!)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">View business analytics and insights</p>
      </div>
      <ReportsClient
        orders={orders || []}
        products={products || []}
        totalOrders={totalOrders || 0}
        totalCustomers={totalCustomers || 0}
        totalProducts={totalProducts || 0}
      />
    </div>
  )
}
