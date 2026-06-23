"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ServiceLogo, StatusBadge, OperatorBadge } from "@/components/shared"
import {
  formatFCFA,
  getOffer,
  getService,
  myPayments,
  mySubscriptions,
  type Credential,
} from "@/lib/data"
import { Check, Copy, Eye, EyeOff, KeyRound, Wallet } from "lucide-react"
import { toast } from "sonner"

function CredentialRow({ cred }: { cred: Credential }) {
  const [revealed, setRevealed] = useState(false)
  const [copied, setCopied] = useState(false)
  const sensitive =
    cred.label.toLowerCase().includes("passe") ||
    cred.label.toLowerCase().includes("code")

  function copy() {
    navigator.clipboard.writeText(cred.value)
    setCopied(true)
    toast.success(`${cred.label} copié`)
    setTimeout(() => setCopied(false), 1500)
  }

  const display = sensitive && !revealed ? "••••••••••" : cred.value

  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2">
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
          {cred.label}
        </p>
        <p className="truncate font-mono text-sm">{display}</p>
      </div>
      <div className="flex items-center gap-1">
        {sensitive && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setRevealed((r) => !r)}
            aria-label={revealed ? "Masquer" : "Révéler"}
          >
            {revealed ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </Button>
        )}
        <Button variant="ghost" size="icon-sm" onClick={copy} aria-label="Copier">
          {copied ? (
            <Check className="size-4 text-primary" />
          ) : (
            <Copy className="size-4" />
          )}
        </Button>
      </div>
    </div>
  )
}

export function ClientAccount() {
  const active = mySubscriptions.filter((s) => s.status === "active")

  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Espace Client</h1>
        <p className="text-muted-foreground">
          Gérez vos abonnements et retrouvez vos identifiants.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 py-1">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <KeyRound className="size-5" />
            </span>
            <div>
              <p className="text-2xl font-bold">{active.length}</p>
              <p className="text-sm text-muted-foreground">Abonnements actifs</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-1">
            <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Wallet className="size-5" />
            </span>
            <div>
              <p className="text-2xl font-bold">
                {formatFCFA(
                  myPayments
                    .filter((p) => p.status === "success")
                    .reduce((a, b) => a + b.amount, 0),
                )}
              </p>
              <p className="text-sm text-muted-foreground">Total dépensé</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-1">
            <span className="flex size-10 items-center justify-center rounded-xl bg-chart-3/10 text-chart-3">
              <Check className="size-5" />
            </span>
            <div>
              <p className="text-2xl font-bold">{myPayments.length}</p>
              <p className="text-sm text-muted-foreground">Transactions</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active subscriptions + credentials */}
      <div>
        <h2 className="mb-3 text-lg font-semibold">Mes abonnements actifs</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {active.map((sub) => {
            const offer = getOffer(sub.offerId)
            const service = getService(offer.serviceId)
            const totalDays = 30
            const pct = Math.max(0, Math.min(100, (sub.daysLeft / totalDays) * 100))
            return (
              <Card key={sub.id}>
                <CardHeader className="flex-row items-center gap-3 space-y-0">
                  <ServiceLogo service={service} />
                  <div className="flex-1">
                    <CardTitle className="text-base">{offer.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {offer.duration}
                    </p>
                  </div>
                  <StatusBadge status="active" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Validité</span>
                      <span className="font-medium text-primary">
                        Valide encore {sub.daysLeft} jours
                      </span>
                    </div>
                    <Progress value={pct} />
                  </div>
                  <div className="space-y-2">
                    <p className="flex items-center gap-1.5 text-sm font-medium">
                      <KeyRound className="size-4 text-primary" />
                      Mes identifiants
                    </p>
                    {sub.credentials.map((c) => (
                      <CredentialRow key={c.label} cred={c} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Payment history */}
      <div>
        <h2 className="mb-3 text-lg font-semibold">Historique des paiements</h2>
        <Card className="overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Offre</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Opérateur</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myPayments.map((p) => {
                const offer = getOffer(p.offerId)
                return (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{offer.title}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {p.date}
                    </TableCell>
                    <TableCell>
                      <OperatorBadge id={p.operator} />
                    </TableCell>
                    <TableCell>{formatFCFA(p.amount)}</TableCell>
                    <TableCell>
                      <StatusBadge status={p.status} />
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  )
}
