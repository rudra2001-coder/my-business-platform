"use server"

import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function updateBusinessName(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const name = formData.get("name") as string
  if (!name) return { error: "Business name is required" }

  const { error } = await supabase.from("tenants").update({ name }).eq("id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/settings")
  return { error: null }
}

export async function updateContactInfo(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  const address = formData.get("address") as string

  const { error } = await supabase.from("tenants").update({ email, phone, address }).eq("id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/settings")
  return { error: null }
}
