"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { KpiCard, PageHeader } from "@/components/dashboard/dashboard-shell"
import { SimpleBarChart } from "@/components/dashboard/bar-chart"
import { StatusBadge, ServiceLogo, OperatorBadge } from "@/components/shared"
import {
  formatFCFA,
  getOffer,
  getService,
  monthlySales,
  offers,
  partnerSales,
} from "@/lib/data"
import {
  Wallet,
  Users,
  Package,
  RefreshCw,
  AlertTriangle,
} from "lucide-react"

export function PartnerDashboard() {
  const partnerOffers = offers.filter((o) => o.partnerId === "p1")
  const lowStock = partnerOffers.filter((o) => o.stock <= 5)

  return (
    <>
      <PageHeader
        title="Tableau de bord"
        description="Aperçu de vos performances de vente."
      />

      {/* Low stock alert */}
      {lowStock.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
          <div>
            <p className="text-sm font-semibold text-destructive">
              Alerte stock bas
            </p>
            <p className="text-sm text-muted-foreground">
              {lowStock.map((o) => o.title).join(", ")} — pensez à réapprovisionner
              vos identifiants.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Gains totaux"
          value={formatFCFA(2845000)}
          icon={Wallet}
          trend="+18%"
        />
        <KpiCard
          label="Abonnements actifs"
          value="312"
          icon={Users}
          accent="chart-3"
          trend="+24"
        />
        <KpiCard
          label="Offres en ligne"
          value={String(partnerOffers.length)}
          icon={Package}
          accent="accent"
        />
        <KpiCard
          label="Taux de renouvellement"
          value="74%"
          icon={RefreshCw}
          accent="chart-4"
          trend="+5%"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Ventes mensuelles</CardTitle>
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
            <CardTitle>Ventes récentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {partnerSales.slice(0, 5).map((s) => {
              const offer = getOffer(s.offerId)
              const service = getService(offer.serviceId)
              return (
                <div key={s.id} className="flex items-center gap-3">
                  <ServiceLogo service={service} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{s.customer}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {offer.title}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">
                      {formatFCFA(s.amount)}
                    </p>
                    <OperatorBadge id={s.operator} />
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
