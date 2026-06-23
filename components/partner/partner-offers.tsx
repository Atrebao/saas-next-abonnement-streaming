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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { PageHeader } from "@/components/dashboard/dashboard-shell"
import { ServiceLogo, OperatorBadge } from "@/components/shared"
import {
  formatFCFA,
  getService,
  offers,
  operators,
  services,
  type OperatorId,
} from "@/lib/data"
import { cn } from "@/lib/utils"
import { Plus, Package, Layers } from "lucide-react"
import { toast } from "sonner"

const initialForfaits = [
  { id: "f1", name: "Forfait Premium 1 Mois", duration: "1 mois", offers: 4 },
  { id: "f2", name: "Forfait Trimestriel", duration: "3 mois", offers: 2 },
  { id: "f3", name: "Forfait Annuel Pro", duration: "1 an", offers: 1 },
]

export function PartnerOffers() {
  const [forfaits, setForfaits] = useState(initialForfaits)
  const [selectedOps, setSelectedOps] = useState<OperatorId[]>([])
  const partnerOffers = offers.filter((o) => o.partnerId === "p1")

  function toggleOp(id: OperatorId) {
    setSelectedOps((prev) =>
      prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id],
    )
  }

  return (
    <>
      <PageHeader
        title="Forfaits & Offres"
        description="Créez vos forfaits puis liez-y des offres."
      />

      {/* Forfaits */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Mes forfaits</CardTitle>
            <CardDescription>Modèles de durée réutilisables.</CardDescription>
          </div>
          <Dialog>
            <DialogTrigger
              render={
                <Button size="sm">
                  <Plus className="size-4" /> Nouveau forfait
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Créer un forfait</DialogTitle>
                <DialogDescription>
                  Définissez un modèle de durée pour vos offres.
                </DialogDescription>
              </DialogHeader>
              <form
                id="forfait-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  const fd = new FormData(e.currentTarget)
                  const name = String(fd.get("name") || "")
                  const duration = String(fd.get("duration") || "1 mois")
                  if (!name) return
                  setForfaits((f) => [
                    ...f,
                    { id: `f${f.length + 1}`, name, duration, offers: 0 },
                  ])
                  toast.success("Forfait créé")
                  ;(e.target as HTMLFormElement).reset()
                }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="f-name">Nom du forfait</Label>
                  <Input
                    id="f-name"
                    name="name"
                    placeholder="Forfait Premium 1 Mois"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="f-duration">Durée</Label>
                  <Select name="duration" defaultValue="1 mois">
                    <SelectTrigger id="f-duration">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1 mois">1 mois</SelectItem>
                      <SelectItem value="3 mois">3 mois</SelectItem>
                      <SelectItem value="6 mois">6 mois</SelectItem>
                      <SelectItem value="1 an">1 an</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </form>
              <DialogFooter>
                <Button type="submit" form="forfait-form">
                  Créer le forfait
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {forfaits.map((f) => (
            <div
              key={f.id}
              className="rounded-xl border border-border bg-muted/30 p-4"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Layers className="size-4" />
              </span>
              <p className="mt-3 font-semibold">{f.name}</p>
              <p className="text-sm text-muted-foreground">
                {f.duration} · {f.offers} offre{f.offers > 1 ? "s" : ""}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Create offer + list */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Créer une offre</CardTitle>
            <CardDescription>Liez un service à un forfait.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (selectedOps.length === 0) {
                  toast.error("Sélectionnez au moins un opérateur.")
                  return
                }
                toast.success("Offre publiée et mise en ligne.")
                ;(e.target as HTMLFormElement).reset()
                setSelectedOps([])
              }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="service">Service</Label>
                <Select defaultValue="netflix">
                  <SelectTrigger id="service">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Titre de l&apos;offre</Label>
                <Input id="title" placeholder="Netflix Écran Solo" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="forfait">Forfait</Label>
                  <Select defaultValue="f1">
                    <SelectTrigger id="forfait">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {forfaits.map((f) => (
                        <SelectItem key={f.id} value={f.id}>
                          {f.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Prix (FCFA)</Label>
                  <Input id="price" type="number" placeholder="3000" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="desc">Description</Label>
                <Textarea
                  id="desc"
                  placeholder="Profil dédié, qualité HD…"
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label>Modes de paiement acceptés</Label>
                <div className="flex flex-wrap gap-2">
                  {operators.map((op) => (
                    <button
                      key={op.id}
                      type="button"
                      onClick={() => toggleOp(op.id)}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                        selectedOps.includes(op.id)
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-muted",
                      )}
                    >
                      {op.name}
                    </button>
                  ))}
                </div>
              </div>
              <Button type="submit" className="w-full">
                <Plus className="size-4" /> Publier l&apos;offre
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Offres en ligne ({partnerOffers.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {partnerOffers.map((o) => {
              const service = getService(o.serviceId)
              return (
                <div
                  key={o.id}
                  className="flex items-center gap-3 rounded-xl border border-border p-3"
                >
                  <ServiceLogo service={service} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{o.title}</p>
                    <div className="mt-1 flex items-center gap-1.5">
                      {o.operators.map((op) => (
                        <OperatorBadge key={op} id={op} />
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatFCFA(o.price)}</p>
                    <p className="text-xs text-muted-foreground">
                      {o.sold} vendus
                    </p>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </>
  )
}
