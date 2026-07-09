'use client'

import { Cpu, MemoryStick, Zap, Activity } from 'lucide-react'
import type { AgentDef, AgentStatus } from '@/lib/orchestrator-data'
import { MetricBar } from './metric-bar'

const ACCENT_VAR: Record<AgentDef['accent'], string> = {
  violet: 'var(--violet)',
  amber: 'var(--amber)',
  emerald: 'var(--emerald)',
}

const STATUS_META: Record<
  AgentStatus,
  { label: string; dot: string; text: string; ring: string }
> = {
  listening: { label: 'LISTENING', dot: 'var(--violet)', text: 'text-violet', ring: 'ring-violet/40' },
  processing: { label: 'PROCESSING', dot: 'var(--amber)', text: 'text-amber', ring: 'ring-amber/50' },
  idle: { label: 'IDLE', dot: 'oklch(0.6 0.02 260)', text: 'text-muted-foreground', ring: 'ring-border' },
  complete: { label: 'COMPLETE', dot: 'var(--emerald)', text: 'text-emerald', ring: 'ring-emerald/50' },
}

interface AgentCardProps {
  agent: AgentDef
  status: AgentStatus
  liveMetrics: AgentDef['metrics']
  active: boolean
}

export function AgentCard({ agent, status, liveMetrics, active }: AgentCardProps) {
  const accent = ACCENT_VAR[agent.accent]
  const meta = STATUS_META[status]
  const Icon = agent.icon
  const isBusy = status === 'processing' || status === 'listening'

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border bg-card/60 p-4 backdrop-blur-sm ring-1 transition-all duration-300 ${meta.ring} ${
        active ? 'border-transparent shadow-lg' : 'border-border/60'
      }`}
      style={active ? { boxShadow: `0 0 0 1px ${accent}, 0 8px 40px -12px ${accent}80` } : undefined}
    >
      {/* accent top strip */}
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`relative flex size-10 items-center justify-center rounded-lg border border-border/60 ${isBusy ? 'animate-pulse-ring' : ''}`}
            style={{ backgroundColor: `${accent}1a`, color: accent }}
          >
            <Icon className="size-5" aria-hidden />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-foreground">{agent.codename}</h3>
            <p className="truncate text-xs text-muted-foreground">{agent.role}</p>
          </div>
        </div>
        <span className={`flex shrink-0 items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-2 py-1 text-[10px] font-medium tracking-wider ${meta.text}`}>
          <span
            className={`size-1.5 rounded-full ${isBusy ? 'animate-pulse' : ''}`}
            style={{ backgroundColor: meta.dot, boxShadow: `0 0 8px ${meta.dot}` }}
          />
          {meta.label}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-border/50 bg-background/40 px-2.5 py-1.5">
        <Activity className="size-3 shrink-0 text-muted-foreground" aria-hidden />
        <span className="truncate text-[11px] text-muted-foreground">
          Focus: <span className="text-foreground/80">{agent.focus}</span>
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <MetricBar
          icon={MemoryStick}
          label="Memory Usage"
          value={`${liveMetrics.memory}%`}
          percent={liveMetrics.memory}
          color={accent}
          active={active}
        />
        <MetricBar
          icon={Cpu}
          label="CPU Load"
          value={`${liveMetrics.cpu}%`}
          percent={liveMetrics.cpu}
          color={accent}
          active={active}
        />
        <MetricBar
          icon={Zap}
          label="Execution Speed"
          value={`${liveMetrics.execSpeed}ms/op`}
          percent={Math.min(100, (liveMetrics.execSpeed / 120) * 100)}
          color={accent}
          active={active}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border/50 pt-3 text-center">
        <Stat label="Throughput" value={`${liveMetrics.throughput}/s`} />
        <Stat label="Model" value={agent.model.split('/')[1]} />
        <Stat label="Region" value={agent.region} />
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="truncate font-mono text-xs tabular-nums text-foreground/90">{value}</p>
      <p className="truncate text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  )
}
