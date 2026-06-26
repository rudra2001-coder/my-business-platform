import { redirect } from "next/navigation"
import { getSession, isSuperAdmin } from "@/lib/supabase/server"
import { SuperAdminSidebar } from "./sidebar"
import { SuperAdminTopBar } from "./topbar"

export default async function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  const superAdmin = await isSuperAdmin()
  if (!superAdmin) {
    redirect("/admin/dashboard")
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <SuperAdminSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <SuperAdminTopBar user={session.user} />
        <main className="flex-1 overflow-y-auto p-6 bg-muted/30">
          {children}
        </main>
      </div>
    </div>
  )
}
