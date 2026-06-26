"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import { updateBusinessName, updateContactInfo } from "@/actions/settings"
import type { Tenant, Setting } from "@/types"
import { formatDate } from "@/lib/utils"

interface SettingsClientProps {
  settings: Setting[]
  tenant: Tenant | null
}

export function SettingsClient({ settings, tenant }: SettingsClientProps) {
  const [saving, setSaving] = useState(false)

  async function handleSaveGeneral(formData: FormData) {
    setSaving(true)
    const result = await updateBusinessName(formData)
    if (result.error) {
      toast.error(result.error)
    } else {
      toast.success("Business name updated")
    }
    setSaving(false)
  }

  async function handleSaveContact(formData: FormData) {
    setSaving(true)
    const result = await updateContactInfo(formData)
    if (result.error) {
      toast.error(result.error)
    } else {
      toast.success("Contact info updated")
    }
    setSaving(false)
  }

  return (
    <Tabs defaultValue="general" className="space-y-6">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="business">Business</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>

      <TabsContent value="general">
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
            <CardDescription>Basic business information and preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form action={handleSaveGeneral}>
              <div className="grid gap-3 mb-4">
                <Label htmlFor="name">Business Name</Label>
                <Input id="name" name="name" defaultValue={tenant?.name || ""} placeholder="Your business name" />
              </div>
              <div className="grid gap-3 mb-4">
                <Label htmlFor="business-type">Business Type</Label>
                <Input id="business-type" defaultValue={tenant?.business_type || ""} readOnly className="bg-muted" />
              </div>
              <Button type="submit" disabled={saving}>Save Changes</Button>
            </form>
            <Separator />
            <form action={handleSaveContact}>
              <h3 className="text-sm font-medium mb-3">Contact Information</h3>
              <div className="grid gap-3 mb-4">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" defaultValue={tenant?.email || ""} placeholder="business@example.com" />
              </div>
              <div className="grid gap-3 mb-4">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" type="tel" defaultValue={tenant?.phone || ""} placeholder="+1 (555) 000-0000" />
              </div>
              <div className="grid gap-3 mb-4">
                <Label htmlFor="address">Address</Label>
                <Input id="address" name="address" defaultValue={tenant?.address || ""} placeholder="123 Main St" />
              </div>
              <Button type="submit" disabled={saving}>Save Contact Info</Button>
            </form>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="business">
        <Card>
          <CardHeader>
            <CardTitle>Business Details</CardTitle>
            <CardDescription>Additional business information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Tenant ID</p>
                <p className="text-xs text-muted-foreground">{tenant?.id}</p>
              </div>
              <Badge variant="secondary">{tenant?.slug}</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Subdomain</p>
                <p className="text-xs text-muted-foreground">{tenant?.subdomain || "Not set"}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Custom Domain</p>
                <p className="text-xs text-muted-foreground">{tenant?.custom_domain || "Not set"}</p>
              </div>
            </div>
            <Separator />
            <div>
              <p className="text-sm font-medium">Created</p>
              <p className="text-xs text-muted-foreground">{tenant ? formatDate(tenant.created_at) : "—"}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Settings</CardTitle>
            <CardDescription>App-specific configuration values</CardDescription>
          </CardHeader>
          <CardContent>
            {settings.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">No settings configured yet.</p>
            ) : (
              <div className="space-y-2">
                {settings.map((s) => (
                  <div key={s.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="text-sm font-medium">{s.key}</p>
                      <p className="text-xs text-muted-foreground">{s.category}</p>
                    </div>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{JSON.stringify(s.value).slice(0, 50)}</code>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="notifications">
        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Configure how and when you receive notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center py-8">Notification settings coming soon.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
