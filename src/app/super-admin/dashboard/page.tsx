import { createServerSupabaseClient } from "@/lib/supabase/server"
import { Building2, Users, CreditCard, AlertTriangle, Package, ShoppingCart, DollarSign } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default async function SuperAdminDashboard() {
  const supabase = await createServerSupabaseClient()

  const { count: totalTenants } = await supabase
    .from("tenants")
    .select("*", { count: "exact", head: true })
    .is("deleted_at", null)

  const { count: activeTenants } = await supabase
    .from("tenants")
    .select("*", { count: "exact", head: true })
    .eq("status", "active")
    .is("deleted_at", null)

  const { count: suspendedTenants } = await supabase
    .from("tenants")
    .select("*", { count: "exact", head: true })
    .eq("status", "suspended")
    .is("deleted_at", null)

  const { count: trialTenants } = await supabase
    .from("tenants")
    .select("*", { count: "exact", head: true })
    .eq("status", "trial")
    .is("deleted_at", null)

  const { count: totalUsers } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })

  const { count: totalProductsAll } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })

  const { count: totalOrdersAll } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })

  const { count: freePlan } = await supabase
    .from("tenants")
    .select("*", { count: "exact", head: true })
    .eq("plan", "free")
    .is("deleted_at", null)

  const { count: proPlan } = await supabase
    .from("tenants")
    .select("*", { count: "exact", head: true })
    .eq("plan", "pro")
    .is("deleted_at", null)

  const { count: enterprisePlan } = await supabase
    .from("tenants")
    .select("*", { count: "exact", head: true })
    .eq("plan", "enterprise")
    .is("deleted_at", null)

  const { data: planDistribution } = await supabase
    .from("tenants")
    .select("plan")
    .is("deleted_at", null)

  const { data: recentTenants } = await supabase
    .from("tenants")
    .select("*, profile:profiles(full_name)")
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .limit(5)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Super Admin Dashboard</h1>
          <p className="text-muted-foreground">Full platform oversight and management</p>
        </div>
        <Link href="/super-admin/tenants/new">
          <Button>Create New Tenant</Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Building2 className="h-4 w-4" />
            Total Tenants
          </div>
          <p className="text-3xl font-bold">{totalTenants || 0}</p>
          <div className="flex gap-2 mt-2 text-xs">
            <span className="text-green-600">{activeTenants || 0} active</span>
            <span className="text-yellow-600">{trialTenants || 0} trial</span>
            <span className="text-destructive">{suspendedTenants || 0} suspended</span>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Users className="h-4 w-4" />
            Total Users
          </div>
          <p className="text-3xl font-bold">{totalUsers || 0}</p>
          <p className="text-xs text-muted-foreground mt-2">Across all tenants</p>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Package className="h-4 w-4" />
            Total Products
          </div>
          <p className="text-3xl font-bold">{totalProductsAll || 0}</p>
          <p className="text-xs text-muted-foreground mt-2">Across all stores</p>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <ShoppingCart className="h-4 w-4" />
            Total Orders
          </div>
          <p className="text-3xl font-bold">{totalOrdersAll || 0}</p>
          <p className="text-xs text-muted-foreground mt-2">Platform-wide</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-card">
          <div className="p-6 border-b">
            <h2 className="font-semibold">Plan Distribution</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {[
                { label: "Free", count: freePlan || 0, color: "bg-gray-400", width: planDistribution ? ((freePlan || 0) / Math.max(planDistribution.length, 1)) * 100 : 0 },
                { label: "Basic", count: 0, color: "bg-blue-500", width: 0 },
                { label: "Pro", count: proPlan || 0, color: "bg-purple-500", width: planDistribution ? ((proPlan || 0) / Math.max(planDistribution.length, 1)) * 100 : 0 },
                { label: "Enterprise", count: enterprisePlan || 0, color: "bg-amber-500", width: planDistribution ? ((enterprisePlan || 0) / Math.max(planDistribution.length, 1)) * 100 : 0 },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{item.label}</span>
                    <span className="font-medium">{item.count}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all`}
                      style={{ width: `${Math.min(Math.max(item.width, item.count > 0 ? 4 : 0), 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-card">
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="font-semibold">Recent Tenants</h2>
            <Link href="/super-admin/tenants" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y">
            {!recentTenants || recentTenants.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                No tenants created yet.
              </div>
            ) : (
              recentTenants.map((tenant: any) => (
                <div key={tenant.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                      {tenant.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <Link
                        href={`/super-admin/tenants/${tenant.id}`}
                        className="font-medium text-sm hover:underline"
                      >
                        {tenant.name}
                      </Link>
                      <p className="text-xs text-muted-foreground capitalize">
                        {tenant.business_type?.replace(/_/g, " ")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="uppercase text-xs">{tenant.plan}</Badge>
                    <Badge className={
                      tenant.status === "active" ? "bg-green-100 text-green-700" :
                      tenant.status === "suspended" ? "bg-red-100 text-red-700" :
                      tenant.status === "trial" ? "bg-blue-100 text-blue-700" :
                      "bg-gray-100 text-gray-700"
                    }>
                      {tenant.status}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
