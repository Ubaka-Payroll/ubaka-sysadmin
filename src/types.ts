export type AuthUser = {
  id: string
  email: string
  role: 'SYSTEM_ADMIN' | 'SITE_OWNER' | 'FIELD_ENGINEER'
  fullName: string
  /** Present only for role SYSTEM_ADMIN — whether this account is on ADMIN_ALLOWED_EMAILS. */
  sysadminAllowlisted?: boolean
}

export type StatusBuckets = { '2xx': number; '3xx': number; '4xx': number; '5xx': number }

export type OverviewSummary = {
  host: { cpuPercent: number; memPercent: number; diskPercent: number; uptimeSec: number }
  requests: {
    ratePerMin: number
    activeRequests: number
    p50Ms: number
    p95Ms: number
    p99Ms: number
    errorRate: number
  }
  db: { status: 'ok' | 'error'; sizeBytes?: number; activeConnections?: number }
  docker: { status: 'ok' | 'unavailable'; containerCount: number; unhealthyCount: number }
  redis: { status: 'not_configured' | 'ok' | 'error' }
  timestamp: string
}

export type HostMetrics = {
  cpuPercent: number
  perCore: number[]
  memPercent: number
  memUsedBytes: number
  memTotalBytes: number
  diskPercent: number
  diskUsedBytes: number
  diskTotalBytes: number
  netRxBytesPerSec: number
  netTxBytesPerSec: number
  loadavg: [number, number, number]
  uptimeSec: number
  source: 'host' | 'container'
}

export type RequestMetrics = {
  activeRequests: number
  ratePerMin: number
  p50Ms: number
  p95Ms: number
  p99Ms: number
  statusBuckets: StatusBuckets
  windowSec: number
}

export type ContainerInfo = {
  id: string
  name: string
  image: string
  state: string
  status: string
  startedAt: string | null
  restartCount: number
  cpuPercent: number | null
  memUsageBytes: number | null
  memLimitBytes: number | null
  memPercent: number | null
}

export type ContainersResponse = {
  available: boolean
  containers: ContainerInfo[]
  error?: string
}

export type LongRunningQuery = { pid: number; durationSec: number; query: string }

export type DatabaseMetrics = {
  pool: { total: number; idle: number; waiting: number }
  sizeBytes: number
  activeConnections: number
  longRunningQueries: LongRunningQuery[]
}

export type RedisMetrics = {
  configured: boolean
  status: 'not_configured' | 'ok' | 'error'
  usedMemoryBytes?: number
  connectedClients?: number
  error?: string
}

export type LogEvent = {
  timestamp: string
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG'
  message: string
  context?: Record<string, unknown>
}

export type MetricSnapshot = {
  t: string
  cpuPercent: number | null
  memPercent: number | null
  diskPercent: number | null
  netRxBytes: number | null
  netTxBytes: number | null
  requestCount: number | null
  errorCount: number | null
  avgLatencyMs: number | null
}

export type HistoryRange = '1h' | '24h' | '7d'

// ---------- Platform management (owner requests, subscriptions) ----------

export interface OwnerRequest {
  id: string
  fullName: string
  email: string
  companyName: string
  phone: string
  message?: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'DEACTIVATED'
  rejectionReason?: string
  createdAt: string
  reviewedAt?: string
}

export interface Subscription {
  id: string
  ownerId: string
  status: 'NONE' | 'ACTIVE' | 'EXPIRED' | 'SUSPENDED'
  planName: string
  seats: number
  startsAt: string | null
  endsAt: string | null
  ownerName?: string
  ownerEmail?: string
  companyName?: string
  keysIssued?: number
  keysUsed?: number
}

export interface PlatformOverview {
  pendingRequests: number
  owners: number
  activeSubs: number
  engineers: number
  activeEngineers: number
  sites: number
  keysAvailable: number
  keysUsed: number
  recentRequests: OwnerRequest[]
  subscriptions: Subscription[]
}
