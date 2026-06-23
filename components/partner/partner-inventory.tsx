"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/components/dashboard/dashboard-shell"
import { ServiceLogo } from "@/components/shared"
import { cn } from "@/lib/utils"
import { getService, offers } from "@/lib/data"
import { AlertTriangle, Boxes, Plus, Info } from "lucide-react"
import { toast } from "sonner"

export function PartnerInventory() {
  const partnerOffers = offers.filter((o) => o.partnerId === "p1")
  const [stocks, setStocks] = useState<Record<string, number>>(
    Object.fromEntries(partnerOffers.map((o) => [o.id, o.stock])),
  )
  const [target, setTarget] = useState(partnerOffers[0]?.id ?? "")
  const [bulk, setBulk] = useState("")

  function addCredentials() {
    const lines = bulk.split("\n").filter((l) => l.trim().length > 0)
    if (lines.length === 0) {
      toast.error("Ajoutez au moins un identifiant.")
      return
    }
    setStocks((s) => ({ ...s, [target]: (s[target] ?? 0) + lines.length }))
    toast.success(`${lines.length} identifiant(s) ajouté(s) au stock.`)
    setBulk("")
  }

  return (
    <>
      <PageHeader
        title="Stocks & Identifiants"
        description="Gérez votre inventaire de comptes et de codes."
      />

      <div className="flex items-start gap-3 rounded-xl border border-border bg-accent/40 p-4 text-accent-foreground">
        <Info className="mt-0.5 size-5 shrink-0" />
        <p className="text-sm">
          Lors d&apos;un achat client, un identifiant disponible est
          automatiquement assigné, retiré du stock et envoyé par e-mail.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Add stock form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Ajouter des identifiants</CardTitle>
            <CardDescription>
              Un identifiant par ligne (email:motdepasse ou code).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="target">Offre concernée</Label>
              <Select value={target} onValueChange={(v) => setTarget(v ?? "")}>
                <SelectTrigger id="target">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {partnerOffers.map((o) => (
                    <SelectItem key={o.id} value={o.id}>
                      {o.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bulk">Liste d&apos;identifiants</Label>
              <Textarea
                id="bulk"
                value={bulk}
                onChange={(e) => setBulk(e.target.value)}
                rows={6}
                placeholder={"compte1@mail.com:pass123\nGPXC-7HT2-9K4M\ncompte2@mail.com:pass456"}
                className="font-mono text-xs"
              />
            </div>
            <Button onClick={addCredentials} className="w-full">
              <Plus className="size-4" /> Ajouter au stock
            </Button>
          </CardContent>
        </Card>

        {/* Inventory list */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Inventaire actuel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {partnerOffers.map((o) => {
              const service = getService(o.serviceId)
              const stock = stocks[o.id] ?? 0
              const capacity = Math.max(stock, 30)
              const low = stock <= 5
              return (
                <div key={o.id} className="space-y-2">
                  <div className="flex items-center gap-3">
                    <ServiceLogo service={service} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{o.title}</p>
                    </div>
                    <span
                      className={cn(
                        "flex items-center gap-1 text-sm font-semibold",
                        low ? "text-destructive" : "text-foreground",
                      )}
                    >
                      {low && <AlertTriangle className="size-4" />}
                      <Boxes className="size-4 text-muted-foreground" />
                      {stock} restant{stock > 1 ? "s" : ""}
                    </span>
                  </div>
                  <Progress
                    value={(stock / capacity) * 100}
                    className={cn(low && "[&>[data-slot=progress-indicator]]:bg-destructive")}
                  />
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </>
  )
}
