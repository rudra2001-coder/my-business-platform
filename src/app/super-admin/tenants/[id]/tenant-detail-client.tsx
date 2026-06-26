"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { BUSINESS_TYPES } from "@/lib/constants"
import { formatDate } from "@/lib/utils"
import {
  suspendTenant,
  activateTenant,
  deleteTenant,
  updateTenant,
  resetUserPassword,
} from "@/actions/auth"
import { toast } from "sonner"
import {
  ArrowLeft,
  Building2,
  Package,
  ShoppingCart,
  Users,
  Shield,
  Ban,
  CheckCircle,
  Trash2,
  Key,
  ExternalLink,
} from "lucide-react"

interface TenantData {
  id: string
  name: string
  slug: string
  business_type: string
  plan: string
  status: string
  subdomain: string | null
  custom_domain: string | null
  created_at: string
  updated_at: string
}

interface ProfileData {
  id: string
  user_id: string
  full_name: string
  email?: string
  role: string
  created_at: string
}

export function TenantDetailClient({
  tenant,
  profiles,
  totalProducts,
  totalOrders,
}: {
  tenant: TenantData
  profiles: ProfileData[]
  totalProducts: number
  totalOrders: number
}) {
  const router = useRouter()
  const [resetPwId, setResetPwId] = useState<string | null>(null)
  const [newPassword, setNewPassword] = useState("")
  const [editing, setEditing] = useState(false)

  async function handleSuspend() {
    const result = await suspendTenant(tenant.id)
    if (result.error) toast.error(result.error)
    else { toast.success("Tenant suspended"); router.refresh() }
  }

  async function handleActivate() {
    const result = await activateTenant(tenant.id)
    if (result.error) toast.error(result.error)
    else { toast.success("Tenant activated"); router.refresh() }
  }

  async function handleDelete() {
    if (!confirm("Delete this tenant permanently?")) return
    const result = await deleteTenant(tenant.id)
    if (result.error) toast.error(result.error)
    else { toast.success("Tenant deleted"); router.push("/super-admin/tenants") }
  }

  async function handleResetPassword(userId: string) {
    if (!newPassword || newPassword.length < 6) {
      toast.error("Password must be at least 6 characters")
      return
    }
    const result = await resetUserPassword(userId, newPassword)
    if (result.error) toast.error(result.error)
    else { toast.success("Password reset successfully"); setResetPwId(null); setNewPassword("") }
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    formData.set("tenantId", tenant.id)
    const result = await updateTenant(formData)
    if (result.error) toast.error(result.error)
    else { toast.success("Tenant updated"); setEditing(false); router.refresh() }
  }

  const statusColors: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    suspended: "bg-red-100 text-red-700",
    trial: "bg-blue-100 text-blue-700",
    cancelled: "bg-gray-100 text-gray-700",
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/super-admin/tenants">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">{tenant.name}</h1>
            <Badge className={statusColors[tenant.status] || ""}>{tenant.status}</Badge>
            <Badge variant="outline" className="uppercase text-xs">{tenant.plan}</Badge>
          </div>
          <p className="text-muted-foreground capitalize">{tenant.business_type.replace(/_/g, " ")}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{profiles.length}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Business Details</CardTitle>
          </CardHeader>
          <CardContent>
            {editing ? (
              <form onSubmit={handleUpdate} className="space-y-4">
                <div className="space-y-2">
                  <Label>Business Name</Label>
                  <Input name="name" defaultValue={tenant.name} required />
                </div>
                <div className="space-y-2">
                  <Label>Business Type</Label>
                  <Select name="businessType" defaultValue={tenant.business_type}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {BUSINESS_TYPES.map((t) => (
                        <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Plan</Label>
                    <Select name="plan" defaultValue={tenant.plan}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="free">Free</SelectItem>
                        <SelectItem value="basic">Basic</SelectItem>
                        <SelectItem value="pro">Pro</SelectItem>
                        <SelectItem value="enterprise">Enterprise</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select name="status" defaultValue={tenant.status}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="suspended">Suspended</SelectItem>
                        <SelectItem value="trial">Trial</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="submit">Save Changes</Button>
                  <Button variant="outline" type="button" onClick={() => setEditing(false)}>Cancel</Button>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-between"><span className="text-muted-foreground text-sm">Slug</span><span className="text-sm">{tenant.slug}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground text-sm">Subdomain</span><span className="text-sm">{tenant.subdomain || "—"}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground text-sm">Custom Domain</span><span className="text-sm">{tenant.custom_domain || "—"}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground text-sm">Created</span><span className="text-sm">{formatDate(tenant.created_at)}</span></div>
                <Button variant="outline" size="sm" onClick={() => setEditing(true)} className="mt-2">Edit Details</Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {profiles.map((profile) => (
                <div key={profile.id} className="flex items-center justify-between p-2 rounded-lg border">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{profile.full_name}</span>
                      {profile.role === "owner" && <Shield className="h-3 w-3 text-primary" />}
                    </div>
                    <p className="text-xs text-muted-foreground capitalize">{profile.role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {resetPwId === profile.id ? (
                      <div className="flex items-center gap-1">
                        <Input
                          type="password"
                          placeholder="New password"
                          className="h-8 w-32 text-xs"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <Button size="sm" variant="ghost" onClick={() => handleResetPassword(profile.user_id)}>
                          <Key className="h-3 w-3" />
                        </Button>
                      </div>
                    ) : (
                      <Button size="sm" variant="ghost" onClick={() => setResetPwId(profile.id)}>
                        <Key className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              {profiles.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">No team members</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danger Zone</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 border border-destructive/20 rounded-lg">
            <div>
              <p className="font-medium text-sm">Suspend Tenant</p>
              <p className="text-xs text-muted-foreground">Prevent all users from accessing this tenant</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleSuspend} disabled={tenant.status === "suspended"}>
              <Ban className="h-4 w-4 mr-1" /> Suspend
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div>
              <p className="font-medium text-sm">Activate Tenant</p>
              <p className="text-xs text-muted-foreground">Restore access for this tenant</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleActivate} disabled={tenant.status === "active"}>
              <CheckCircle className="h-4 w-4 mr-1" /> Activate
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 border border-destructive/20 rounded-lg">
            <div>
              <p className="font-medium text-sm text-destructive">Delete Tenant</p>
              <p className="text-xs text-muted-foreground">Permanently delete this tenant and all data</p>
            </div>
            <Button variant="destructive" size="sm" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-1" /> Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
