import type { BusinessType } from "@/types"

export const BUSINESS_TYPES: { value: BusinessType; label: string; description: string; icon: string }[] = [
  { value: "restaurant", label: "Restaurant", description: "Full-service restaurant with dine-in, takeaway & delivery", icon: "Utensils" },
  { value: "cafe", label: "Café", description: "Coffee shop & café with menu management", icon: "Coffee" },
  { value: "bakery", label: "Bakery", description: "Bakery with fresh goods & custom orders", icon: "Cake" },
  { value: "grocery", label: "Grocery Store", description: "Grocery & supermarket with inventory management", icon: "ShoppingCart" },
  { value: "electronics", label: "Electronics Store", description: "Electronics & gadgets store", icon: "Monitor" },
  { value: "clothing", label: "Clothing & Fashion", description: "Fashion & apparel store", icon: "Shirt" },
  { value: "cosmetics", label: "Cosmetics", description: "Beauty & cosmetics store", icon: "Sparkles" },
  { value: "pharmacy", label: "Pharmacy", description: "Pharmacy & medical store", icon: "Pill" },
  { value: "furniture", label: "Furniture Store", description: "Furniture & home decor store", icon: "Sofa" },
  { value: "bookstore", label: "Book Store", description: "Book & stationery store", icon: "BookOpen" },
  { value: "mobileshop", label: "Mobile Shop", description: "Mobile phones & accessories", icon: "Smartphone" },
  { value: "flowershop", label: "Flower Shop", description: "Flower & gift shop", icon: "Flower2" },
  { value: "petshop", label: "Pet Shop", description: "Pet supplies & accessories", icon: "PawPrint" },
  { value: "digital", label: "Digital Products", description: "Digital downloads & online courses", icon: "Download" },
  { value: "service", label: "Service Business", description: "Service-based business with booking", icon: "Briefcase" },
  { value: "facebook_seller", label: "Facebook Seller", description: "Sell through Facebook & Messenger", icon: "MessageCircle" },
  { value: "instagram_seller", label: "Instagram Seller", description: "Sell through Instagram", icon: "Camera" },
  { value: "home_business", label: "Home Business", description: "Small home-based business", icon: "Home" },
  { value: "wholesale", label: "Wholesale Business", description: "Wholesale & bulk selling", icon: "Package" },
  { value: "localshop", label: "Local Shop", description: "Neighborhood local shop", icon: "Store" },
  { value: "custom", label: "Custom", description: "Create your own business type", icon: "Settings" },
]

export const PRODUCT_TYPES = [
  { value: "physical", label: "Physical Product" },
  { value: "digital", label: "Digital Product" },
  { value: "food_menu", label: "Food Menu Item" },
  { value: "service", label: "Service" },
  { value: "package", label: "Package" },
  { value: "gift_card", label: "Gift Card" },
  { value: "booking", label: "Booking Service" },
] as const

export const ORDER_STATUSES = [
  { value: "pending", label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  { value: "processing", label: "Processing", color: "bg-blue-100 text-blue-800" },
  { value: "preparing", label: "Preparing", color: "bg-purple-100 text-purple-800" },
  { value: "ready", label: "Ready", color: "bg-green-100 text-green-800" },
  { value: "completed", label: "Completed", color: "bg-emerald-100 text-emerald-800" },
  { value: "cancelled", label: "Cancelled", color: "bg-red-100 text-red-800" },
  { value: "refunded", label: "Refunded", color: "bg-gray-100 text-gray-800" },
] as const

export const PAYMENT_STATUSES = [
  { value: "pending", label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  { value: "paid", label: "Paid", color: "bg-green-100 text-green-800" },
  { value: "partially_paid", label: "Partially Paid", color: "bg-blue-100 text-blue-800" },
  { value: "refunded", label: "Refunded", color: "bg-gray-100 text-gray-800" },
  { value: "failed", label: "Failed", color: "bg-red-100 text-red-800" },
] as const

export const PAYMENT_METHODS = [
  { value: "cash", label: "Cash" },
  { value: "card", label: "Card" },
  { value: "digital_wallet", label: "Digital Wallet" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "credit", label: "Credit" },
] as const

export const USER_ROLES = [
  { value: "owner", label: "Owner", description: "Full access to all features" },
  { value: "manager", label: "Manager", description: "Can manage products, orders & customers" },
  { value: "cashier", label: "Cashier", description: "Can process orders & payments" },
  { value: "staff", label: "Staff", description: "Read-only access to most features" },
] as const

export const MODULES = [
  { value: "pos", label: "POS", description: "Point of Sale system" },
  { value: "inventory", label: "Inventory Management", description: "Track stock & movements" },
  { value: "crm", label: "CRM", description: "Customer relationship management" },
  { value: "accounting", label: "Accounting", description: "Financial management" },
  { value: "kitchen", label: "Kitchen Display", description: "Real-time kitchen orders" },
  { value: "reservations", label: "Table Reservations", description: "Booking & table management" },
  { value: "booking", label: "Booking System", description: "Service appointment booking" },
  { value: "blog", label: "Blog", description: "Blog & news management" },
  { value: "cms", label: "CMS", description: "Content management system" },
  { value: "marketing", label: "Marketing", description: "Marketing tools" },
  { value: "coupons", label: "Coupons & Discounts", description: "Discount codes & offers" },
  { value: "affiliate", label: "Affiliate Program", description: "Affiliate marketing" },
  { value: "loyalty", label: "Loyalty Program", description: "Customer loyalty & rewards" },
  { value: "subscriptions", label: "Subscriptions", description: "Recurring payments" },
  { value: "delivery", label: "Delivery Management", description: "Order delivery tracking" },
  { value: "marketplace", label: "Marketplace", description: "Multi-vendor marketplace" },
] as const

export const BUSINESS_TYPE_MODULES: Record<string, string[]> = {
  restaurant: ["pos", "inventory", "kitchen", "reservations", "delivery", "coupons", "loyalty", "crm"],
  cafe: ["pos", "inventory", "kitchen", "loyalty", "crm"],
  bakery: ["pos", "inventory", "crm", "delivery"],
  grocery: ["inventory", "coupons", "delivery", "crm"],
  electronics: ["inventory", "coupons", "delivery", "crm"],
  clothing: ["inventory", "coupons", "delivery", "crm"],
  cosmetics: ["inventory", "coupons", "crm"],
  pharmacy: ["inventory", "delivery", "crm"],
  furniture: ["inventory", "delivery", "crm"],
  bookstore: ["inventory", "crm"],
  mobileshop: ["inventory", "crm"],
  flowershop: ["inventory", "delivery", "crm"],
  petshop: ["inventory", "crm"],
  digital: ["crm", "coupons"],
  service: ["booking", "crm", "marketing"],
  facebook_seller: ["crm", "marketing", "coupons"],
  instagram_seller: ["crm", "marketing"],
  home_business: ["crm"],
  wholesale: ["inventory", "crm"],
  localshop: ["pos", "inventory", "crm"],
  custom: ["crm"],
}

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard", roles: ["super_admin", "owner", "manager", "cashier", "staff"] },
  { label: "Products", href: "/admin/products", icon: "Package", roles: ["super_admin", "owner", "manager"] },
  { label: "Categories", href: "/admin/categories", icon: "FolderTree", roles: ["super_admin", "owner", "manager"] },
  { label: "Inventory", href: "/admin/inventory", icon: "Warehouse", roles: ["super_admin", "owner", "manager"] },
  { label: "Orders", href: "/admin/orders", icon: "ShoppingCart", roles: ["super_admin", "owner", "manager", "cashier"] },
  { label: "Customers", href: "/admin/customers", icon: "Users", roles: ["super_admin", "owner", "manager"] },
  { label: "Staff", href: "/admin/staff", icon: "UserCog", roles: ["super_admin", "owner"] },
  { label: "Storefront", href: "/admin/storefront", icon: "Palette", roles: ["super_admin", "owner"] },
  { label: "Settings", href: "/admin/settings", icon: "Settings", roles: ["super_admin", "owner"] },
  { label: "Reports", href: "/admin/reports", icon: "BarChart3", roles: ["super_admin", "owner", "manager"] },
] as const
