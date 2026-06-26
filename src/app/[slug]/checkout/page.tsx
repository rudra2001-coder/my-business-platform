"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { useCart } from "@/lib/store/cart"
import { formatCurrency } from "@/lib/utils"
import { ArrowLeft, CreditCard, Loader2 } from "lucide-react"
import { createClient as createSupabaseClient } from "@/lib/supabase/client"

export default function CheckoutPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const { items, totalPrice, clearCart } = useCart()
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  })

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-4 py-16">
          <h1 className="text-2xl font-bold">Your cart is empty</h1>
          <Button asChild>
            <Link href={`/${slug}/products`}>Browse Products</Link>
          </Button>
        </div>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.fullName || !form.email) {
      toast.error("Name and email are required")
      return
    }

    setSubmitting(true)

    try {
      const supabase = createSupabaseClient()

      const tenantResult = await supabase.from("tenants").select("id").eq("slug", slug).single() as any
      const tenant: { id: string } | null = tenantResult.data

      if (!tenant) {
        toast.error("Store not found")
        setSubmitting(false)
        return
      }

      const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`

      const customerResult = await supabase
        .from("customers")
        .insert({
          tenant_id: tenant.id,
          full_name: form.fullName,
          email: form.email,
          phone: form.phone || null,
          addresses: form.address ? [{ address: form.address, type: "shipping" }] : [],
        } as any)
        .select()
        .single() as any
      const customer: { id: string } | null = customerResult.data

      const subtotal = totalPrice()

      const { error: orderError } = await supabase.from("orders").insert({
        tenant_id: tenant.id,
        order_number: orderNumber,
        customer_id: customer?.id || null,
        status: "pending",
        payment_status: "pending",
        subtotal,
        tax_total: 0,
        discount_total: 0,
        total: subtotal,
        notes: form.notes || null,
        delivery_address: form.address ? { address: form.address } : null,
      } as any)

      if (orderError) {
        toast.error(orderError.message)
        setSubmitting(false)
        return
      }

      clearCart()
      toast.success("Order placed successfully!")
      router.push(`/${slug}/products`)
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Button variant="ghost" asChild className="gap-2">
          <Link href={`/${slug}/cart`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Cart
          </Link>
        </Button>
      </div>

      <h1 className="text-3xl font-bold tracking-tight mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-3">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="address">Delivery Address</Label>
                  <Textarea
                    id="address"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="123 Main St, City, Country"
                    rows={3}
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="notes">Order Notes</Label>
                  <Textarea
                    id="notes"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Special instructions..."
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {items.map((item) => {
                  const price = item.variant?.price ?? item.product.selling_price
                  return (
                    <div key={`${item.product.id}-${item.variant?.id || ""}`} className="flex justify-between text-sm">
                      <span className="text-muted-foreground truncate mr-2">
                        {item.product.name} x{item.quantity}
                      </span>
                      <span className="shrink-0">{formatCurrency(price * item.quantity)}</span>
                    </div>
                  )
                })}
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(totalPrice())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>Free</span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium text-lg">
                  <span>Total</span>
                  <span>{formatCurrency(totalPrice())}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                  {submitting ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Processing...</>
                  ) : (
                    <><CreditCard className="h-4 w-4 mr-2" /> Place Order</>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}
