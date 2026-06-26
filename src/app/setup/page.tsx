"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { setupSuperAdmin, checkSuperAdminExists } from "@/actions/setup"
import { toast } from "sonner"
import { Shield, CheckCircle, XCircle, Loader2 } from "lucide-react"

export default function SetupPage() {
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [adminExists, setAdminExists] = useState(false)
  const [adminCreated, setAdminCreated] = useState(false)
  const router = useRouter()

  useEffect(() => {
    async function check() {
      const result = await checkSuperAdminExists()
      setAdminExists(result.exists)
      setChecking(false)
    }
    check()
  }, [])

  async function handleSetup() {
    setLoading(true)
    const result = await setupSuperAdmin()

    if (result.error) {
      if (result.error.includes("already")) {
        toast.error("Super admin already exists")
        setAdminExists(true)
      } else {
        toast.error(result.error)
      }
      setLoading(false)
      return
    }

    toast.success("Super admin created! Email: rudra, Password: rudra")
    setAdminCreated(true)
    setLoading(false)
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Shield className="h-12 w-12 text-primary" />
          </div>
          <CardTitle>Platform Setup</CardTitle>
          <CardDescription>Initialize the super admin account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {adminExists || adminCreated ? (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <CheckCircle className="h-12 w-12 text-green-500" />
              </div>
              <p className="font-medium text-green-600">Super admin is configured</p>
              <p className="text-sm text-muted-foreground">
                Sign in with: <strong>rudra</strong> / <strong>rudra</strong>
              </p>
              <div className="flex gap-2 justify-center">
                <Button onClick={() => router.push("/login")}>Go to Login</Button>
                <Button variant="outline" onClick={() => router.push("/")}>Home</Button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                Click the button below to create the initial super admin account.
              </p>
              <div className="bg-muted rounded-lg p-3 text-left text-sm space-y-1">
                <p><strong>Email:</strong> rudra</p>
                <p><strong>Password:</strong> rudra</p>
              </div>
              <Button onClick={handleSetup} disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Setting up...
                  </>
                ) : (
                  "Initialize Super Admin"
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
