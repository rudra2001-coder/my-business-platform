"use client"

import { createContext, useContext, useState } from "react"

interface AdminContextType {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  tenantId: string | null
  setTenantId: (id: string | null) => void
}

const AdminContext = createContext<AdminContextType>({
  sidebarOpen: true,
  setSidebarOpen: () => {},
  tenantId: null,
  setTenantId: () => {},
})

export function useAdmin() {
  return useContext(AdminContext)
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [tenantId, setTenantId] = useState<string | null>(null)

  return (
    <AdminContext.Provider value={{ sidebarOpen, setSidebarOpen, tenantId, setTenantId }}>
      {children}
    </AdminContext.Provider>
  )
}
