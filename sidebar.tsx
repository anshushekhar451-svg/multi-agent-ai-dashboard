'use client'

import { Boxes, ListTree, ScrollText, SlidersHorizontal, Waypoints } from 'lucide-react'

export type TabId = 'agents' | 'queues' | 'compliance' | 'variables'

const TABS: { id: TabId; label: string; icon: typeof Boxes; badge?: string }[] = [
  { id: 'agents', label: 'Active Agent Matrix', icon: Boxes, badge: '3' },
  { id: 'queues', label: 'Asynchronous Task Queues', icon: ListTree, badge: '7' },
  { id: 'compliance', label: 'Operational Compliance Logs', icon: ScrollText },
  { id: 'variables', label: 'System Variables', icon: SlidersHorizontal },
]

export function Sidebar({ active, onChange }: { active: TabId; onChange: (t: TabId) => void }) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-border/60 bg-sidebar/80 backdrop-blur-sm lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-2.5 border-b border-border/60 px-5 py-4">
        <div className="flex size-9 items-center justify-center rounded-lg bg-violet/15 text-violet">
          <Waypoints className="size-5" aria-hidden />
        </div>
        <div className="leading-tight">
          <p className="font-mono text-sm font-bold tracking-tight text-foreground">
            ORCHEST<span className="text-violet">//</span>AI
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Task Router</p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:overflow-visible">
        {TABS.map((tab) => {
          const isActive = active === tab.id
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors lg:w-full ${
                isActive
                  ? 'bg-violet/12 text-foreground ring-1 ring-violet/30'
                  : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
              }`}
            >
              <Icon
                className={`size-4 shrink-0 ${isActive ? 'text-violet' : 'text-muted-foreground group-hover:text-foreground'}`}
                aria-hidden
              />
              <span className="whitespace-nowrap font-medium lg:whitespace-normal">{tab.label}</span>
              {tab.badge && (
                <span className="ml-auto hidden rounded-full bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground lg:inline">
                  {tab.badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div className="hidden border-t border-border/60 p-4 lg:block">
        <div className="rounded-lg border border-border/50 bg-background/40 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Mesh Health</span>
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald shadow-[0_0_8px_var(--emerald)]" />
              Optimal
            </span>
          </div>
          <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
            3/3 nodes · p99 <span className="text-foreground/80">42ms</span>
          </p>
        </div>
      </div>
    </aside>
  )
}
