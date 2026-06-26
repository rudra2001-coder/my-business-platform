"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signIn } from "@/actions/auth"
import { toast } from "sonner"

export function SignInForm({ isSuperAdminRedirect = false }: { isSuperAdminRedirect?: boolean }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const result = await signIn(formData)

    if (result.error) {
      toast.error(result.error)
      setLoading(false)
      return
    }

    const userRole = result.data?.user?.app_metadata?.role

    if (userRole === "super_admin") {
      toast.success("Welcome, Super Admin")
      router.push("/super-admin/dashboard")
    } else {
      toast.success("Signed in successfully")
      router.push("/admin/dashboard")
    }
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">User ID / Email</Label>
        <Input id="email" name="email" type="text" placeholder="Enter your User ID or email" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" placeholder="••••••••" required />
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Signing in..." : "Sign In"}
      </Button>
      {!isSuperAdminRedirect && (
        <p className="text-center text-sm text-muted-foreground">
          <a href="/login?role=super_admin" className="text-primary hover:underline text-xs">
            Super Admin? Sign in here
          </a>
        </p>
      )}
    </form>
  )
}
