import { createServerSupabaseClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Building2, Shield } from "lucide-react"

export default async function SuperAdminUsersPage() {
  const supabase = await createServerSupabaseClient()

  const { data: allProfiles } = await supabase
    .from("profiles")
    .select("*, tenant:tenants(name)")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">All Users</h1>
        <p className="text-muted-foreground">View all users across all tenants</p>
      </div>

      <div className="rounded-xl border bg-card">
        <div className="divide-y">
          {!allProfiles || allProfiles.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">No users found.</div>
          ) : (
            allProfiles.map((profile: any) => (
              <div key={profile.id} className="p-4 flex items-center justify-between hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                    {profile.full_name?.charAt(0) || "?"}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{profile.full_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {profile.tenant?.name || "Unknown"} &middot;{" "}
                      <span className="capitalize">{profile.role}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {profile.role === "owner" && <Shield className="h-3 w-3 text-primary" />}
                  <span className="text-xs text-muted-foreground capitalize">{profile.role}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
