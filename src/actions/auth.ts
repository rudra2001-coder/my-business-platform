"use server"

import { createServerSupabaseClient, createServiceRoleClient, getSession, isSuperAdmin } from "@/lib/supabase/server"
import { signInSchema } from "@/schemas"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

function slugify(str: string): string {
  return str.toLowerCase().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/^-+|-+$/g, "")
}

export async function signIn(formData: FormData) {
  const supabase = await createServerSupabaseClient()

  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid input", data: null }
  }

  const { email, password } = parsed.data

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) return { error: error.message, data: null }

  revalidatePath("/")
  return { error: null, data }
}

export async function signOut() {
  const supabase = await createServerSupabaseClient()
  await supabase.auth.signOut()
  revalidatePath("/")
  redirect("/login")
}

export async function resetPassword(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const email = formData.get("email") as string

  if (!email) return { error: "Email is required" }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
  })

  if (error) return { error: error.message }
  return { error: null, message: "Check your email for the reset link" }
}

export async function updateProfile(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const session = await getSession()
  if (!session?.user) return { error: "Not authenticated" }

  const fullName = formData.get("fullName") as string
  const avatarUrl = formData.get("avatarUrl") as string

  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: fullName,
      ...(avatarUrl ? { avatar_url: avatarUrl } : {}),
    })
    .eq("user_id", session.user.id)

  if (error) return { error: error.message }
  revalidatePath("/admin/settings")
  return { error: null }
}

export async function createTenantAccount(formData: FormData) {
  if (!(await isSuperAdmin())) return { error: "Unauthorized" }
  const supabase = createServiceRoleClient()
  const userSupabase = await createServerSupabaseClient()

  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const fullName = formData.get("fullName") as string
  const businessName = formData.get("businessName") as string
  const businessType = formData.get("businessType") as string
  const plan = (formData.get("plan") as string) || "free"

  if (!email || !password || !fullName || !businessName || !businessType) {
    return { error: "All fields are required" }
  }

  const slug = slugify(businessName) + "-" + Date.now().toString(36)

  const { data: tenant, error: tenantError } = await userSupabase
    .from("tenants")
    .insert({
      name: businessName,
      slug,
      business_type: businessType,
      subdomain: slug,
      status: "active",
      plan,
    } as any)
    .select()
    .single()

  if (tenantError) return { error: tenantError.message }

  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
    app_metadata: { tenant_id: tenant.id, role: "owner" },
  })

  if (authError) {
    await userSupabase.from("tenants").delete().eq("id", tenant.id)
    return { error: authError.message }
  }
  if (!authData.user) {
    await userSupabase.from("tenants").delete().eq("id", tenant.id)
    return { error: "Failed to create user" }
  }

  const { error: profileError } = await userSupabase.from("profiles").insert({
    user_id: authData.user.id,
    tenant_id: tenant.id,
    role: "owner",
    full_name: fullName,
  } as any)

  if (profileError) {
    await supabase.auth.admin.deleteUser(authData.user.id)
    await userSupabase.from("tenants").delete().eq("id", tenant.id)
    return { error: profileError.message }
  }

  revalidatePath("/super-admin/tenants")
  return { error: null, data: { user: authData.user, tenant } }
}

export async function suspendTenant(tenantId: string) {
  const supabase = await createServerSupabaseClient()
  if (!(await isSuperAdmin())) return { error: "Unauthorized" }

  const { error } = await supabase
    .from("tenants")
    .update({ status: "suspended" } as any)
    .eq("id", tenantId)

  if (error) return { error: error.message }
  revalidatePath("/super-admin/tenants")
  return { error: null }
}

export async function activateTenant(tenantId: string) {
  const supabase = await createServerSupabaseClient()
  if (!(await isSuperAdmin())) return { error: "Unauthorized" }

  const { error } = await supabase
    .from("tenants")
    .update({ status: "active" } as any)
    .eq("id", tenantId)

  if (error) return { error: error.message }
  revalidatePath("/super-admin/tenants")
  return { error: null }
}

export async function deleteTenant(tenantId: string) {
  const supabase = await createServerSupabaseClient()
  if (!(await isSuperAdmin())) return { error: "Unauthorized" }

  const { error } = await supabase
    .from("tenants")
    .update({ deleted_at: new Date().toISOString(), status: "cancelled" } as any)
    .eq("id", tenantId)

  if (error) return { error: error.message }
  revalidatePath("/super-admin/tenants")
  return { error: null }
}

export async function changeTenantPlan(tenantId: string, plan: string) {
  const supabase = await createServerSupabaseClient()
  if (!(await isSuperAdmin())) return { error: "Unauthorized" }

  const { error } = await supabase
    .from("tenants")
    .update({ plan } as any)
    .eq("id", tenantId)

  if (error) return { error: error.message }
  revalidatePath("/super-admin/tenants")
  return { error: null }
}

export async function resetUserPassword(userId: string, newPassword: string) {
  if (!(await isSuperAdmin())) return { error: "Unauthorized" }
  const supabase = createServiceRoleClient()

  const { error } = await supabase.auth.admin.updateUserById(userId, {
    password: newPassword,
  })

  if (error) return { error: error.message }
  return { error: null }
}

export async function updateTenant(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  if (!(await isSuperAdmin())) return { error: "Unauthorized" }

  const tenantId = formData.get("tenantId") as string
  const name = formData.get("name") as string
  const businessType = formData.get("businessType") as string
  const plan = formData.get("plan") as string
  const status = formData.get("status") as string

  if (!tenantId) return { error: "Tenant ID is required" }

  const updates: Record<string, any> = {}
  if (name) updates.name = name
  if (businessType) updates.business_type = businessType
  if (plan) updates.plan = plan
  if (status) updates.status = status

  const { error } = await supabase.from("tenants").update(updates as any).eq("id", tenantId)

  if (error) return { error: error.message }
  revalidatePath("/super-admin/tenants")
  return { error: null }
}
