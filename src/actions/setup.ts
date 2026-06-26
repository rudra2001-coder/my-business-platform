"use server"

import { createServiceRoleClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function setupSuperAdmin() {
  const supabase = createServiceRoleClient()

  const { data: existingAdmin } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "super_admin")
    .limit(1)

  if (existingAdmin && existingAdmin.length > 0) {
    return { error: "Super admin already exists", data: null }
  }

  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email: "rudra",
    password: "rudra",
    email_confirm: true,
    user_metadata: { full_name: "Super Admin" },
    app_metadata: { role: "super_admin", tenant_id: null },
  })

  if (authError) return { error: authError.message, data: null }
  if (!authData.user) return { error: "Failed to create super admin user", data: null }

  const { error: profileError } = await supabase.from("profiles").insert({
    user_id: authData.user.id,
    tenant_id: null,
    role: "super_admin",
    full_name: "Super Admin",
  } as any)

  if (profileError) return { error: profileError.message, data: null }

  revalidatePath("/")
  return { error: null, data: { user: authData.user } }
}

export async function checkSuperAdminExists() {
  const supabase = createServiceRoleClient()

  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, user_id, role, full_name")
    .eq("role", "super_admin")
    .limit(1)

  return {
    exists: !!profiles && profiles.length > 0,
    profiles: profiles || [],
  }
}
