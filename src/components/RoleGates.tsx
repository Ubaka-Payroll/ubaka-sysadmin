import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  Boxes,
  Activity,
  Database,
  ScrollText,
  ShieldAlert,
  Building2,
  ClipboardList,
  CreditCard,
} from 'lucide-react'
import AppLayout from './AppLayout'
import Logo from './Logo'
import { useAuth } from '../hooks/useAuth'
import { LoadingState } from './ui'

const NotAllowlisted: React.FC = () => {
  const { logout } = useAuth()
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-brand">
          <Logo className="auth-brand__logo" />
          <div className="auth-brand__wordmark">UBAKA</div>
          <p className="auth-brand__tag">System Admin</p>
        </div>
        <ShieldAlert size={32} color="var(--rose)" />
        <h1 className="auth-title">Not authorized</h1>
        <p className="auth-subtitle">
          Your account isn't on the sysadmin allowlist (ADMIN_ALLOWED_EMAILS) on the backend.
          Ask an existing System Admin to add your email, then sign in again.
        </p>
        <button type="button" className="btn btn-primary" onClick={logout}>
          Sign out
        </button>
      </div>
    </div>
  )
}

export const RequireAuth: React.FC = () => {
  const { user, loading } = useAuth()
  if (loading) return <LoadingState label="Checking session…" />
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'SYSTEM_ADMIN') return <Navigate to="/login" replace />
  if (!user.sysadminAllowlisted) return <NotAllowlisted />
  return <Outlet />
}

export const Shell: React.FC = () => (
  <AppLayout
    navItems={[
      { section: 'Monitoring', to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
      { to: '/containers', label: 'Containers', icon: Boxes },
      { to: '/traffic', label: 'Traffic', icon: Activity },
      { to: '/database', label: 'Database', icon: Database },
      { to: '/events', label: 'Events', icon: ScrollText },
      { section: 'Platform', to: '/platform', label: 'Platform', icon: Building2, end: true },
      { to: '/platform/requests', label: 'Owner requests', icon: ClipboardList },
      { to: '/platform/subscriptions', label: 'Subscriptions', icon: CreditCard },
    ]}
    titles={{
      '/': { title: 'Overview', subtitle: 'Server & application health at a glance' },
      '/containers': { title: 'Containers', subtitle: 'Docker resource usage & status' },
      '/traffic': { title: 'Traffic', subtitle: 'Request rate, latency & status codes' },
      '/database': { title: 'Database', subtitle: 'Connection pool, size & cache health' },
      '/events': { title: 'Events', subtitle: 'Recent errors & system events' },
      '/platform': { title: 'Platform', subtitle: 'Owners, subscriptions, chantiers & engineers' },
      '/platform/requests': { title: 'Owner requests', subtitle: 'Approve companies that want to use Ubaka' },
      '/platform/subscriptions': { title: 'Subscriptions', subtitle: 'Manage plans, seats and activation keys' },
    }}
  />
)
