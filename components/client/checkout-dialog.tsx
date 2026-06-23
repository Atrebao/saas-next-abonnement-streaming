"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import {
  formatFCFA,
  getPartner,
  getService,
  operators,
  type Offer,
  type OperatorId,
} from "@/lib/data"
import { ServiceLogo } from "@/components/shared"
import { CheckCircle2, Loader2, Mail, Smartphone } from "lucide-react"
import { toast } from "sonner"

type Step = "form" | "processing" | "done"

export function CheckoutDialog({
  offer,
  open,
  onOpenChange,
}: {
  offer: Offer | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [step, setStep] = useState<Step>("form")
  const [operator, setOperator] = useState<OperatorId | null>(null)
  const [phone, setPhone] = useState("")

  if (!offer) return null
  const service = getService(offer.serviceId)
  const partner = getPartner(offer.partnerId)

  const allowed = operators.filter((o) => offer.operators.includes(o.id))

  function reset() {
    setStep("form")
    setOperator(null)
    setPhone("")
  }

  function handleClose(o: boolean) {
    if (!o) setTimeout(reset, 200)
    onOpenChange(o)
  }

  function pay() {
    if (!operator || phone.length < 8) {
      toast.error("Renseignez un numéro et un opérateur valides.")
      return
    }
    setStep("processing")
    setTimeout(() => {
      setStep("done")
      toast.success("Paiement confirmé — identifiants envoyés par e-mail.")
    }, 2200)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        {step === "form" && (
          <>
            <DialogHeader>
              <DialogTitle>Paiement Mobile Money</DialogTitle>
              <DialogDescription>
                Validez votre achat en quelques secondes.
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3">
              <ServiceLogo service={service} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{offer.title}</p>
                <p className="text-xs text-muted-foreground">
                  {offer.duration} · {partner.name}
                </p>
              </div>
              <span className="text-sm font-bold text-primary">
                {formatFCFA(offer.price)}
              </span>
            </div>

            <div className="space-y-2">
              <Label>Choisissez votre opérateur</Label>
              <div className="grid grid-cols-2 gap-2">
                {allowed.map((op) => (
                  <button
                    key={op.id}
                    onClick={() => setOperator(op.id)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                      operator === op.id
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border hover:bg-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "size-3 rounded-full",
                        op.badgeClass.split(" ")[0],
                      )}
                    />
                    {op.name}
                    {operator === op.id && (
                      <CheckCircle2 className="ml-auto size-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Numéro Mobile Money</Label>
              <div className="relative">
                <Smartphone className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="phone"
                  inputMode="tel"
                  placeholder="07 00 00 00 00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <Button onClick={pay} className="w-full" size="lg">
              Payer {formatFCFA(offer.price)}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Démo — aucun paiement réel n&apos;est effectué.
            </p>
          </>
        )}

        {step === "processing" && (
          <div className="flex flex-col items-center gap-4 py-10 text-center">
            <Loader2 className="size-10 animate-spin text-primary" />
            <div>
              <p className="font-semibold">Confirmation en cours…</p>
              <p className="text-sm text-muted-foreground">
                Validez la demande reçue sur votre téléphone.
              </p>
            </div>
          </div>
        )}

        {step === "done" && (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="size-8 text-primary" />
            </span>
            <div>
              <p className="text-lg font-semibold">Achat réussi !</p>
              <p className="text-sm text-muted-foreground">
                Votre abonnement {service.name} est actif.
              </p>
            </div>
            <div className="w-full rounded-xl border border-border bg-muted/40 p-4 text-left">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Mail className="size-4 text-primary" />
                E-mail automatique envoyé
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Vos identifiants ont été transmis et sont disponibles dans
                « Mes Identifiants ».
              </p>
            </div>
            <Button onClick={() => handleClose(false)} className="w-full">
              Voir mes abonnements
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
