"use server"

import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function createBanner(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const title = formData.get("title") as string
  const imageUrl = formData.get("image_url") as string
  const linkUrl = formData.get("link_url") as string
  const position = (formData.get("position") as string) || "hero"
  const sortOrder = Number(formData.get("sort_order")) || 0

  const { error } = await supabase.from("banners").insert({
    tenant_id: tenantId,
    title,
    image_url: imageUrl,
    link_url: linkUrl,
    position,
    sort_order: sortOrder,
    is_active: true,
  })

  if (error) return { error: error.message }
  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function toggleBanner(id: string, isActive: boolean) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("banners").update({ is_active: isActive }).eq("id", id).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function deleteBanner(id: string) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("banners").delete().eq("id", id).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function createAnnouncement(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const message = formData.get("message") as string
  if (!message) return { error: "Message is required" }

  const { error } = await supabase.from("announcements").insert({
    tenant_id: tenantId,
    message,
    is_active: true,
  })

  if (error) return { error: error.message }
  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function toggleAnnouncement(id: string, isActive: boolean) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("announcements").update({ is_active: isActive }).eq("id", id).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function deleteAnnouncement(id: string) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("announcements").delete().eq("id", id).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function createTestimonial(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const customerName = formData.get("customer_name") as string
  const content = formData.get("content") as string
  const rating = Number(formData.get("rating")) || undefined
  const imageUrl = formData.get("image_url") as string

  if (!customerName) return { error: "Customer name is required" }
  if (!content) return { error: "Content is required" }

  const { error } = await supabase.from("testimonials").insert({
    tenant_id: tenantId,
    customer_name: customerName,
    content,
    rating: rating || null,
    image_url: imageUrl || null,
  })

  if (error) return { error: error.message }
  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function deleteTestimonial(id: string) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("testimonials").delete().eq("id", id).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function createPage(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const title = formData.get("title") as string
  const slug = formData.get("slug") as string
  const content = formData.get("content") as string

  if (!title) return { error: "Title is required" }
  if (!slug) return { error: "Slug is required" }

  const { error } = await supabase.from("pages").insert({
    tenant_id: tenantId,
    title,
    slug,
    content: { body: content || "" },
    is_published: formData.get("is_published") === "true",
  })

  if (error) return { error: error.message }
  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function togglePage(id: string, isPublished: boolean) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("pages").update({ is_published: isPublished }).eq("id", id).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/storefront")
  return { error: null }
}

export async function deletePage(id: string) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const { error } = await supabase.from("pages").delete().eq("id", id).eq("tenant_id", tenantId)
  if (error) return { error: error.message }

  revalidatePath("/admin/storefront")
  return { error: null }
}
