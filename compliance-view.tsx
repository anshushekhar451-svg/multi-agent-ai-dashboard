'use client'

import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from 'lucide-react'
import { COMPLIANCE_LOGS, type ComplianceEntry } from '@/lib/orchestrator-data'

const RESULT_META: Record<
  ComplianceEntry['result'],
  { icon: typeof CheckCircle2; color: string; label: string }
> = {
  pass: { icon: CheckCircle2, color: 'var(--emerald)', label: 'PASS' },
  warn: { icon: AlertTriangle, color: 'var(--amber)', label: 'WARN' },
  fail: { icon: XCircle, color: 'var(--rose)', label: 'FAIL' },
}

export function ComplianceView() {
  const pass = COMPLIANCE_LOGS.filter((c) => c.result === 'pass').length
  const warn = COMPLIANCE_LOGS.filter((c) => c.result === 'warn').length
  const fail = COMPLIANCE_LOGS.filter((c) => c.result === 'fail').length
  const score = Math.round((pass / COMPLIANCE_LOGS.length) * 100)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-emerald/40 bg-emerald/10 p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-emerald" aria-hidden />
            <p className="text-xs text-muted-foreground">Audit Score</p>
          </div>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald">{score}%</p>
        </div>
        <Stat label="Controls Passed" value={pass} color="var(--emerald)" />
        <Stat label="Warnings" value={warn} color="var(--amber)" />
        <Stat label="Failures" value={fail} color="var(--rose)" />
      </div>

      <div className="overflow-hidden rounded-xl border border-border/60 bg-card/60">
        <div className="border-b border-border/60 px-4 py-3">
          <h2 className="text-sm font-semibold text-foreground">Operational Compliance Logs</h2>
        </div>
        <ul className="divide-y divide-border/50">
          {COMPLIANCE_LOGS.map((entry) => {
            const meta = RESULT_META[entry.result]
            const Icon = meta.icon
            return (
              <li key={entry.id} className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-secondary/30">
                <Icon className="mt-0.5 size-4 shrink-0" style={{ color: meta.color }} aria-hidden />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-foreground">{entry.control}</span>
                    <span className="rounded-full border border-border/60 bg-background/50 px-2 py-0.5 text-[10px] text-muted-foreground">
                      {entry.category}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-foreground/80">{entry.detail}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="font-mono text-xs font-semibold" style={{ color: meta.color }}>
                    {meta.label}
                  </span>
                  <p className="font-mono text-[10px] text-muted-foreground">{entry.timestamp}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/60 p-4">
      <p className="font-mono text-2xl font-bold tabular-nums" style={{ color }}>
        {value}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
