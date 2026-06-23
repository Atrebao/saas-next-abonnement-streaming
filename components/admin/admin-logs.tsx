"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/dashboard-shell"
import { StatusBadge, OperatorBadge } from "@/components/shared"
import { cn } from "@/lib/utils"
import {
  formatFCFA,
  getOffer,
  getPartner,
  operators,
  transactionLogs as seed,
  type OperatorId,
  type PaymentStatus,
} from "@/lib/data"
import { Pause, Play, Radio } from "lucide-react"

type Log = (typeof seed)[number]

const offerIds = ["o1", "o3", "o4", "o6", "o7", "o9", "o11", "o12"]
const statuses: PaymentStatus[] = ["success", "success", "success", "pending", "failed"]

function randomLog(counter: number): Log {
  const offerId = offerIds[Math.floor(Math.random() * offerIds.length)]
  const offer = getOffer(offerId)
  const operator =
    operators[Math.floor(Math.random() * operators.length)].id as OperatorId
  const now = new Date()
  return {
    id: `TXN-${90232 + counter}`,
    offerId,
    operator,
    amount: offer.price,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    time: now.toLocaleTimeString("fr-FR"),
    partnerId: offer.partnerId,
  }
}

export function AdminLogs() {
  const [logs, setLogs] = useState<Log[]>(seed)
  const [live, setLive] = useState(true)
  const [counter, setCounter] = useState(1)

  useEffect(() => {
    if (!live) return
    const interval = setInterval(() => {
      setCounter((c) => {
        setLogs((prev) => [randomLog(c), ...prev].slice(0, 40))
        return c + 1
      })
    }, 2800)
    return () => clearInterval(interval)
  }, [live])

  return (
    <>
      <PageHeader
        title="Logs de transactions"
        description="Flux financiers Mobile Money en temps réel."
        action={
          <Button
            variant={live ? "secondary" : "default"}
            onClick={() => setLive((l) => !l)}
          >
            {live ? <Pause className="size-4" /> : <Play className="size-4" />}
            {live ? "Pause" : "Reprendre"}
          </Button>
        }
      />

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="relative flex size-2.5">
          {live && (
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
          )}
          <span
            className={cn(
              "relative inline-flex size-2.5 rounded-full",
              live ? "bg-primary" : "bg-muted-foreground",
            )}
          />
        </span>
        <Radio className="size-4" />
        {live ? "Diffusion en direct" : "En pause"} · {logs.length} entrées
      </div>

      <Card className="overflow-hidden p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID Transaction</TableHead>
              <TableHead>Heure</TableHead>
              <TableHead>Offre</TableHead>
              <TableHead>Partenaire</TableHead>
              <TableHead>Opérateur</TableHead>
              <TableHead>Montant</TableHead>
              <TableHead>Statut</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((t, i) => {
              const offer = getOffer(t.offerId)
              const partner = getPartner(t.partnerId)
              return (
                <TableRow
                  key={t.id}
                  className={cn(i === 0 && live && "animate-in fade-in slide-in-from-top-1")}
                >
                  <TableCell className="font-mono text-xs">{t.id}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {t.time}
                  </TableCell>
                  <TableCell className="text-sm">{offer.title}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {partner.name}
                  </TableCell>
                  <TableCell>
                    <OperatorBadge id={t.operator} />
                  </TableCell>
                  <TableCell>{formatFCFA(t.amount)}</TableCell>
                  <TableCell>
                    <StatusBadge status={t.status} />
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
