"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, Menu, X, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { useCart } from "@/lib/store/cart"
import type { NavigationItem, Announcement } from "@/types"

interface StorefrontHeaderProps {
  tenantSlug: string
  tenantName: string
  logoUrl: string | null
  navItems: NavigationItem[]
  announcements: Announcement[]
}

export function StorefrontHeader({
  tenantSlug,
  tenantName,
  logoUrl,
  navItems,
  announcements,
}: StorefrontHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const totalItems = useCart((s) => s.totalItems())

  const activeAnnouncement = announcements.find((a) => a.is_active)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/${tenantSlug}/products?search=${encodeURIComponent(searchQuery.trim())}`
      setSearchOpen(false)
      setSearchQuery("")
    }
  }

  const visibleNavItems = navItems.filter((n) => n.is_visible && !n.parent_id)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      {activeAnnouncement && (
        <div className="bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground">
          {activeAnnouncement.message}
        </div>
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href={`/${tenantSlug}`} className="flex items-center gap-2">
            {logoUrl ? (
              <img src={logoUrl} alt={tenantName} className="h-8 w-auto object-contain" />
            ) : (
              <span className="text-xl font-bold tracking-tight">{tenantName}</span>
            )}
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {visibleNavItems.map((item) => (
              <Link
                key={item.id}
                href={item.url}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <Input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-48 md:w-64"
              />
              <Button type="submit" size="icon" variant="ghost">
                <Search className="h-4 w-4" />
              </Button>
              <Button type="button" size="icon" variant="ghost" onClick={() => setSearchOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </form>
          ) : (
            <Button size="icon" variant="ghost" onClick={() => setSearchOpen(true)}>
              <Search className="h-4 w-4" />
            </Button>
          )}

          <Link href={`/${tenantSlug}/cart`}>
            <Button size="icon" variant="ghost" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Button>
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="mt-8 flex flex-col gap-2">
                <Link href={`/${tenantSlug}`} className="text-lg font-bold" onClick={() => setMobileOpen(false)}>
                  Home
                </Link>
                <Link href={`/${tenantSlug}/products`} className="text-lg font-bold" onClick={() => setMobileOpen(false)}>
                  Products
                </Link>
                {visibleNavItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.url}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
