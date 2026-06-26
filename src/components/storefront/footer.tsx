"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, Globe } from "lucide-react"
import type { Tenant, NavigationItem } from "@/types"

interface StorefrontFooterProps {
  tenant: Tenant
  navItems: NavigationItem[]
}

const socialIcons: Record<string, React.ReactNode> = {
  facebook: <Globe className="h-5 w-5" />,
  instagram: <Globe className="h-5 w-5" />,
  twitter: <Globe className="h-5 w-5" />,
  youtube: <Globe className="h-5 w-5" />,
  linkedin: <Globe className="h-5 w-5" />,
  tiktok: <Globe className="h-5 w-5" />,
}

export function StorefrontFooter({ tenant, navItems }: StorefrontFooterProps) {
  const socialLinks = tenant.social_links as Record<string, string> | null
  const visibleNavItems = navItems.filter((n) => n.is_visible && !n.parent_id)

  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold">{tenant.name}</h3>
            {tenant.description && (
              <p className="mb-4 text-sm text-muted-foreground">{tenant.description}</p>
            )}
            <div className="space-y-2 text-sm text-muted-foreground">
              {tenant.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${tenant.email}`} className="hover:text-foreground">
                    {tenant.email}
                  </a>
                </div>
              )}
              {tenant.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <a href={`tel:${tenant.phone}`} className="hover:text-foreground">
                    {tenant.phone}
                  </a>
                </div>
              )}
              {tenant.address && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{tenant.address}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${tenant.slug}`} className="text-sm text-muted-foreground hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${tenant.slug}/products`} className="text-sm text-muted-foreground hover:text-foreground">
                  All Products
                </Link>
              </li>
              {visibleNavItems.map((item) => (
                <li key={item.id}>
                  <Link href={item.url} className="text-sm text-muted-foreground hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {socialLinks && Object.keys(socialLinks).length > 0 && (
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Follow Us
              </h3>
              <div className="flex gap-3">
                {Object.entries(socialLinks).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border p-2 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {socialIcons[platform.toLowerCase()] || (
                      <span className="text-xs font-bold">{platform[0].toUpperCase()}</span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {tenant.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
