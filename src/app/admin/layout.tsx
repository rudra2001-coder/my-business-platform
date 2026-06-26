import { redirect } from "next/navigation"
import { getSession, getUserRole } from "@/lib/supabase/server"
import { Sidebar } from "./sidebar"
import { TopBar } from "./topbar"
import { AdminProvider } from "./admin-provider"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  const role = await getUserRole()
  const isSuperAdminViewing = role === "super_admin"

  return (
    <AdminProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar isSuperAdmin={isSuperAdminViewing} />
        <div className="flex flex-1 flex-col overflow-hidden">
          <TopBar user={session.user} />
          <main className="flex-1 overflow-y-auto p-6 bg-muted/30">
            {children}
          </main>
        </div>
      </div>
    </AdminProvider>
  )
}
