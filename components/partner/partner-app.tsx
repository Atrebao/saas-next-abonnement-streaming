"use client"

import { useState } from "react"
import {
  Store,
  LayoutDashboard,
  Package,
  Boxes,
  Receipt,
} from "lucide-react"
import { DashboardShell, type NavItem } from "@/components/dashboard/dashboard-shell"
import { PartnerDashboard } from "@/components/partner/partner-dashboard"
import { PartnerOffers } from "@/components/partner/partner-offers"
import { PartnerInventory } from "@/components/partner/partner-inventory"
import { PartnerSales } from "@/components/partner/partner-sales"

const nav: NavItem[] = [
  { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { id: "offers", label: "Forfaits & Offres", icon: Package },
  { id: "inventory", label: "Stocks & Identifiants", icon: Boxes },
  { id: "sales", label: "Suivi des ventes", icon: Receipt },
]

export function PartnerApp() {
  const [active, setActive] = useState("dashboard")

  return (
    <DashboardShell
      brand="DigiStore CI"
      brandIcon={Store}
      role="Espace Partenaire"
      nav={nav}
      active={active}
      onNavigate={setActive}
      user={{ name: "DigiStore CI", initials: "DS" }}
    >
      <div className="mx-auto max-w-[1200px] space-y-6 p-4 sm:p-6">
        {active === "dashboard" && <PartnerDashboard />}
        {active === "offers" && <PartnerOffers />}
        {active === "inventory" && <PartnerInventory />}
        {active === "sales" && <PartnerSales />}
      </div>
    </DashboardShell>
  )
}
