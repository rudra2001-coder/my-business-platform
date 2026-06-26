import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { CustomersTable } from "@/features/customers/components/customers-table"

export default async function CustomersPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: customers } = await supabase
    .from("customers")
    .select("*")
    .eq("tenant_id", tenantId!)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-muted-foreground">View and manage your customers</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Customer
        </Button>
      </div>
      <CustomersTable customers={customers || []} />
    </div>
  )
}
