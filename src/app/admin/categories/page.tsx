import { createServerSupabaseClient, getTenantId } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { CategoriesTable } from "@/features/categories/components/categories-table"

export default async function CategoriesPage() {
  const supabase = await createServerSupabaseClient()
  const tenantId = await getTenantId()

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .eq("tenant_id", tenantId!)
    .order("sort_order", { ascending: true })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground">Organize your products into categories</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Category
        </Button>
      </div>
      <CategoriesTable categories={categories || []} />
    </div>
  )
}
