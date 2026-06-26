import { createServerSupabaseClient, createServiceRoleClient, getUserRole } from "@/lib/supabase/server"
import { DashboardClient } from "@/features/dashboard/components/dashboard-client"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const tenantId = params.tenant as string | undefined
  const role = await getUserRole()
  const isSuperAdminViewing = role === "super_admin" && tenantId

  let products: any[] | null = null
  let orders: any[] | null = null
  let totalProducts: number | null = null
  let totalOrders: number | null = null
  let totalCustomers: number | null = null

  if (isSuperAdminViewing) {
    const svc = createServiceRoleClient()
    const r1 = await svc.from("products").select("*").eq("tenant_id", tenantId!).limit(5)
    products = r1.data
    const r2 = await svc.from("orders").select("*").eq("tenant_id", tenantId!).limit(5)
    orders = r2.data
    const r3 = await svc.from("products").select("*", { count: "exact", head: true }).eq("tenant_id", tenantId!)
    totalProducts = r3.count
    const r4 = await svc.from("orders").select("*", { count: "exact", head: true }).eq("tenant_id", tenantId!)
    totalOrders = r4.count
    const r5 = await svc.from("customers").select("*", { count: "exact", head: true }).eq("tenant_id", tenantId!)
    totalCustomers = r5.count
  } else {
    const supabase = await createServerSupabaseClient()
    const r1 = await supabase.from("products").select("*").limit(5)
    products = r1.data
    const r2 = await supabase.from("orders").select("*").limit(5)
    orders = r2.data
    const r3 = await supabase.from("products").select("*", { count: "exact", head: true })
    totalProducts = r3.count
    const r4 = await supabase.from("orders").select("*", { count: "exact", head: true })
    totalOrders = r4.count
    const r5 = await supabase.from("customers").select("*", { count: "exact", head: true })
    totalCustomers = r5.count
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s your business overview.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card p-6 shadow">
          <p className="text-sm text-muted-foreground">Total Revenue</p>
          <p className="text-3xl font-bold mt-1">$0.00</p>
          <p className="text-xs text-muted-foreground mt-1">No data yet</p>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow">
          <p className="text-sm text-muted-foreground">Total Orders</p>
          <p className="text-3xl font-bold mt-1">{totalOrders || 0}</p>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow">
          <p className="text-sm text-muted-foreground">Total Products</p>
          <p className="text-3xl font-bold mt-1">{totalProducts || 0}</p>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow">
          <p className="text-sm text-muted-foreground">Total Customers</p>
          <p className="text-3xl font-bold mt-1">{totalCustomers || 0}</p>
        </div>
      </div>

      <DashboardClient products={products || []} orders={orders || []} />
    </div>
  )
}
