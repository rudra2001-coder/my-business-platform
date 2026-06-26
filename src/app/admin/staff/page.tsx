import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { StaffTable } from "@/features/staff/components/staff-table"

export default async function StaffPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: staff } = await supabase
    .from("profiles")
    .select("*")
    .eq("tenant_id", tenantId!)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Staff</h1>
          <p className="text-muted-foreground">Manage your team members and their roles</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Invite Staff
        </Button>
      </div>
      <StaffTable staff={staff || []} />
    </div>
  )
}
