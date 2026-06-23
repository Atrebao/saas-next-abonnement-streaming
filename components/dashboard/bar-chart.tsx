"use client"

import { cn } from "@/lib/utils"

export function SimpleBarChart({
  data,
  formatValue,
  className,
}: {
  data: { label: string; value: number }[]
  formatValue?: (v: number) => string
  className?: string
}) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className={cn("flex h-56 items-end gap-3", className)}>
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-md bg-primary/80 transition-all hover:bg-primary"
              style={{ height: `${(d.value / max) * 100}%` }}
              title={formatValue ? formatValue(d.value) : String(d.value)}
            />
          </div>
          <span className="text-xs text-muted-foreground">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export function HBarChart({
  data,
  className,
}: {
  data: { label: string; value: number; color?: string }[]
  className?: string
}) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className={cn("space-y-3", className)}>
      {data.map((d) => (
        <div key={d.label}>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="font-medium">{d.label}</span>
            <span className="text-muted-foreground">{d.value}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(d.value / max) * 100}%`,
                backgroundColor: d.color ?? "var(--primary)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
