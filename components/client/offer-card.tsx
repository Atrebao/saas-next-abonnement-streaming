"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ServiceLogo, OperatorBadge } from "@/components/shared"
import {
  formatFCFA,
  getPartner,
  getService,
  type Offer,
} from "@/lib/data"
import { Store, Zap } from "lucide-react"

export function OfferCard({
  offer,
  onBuy,
}: {
  offer: Offer
  onBuy: (offer: Offer) => void
}) {
  const service = getService(offer.serviceId)
  const partner = getPartner(offer.partnerId)
  const lowStock = offer.stock <= 5

  return (
    <Card className="group flex flex-col gap-0 overflow-hidden p-0 transition-shadow hover:shadow-lg">
      <div className="flex items-start gap-3 p-4">
        <ServiceLogo service={service} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold leading-tight">{offer.title}</h3>
          <p className="text-sm text-muted-foreground">{offer.duration}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Store className="size-3" />
            {partner.name}
          </p>
        </div>
        {lowStock && (
          <span className="flex items-center gap-1 rounded-md bg-destructive/10 px-1.5 py-0.5 text-[10px] font-semibold text-destructive">
            <Zap className="size-3" /> Stock bas
          </span>
        )}
      </div>

      <p className="line-clamp-2 px-4 text-sm text-muted-foreground">
        {offer.description}
      </p>

      <div className="mt-3 flex items-center gap-1.5 px-4">
        {offer.operators.map((op) => (
          <OperatorBadge key={op} id={op} />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border p-4">
        <div>
          <p className="text-lg font-bold text-foreground">
            {formatFCFA(offer.price)}
          </p>
          <p className="text-[11px] text-muted-foreground">
            {offer.stock} en stock
          </p>
        </div>
        <Button onClick={() => onBuy(offer)}>Acheter</Button>
      </div>
    </Card>
  )
}
