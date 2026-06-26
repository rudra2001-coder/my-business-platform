"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, Check, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn, formatCurrency } from "@/lib/utils"
import { useCart } from "@/lib/store/cart"
import type { Product, ProductVariant } from "@/types"

interface ProductDetailClientProps {
  product: Product & { variants: ProductVariant[] }
  tenantSlug: string
  currency?: string
}

export function ProductDetailClient({ product, tenantSlug, currency = "USD" }: ProductDetailClientProps) {
  const addItem = useCart((s) => s.addItem)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null)
  const [added, setAdded] = useState(false)

  const images = product.images?.length ? product.images : []
  const hasVariants = product.variants && product.variants.length > 0

  const currentPrice = selectedVariant?.price ?? product.selling_price
  const discountedPrice = product.discount_percent
    ? currentPrice * (1 - product.discount_percent / 100)
    : null

  const handleAddToCart = () => {
    addItem(product, 1, selectedVariant)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-12">
      <div className="mb-8 lg:mb-0">
        <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-muted">
          {images[selectedImage] ? (
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ShoppingCart className="h-16 w-16" />
            </div>
          )}

          {images.length > 1 && (
            <>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setSelectedImage((p) => (p - 1 + images.length) % images.length)}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/50 text-foreground"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setSelectedImage((p) => (p + 1) % images.length)}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/50 text-foreground"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          {product.discount_percent && product.discount_percent > 0 && (
            <Badge variant="destructive" className="absolute left-3 top-3">
              -{product.discount_percent}% Sale
            </Badge>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={cn(
                  "h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
                  i === selectedImage ? "border-primary" : "border-transparent"
                )}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <div className="mb-2 flex items-center gap-2">
          {product.is_new_arrival && <Badge variant="info">New Arrival</Badge>}
          {product.is_best_seller && <Badge variant="warning">Best Seller</Badge>}
          {product.is_featured && <Badge variant="default">Featured</Badge>}
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{product.name}</h1>

        {product.category && (
          <Link
            href={`/${tenantSlug}/category/${product.category.slug}`}
            className="mt-1 text-sm text-muted-foreground hover:text-primary"
          >
            {product.category.name}
          </Link>
        )}

        <div className="mt-4 flex items-baseline gap-2">
          <span className={cn("text-3xl font-bold", discountedPrice && "text-destructive")}>
            {formatCurrency(discountedPrice ?? currentPrice, currency)}
          </span>
          {discountedPrice && (
            <span className="text-lg text-muted-foreground line-through">
              {formatCurrency(currentPrice, currency)}
            </span>
          )}
        </div>

        {product.short_description && (
          <p className="mt-4 text-muted-foreground">{product.short_description}</p>
        )}

        <Separator className="my-6" />

        {product.description && (
          <div className="mb-6">
            <h3 className="mb-2 font-semibold">Description</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-line">{product.description}</p>
          </div>
        )}

        {hasVariants && (
          <div className="mb-6">
            <h3 className="mb-3 font-semibold">Options</h3>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={cn(
                    "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                    selectedVariant?.id === variant.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-input hover:bg-accent"
                  )}
                >
                  {variant.name}
                  {variant.price && (
                    <span className="ml-1 text-muted-foreground">
                      ({formatCurrency(variant.price, currency)})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center gap-3">
          <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
            {added ? (
              <>
                <Check className="h-5 w-5" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </>
            )}
          </Button>
        </div>

        {product.sku && (
          <p className="mt-4 text-xs text-muted-foreground">SKU: {product.sku}</p>
        )}
      </div>
    </div>
  )
}
