import { z } from "zod"

export const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  businessName: z.string().min(2, "Business name must be at least 2 characters"),
  businessType: z.string().min(1, "Please select a business type"),
})

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
})

export const resetPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
})

export const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  slug: z.string().optional(),
  description: z.string().optional().nullable(),
  short_description: z.string().optional().nullable(),
  sku: z.string().optional().nullable(),
  barcode: z.string().optional().nullable(),
  cost_price: z.number().positive().optional().nullable(),
  selling_price: z.number().positive("Price must be positive"),
  discount_percent: z.number().min(0).max(100).optional().nullable(),
  tax_rate: z.number().min(0).max(100).optional().nullable(),
  stock_quantity: z.number().int().min(0).default(0),
  low_stock_threshold: z.number().int().min(0).optional().nullable(),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  is_featured: z.boolean().default(false),
  is_new_arrival: z.boolean().default(false),
  is_best_seller: z.boolean().default(false),
  category_id: z.string().uuid().optional().nullable(),
  brand: z.string().optional().nullable(),
  images: z.array(z.string()).default([]),
  weight: z.number().positive().optional().nullable(),
  dimensions: z.object({
    length: z.number().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
    unit: z.string().optional(),
  }).optional().nullable(),
  product_type: z.enum(["physical", "digital", "food_menu", "service", "package", "gift_card", "booking"]).default("physical"),
})

export const categorySchema = z.object({
  name: z.string().min(1, "Category name is required"),
  slug: z.string().optional(),
  description: z.string().optional().nullable(),
  image_url: z.string().optional().nullable(),
  parent_id: z.string().uuid().optional().nullable(),
  is_featured: z.boolean().default(false),
})

export const customerSchema = z.object({
  full_name: z.string().min(1, "Customer name is required"),
  email: z.string().email().optional().nullable().or(z.literal("")),
  phone: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  tags: z.array(z.string()).default([]),
})

export const orderSchema = z.object({
  customer_id: z.string().uuid().optional().nullable(),
  status: z.enum(["pending", "processing", "preparing", "ready", "completed", "cancelled", "refunded"]).default("pending"),
  payment_status: z.enum(["pending", "paid", "partially_paid", "refunded", "failed"]).default("pending"),
  payment_method: z.enum(["cash", "card", "digital_wallet", "bank_transfer", "credit"]).optional().nullable(),
  notes: z.string().optional().nullable(),
  delivery_address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    zip: z.string().optional(),
    country: z.string().optional(),
  }).optional().nullable(),
  items: z.array(z.object({
    product_id: z.string().uuid(),
    variant_id: z.string().uuid().optional().nullable(),
    quantity: z.number().int().min(1),
    unit_price: z.number().positive(),
    special_instructions: z.string().optional().nullable(),
  })),
})

export const staffSchema = z.object({
  email: z.string().email("Invalid email address"),
  full_name: z.string().min(1, "Name is required"),
  role: z.enum(["owner", "manager", "cashier", "staff"]),
})

export const bannerSchema = z.object({
  title: z.string().min(1, "Title is required"),
  image_url: z.string().url("Valid image URL is required"),
  link_url: z.string().url().optional().nullable().or(z.literal("")),
  position: z.string().default("hero"),
  sort_order: z.number().int().default(0),
  is_active: z.boolean().default(true),
})

export const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().optional().nullable(),
  featured_image: z.string().optional().nullable(),
  seo: z.object({
    meta_title: z.string().optional(),
    meta_description: z.string().optional(),
  }).optional().nullable(),
  published_at: z.string().optional().nullable(),
})

export const pageSchema = z.object({
  title: z.string().min(1, "Page title is required"),
  slug: z.string().min(1, "Page slug is required"),
  content: z.any(),
  seo: z.object({
    meta_title: z.string().optional(),
    meta_description: z.string().optional(),
  }).optional().nullable(),
  is_published: z.boolean().default(false),
})

export const settingSchema = z.object({
  key: z.string().min(1),
  value: z.any(),
  category: z.string().min(1),
})

export const profileSchema = z.object({
  full_name: z.string().min(1, "Name is required"),
  avatar_url: z.string().url().optional().nullable().or(z.literal("")),
})
