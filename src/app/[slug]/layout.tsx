import { notFound } from "next/navigation"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { StorefrontHeader } from "@/components/storefront/header"
import { StorefrontFooter } from "@/components/storefront/footer"
import type { Metadata } from "next"

interface StorefrontLayoutProps {
  children: React.ReactNode
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: StorefrontLayoutProps): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data: tenant } = await supabase.from("tenants").select("name, description, logo_url, favicon_url").eq("slug", slug).single()

  if (!tenant) return { title: "Not Found" }

  return {
    title: tenant.name,
    description: tenant.description || `${tenant.name} - Online Store`,
    icons: tenant.favicon_url ? { icon: tenant.favicon_url } : undefined,
    openGraph: {
      title: tenant.name,
      description: tenant.description || undefined,
      images: tenant.logo_url ? [{ url: tenant.logo_url }] : [],
    },
  }
}

export default async function StorefrontLayout({ children, params }: StorefrontLayoutProps) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()

  const { data: tenant } = await supabase
    .from("tenants")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!tenant) notFound()

  const [{ data: announcements }, { data: navItems }] = await Promise.all([
    supabase.from("announcements").select("*").eq("tenant_id", tenant.id).eq("is_active", true),
    supabase.from("navigation").select("*").eq("tenant_id", tenant.id).order("sort_order", { ascending: true }),
  ])

  const brandColors = tenant.brand_colors as Record<string, string> | null

  const cssVars: Record<string, string> = {}
  if (brandColors) {
    if (brandColors.primary) cssVars["--storefront-primary"] = brandColors.primary
    if (brandColors.secondary) cssVars["--storefront-secondary"] = brandColors.secondary
    if (brandColors.accent) cssVars["--storefront-accent"] = brandColors.accent
    if (brandColors.background) cssVars["--storefront-background"] = brandColors.background
    if (brandColors.foreground) cssVars["--storefront-foreground"] = brandColors.foreground
  }

  return (
    <div
      className="flex min-h-screen flex-col"
      style={cssVars as React.CSSProperties}
    >
      <StorefrontHeader
        tenantSlug={slug}
        tenantName={tenant.name}
        logoUrl={tenant.logo_url}
        navItems={navItems || []}
        announcements={announcements || []}
      />
      <main className="flex-1">{children}</main>
      <StorefrontFooter
        tenant={tenant}
        navItems={navItems || []}
      />
    </div>
  )
}
