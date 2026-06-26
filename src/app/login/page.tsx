import { Suspense } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SignInForm } from "@/features/auth/components/sign-in-form"

export default async function LoginPage(props: { searchParams?: Promise<{ role?: string }> }) {
  const searchParams = await props.searchParams
  const isSuperAdmin = searchParams?.role === "super_admin"

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Link href="/" className="text-2xl font-bold mb-2 block">
            MyBusiness
          </Link>
          <CardTitle>{isSuperAdmin ? "Super Admin Access" : "Welcome back"}</CardTitle>
          <CardDescription>
            {isSuperAdmin
              ? "Sign in to manage all platform tenants"
              : "Sign in to your business account"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense>
            <SignInForm isSuperAdminRedirect={isSuperAdmin} />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  )
}
