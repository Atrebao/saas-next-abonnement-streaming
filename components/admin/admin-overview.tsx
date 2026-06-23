"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { KpiCard, PageHeader } from "@/components/dashboard/dashboard-shell"
import { SimpleBarChart, HBarChart } from "@/components/dashboard/bar-chart"
import { OperatorBadge } from "@/components/shared"
import {
  formatFCFA,
  monthlySales,
  operatorVolume,
  operators,
  partners,
  transactionLogs,
  getOffer,
} from "@/lib/data"
import { DollarSign, Store, Users, ArrowLeftRight } from "lucide-react"

const opColors: Record<string, string> = {
  Wave: "#1dc8ff",
  Orange: "#ff7900",
  MTN: "#ffcc00",
  Moov: "#0066b3",
}

export function AdminOverview() {
  return (
    <>
      <PageHeader
        title="Vue globale"
        description="Performance complète de la plateforme."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Chiffre d'affaires global"
          value={formatFCFA(18450000)}
          icon={DollarSign}
          trend="+22%"
        />
        <KpiCard
          label="Partenaires"
          value={String(partners.length)}
          icon={Store}
          accent="accent"
          trend="+3"
        />
        <KpiCard
          label="Clients actifs"
          value="4 218"
          icon={Users}
          accent="chart-3"
          trend="+147"
        />
        <KpiCard
          label="Transactions / mois"
          value="9 632"
          icon={ArrowLeftRight}
          accent="chart-4"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Volume de transactions mensuel</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart
              data={monthlySales.map((m) => ({
                label: m.month,
                value: m.ventes,
              }))}
              formatValue={formatFCFA}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Volume par opérateur</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <HBarChart
              data={operatorVolume.map((o) => ({
                label: o.operator,
                value: o.value,
                color: opColors[o.operator],
              }))}
            />
            <div className="flex flex-wrap gap-2 border-t border-border pt-4">
              {operators.map((o) => (
                <OperatorBadge key={o.id} id={o.id} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Flux récents</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {transactionLogs.slice(0, 4).map((t) => {
            const offer = getOffer(t.offerId)
            return (
              <div
                key={t.id}
                className="flex items-center gap-3 rounded-lg border border-border px-3 py-2 text-sm"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {t.id}
                </span>
                <span className="flex-1 truncate">{offer.title}</span>
                <OperatorBadge id={t.operator} />
                <span className="font-medium">{formatFCFA(t.amount)}</span>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </>
  )
}
