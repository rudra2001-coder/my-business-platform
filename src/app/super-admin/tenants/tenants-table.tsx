"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDate } from "@/lib/utils"
import { suspendTenant, activateTenant, deleteTenant } from "@/actions/auth"
import { ExternalLink, Ban, CheckCircle, Trash2, Eye } from "lucide-react"
import { toast } from "sonner"

interface TenantRow {
  id: string
  name: string
  slug: string
  business_type: string
  plan: string
  status: string
  created_at: string
}

export function TenantsTable({ tenants }: { tenants: TenantRow[] }) {
  const router = useRouter()

  async function handleSuspend(id: string) {
    const result = await suspendTenant(id)
    if (result.error) toast.error(result.error)
    else { toast.success("Tenant suspended"); router.refresh() }
  }

  async function handleActivate(id: string) {
    const result = await activateTenant(id)
    if (result.error) toast.error(result.error)
    else { toast.success("Tenant activated"); router.refresh() }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this tenant?")) return
    const result = await deleteTenant(id)
    if (result.error) toast.error(result.error)
    else { toast.success("Tenant deleted"); router.refresh() }
  }

  const statusVariant = (status: string) => {
    switch (status) {
      case "active": return "success" as const
      case "suspended": return "destructive" as const
      case "trial": return "warning" as const
      default: return "secondary" as const
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Business Name</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Plan</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tenants.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
              No tenants yet. Create your first tenant account.
            </TableCell>
          </TableRow>
        ) : (
          tenants.map((tenant) => (
            <TableRow key={tenant.id}>
              <TableCell>
                <Link href={`/super-admin/tenants/${tenant.id}`} className="font-medium hover:underline">
                  {tenant.name}
                </Link>
              </TableCell>
              <TableCell className="text-muted-foreground capitalize">{tenant.business_type.replace(/_/g, " ")}</TableCell>
              <TableCell>
                <Badge variant="outline" className="uppercase text-xs">{tenant.plan}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant(tenant.status)}>{tenant.status}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">{formatDate(tenant.created_at)}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/super-admin/tenants/${tenant.id}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  {tenant.status === "active" ? (
                    <Button variant="ghost" size="icon" onClick={() => handleSuspend(tenant.id)}>
                      <Ban className="h-4 w-4 text-destructive" />
                    </Button>
                  ) : (
                    <Button variant="ghost" size="icon" onClick={() => handleActivate(tenant.id)}>
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(tenant.id)}>
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
