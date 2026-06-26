import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl
  const userRole = user?.app_metadata?.role as string | undefined

  const isPublicRoute =
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/setup" ||
    pathname === "/reset-password" ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.match(/^\/[a-zA-Z0-9-]+(\/.*)?$/) // storefront routes like /slug, /slug/products, etc.

  const isSuperAdminRoute = pathname.startsWith("/super-admin")
  const isAdminRoute = pathname.startsWith("/admin")

  if (!user) {
    if (isPublicRoute) return supabaseResponse
    if (isSuperAdminRoute) {
      const url = request.nextUrl.clone()
      url.pathname = "/login"
      url.searchParams.set("redirect", pathname)
      url.searchParams.set("role", "super_admin")
      return NextResponse.redirect(url)
    }
    if (isAdminRoute) {
      const url = request.nextUrl.clone()
      url.pathname = "/login"
      url.searchParams.set("redirect", pathname)
      return NextResponse.redirect(url)
    }
    return supabaseResponse
  }

  if (isSuperAdminRoute && userRole !== "super_admin") {
    const url = request.nextUrl.clone()
    url.pathname = "/admin/dashboard"
    return NextResponse.redirect(url)
  }

  if (user && (pathname === "/login" || pathname === "/setup")) {
    if (userRole === "super_admin") {
      const url = request.nextUrl.clone()
      url.pathname = "/super-admin/dashboard"
      return NextResponse.redirect(url)
    }
    const url = request.nextUrl.clone()
    url.pathname = "/admin/dashboard"
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
