"use client"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  getOperator,
  getService,
  type OperatorId,
  type PaymentStatus,
  type Service,
} from "@/lib/data"
import { CheckCircle2, Clock, XCircle } from "lucide-react"

export function ServiceLogo({
  service,
  size = "md",
  className,
}: {
  service: Service
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const sizes = {
    sm: "size-8 text-xs rounded-lg",
    md: "size-11 text-sm rounded-xl",
    lg: "size-14 text-base rounded-2xl",
  }
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-bold text-white shadow-sm",
        sizes[size],
        className,
      )}
      style={{ backgroundColor: service.color }}
    >
      {service.initials}
    </span>
  )
}

export function OperatorBadge({
  id,
  className,
}: {
  id: OperatorId
  className?: string
}) {
  const op = getOperator(id)
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold leading-none",
        op.badgeClass,
        className,
      )}
    >
      {op.short}
    </span>
  )
}

export function OperatorPill({ id }: { id: OperatorId }) {
  const op = getOperator(id)
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium">
      <span className={cn("size-3 rounded-full", op.badgeClass.split(" ")[0])} />
      {op.name}
    </span>
  )
}

const statusConfig: Record<
  PaymentStatus | "active" | "expired",
  { label: string; icon: typeof CheckCircle2; className: string }
> = {
  success: {
    label: "Réussi",
    icon: CheckCircle2,
    className: "bg-primary/10 text-primary border-primary/20",
  },
  active: {
    label: "Actif",
    icon: CheckCircle2,
    className: "bg-primary/10 text-primary border-primary/20",
  },
  failed: {
    label: "Échoué",
    icon: XCircle,
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  expired: {
    label: "Expiré",
    icon: XCircle,
    className: "bg-muted text-muted-foreground border-border",
  },
  pending: {
    label: "En attente",
    icon: Clock,
    className: "bg-accent text-accent-foreground border-accent-foreground/20",
  },
}

export function StatusBadge({
  status,
}: {
  status: PaymentStatus | "active" | "expired"
}) {
  const cfg = statusConfig[status]
  const Icon = cfg.icon
  return (
    <Badge variant="outline" className={cn("gap-1 font-medium", cfg.className)}>
      <Icon className="size-3" />
      {cfg.label}
    </Badge>
  )
}

export { getService }
