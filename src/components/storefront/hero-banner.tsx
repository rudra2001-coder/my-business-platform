"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Banner } from "@/types"

interface HeroBannerProps {
  banners: Banner[]
}

export function HeroBanner({ banners }: HeroBannerProps) {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % banners.length)
  }, [banners.length])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length)
  }, [banners.length])

  useEffect(() => {
    if (banners.length <= 1) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [banners.length, next])

  if (banners.length === 0) return null

  const banner = banners[current]

  return (
    <section className="relative overflow-hidden bg-muted">
      <div className="relative mx-auto max-w-7xl">
        <div className="relative aspect-[21/9] w-full sm:aspect-[3/1]">
          {banners.map((b, i) => (
            <div
              key={b.id}
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                i === current ? "opacity-100" : "opacity-0"
              )}
            >
              <img
                src={b.image_url}
                alt={b.title || "Banner"}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            </div>
          ))}

          <div className="absolute inset-0 flex items-center">
            <div className="px-6 sm:px-12 lg:px-16">
              <h2 className="max-w-lg text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
                {banner.title}
              </h2>
              {banner.link_url && (
                <Link href={banner.link_url}>
                  <Button className="mt-4 sm:mt-6" size="lg">
                    Shop Now
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>

        {banners.length > 1 && (
          <>
            <Button
              size="icon"
              variant="ghost"
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {banners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={cn(
                    "h-2 w-2 rounded-full transition-all",
                    i === current ? "w-6 bg-white" : "bg-white/50"
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
