'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Activity, Cpu, Signal } from 'lucide-react'
import {
  AGENTS,
  BOOT_LOGS,
  DEFAULT_PROMPT,
  PIPELINE_LOG_SCRIPT,
  type AgentId,
  type AgentStatus,
  type LogLine,
  type AgentDef,
} from '@/lib/orchestrator-data'
import { Sidebar, type TabId } from './sidebar'
import { AgentCard } from './agent-card'
import { TaskInjector } from './task-injector'
import { ConsoleLog } from './console-log'
import { TaskQueueView } from './task-queue-view'
import { ComplianceView } from './compliance-view'
import { VariablesView } from './variables-view'

type MetricsMap = Record<AgentId, AgentDef['metrics']>
type StatusMap = Record<AgentId, AgentStatus>

const baseMetrics = (): MetricsMap =>
  AGENTS.reduce((acc, a) => {
    acc[a.id] = { ...a.metrics }
    return acc
  }, {} as MetricsMap)

const baseStatus = (): StatusMap =>
  AGENTS.reduce((acc, a) => {
    acc[a.id] = a.baseStatus
    return acc
  }, {} as StatusMap)

const clamp = (n: number, min = 2, max = 98) => Math.min(max, Math.max(min, n))
const walk = (v: number, spread: number) => v + (Math.random() - 0.5) * spread

export function Dashboard() {
  const [tab, setTab] = useState<TabId>('agents')
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT)
  const [logs, setLogs] = useState<LogLine[]>(BOOT_LOGS)
  const [running, setRunning] = useState(false)
  const [activeAgent, setActiveAgent] = useState<AgentId | null>(null)
  const [completed, setCompleted] = useState<Set<AgentId>>(new Set())
  const [complianceApproved, setComplianceApproved] = useState(false)
  const [metrics, setMetrics] = useState<MetricsMap>(baseMetrics)
  const [status, setStatus] = useState<StatusMap>(baseStatus)

  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const logId = useRef(0)
  const runId = useRef(0)

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  useEffect(() => () => clearTimers(), [])

  // Live metric fluctuation for an always-alive feel.
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => {
        const next = { ...prev }
        for (const agent of AGENTS) {
          const m = prev[agent.id]
          const busy = status[agent.id] === 'processing' || activeAgent === agent.id
          next[agent.id] = {
            memory: Math.round(clamp(walk(m.memory, busy ? 8 : 3))),
            cpu: Math.round(clamp(walk(m.cpu, busy ? 14 : 4), busy ? 30 : 2)),
            execSpeed: Math.round(clamp(walk(m.execSpeed, 6), 20, 118)),
            throughput: busy
              ? Math.max(0, Math.round(walk(m.throughput || 800, 260)))
              : Math.max(0, Math.round(m.throughput * 0.7)),
          }
        }
        return next
      })
    }, 1400)
    return () => clearInterval(interval)
  }, [status, activeAgent])

  const pushLog = useCallback((level: LogLine['level'], message: string) => {
    setLogs((prev) => [...prev, { id: logId.current++, level, message }])
  }, [])

  const orchestrate = useCallback(() => {
    if (running) return
    clearTimers()
    const myRun = ++runId.current

    setRunning(true)
    setActiveAgent(null)
    setCompleted(new Set())
    setComplianceApproved(false)
    setStatus(baseStatus())
    setLogs([
      { id: logId.current++, level: 'system', message: `master prompt accepted — hash ${Math.random().toString(16).slice(2, 10)}` },
    ])

    let elapsed = 0
    const order: AgentId[] = ['alpha', 'beta', 'gamma']

    PIPELINE_LOG_SCRIPT.forEach((step) => {
      elapsed += step.delay
      const t = setTimeout(() => {
        if (runId.current !== myRun) return
        pushLog(step.level, step.message)

        if (step.level === 'alpha' || step.level === 'beta' || step.level === 'gamma') {
          const agent = step.level as AgentId
          setActiveAgent(agent)
          setStatus((prev) => {
            const next = { ...prev }
            next[agent] = 'processing'
            // mark earlier agents in the chain complete
            const idx = order.indexOf(agent)
            for (let i = 0; i < idx; i++) next[order[i]] = 'complete'
            return next
          })
          setCompleted((prev) => {
            const next = new Set(prev)
            const idx = order.indexOf(agent)
            for (let i = 0; i < idx; i++) next.add(order[i])
            return next
          })
        }

        if (step.message.includes('Compression ratio verified')) {
          setComplianceApproved(true)
        }
      }, elapsed)
      timers.current.push(t)
    })

    // finalize
    const end = setTimeout(() => {
      if (runId.current !== myRun) return
      setActiveAgent(null)
      setCompleted(new Set(order))
      setStatus((prev) => {
        const next = { ...prev, alpha: 'complete', beta: 'complete', gamma: 'complete' } as StatusMap
        return next
      })
      setRunning(false)
      // settle back to listening/idle after a beat
      const reset = setTimeout(() => {
        if (runId.current !== myRun) return
        setStatus(baseStatus())
      }, 2600)
      timers.current.push(reset)
    }, elapsed + 400)
    timers.current.push(end)
  }, [running, pushLog])

  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      <Sidebar active={tab} onChange={setTab} />

      <main className="grid-backdrop relative min-w-0 flex-1">
        <div className="relative z-10 p-4 sm:p-6 lg:h-screen lg:overflow-y-auto">
          <Header running={running} tab={tab} />

          {tab === 'agents' && (
            <div className="mt-5 space-y-5">
              <TaskInjector
                prompt={prompt}
                onPromptChange={setPrompt}
                onOrchestrate={orchestrate}
                running={running}
                activeAgent={activeAgent}
                completed={completed}
                complianceApproved={complianceApproved}
              />

              <div>
                <SectionLabel icon={Cpu} title="Active Agent Node Grid" hint="3 autonomous runtimes · concurrent" />
                <div className="grid gap-4 lg:grid-cols-3">
                  {AGENTS.map((agent) => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      status={status[agent.id]}
                      liveMetrics={metrics[agent.id]}
                      active={activeAgent === agent.id}
                    />
                  ))}
                </div>
              </div>

              <div className="h-[340px]">
                <ConsoleLog logs={logs} running={running} />
              </div>
            </div>
          )}

          {tab === 'queues' && (
            <div className="mt-5">
              <TaskQueueView />
            </div>
          )}

          {tab === 'compliance' && (
            <div className="mt-5">
              <ComplianceView />
            </div>
          )}

          {tab === 'variables' && (
            <div className="mt-5">
              <VariablesView />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function Header({ running, tab }: { running: boolean; tab: TabId }) {
  const titles: Record<TabId, { title: string; sub: string }> = {
    agents: { title: 'Active Agent Matrix', sub: 'Real-time orchestration of autonomous AI agents' },
    queues: { title: 'Asynchronous Task Queues', sub: 'Priority-weighted routing across the agent mesh' },
    compliance: { title: 'Operational Compliance Logs', sub: 'Continuous control auditing & policy enforcement' },
    variables: { title: 'System Variables', sub: 'Runtime configuration, secrets & feature flags' },
  }
  const t = titles[tab]
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-balance text-xl font-bold tracking-tight text-foreground sm:text-2xl">{t.title}</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">{t.sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 rounded-full border border-border/60 bg-card/60 px-3 py-1.5 text-xs text-muted-foreground">
          <Signal className="size-3.5 text-emerald" aria-hidden />
          Gateway <span className="font-mono text-foreground/80">us-east-1</span>
        </span>
        <span
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${
            running
              ? 'border-amber/50 bg-amber/10 text-amber'
              : 'border-emerald/40 bg-emerald/10 text-emerald'
          }`}
        >
          <Activity className={`size-3.5 ${running ? 'animate-pulse' : ''}`} aria-hidden />
          {running ? 'Pipeline Executing' : 'Idle · Ready'}
        </span>
      </div>
    </header>
  )
}

function SectionLabel({
  icon: Icon,
  title,
  hint,
}: {
  icon: typeof Cpu
  title: string
  hint: string
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon className="size-4 text-violet" aria-hidden />
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <span className="ml-auto font-mono text-[11px] text-muted-foreground">{hint}</span>
    </div>
  )
}
