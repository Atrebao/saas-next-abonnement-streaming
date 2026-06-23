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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/dashboard/dashboard-shell"
import { ServiceLogo } from "@/components/shared"
import {
  categories,
  offers,
  services as initialServices,
  type CategoryId,
  type Service,
} from "@/lib/data"
import { Plus } from "lucide-react"
import { toast } from "sonner"

const palette = ["#e50914", "#1db954", "#0070d1", "#ff9900", "#f47521", "#00c4cc"]

export function AdminCategories() {
  const [services, setServices] = useState<Service[]>(initialServices)
  const [name, setName] = useState("")
  const [cat, setCat] = useState<CategoryId>("streaming")

  function addService(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      toast.error("Saisissez un nom de service.")
      return
    }
    const initials = name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase()
    setServices((s) => [
      {
        id: name.toLowerCase().replace(/\s+/g, "-"),
        name,
        category: cat,
        color: palette[s.length % palette.length],
        initials,
      },
      ...s,
    ])
    toast.success(`Service « ${name} » ajouté au catalogue global.`)
    setName("")
  }

  return (
    <>
      <PageHeader
        title="Catégories & Services"
        description="Gérez le catalogue global utilisable par les partenaires."
      />

      {/* Category overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const Icon = c.icon
          const count = services.filter((s) => s.category === c.id).length
          return (
            <Card key={c.id}>
              <CardContent className="flex items-center gap-3 py-1">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{c.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {count} services
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Add new service */}
        <Card>
          <CardHeader>
            <CardTitle>Ajouter un service</CardTitle>
            <CardDescription>
              Ex : créer « Crunchyroll » pour les partenaires.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={addService} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="s-name">Nom du service</Label>
                <Input
                  id="s-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Crunchyroll"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="s-cat">Catégorie</Label>
                <Select value={cat} onValueChange={(v) => setCat(v as CategoryId)}>
                  <SelectTrigger id="s-cat">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full">
                <Plus className="size-4" /> Ajouter au catalogue
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Services list */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Services globaux ({services.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 sm:grid-cols-2">
              {services.map((s) => {
                const count = offers.filter((o) => o.serviceId === s.id).length
                return (
                  <div
                    key={s.id}
                    className="flex items-center gap-3 rounded-lg border border-border p-2.5"
                  >
                    <ServiceLogo service={s} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{s.name}</p>
                      <p className="text-xs capitalize text-muted-foreground">
                        {categories.find((c) => c.id === s.category)?.label}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {count} offre{count > 1 ? "s" : ""}
                    </span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
