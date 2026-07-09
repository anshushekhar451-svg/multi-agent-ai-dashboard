'use client'

import { KeyRound, SlidersHorizontal, Flag, Lock } from 'lucide-react'
import { SYSTEM_VARIABLES, type SystemVariable } from '@/lib/orchestrator-data'

const SCOPE_META: Record<
  SystemVariable['scope'],
  { icon: typeof KeyRound; color: string; label: string }
> = {
  runtime: { icon: SlidersHorizontal, color: 'var(--violet)', label: 'RUNTIME' },
  secret: { icon: KeyRound, color: 'var(--amber)', label: 'SECRET' },
  'feature-flag': { icon: Flag, color: 'var(--emerald)', label: 'FLAG' },
}

export function VariablesView() {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-card/60">
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
        <h2 className="text-sm font-semibold text-foreground">System Variables</h2>
        <span className="font-mono text-xs text-muted-foreground">{SYSTEM_VARIABLES.length} keys · encrypted at rest</span>
      </div>
      <ul className="divide-y divide-border/50">
        {SYSTEM_VARIABLES.map((v) => {
          const meta = SCOPE_META[v.scope]
          const Icon = meta.icon
          return (
            <li key={v.key} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary/30">
              <div
                className="flex size-8 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${meta.color}1a`, color: meta.color }}
              >
                <Icon className="size-4" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-sm font-medium text-foreground">{v.key}</p>
                <p className="truncate font-mono text-xs text-muted-foreground">{v.value}</p>
              </div>
              <span
                className="hidden shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium tracking-wider sm:inline"
                style={{ color: meta.color, borderColor: `${meta.color}66`, backgroundColor: `${meta.color}12` }}
              >
                {meta.label}
              </span>
              {!v.editable && (
                <Lock className="size-3.5 shrink-0 text-muted-foreground" aria-label="Read only" />
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
