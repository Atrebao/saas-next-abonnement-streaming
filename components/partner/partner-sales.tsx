"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader, KpiCard } from "@/components/dashboard/dashboard-shell"
import { StatusBadge, OperatorBadge, ServiceLogo } from "@/components/shared"
import {
  formatFCFA,
  getOffer,
  getService,
  partnerSales,
  type PaymentStatus,
} from "@/lib/data"
import { Coins, TrendingUp } from "lucide-react"

export function PartnerSales() {
  const [filter, setFilter] = useState<PaymentStatus | "all">("all")

  const rows =
    filter === "all"
      ? partnerSales
      : partnerSales.filter((s) => s.status === filter)

  const totalCommission = partnerSales
    .filter((s) => s.status === "success")
    .reduce((a, b) => a + b.commission, 0)
  const totalRevenue = partnerSales
    .filter((s) => s.status === "success")
    .reduce((a, b) => a + b.amount, 0)

  return (
    <>
      <PageHeader
        title="Suivi des ventes"
        description="Historique des souscriptions et commissions."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <KpiCard
          label="Chiffre d'affaires"
          value={formatFCFA(totalRevenue)}
          icon={TrendingUp}
        />
        <KpiCard
          label="Commissions reversées"
          value={formatFCFA(totalCommission)}
          icon={Coins}
          accent="accent"
        />
      </div>

      <Card className="overflow-hidden p-0">
        <div className="flex items-center justify-between gap-2 border-b border-border p-4">
          <p className="text-sm font-medium">{rows.length} transactions</p>
          <Select
            value={filter}
            onValueChange={(v) => setFilter(v as PaymentStatus | "all")}
          >
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="success">Réussi</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="failed">Échoué</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Offre</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Opérateur</TableHead>
              <TableHead>Montant</TableHead>
              <TableHead>Commission</TableHead>
              <TableHead>Statut</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((s) => {
              const offer = getOffer(s.offerId)
              const service = getService(offer.serviceId)
              return (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.customer}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <ServiceLogo service={service} size="sm" />
                      <span className="text-sm">{offer.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {s.date}
                  </TableCell>
                  <TableCell>
                    <OperatorBadge id={s.operator} />
                  </TableCell>
                  <TableCell>{formatFCFA(s.amount)}</TableCell>
                  <TableCell className="text-primary">
                    {formatFCFA(s.commission)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={s.status} />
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
