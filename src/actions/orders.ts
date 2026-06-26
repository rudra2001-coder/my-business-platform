"use server"

import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function updateOrderStatus(orderId: string, status: string) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("orders").update({ status }).eq("id", orderId).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/orders")
  return { error: null }
}

export async function updatePaymentStatus(orderId: string, paymentStatus: string) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("orders").update({ payment_status: paymentStatus }).eq("id", orderId).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/orders")
  return { error: null }
}
