import type { LucideIcon } from 'lucide-react'

interface MetricBarProps {
  icon: LucideIcon
  label: string
  value: string
  percent: number
  color: string // css var reference e.g. 'var(--violet)'
  active?: boolean
}

export function MetricBar({ icon: Icon, label, value, percent, color, active }: MetricBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-[11px]">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Icon className="size-3" aria-hidden />
          {label}
        </span>
        <span className="font-mono tabular-nums text-foreground/90">{value}</span>
      </div>
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-secondary/70">
        <div
          className="h-full rounded-full transition-[width] duration-700 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, percent))}%`, backgroundColor: color }}
        />
        {active && (
          <div
            className="absolute inset-y-0 w-1/3 animate-shimmer"
            style={{
              background: `linear-gradient(90deg, transparent, ${color}66, transparent)`,
            }}
          />
        )}
      </div>
    </div>
  )
}
