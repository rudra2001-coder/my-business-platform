import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { OrdersTable } from "@/features/orders/components/orders-table"

export default async function OrdersPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: orders } = await supabase
    .from("orders")
    .select("*, customer:customers(full_name, email)")
    .eq("tenant_id", tenantId!)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
        <p className="text-muted-foreground">View and manage customer orders</p>
      </div>
      <OrdersTable orders={orders || []} />
    </div>
  )
}
