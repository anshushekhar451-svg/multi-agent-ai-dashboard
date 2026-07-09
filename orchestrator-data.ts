import type { LucideIcon } from 'lucide-react'
import { Radio, ShieldCheck, GitBranch } from 'lucide-react'

export type AgentStatus = 'listening' | 'processing' | 'idle' | 'complete'

export type AgentId = 'alpha' | 'beta' | 'gamma'

export interface AgentDef {
  id: AgentId
  codename: string
  role: string
  focus: string
  baseStatus: AgentStatus
  icon: LucideIcon
  accent: 'violet' | 'amber' | 'emerald'
  model: string
  region: string
  metrics: {
    memory: number // percent
    cpu: number // percent
    execSpeed: number // ms/op
    throughput: number // ops/s
  }
}

export const AGENTS: AgentDef[] = [
  {
    id: 'alpha',
    codename: 'Agent Alpha',
    role: 'Payload Extractor',
    focus: 'Webhook Stream Reading',
    baseStatus: 'listening',
    icon: Radio,
    accent: 'violet',
    model: 'orchestra-x/parser-v4',
    region: 'us-east-1',
    metrics: { memory: 38, cpu: 21, execSpeed: 42, throughput: 1240 },
  },
  {
    id: 'beta',
    codename: 'Agent Beta',
    role: 'Logic Verification Layer',
    focus: 'SQL Query Verification',
    baseStatus: 'processing',
    icon: GitBranch,
    accent: 'amber',
    model: 'orchestra-x/reasoner-v4',
    region: 'us-east-1',
    metrics: { memory: 64, cpu: 57, execSpeed: 88, throughput: 640 },
  },
  {
    id: 'gamma',
    codename: 'Agent Gamma',
    role: 'Compliance Auditor',
    focus: 'Brotli Compression Audits',
    baseStatus: 'idle',
    icon: ShieldCheck,
    accent: 'emerald',
    model: 'orchestra-x/auditor-v3',
    region: 'eu-west-2',
    metrics: { memory: 12, cpu: 4, execSpeed: 31, throughput: 0 },
  },
]

export const DEFAULT_PROMPT =
  'Analyze incoming enterprise streams, scrub compliance violations, and store into production cluster tables.'

export interface QueueTask {
  id: string
  label: string
  agent: AgentId
  priority: 'critical' | 'high' | 'normal' | 'low'
  status: 'queued' | 'running' | 'done'
  eta: string
}

export const INITIAL_QUEUE: QueueTask[] = [
  { id: 'TQ-4821', label: 'Ingest Stripe webhook batch #99213', agent: 'alpha', priority: 'high', status: 'running', eta: '0.4s' },
  { id: 'TQ-4822', label: 'Validate FK constraints on orders_prod', agent: 'beta', priority: 'critical', status: 'queued', eta: '1.2s' },
  { id: 'TQ-4823', label: 'Audit PII redaction on customer_events', agent: 'gamma', priority: 'high', status: 'queued', eta: '2.0s' },
  { id: 'TQ-4824', label: 'Parse nested JSON from analytics stream', agent: 'alpha', priority: 'normal', status: 'queued', eta: '0.8s' },
  { id: 'TQ-4825', label: 'Verify idempotency keys on transactions', agent: 'beta', priority: 'high', status: 'queued', eta: '1.1s' },
  { id: 'TQ-4826', label: 'Compression audit — cold storage tier', agent: 'gamma', priority: 'low', status: 'queued', eta: '3.4s' },
  { id: 'TQ-4827', label: 'Extract headers from partner webhook', agent: 'alpha', priority: 'normal', status: 'queued', eta: '0.6s' },
]

export interface ComplianceEntry {
  id: string
  timestamp: string
  control: string
  category: 'Data Privacy' | 'Access Control' | 'Encryption' | 'Retention' | 'Integrity'
  result: 'pass' | 'warn' | 'fail'
  detail: string
}

export const COMPLIANCE_LOGS: ComplianceEntry[] = [
  { id: 'C-9001', timestamp: '14:02:11.204', control: 'SOC2 CC6.1', category: 'Access Control', result: 'pass', detail: 'RBAC boundaries verified across 3 agent runtimes.' },
  { id: 'C-9002', timestamp: '14:02:11.887', control: 'GDPR Art.32', category: 'Encryption', result: 'pass', detail: 'AES-256 at rest confirmed on production cluster.' },
  { id: 'C-9003', timestamp: '14:02:12.401', control: 'PCI-DSS 3.4', category: 'Data Privacy', result: 'warn', detail: 'PAN masking latency exceeded 40ms threshold (47ms).' },
  { id: 'C-9004', timestamp: '14:02:13.019', control: 'HIPAA 164.312', category: 'Integrity', result: 'pass', detail: 'Checksum drift within tolerance on 12,442 records.' },
  { id: 'C-9005', timestamp: '14:02:13.560', control: 'ISO 27001 A.12', category: 'Retention', result: 'pass', detail: 'TTL policy applied to ephemeral webhook buffers.' },
  { id: 'C-9006', timestamp: '14:02:14.233', control: 'SOC2 CC7.2', category: 'Integrity', result: 'fail', detail: 'Anomalous payload signature quarantined & rerouted.' },
  { id: 'C-9007', timestamp: '14:02:15.008', control: 'GDPR Art.17', category: 'Data Privacy', result: 'pass', detail: 'Right-to-erasure queue drained (0 pending).' },
]

export interface SystemVariable {
  key: string
  value: string
  scope: 'runtime' | 'secret' | 'feature-flag'
  editable: boolean
}

export const SYSTEM_VARIABLES: SystemVariable[] = [
  { key: 'ORCHESTRATOR_CONCURRENCY', value: '3', scope: 'runtime', editable: true },
  { key: 'MAX_PAYLOAD_BYTES', value: '2097152', scope: 'runtime', editable: true },
  { key: 'BROTLI_QUALITY', value: '9', scope: 'runtime', editable: true },
  { key: 'COMPLIANCE_STRICT_MODE', value: 'enabled', scope: 'feature-flag', editable: true },
  { key: 'SUPABASE_PROD_URL', value: 'https://prod.supabase.co', scope: 'secret', editable: false },
  { key: 'SUPABASE_SERVICE_KEY', value: 'sk_live_••••••••••••4f9a', scope: 'secret', editable: false },
  { key: 'WEBHOOK_SIGNING_SECRET', value: 'whsec_••••••••••••e21c', scope: 'secret', editable: false },
  { key: 'ROUTER_RETRY_BACKOFF_MS', value: '250', scope: 'runtime', editable: true },
  { key: 'AUTO_QUARANTINE_ON_FAIL', value: 'true', scope: 'feature-flag', editable: true },
]

export type LogLevel = 'orchestrator' | 'alpha' | 'beta' | 'gamma' | 'system'

export interface LogLine {
  id: number
  level: LogLevel
  message: string
}

// Sequenced log script emitted during an orchestration run.
export const PIPELINE_LOG_SCRIPT: { level: LogLevel; message: string; delay: number }[] = [
  { level: 'orchestrator', message: 'Initializing secure multi-agent runtime environments...', delay: 300 },
  { level: 'orchestrator', message: 'Negotiating mTLS handshake across agent mesh (3 nodes)...', delay: 450 },
  { level: 'alpha', message: 'Task captured. Opening webhook stream reader on :8443.', delay: 500 },
  { level: 'alpha', message: 'Successfully parsed input strings and extracted nested JSON payloads.', delay: 650 },
  { level: 'alpha', message: 'Handing off 1,204 normalized records → Agent Beta.', delay: 500 },
  { level: 'beta', message: 'Received payload batch. Building verification query plan...', delay: 550 },
  { level: 'beta', message: 'Dispatched transaction queries directly to Supabase production layer...', delay: 700 },
  { level: 'beta', message: 'Logic verification passed — 0 constraint violations detected.', delay: 550 },
  { level: 'beta', message: 'Forwarding verified dataset → Agent Gamma for audit.', delay: 500 },
  { level: 'gamma', message: 'Compliance auditor engaged. Running Brotli compression pass...', delay: 600 },
  { level: 'gamma', message: 'Optimization compliance pass achieved. Compression ratio verified at 74.8%.', delay: 700 },
  { level: 'gamma', message: 'Compliance Status: APPROVED. Signed manifest committed to ledger.', delay: 550 },
  { level: 'orchestrator', message: 'Pipeline complete. Persisted to production cluster in 4.21s.', delay: 400 },
]

export const BOOT_LOGS: LogLine[] = [
  { id: -5, level: 'system', message: 'orchestrator daemon v4.2.1 online — uptime 19d 04h 22m' },
  { id: -4, level: 'system', message: 'agent mesh healthy · 3/3 nodes reachable · p99 latency 42ms' },
  { id: -3, level: 'orchestrator', message: 'Awaiting master operations prompt injection...' },
]
