"use client"

import { useState } from "react"
import { Layers, Store, ShieldCheck, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { ClientApp } from "@/components/client/client-app"
import { PartnerApp } from "@/components/partner/partner-app"
import { AdminApp } from "@/components/admin/admin-app"

type ViewId = "client" | "partner" | "admin"

const views: { id: ViewId; label: string; icon: typeof Users }[] = [
  { id: "client", label: "Vue Client", icon: Users },
  { id: "partner", label: "Vue Partenaire", icon: Store },
  { id: "admin", label: "Vue Admin", icon: ShieldCheck },
]

export default function Page() {
  const [view, setView] = useState<ViewId>("client")

  return (
    <div className="min-h-screen bg-background">
      {/* Global demo switcher */}
      <div className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers className="size-4" />
            </span>
            <span className="text-sm font-bold tracking-tight">
              Aboné<span className="text-primary">Plus</span>
            </span>
            <span className="ml-1 hidden rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline">
              DÉMO
            </span>
          </div>

          <div className="flex items-center rounded-xl border border-border bg-muted/50 p-1">
            {views.map((v) => {
              const Icon = v.icon
              const active = view === v.id
              return (
                <button
                  key={v.id}
                  onClick={() => setView(v.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm",
                    active
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  <span className="hidden sm:inline">{v.label}</span>
                </button>
              )
            })}
          </div>

          <ThemeToggle />
        </div>
      </div>

      {view === "client" && <ClientApp />}
      {view === "partner" && <PartnerApp />}
      {view === "admin" && <AdminApp />}
    </div>
  )
}
