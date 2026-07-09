'use client'

import { Loader2, Play, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react'
import type { AgentId } from '@/lib/orchestrator-data'
import { AGENTS } from '@/lib/orchestrator-data'

interface TaskInjectorProps {
  prompt: string
  onPromptChange: (v: string) => void
  onOrchestrate: () => void
  running: boolean
  activeAgent: AgentId | null
  completed: Set<AgentId>
  complianceApproved: boolean
}

const STAGE_ACCENT: Record<AgentId, string> = {
  alpha: 'var(--violet)',
  beta: 'var(--amber)',
  gamma: 'var(--emerald)',
}

export function TaskInjector({
  prompt,
  onPromptChange,
  onOrchestrate,
  running,
  activeAgent,
  completed,
  complianceApproved,
}: TaskInjectorProps) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/60 p-5 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <Sparkles className="size-4 text-amber" aria-hidden />
        <h2 className="text-sm font-semibold text-foreground">Inject Master Operations Prompt</h2>
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_auto]">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            rows={3}
            disabled={running}
            aria-label="Master operations prompt"
            className="w-full resize-none rounded-lg border border-border/60 bg-background/50 p-3 pr-3 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet disabled:opacity-60"
            placeholder="Describe the enterprise operation to orchestrate..."
          />
          <span className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] text-muted-foreground/60">
            {prompt.length} chars
          </span>
        </div>

        <button
          type="button"
          onClick={onOrchestrate}
          disabled={running || prompt.trim().length === 0}
          className="group flex items-center justify-center gap-2 self-stretch rounded-lg bg-violet px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-violet/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 lg:min-w-[220px]"
        >
          {running ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Orchestrating…
            </>
          ) : (
            <>
              <Play className="size-4 fill-current" aria-hidden />
              Orchestrate Multi-Agent Pipeline
            </>
          )}
        </button>
      </div>

      {/* Pipeline flow visualization */}
      <div className="mt-5 flex flex-col items-stretch gap-3 rounded-lg border border-border/50 bg-background/30 p-4 sm:flex-row sm:items-center">
        {AGENTS.map((agent, i) => {
          const isActive = activeAgent === agent.id
          const isDone = completed.has(agent.id)
          const accent = STAGE_ACCENT[agent.id]
          const Icon = agent.icon
          return (
            <div key={agent.id} className="flex flex-1 items-center gap-3">
              <div className="flex flex-1 items-center gap-3">
                <div
                  className={`relative flex size-11 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                    isActive ? 'animate-pulse-ring border-transparent' : 'border-border/60'
                  }`}
                  style={{
                    backgroundColor: isActive || isDone ? `${accent}22` : 'transparent',
                    color: isActive || isDone ? accent : 'oklch(0.6 0.02 260)',
                    boxShadow: isActive ? `0 0 20px -4px ${accent}` : undefined,
                  }}
                >
                  <Icon className="size-5" aria-hidden />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">{agent.codename}</p>
                  <p
                    className="truncate text-[10px] font-medium uppercase tracking-wider"
                    style={{ color: isActive ? accent : isDone ? 'var(--emerald)' : 'oklch(0.6 0.02 260)' }}
                  >
                    {isActive ? 'Executing' : isDone ? 'Handed off' : 'Standby'}
                  </p>
                </div>
              </div>
              {i < AGENTS.length - 1 && (
                <ArrowRight
                  className={`hidden size-5 shrink-0 sm:block ${isDone ? 'text-emerald' : 'text-muted-foreground/40'}`}
                  aria-hidden
                />
              )}
            </div>
          )
        })}

        {/* Compliance badge */}
        <div
          className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 transition-all duration-500 ${
            complianceApproved
              ? 'border-emerald/50 bg-emerald/10 opacity-100'
              : 'border-border/50 bg-background/40 opacity-50'
          }`}
        >
          <ShieldCheck
            className="size-4"
            style={{ color: complianceApproved ? 'var(--emerald)' : 'oklch(0.6 0.02 260)' }}
            aria-hidden
          />
          <div className="leading-tight">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Compliance Status</p>
            <p
              className="text-xs font-semibold"
              style={{ color: complianceApproved ? 'var(--emerald)' : 'oklch(0.6 0.02 260)' }}
            >
              {complianceApproved ? 'Approved' : 'Pending'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
