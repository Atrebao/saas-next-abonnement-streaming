"use client"

import { useState } from "react"
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Tag,
  Activity,
} from "lucide-react"
import { DashboardShell, type NavItem } from "@/components/dashboard/dashboard-shell"
import { AdminOverview } from "@/components/admin/admin-overview"
import { AdminPartners } from "@/components/admin/admin-partners"
import { AdminCategories } from "@/components/admin/admin-categories"
import { AdminLogs } from "@/components/admin/admin-logs"

const nav: NavItem[] = [
  { id: "overview", label: "Vue globale", icon: LayoutDashboard },
  { id: "partners", label: "Partenaires", icon: Users },
  { id: "categories", label: "Catégories & Services", icon: Tag },
  { id: "logs", label: "Logs transactions", icon: Activity },
]

export function AdminApp() {
  const [active, setActive] = useState("overview")

  return (
    <DashboardShell
      brand="AbonéPlus Admin"
      brandIcon={ShieldCheck}
      role="Super-Administrateur"
      nav={nav}
      active={active}
      onNavigate={setActive}
      user={{ name: "Admin Système", initials: "AS" }}
    >
      <div className="mx-auto max-w-[1200px] space-y-6 p-4 sm:p-6">
        {active === "overview" && <AdminOverview />}
        {active === "partners" && <AdminPartners />}
        {active === "categories" && <AdminCategories />}
        {active === "logs" && <AdminLogs />}
      </div>
    </DashboardShell>
  )
}
