"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { toast } from "sonner"
import { formatCurrency, formatDate } from "@/lib/utils"
import { updateOrderStatus, updatePaymentStatus } from "@/actions/orders"
import { Eye, ChevronDown, ChevronUp } from "lucide-react"
import type { Order } from "@/types"

interface OrdersTableProps {
  orders: (Order & { customer?: { full_name: string; email: string } | null })[]
}

const statusBadge: Record<string, "success" | "warning" | "secondary" | "destructive" | "default"> = {
  pending: "warning",
  processing: "default",
  preparing: "default",
  ready: "success",
  completed: "success",
  cancelled: "destructive",
  refunded: "secondary",
}

const paymentBadge: Record<string, "success" | "warning" | "destructive" | "default" | "secondary"> = {
  paid: "success",
  pending: "warning",
  failed: "destructive",
  refunded: "secondary",
}

const orderStatuses = ["pending", "processing", "preparing", "ready", "completed", "cancelled", "refunded"]
const paymentStatuses = ["pending", "paid", "failed", "refunded"]

export function OrdersTable({ orders }: OrdersTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  async function handleStatusChange(orderId: string, status: string) {
    const result = await updateOrderStatus(orderId, status)
    if (result.error) toast.error(result.error)
    else toast.success(`Order status updated to ${status}`)
  }

  async function handlePaymentChange(orderId: string, paymentStatus: string) {
    const result = await updatePaymentStatus(orderId, paymentStatus)
    if (result.error) toast.error(result.error)
    else toast.success(`Payment status updated to ${paymentStatus}`)
  }

  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8"></TableHead>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                No orders yet. Orders will appear here when customers make purchases.
              </TableCell>
            </TableRow>
          ) : (
            orders.map((order) => (
              <>
                <TableRow key={order.id}>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                    >
                      {expandedId === order.id ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </TableCell>
                  <TableCell className="font-medium">#{order.order_number}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.customer?.full_name || "Guest"}</p>
                      <p className="text-xs text-muted-foreground">{order.customer?.email || "—"}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadge[order.status] || "secondary"}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={paymentBadge[order.payment_status] || "warning"}>
                      {order.payment_status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{formatCurrency(order.total)}</TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(order.created_at)}</TableCell>
                </TableRow>
                {expandedId === order.id && (
                  <TableRow key={`${order.id}-expanded`}>
                    <TableCell colSpan={7} className="bg-muted/30 p-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-muted-foreground">Order Status</label>
                          <Select
                            defaultValue={order.status}
                            onValueChange={(val) => handleStatusChange(order.id, val)}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {orderStatuses.map((s) => (
                                <SelectItem key={s} value={s}>{s}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-muted-foreground">Payment Status</label>
                          <Select
                            defaultValue={order.payment_status}
                            onValueChange={(val) => handlePaymentChange(order.id, val)}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {paymentStatuses.map((s) => (
                                <SelectItem key={s} value={s}>{s}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {order.notes && (
                        <div className="mt-3">
                          <label className="text-xs font-medium text-muted-foreground">Notes</label>
                          <p className="text-sm mt-1">{order.notes}</p>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                )}
              </>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
