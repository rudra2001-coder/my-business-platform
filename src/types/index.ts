export type BusinessType =
  | "restaurant"
  | "cafe"
  | "bakery"
  | "grocery"
  | "electronics"
  | "clothing"
  | "cosmetics"
  | "pharmacy"
  | "furniture"
  | "bookstore"
  | "mobileshop"
  | "flowershop"
  | "petshop"
  | "digital"
  | "service"
  | "facebook_seller"
  | "instagram_seller"
  | "home_business"
  | "wholesale"
  | "localshop"
  | "custom"

export type UserRole = "super_admin" | "owner" | "manager" | "cashier" | "staff"

export type TenantStatus = "active" | "suspended" | "trial" | "cancelled"

export type PlanType = "free" | "basic" | "pro" | "enterprise"

export type ProductStatus = "draft" | "published" | "archived"

export type ProductType = "physical" | "digital" | "food_menu" | "service" | "package" | "gift_card" | "booking"

export type OrderStatus = "pending" | "processing" | "preparing" | "ready" | "completed" | "cancelled" | "refunded"

export type PaymentStatus = "pending" | "paid" | "partially_paid" | "refunded" | "failed"

export type PaymentMethod = "cash" | "card" | "digital_wallet" | "bank_transfer" | "credit"

export type InventoryMovementType = "purchase" | "sale" | "adjustment" | "return"

export interface Tenant {
  id: string
  name: string
  slug: string
  business_type: BusinessType
  subdomain: string | null
  custom_domain: string | null
  logo_url: string | null
  favicon_url: string | null
  brand_colors: Record<string, string> | null
  description: string | null
  email: string | null
  phone: string | null
  address: string | null
  currency: string
  social_links: Record<string, string> | null
  status: TenantStatus
  plan: PlanType
  trial_ends_at: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface Subscription {
  id: string
  tenant_id: string
  plan: PlanType
  status: "active" | "past_due" | "cancelled" | "expired"
  started_at: string
  ends_at: string | null
  created_at: string
}

export interface Profile {
  id: string
  user_id: string
  tenant_id: string
  role: UserRole
  full_name: string
  avatar_url: string | null
  created_at: string
  tenant?: Tenant
}

export interface Category {
  id: string
  tenant_id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  parent_id: string | null
  is_featured: boolean
  sort_order: number
  created_at: string
  children?: Category[]
}

export interface Product {
  id: string
  tenant_id: string
  name: string
  slug: string
  description: string | null
  short_description: string | null
  sku: string | null
  barcode: string | null
  cost_price: number | null
  selling_price: number
  discount_percent: number | null
  tax_rate: number | null
  stock_quantity: number
  low_stock_threshold: number | null
  status: ProductStatus
  is_featured: boolean
  is_new_arrival: boolean
  is_best_seller: boolean
  category_id: string | null
  brand: string | null
  images: string[]
  weight: number | null
  dimensions: Record<string, number> | null
  product_type: ProductType
  created_at: string
  updated_at: string
  category?: Category
  variants?: ProductVariant[]
}

export interface ProductVariant {
  id: string
  product_id: string
  name: string
  sku: string | null
  price: number | null
  stock: number
  attributes: Record<string, string>
}

export interface Order {
  id: string
  tenant_id: string
  order_number: string
  customer_id: string | null
  status: OrderStatus
  payment_status: PaymentStatus
  payment_method: PaymentMethod | null
  subtotal: number
  tax_total: number
  discount_total: number
  total: number
  notes: string | null
  delivery_address: Record<string, any> | null
  created_at: string
  updated_at: string
  customer?: Customer
  items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  variant_id: string | null
  quantity: number
  unit_price: number
  total_price: number
  special_instructions: string | null
  product?: Product
}

export interface Customer {
  id: string
  tenant_id: string
  email: string | null
  phone: string | null
  full_name: string
  loyalty_points: number
  notes: string | null
  tags: string[]
  addresses: Record<string, any>[]
  created_at: string
}

export interface InventoryMovement {
  id: string
  product_id: string
  quantity_change: number
  type: InventoryMovementType
  note: string | null
  created_at: string
}

export interface Supplier {
  id: string
  tenant_id: string
  name: string
  contact: string | null
  email: string | null
  phone: string | null
  address: string | null
}

export interface Page {
  id: string
  tenant_id: string
  title: string
  slug: string
  content: any
  seo: Record<string, string> | null
  is_published: boolean
  created_at: string
}

export interface Blog {
  id: string
  tenant_id: string
  title: string
  slug: string
  content: string
  excerpt: string | null
  featured_image: string | null
  seo: Record<string, string> | null
  published_at: string | null
  created_at: string
}

export interface Banner {
  id: string
  tenant_id: string
  title: string
  image_url: string
  link_url: string | null
  position: string
  sort_order: number
  is_active: boolean
  created_at: string
}

export interface Announcement {
  id: string
  tenant_id: string
  message: string
  is_active: boolean
  created_at: string
}

export interface Testimonial {
  id: string
  tenant_id: string
  customer_name: string
  content: string
  rating: number | null
  image_url: string | null
}

export interface NavigationItem {
  id: string
  tenant_id: string
  label: string
  url: string
  sort_order: number
  parent_id: string | null
  is_visible: boolean
  children?: NavigationItem[]
}

export interface Review {
  id: string
  tenant_id: string
  product_id: string
  customer_name: string
  rating: number
  content: string | null
  created_at: string
}

export interface Coupon {
  id: string
  tenant_id: string
  code: string
  discount_type: "percentage" | "fixed"
  discount_value: number
  min_amount: number | null
  max_discount: number | null
  usage_limit: number | null
  used_count: number
  starts_at: string | null
  ends_at: string | null
  is_active: boolean
  created_at: string
}

export interface CartItem {
  product: Product
  variant: ProductVariant | null
  quantity: number
}

export interface Setting {
  id: string
  tenant_id: string
  key: string
  value: any
  category: string
}
