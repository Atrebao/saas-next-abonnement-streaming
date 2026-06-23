"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/dashboard-shell"
import { cn } from "@/lib/utils"
import { partners as initialPartners, type Partner } from "@/lib/data"
import { Check, Star, Ban, RotateCcw, Percent } from "lucide-react"
import { toast } from "sonner"

const statusLabel: Record<Partner["status"], { label: string; className: string }> = {
  active: { label: "Actif", className: "bg-primary/10 text-primary border-primary/20" },
  pending: {
    label: "En attente",
    className: "bg-accent text-accent-foreground border-accent-foreground/20",
  },
  suspended: {
    label: "Suspendu",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
}

export function AdminPartners() {
  const [partners, setPartners] = useState<Partner[]>(initialPartners)

  function setStatus(id: string, status: Partner["status"]) {
    setPartners((p) => p.map((x) => (x.id === id ? { ...x, status } : x)))
    toast.success(
      status === "active"
        ? "Partenaire approuvé"
        : status === "suspended"
          ? "Partenaire suspendu"
          : "Statut mis à jour",
    )
  }

  function setCommission(id: string, value: number) {
    setPartners((p) =>
      p.map((x) => (x.id === id ? { ...x, commission: value } : x)),
    )
  }

  return (
    <>
      <PageHeader
        title="Gestion des partenaires"
        description="Modérez les comptes et configurez les commissions."
      />

      <Card className="overflow-hidden p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Partenaire</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Note</TableHead>
              <TableHead>Commission</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {partners.map((p) => {
              const st = statusLabel[p.status]
              return (
                <TableRow key={p.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9">
                        <AvatarFallback className="bg-muted text-xs">
                          {p.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Depuis {p.joinedAt}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("font-medium", st.className)}>
                      {st.label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {p.rating > 0 ? (
                      <span className="flex items-center gap-1 text-sm">
                        <Star className="size-3.5 fill-chart-2 text-chart-2" />
                        {p.rating.toFixed(1)}
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <div className="relative w-20">
                        <Input
                          type="number"
                          value={p.commission}
                          onChange={(e) =>
                            setCommission(p.id, Number(e.target.value))
                          }
                          className="h-8 pr-6"
                        />
                        <Percent className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1.5">
                      {p.status === "pending" && (
                        <Button
                          size="sm"
                          onClick={() => setStatus(p.id, "active")}
                        >
                          <Check className="size-4" /> Approuver
                        </Button>
                      )}
                      {p.status === "active" && (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => setStatus(p.id, "suspended")}
                        >
                          <Ban className="size-4" /> Suspendre
                        </Button>
                      )}
                      {p.status === "suspended" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setStatus(p.id, "active")}
                        >
                          <RotateCcw className="size-4" /> Réactiver
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </Card>
    </>
  )
}
