"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import { DollarSign, ShoppingCart, Package, Users, TrendingUp, TrendingDown } from "lucide-react"

interface ReportsClientProps {
  orders: { created_at: string; total: number; status: string; payment_status: string }[]
  products: { id: string; name: string; selling_price: number; stock_quantity: number; status: string }[]
  totalOrders: number
  totalCustomers: number
  totalProducts: number
}

export function ReportsClient({ orders, products, totalOrders, totalCustomers, totalProducts }: ReportsClientProps) {
  const totalRevenue = orders
    .filter((o) => o.payment_status === "paid")
    .reduce((sum, o) => sum + o.total, 0)

  const publishedProducts = products.filter((p) => p.status === "published").length
  const outOfStockProducts = products.filter((p) => p.stock_quantity === 0).length

  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      icon: DollarSign,
      change: "+0%",
      trend: "up" as const,
    },
    {
      title: "Total Orders",
      value: totalOrders.toString(),
      icon: ShoppingCart,
      change: "+0%",
      trend: "up" as const,
    },
    {
      title: "Total Products",
      value: totalProducts.toString(),
      subtitle: `${publishedProducts} published · ${outOfStockProducts} out of stock`,
      icon: Package,
      change: "+0%",
      trend: "up" as const,
    },
    {
      title: "Total Customers",
      value: totalCustomers.toString(),
      icon: Users,
      change: "+0%",
      trend: "up" as const,
    },
  ]

  const recentOrders = orders.slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-1 mt-1">
                  <TrendIcon className="h-3 w-3 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
                </div>
                {"subtitle" in stat && stat.subtitle && (
                  <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No orders yet to report on.</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order, i) => (
                <div key={i} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium">{formatCurrency(order.total)}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.status} · {order.payment_status}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
