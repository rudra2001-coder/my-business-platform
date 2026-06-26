import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { SettingsClient } from "@/features/settings/components/settings-client"

export default async function SettingsPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: settings } = await supabase
    .from("settings")
    .select("*")
    .eq("tenant_id", tenantId!)

  const { data: tenant } = await supabase
    .from("tenants")
    .select("*")
    .eq("id", tenantId!)
    .single()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your business configuration</p>
      </div>
      <SettingsClient settings={settings || []} tenant={tenant} />
    </div>
  )
}
