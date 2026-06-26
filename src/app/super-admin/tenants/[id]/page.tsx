import { createServerSupabaseClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { TenantDetailClient } from "./tenant-detail-client"

export default async function TenantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createServerSupabaseClient()

  const { data: tenant } = await supabase
    .from("tenants")
    .select("*")
    .eq("id", id)
    .single()

  if (!tenant) notFound()

  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .eq("tenant_id", id)

  const { count: totalProducts } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("tenant_id", id)

  const { count: totalOrders } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })
    .eq("tenant_id", id)

  return (
    <TenantDetailClient
      tenant={tenant}
      profiles={profiles || []}
      totalProducts={totalProducts || 0}
      totalOrders={totalOrders || 0}
    />
  )
}
