"use client"

import Link from "next/link"
import { Eye, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn, formatCurrency } from "@/lib/utils"
import { useCart } from "@/lib/store/cart"
import type { Product } from "@/types"

interface ProductCardProps {
  product: Product
  tenantSlug: string
  currency?: string
}

export function ProductCard({ product, tenantSlug, currency = "USD" }: ProductCardProps) {
  const addItem = useCart((s) => s.addItem)
  const imageUrl = product.images?.[0]

  const discountedPrice = product.discount_percent
    ? product.selling_price * (1 - product.discount_percent / 100)
    : null

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <Link href={`/${tenantSlug}/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-muted">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Eye className="h-12 w-12" />
          </div>
        )}

        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.is_featured && <Badge variant="default">Featured</Badge>}
          {product.is_new_arrival && <Badge variant="info">New</Badge>}
          {product.discount_percent && product.discount_percent > 0 && (
            <Badge variant="destructive">-{product.discount_percent}%</Badge>
          )}
          {product.is_best_seller && <Badge variant="warning">Best Seller</Badge>}
        </div>
      </Link>

      <CardContent className="p-4">
        <Link href={`/${tenantSlug}/product/${product.id}`}>
          <h3 className="line-clamp-1 font-medium transition-colors hover:text-primary">{product.name}</h3>
        </Link>
        {product.short_description && (
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.short_description}</p>
        )}
        <div className="mt-2 flex items-baseline gap-2">
          <span className={cn("text-lg font-bold", discountedPrice && "text-destructive")}>
            {formatCurrency(discountedPrice ?? product.selling_price, currency)}
          </span>
          {discountedPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatCurrency(product.selling_price, currency)}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full gap-2"
          size="sm"
          onClick={() => addItem(product)}
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
