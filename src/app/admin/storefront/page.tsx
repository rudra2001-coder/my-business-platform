import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { StorefrontClient } from "@/features/storefront/components/storefront-client"

export default async function StorefrontPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: banners } = await supabase
    .from("banners")
    .select("*")
    .eq("tenant_id", tenantId!)
    .order("sort_order", { ascending: true })

  const { data: announcements } = await supabase
    .from("announcements")
    .select("*")
    .eq("tenant_id", tenantId!)

  const { data: testimonials } = await supabase
    .from("testimonials")
    .select("*")
    .eq("tenant_id", tenantId!)

  const { data: pages } = await supabase
    .from("pages")
    .select("*")
    .eq("tenant_id", tenantId!)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Storefront</h1>
        <p className="text-muted-foreground">Customize your online store appearance and content</p>
      </div>
      <StorefrontClient
        banners={banners || []}
        announcements={announcements || []}
        testimonials={testimonials || []}
        pages={pages || []}
      />
    </div>
  )
}
