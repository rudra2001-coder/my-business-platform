"use server"

import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { productSchema, categorySchema } from "@/schemas"
import { revalidatePath } from "next/cache"
import { slugify } from "@/lib/utils"

export async function createProduct(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const data: Record<string, any> = {}
  formData.forEach((value, key) => {
    if (key === "images" || key === "dimensions") {
      try { data[key] = JSON.parse(value as string) } catch { data[key] = value }
    } else if (key === "is_featured" || key === "is_new_arrival" || key === "is_best_seller") {
      data[key] = value === "true"
    } else if (key === "selling_price" || key === "cost_price" || key === "stock_quantity") {
      data[key] = Number(value)
    } else {
      data[key] = value
    }
  })

  const parsed = productSchema.safeParse(data)
  if (!parsed.success) return { error: parsed.error.issues[0]?.message || "Invalid input" }

  const slug = parsed.data.slug || slugify(parsed.data.name)

  const { error } = await supabase.from("products").insert({
    ...parsed.data,
    slug,
    tenant_id: tenantId,
  })

  if (error) return { error: error.message }
  revalidatePath("/admin/products")
  return { error: null }
}

export async function updateProduct(id: string, formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const data: Record<string, any> = {}
  formData.forEach((value, key) => {
    if (key === "images" || key === "dimensions") {
      try { data[key] = JSON.parse(value as string) } catch { data[key] = value }
    } else if (key === "is_featured" || key === "is_new_arrival" || key === "is_best_seller") {
      data[key] = value === "true"
    } else if (key === "selling_price" || key === "cost_price" || key === "stock_quantity") {
      data[key] = Number(value)
    } else {
      data[key] = value
    }
  })

  const { error } = await supabase.from("products").update(data).eq("id", id).eq("tenant_id", tenantId)

  if (error) return { error: error.message }
  revalidatePath("/admin/products")
  return { error: null }
}

export async function deleteProduct(id: string) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  await supabase.from("inventory_movements").delete().eq("product_id", id)
  await supabase.from("product_variants").delete().eq("product_id", id)
  const { error } = await supabase.from("products").delete().eq("id", id).eq("tenant_id", tenantId)

  if (error) return { error: error.message }
  revalidatePath("/admin/products")
  return { error: null }
}

export async function createCategory(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()
  if (!tenantId) return { error: "No tenant found" }

  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    image_url: formData.get("image_url"),
    parent_id: formData.get("parent_id"),
    is_featured: formData.get("is_featured") === "true",
  })

  if (!parsed.success) return { error: parsed.error.issues[0]?.message || "Invalid input" }

  const slug = parsed.data.slug || slugify(parsed.data.name)

  const { error } = await supabase.from("categories").insert({
    ...parsed.data,
    slug,
    tenant_id: tenantId,
  })

  if (error) return { error: error.message }
  revalidatePath("/admin/categories")
  return { error: null }
}
