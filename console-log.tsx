'use client'

import { useEffect, useRef } from 'react'
import { Terminal, Circle } from 'lucide-react'
import type { LogLine, LogLevel } from '@/lib/orchestrator-data'

const LEVEL_META: Record<LogLevel, { tag: string; color: string }> = {
  orchestrator: { tag: 'ORCHESTRATOR', color: 'var(--violet)' },
  alpha: { tag: 'ALPHA_AGENT', color: 'var(--violet)' },
  beta: { tag: 'BETA_AGENT', color: 'var(--amber)' },
  gamma: { tag: 'GAMMA_AGENT', color: 'var(--emerald)' },
  system: { tag: 'SYSTEM', color: 'oklch(0.7 0.02 260)' },
}

export function ConsoleLog({ logs, running }: { logs: LogLine[]; running: boolean }) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [logs])

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-[oklch(0.11_0.025_265)]">
      <div className="flex items-center justify-between border-b border-border/60 bg-card/40 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="size-4 text-violet" aria-hidden />
          <span className="text-sm font-medium text-foreground">Infrastructure Execution Log</span>
        </div>
        <div className="flex items-center gap-1.5">
          {['var(--rose)', 'var(--amber)', 'var(--emerald)'].map((c) => (
            <Circle key={c} className="size-2.5" style={{ fill: c, color: c }} aria-hidden />
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto p-4 font-mono text-[12px] leading-relaxed">
        {logs.map((line) => {
          const meta = LEVEL_META[line.level]
          return (
            <div key={line.id} className="flex animate-float-up items-start gap-2">
              <span className="select-none text-muted-foreground/50">›</span>
              <span
                className="shrink-0 font-semibold"
                style={{ color: meta.color }}
              >
                [{meta.tag}]
              </span>
              <span className="text-foreground/85">{line.message}</span>
            </div>
          )
        })}
        {running && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="select-none text-muted-foreground/50">›</span>
            <span className="inline-block h-3.5 w-2 animate-pulse bg-violet" />
          </div>
        )}
        <div ref={endRef} />
      </div>
    </div>
  )
}
