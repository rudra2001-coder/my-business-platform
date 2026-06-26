"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

export default function SuperAdminSettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Settings</h1>
        <p className="text-muted-foreground">Configure global platform settings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>General</CardTitle>
          <CardDescription>Platform-wide configuration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="platformName">Platform Name</Label>
            <Input id="platformName" defaultValue="MyBusiness" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="supportEmail">Support Email</Label>
            <Input id="supportEmail" type="email" defaultValue="support@mybusiness.com" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Allow Tenant Registration</Label>
              <p className="text-xs text-muted-foreground">Let businesses sign up directly</p>
            </div>
            <Switch defaultChecked={false} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Default Tenant Settings</CardTitle>
          <CardDescription>Settings applied to new tenants</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="defaultPlan">Default Plan</Label>
            <Input id="defaultPlan" defaultValue="free" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="trialDays">Trial Days</Label>
            <Input id="trialDays" type="number" defaultValue="14" />
          </div>
          <Button onClick={() => toast.success("Settings saved")}>Save Settings</Button>
        </CardContent>
      </Card>
    </div>
  )
}
