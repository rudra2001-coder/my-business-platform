"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAdmin } from "./admin-provider"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useEffect, useState } from "react"
import { createClient as createClientSupabaseClient } from "@/lib/supabase/client"
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Warehouse,
  ShoppingCart,
  Users,
  UserCog,
  Palette,
  Settings,
  BarChart3,
  ChevronLeft,
  Building2,
  ShieldAlert,
} from "lucide-react"

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
  { label: "Inventory", href: "/admin/inventory", icon: Warehouse },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Staff", href: "/admin/staff", icon: UserCog },
  { label: "Storefront", href: "/admin/storefront", icon: Palette },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/admin/settings", icon: Settings },
]

interface Tenant {
  id: string
  name: string
  slug: string
}

export function Sidebar({ isSuperAdmin }: { isSuperAdmin?: boolean }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { sidebarOpen, setSidebarOpen, tenantId, setTenantId } = useAdmin()
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [loadingTenants, setLoadingTenants] = useState(false)

  useEffect(() => {
    const currentTenant = searchParams.get("tenant")
    if (currentTenant) {
      setTenantId(currentTenant)
    }
  }, [searchParams, setTenantId])

  useEffect(() => {
    if (isSuperAdmin && sidebarOpen) {
      setLoadingTenants(true)
      const supabase = createClientSupabaseClient()
      supabase
        .from("tenants")
        .select("id, name, slug")
        .eq("status", "active")
        .order("name")
        .then(({ data }) => {
          if (data) setTenants(data as Tenant[])
          setLoadingTenants(false)
        })
    }
  }, [isSuperAdmin, sidebarOpen])

  function makeHref(href: string) {
    if (isSuperAdmin && tenantId) {
      return `${href}?tenant=${tenantId}`
    }
    return href
  }

  return (
    <aside
      className={cn(
        "border-r bg-background flex flex-col transition-all duration-300",
        sidebarOpen ? "w-64" : "w-16"
      )}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b">
        {sidebarOpen && (
          <Link href={makeHref("/admin/dashboard")} className="font-bold text-lg">
            MyBusiness
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={cn("shrink-0", !sidebarOpen && "mx-auto")}
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", !sidebarOpen && "rotate-180")} />
        </Button>
      </div>
      <ScrollArea className="flex-1 py-2">
        {isSuperAdmin && sidebarOpen && (
          <div className="px-3 pb-3 border-b mb-3">
            <div className="flex items-center gap-2 mb-2">
              <ShieldAlert className="h-3 w-3 text-amber-500" />
              <span className="text-xs font-medium text-amber-600">Super Admin View</span>
            </div>
            <select
              value={tenantId || ""}
              onChange={(e) => {
                const newTenantId = e.target.value
                setTenantId(newTenantId)
                if (newTenantId) {
                  window.location.href = `/admin/dashboard?tenant=${newTenantId}`
                }
              }}
              className="w-full text-xs border rounded-md px-2 py-1 bg-background"
            >
              {loadingTenants ? (
                <option>Loading tenants...</option>
              ) : (
                <>
                  <option value="">Select a tenant...</option>
                  {tenants.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </>
              )}
            </select>
          </div>
        )}
        <nav className="space-y-1 px-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const href = makeHref(item.href)
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")

            return (
              <Link
                key={item.href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent hover:text-accent-foreground",
                  !sidebarOpen && "justify-center px-2"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>
      </ScrollArea>
      {isSuperAdmin && sidebarOpen && (
        <div className="border-t p-3">
          <Link
            href="/super-admin/dashboard"
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Building2 className="h-3 w-3" />
            Back to Super Admin
          </Link>
        </div>
      )}
    </aside>
  )
}
