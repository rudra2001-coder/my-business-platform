"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDate } from "@/lib/utils"
import { Plus } from "lucide-react"

interface ProductStock {
  id: string
  name: string
  sku: string | null
  stock_quantity: number
  low_stock_threshold: number | null
}

interface InventoryMovement {
  id: string
  product_id: string
  quantity_change: number
  type: string
  note: string | null
  created_at: string
  product?: { name: string; sku: string | null } | null
}

interface InventoryTableProps {
  products: ProductStock[]
  movements: InventoryMovement[]
}

const movementVariant: Record<string, "success" | "destructive" | "default" | "secondary"> = {
  purchase: "success",
  sale: "destructive",
  adjustment: "default",
  return: "secondary",
}

export function InventoryTable({ products, movements }: InventoryTableProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-card">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Current Stock Levels</h2>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>In Stock</TableHead>
              <TableHead>Low Stock Threshold</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  No products found. Add products to track inventory.
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => {
                const isLowStock = product.low_stock_threshold !== null && product.stock_quantity <= product.low_stock_threshold
                const isOutOfStock = product.stock_quantity === 0
                return (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell className="text-muted-foreground">{product.sku || "—"}</TableCell>
                    <TableCell className={isLowStock || isOutOfStock ? "text-destructive font-medium" : ""}>
                      {product.stock_quantity}
                    </TableCell>
                    <TableCell>{product.low_stock_threshold ?? "—"}</TableCell>
                    <TableCell>
                      <Badge variant={isOutOfStock ? "destructive" : isLowStock ? "warning" : "success"}>
                        {isOutOfStock ? "Out of Stock" : isLowStock ? "Low Stock" : "In Stock"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      <div className="rounded-xl border bg-card">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Movements</h2>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Movement
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Note</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {movements.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  No movements recorded yet.
                </TableCell>
              </TableRow>
            ) : (
              movements.map((movement) => (
                <TableRow key={movement.id}>
                  <TableCell className="font-medium">{movement.product?.name || "Unknown"}</TableCell>
                  <TableCell>
                    <Badge variant={movementVariant[movement.type] || "secondary"}>
                      {movement.type}
                    </Badge>
                  </TableCell>
                  <TableCell className={movement.quantity_change < 0 ? "text-destructive font-medium" : "text-green-600 font-medium"}>
                    {movement.quantity_change > 0 ? "+" : ""}{movement.quantity_change}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{movement.note || "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(movement.created_at)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
