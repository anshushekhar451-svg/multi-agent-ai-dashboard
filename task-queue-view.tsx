'use client'

import { CircleDot, Loader2, CheckCircle2, Clock } from 'lucide-react'
import { INITIAL_QUEUE, AGENTS, type QueueTask } from '@/lib/orchestrator-data'

const AGENT_ACCENT: Record<string, string> = {
  alpha: 'var(--violet)',
  beta: 'var(--amber)',
  gamma: 'var(--emerald)',
}

const PRIORITY_STYLE: Record<QueueTask['priority'], string> = {
  critical: 'text-rose border-rose/40 bg-rose/10',
  high: 'text-amber border-amber/40 bg-amber/10',
  normal: 'text-violet border-violet/40 bg-violet/10',
  low: 'text-muted-foreground border-border bg-secondary/40',
}

function StatusIcon({ status }: { status: QueueTask['status'] }) {
  if (status === 'running') return <Loader2 className="size-4 animate-spin text-amber" aria-hidden />
  if (status === 'done') return <CheckCircle2 className="size-4 text-emerald" aria-hidden />
  return <CircleDot className="size-4 text-muted-foreground" aria-hidden />
}

export function TaskQueueView() {
  const agentName = (id: string) => AGENTS.find((a) => a.id === id)?.codename ?? id

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Queued', value: '128', color: 'var(--violet)' },
          { label: 'In-Flight', value: '3', color: 'var(--amber)' },
          { label: 'Completed 24h', value: '48.2k', color: 'var(--emerald)' },
          { label: 'Avg Latency', value: '412ms', color: 'oklch(0.7 0.02 260)' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border/60 bg-card/60 p-4">
            <p className="font-mono text-2xl font-bold tabular-nums" style={{ color: s.color }}>
              {s.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-border/60 bg-card/60">
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
          <h2 className="text-sm font-semibold text-foreground">Asynchronous Task Queue</h2>
          <span className="font-mono text-xs text-muted-foreground">FIFO · priority-weighted</span>
        </div>
        <ul className="divide-y divide-border/50">
          {INITIAL_QUEUE.map((task) => (
            <li key={task.id} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary/30">
              <StatusIcon status={task.status} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{task.label}</p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {task.id} · routed → <span style={{ color: AGENT_ACCENT[task.agent] }}>{agentName(task.agent)}</span>
                </p>
              </div>
              <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${PRIORITY_STYLE[task.priority]}`}>
                {task.priority}
              </span>
              <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground">
                <Clock className="size-3" aria-hidden />
                {task.eta}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
