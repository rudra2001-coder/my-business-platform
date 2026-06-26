import { createServerSupabaseClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { TenantsTable } from "./tenants-table"

export default async function TenantsPage() {
  const supabase = await createServerSupabaseClient()

  const { data: tenants } = await supabase
    .from("tenants")
    .select("*")
    .is("deleted_at", null)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tenants</h1>
          <p className="text-muted-foreground">Manage all business accounts on the platform</p>
        </div>
        <Link href="/super-admin/tenants/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Tenant
          </Button>
        </Link>
      </div>

      <div className="rounded-xl border bg-card">
        <TenantsTable tenants={tenants || []} />
      </div>
    </div>
  )
}
