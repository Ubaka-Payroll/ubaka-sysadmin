import axios from 'axios'
import type {
  AuthUser,
  OverviewSummary,
  HostMetrics,
  RequestMetrics,
  ContainersResponse,
  DatabaseMetrics,
  RedisMetrics,
  LogEvent,
  MetricSnapshot,
  HistoryRange,
  PlatformOverview,
  OwnerRequest,
  Subscription,
} from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sysadmin_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export async function login(email: string, password: string) {
  const { data } = await api.post<{ token: string; user: AuthUser }>('/auth/login', {
    email,
    password,
  })
  return data
}

export async function adminSignup(fullName: string, email: string, password: string) {
  const { data } = await api.post<{ token: string; user: AuthUser }>('/auth/admin-signup', {
    fullName,
    email,
    password,
  })
  return data
}

export async function fetchMe() {
  const { data } = await api.get<AuthUser>('/auth/me')
  return data
}

export async function fetchOverview() {
  const { data } = await api.get<OverviewSummary>('/sysadmin/overview')
  return data
}

export async function fetchHost() {
  const { data } = await api.get<HostMetrics>('/sysadmin/host')
  return data
}

export async function fetchRequestMetrics() {
  const { data } = await api.get<RequestMetrics>('/sysadmin/requests')
  return data
}

export async function fetchContainers() {
  const { data } = await api.get<ContainersResponse>('/sysadmin/containers')
  return data
}

export async function fetchDatabase() {
  const { data } = await api.get<DatabaseMetrics>('/sysadmin/database')
  return data
}

export async function fetchRedis() {
  const { data } = await api.get<RedisMetrics>('/sysadmin/redis')
  return data
}

export async function fetchEvents(level?: string) {
  const { data } = await api.get<{ events: LogEvent[] }>('/sysadmin/events', {
    params: level ? { level } : undefined,
  })
  return data.events
}

export async function fetchHistory(range: HistoryRange) {
  const { data } = await api.get<{ range: HistoryRange; points: MetricSnapshot[] }>(
    '/sysadmin/history',
    { params: { range } },
  )
  return data.points
}

// ---------- Platform management (owner requests, subscriptions) ----------
// These call the existing /api/admin/* endpoints (role SYSTEM_ADMIN only, not
// allowlist-gated) — a sysadmin-allowlisted account already has that role.

export async function fetchPlatformOverview() {
  const { data } = await api.get<PlatformOverview>('/admin/overview')
  return data
}

export async function fetchOwnerRequests() {
  const { data } = await api.get<OwnerRequest[]>('/admin/requests')
  return data
}

export async function approveRequest(id: string, seats = 3) {
  const { data } = await api.post(`/admin/requests/${id}/approve`, { seats })
  return data as { message: string; temporaryPassword: string; activationKeys: string[] }
}

export async function rejectRequest(id: string, reason?: string) {
  const { data } = await api.post(`/admin/requests/${id}/reject`, { reason })
  return data
}

export async function updateOwnerRequest(
  id: string,
  payload: { fullName: string; email: string; companyName: string; phone: string; message?: string },
) {
  const { data } = await api.patch(`/admin/requests/${id}`, payload)
  return data
}

export async function deleteOwnerRequest(id: string) {
  const { data } = await api.delete(`/admin/requests/${id}`)
  return data
}

export async function deactivateOwnerRequest(id: string) {
  const { data } = await api.post(`/admin/requests/${id}/deactivate`)
  return data
}

export async function fetchSubscriptions() {
  const { data } = await api.get<Subscription[]>('/admin/subscriptions')
  return data
}

export async function issueKeys(ownerId: string, count = 1) {
  const { data } = await api.post<{ keys: string[] }>(`/admin/subscriptions/${ownerId}/keys`, { count })
  return data
}

export async function updateSubscriptionStatus(id: string, status: string) {
  const { data } = await api.patch(`/admin/subscriptions/${id}/status`, { status })
  return data
}

export default api
