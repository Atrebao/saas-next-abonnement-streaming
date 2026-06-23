"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import {
  categories,
  offers,
  operators,
  getService,
  type CategoryId,
  type Offer,
} from "@/lib/data"
import { OfferCard } from "@/components/client/offer-card"
import { CheckoutDialog } from "@/components/client/checkout-dialog"
import { ClientAccount } from "@/components/client/client-account"
import { Search, ShieldCheck, Sparkles, Zap } from "lucide-react"

type Tab = "marketplace" | "account"

export function ClientApp() {
  const [tab, setTab] = useState<Tab>("marketplace")
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<CategoryId | "all">("all")
  const [checkoutOffer, setCheckoutOffer] = useState<Offer | null>(null)
  const [open, setOpen] = useState(false)

  const filtered = useMemo(() => {
    return offers.filter((o) => {
      const service = getService(o.serviceId)
      const inCat = category === "all" || service.category === category
      const matchQuery =
        query.trim() === "" ||
        o.title.toLowerCase().includes(query.toLowerCase()) ||
        service.name.toLowerCase().includes(query.toLowerCase())
      return inCat && matchQuery
    })
  }, [query, category])

  function buy(offer: Offer) {
    setCheckoutOffer(offer)
    setOpen(true)
  }

  return (
    <div>
      {/* Client sub-nav */}
      <div className="border-b border-border bg-card/50">
        <div className="mx-auto flex max-w-[1400px] items-center gap-1 px-4">
          <button
            onClick={() => setTab("marketplace")}
            className={cn(
              "border-b-2 px-3 py-3 text-sm font-medium transition-colors",
              tab === "marketplace"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            Marketplace
          </button>
          <button
            onClick={() => setTab("account")}
            className={cn(
              "border-b-2 px-3 py-3 text-sm font-medium transition-colors",
              tab === "account"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            Espace Client
          </button>
        </div>
      </div>

      {tab === "account" ? (
        <ClientAccount />
      ) : (
        <>
          {/* Hero */}
          <section className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
            <div className="mx-auto max-w-[1400px] px-4 py-12 sm:py-16">
              <div className="mx-auto max-w-3xl text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  <Sparkles className="size-3.5" />
                  Plus de 200 partenaires vérifiés
                </span>
                <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-5xl">
                  Tous vos abonnements numériques,{" "}
                  <span className="text-primary">payés en Mobile Money</span>
                </h1>
                <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground sm:text-lg">
                  Streaming, musique, gaming et cartes cadeaux au meilleur prix.
                  Livraison instantanée par e-mail.
                </p>

                {/* Global search */}
                <div className="mx-auto mt-6 flex max-w-xl items-center gap-2 rounded-xl border border-border bg-card p-2 shadow-sm">
                  <Search className="ml-2 size-5 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Rechercher Netflix, Spotify, Game Pass…"
                    className="border-0 bg-transparent shadow-none focus-visible:ring-0"
                  />
                  <Button>Rechercher</Button>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Zap className="size-4 text-primary" /> Livraison instantanée
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-primary" /> Paiement sécurisé
                  </span>
                  <span className="flex items-center gap-2">
                    {operators.map((o) => (
                      <span
                        key={o.id}
                        className={cn(
                          "rounded px-1.5 py-0.5 text-[10px] font-semibold",
                          o.badgeClass,
                        )}
                      >
                        {o.short}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Category filters */}
          <div className="mx-auto max-w-[1400px] px-4 py-6">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory("all")}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  category === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-muted",
                )}
              >
                Tout
              </button>
              {categories.map((cat) => {
                const Icon = cat.icon
                const active = category === cat.id
                return (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card hover:bg-muted",
                    )}
                  >
                    <Icon className="size-4" />
                    {cat.label}
                  </button>
                )
              })}
            </div>

            {/* Catalogue grid */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  {filtered.length} offre{filtered.length > 1 ? "s" : ""} disponible
                  {filtered.length > 1 ? "s" : ""}
                </h2>
              </div>
              {filtered.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border py-16 text-center text-muted-foreground">
                  Aucune offre ne correspond à votre recherche.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((offer) => (
                    <OfferCard key={offer.id} offer={offer} onBuy={buy} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <CheckoutDialog offer={checkoutOffer} open={open} onOpenChange={setOpen} />
    </div>
  )
}
