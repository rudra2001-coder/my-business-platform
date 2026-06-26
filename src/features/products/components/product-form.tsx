"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { createProduct } from "@/actions/products"
import { Loader2 } from "lucide-react"

const productFormSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().optional(),
  short_description: z.string().optional(),
  selling_price: z.string().min(1, "Price is required"),
  cost_price: z.string().optional(),
  stock_quantity: z.string().optional(),
  category_id: z.string().optional(),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  sku: z.string().optional(),
  barcode: z.string().optional(),
  brand: z.string().optional(),
  is_featured: z.boolean().default(false),
  is_new_arrival: z.boolean().default(false),
  is_best_seller: z.boolean().default(false),
  product_type: z.enum(["physical", "digital", "food_menu", "service", "package", "gift_card", "booking"]).default("physical"),
  weight: z.string().optional(),
  tax_rate: z.string().optional(),
  discount_percent: z.string().optional(),
  low_stock_threshold: z.string().optional(),
})

type ProductFormValues = z.infer<typeof productFormSchema>

interface ProductFormProps {
  categories: { id: string; name: string; slug: string }[]
}

export function ProductForm({ categories }: ProductFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      status: "draft" as const,
      is_featured: false,
      is_new_arrival: false,
      is_best_seller: false,
      product_type: "physical" as const,
    },
  })

  const onSubmit = async (data: ProductFormValues) => {
    setIsSubmitting(true)
    try {
      const formData = new FormData()
      Object.entries(data).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return
        if (typeof value === "boolean") {
          formData.append(key, value ? "true" : "false")
        } else {
          formData.append(key, String(value))
        }
      })

      const result = await createProduct(formData)
      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success("Product created successfully")
        router.push("/admin/products")
        router.refresh()
      }
    } catch {
      toast.error("Failed to create product")
    } finally {
      setIsSubmitting(false)
    }
  }

  const productType = watch("product_type")
  const isFeatured = watch("is_featured")
  const isNewArrival = watch("is_new_arrival")
  const isBestSeller = watch("is_best_seller")

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Enter the core details about your product</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <Label htmlFor="name">Product Name *</Label>
                <Input id="name" {...register("name")} placeholder="e.g. Premium Cotton T-Shirt" />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>

              <div className="grid gap-3">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" {...register("description")} rows={4} placeholder="Describe your product in detail..." />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="short_description">Short Description</Label>
                <Input id="short_description" {...register("short_description")} placeholder="Brief summary for listings" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="sku">SKU</Label>
                  <Input id="sku" {...register("sku")} placeholder="e.g. TS-001" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="barcode">Barcode</Label>
                  <Input id="barcode" {...register("barcode")} placeholder="UPC / EAN" />
                </div>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="brand">Brand</Label>
                <Input id="brand" {...register("brand")} placeholder="e.g. Nike, Apple, etc." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pricing & Inventory</CardTitle>
              <CardDescription>Set pricing, stock, and thresholds</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="selling_price">Selling Price *</Label>
                  <Input id="selling_price" type="number" step="0.01" {...register("selling_price")} placeholder="29.99" />
                  {errors.selling_price && <p className="text-sm text-destructive">{errors.selling_price.message}</p>}
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="cost_price">Cost Price</Label>
                  <Input id="cost_price" type="number" step="0.01" {...register("cost_price")} placeholder="15.00" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="discount_percent">Discount %</Label>
                  <Input id="discount_percent" type="number" {...register("discount_percent")} placeholder="0" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tax_rate">Tax Rate %</Label>
                  <Input id="tax_rate" type="number" {...register("tax_rate")} placeholder="0" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="stock_quantity">Stock Quantity</Label>
                  <Input id="stock_quantity" type="number" {...register("stock_quantity")} placeholder="0" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="low_stock_threshold">Low Stock Threshold</Label>
                  <Input id="low_stock_threshold" type="number" {...register("low_stock_threshold")} placeholder="10" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" type="number" step="0.01" {...register("weight")} placeholder="0.5" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="product_type">Product Type</Label>
                  <Select
                    value={productType}
                    onValueChange={(val) => setValue("product_type", val as ProductFormValues["product_type"])}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="physical">Physical Product</SelectItem>
                      <SelectItem value="digital">Digital Product</SelectItem>
                      <SelectItem value="food_menu">Food Menu Item</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="package">Package</SelectItem>
                      <SelectItem value="gift_card">Gift Card</SelectItem>
                      <SelectItem value="booking">Booking Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Status & Category</CardTitle>
              <CardDescription>Organize and set visibility</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={watch("status")}
                  onValueChange={(val) => setValue("status", val as ProductFormValues["status"])}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="category_id">Category</Label>
                <Select
                  value={watch("category_id") || ""}
                  onValueChange={(val) => setValue("category_id", val || undefined)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="No category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">No category</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Flags</CardTitle>
              <CardDescription>Highlight your product</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="is_featured">Featured</Label>
                <Switch
                  id="is_featured"
                  checked={isFeatured}
                  onCheckedChange={(val) => setValue("is_featured", val)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="is_new_arrival">New Arrival</Label>
                <Switch
                  id="is_new_arrival"
                  checked={isNewArrival}
                  onCheckedChange={(val) => setValue("is_new_arrival", val)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="is_best_seller">Best Seller</Label>
                <Switch
                  id="is_best_seller"
                  checked={isBestSeller}
                  onCheckedChange={(val) => setValue("is_best_seller", val)}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {isSubmitting ? "Creating..." : "Create Product"}
            </Button>
            <Button type="button" variant="outline" className="flex-1" onClick={() => router.back()} disabled={isSubmitting}>
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </form>
  )
}
