import React from 'react'
import { Link } from 'react-router-dom'
import { ClipboardList, Building2, CreditCard, KeyRound, Users, MapPin } from 'lucide-react'
import { Alert, LoadingState, StatusBadge } from '../../components/ui'
import { usePolling } from '../../hooks/usePolling'
import { fetchPlatformOverview } from '../../services/api'

const PlatformOverview: React.FC = () => {
  const { data, loading, error, refetch } = usePolling(fetchPlatformOverview, 30_000)

  if (loading && !data) return <LoadingState label="Loading platform overview…" />

  return (
    <div className="stack-gap">
      {error && <Alert variant="error" message={error} actionLabel="Retry" onAction={refetch} />}

      {data && (
        <>
          <div className="stats-grid stats-grid--4">
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <ClipboardList size={18} />
                </div>
              </div>
              <div className="stat-value">{data.pendingRequests}</div>
              <div className="stat-label">Pending requests</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <Building2 size={18} />
                </div>
              </div>
              <div className="stat-value">{data.owners}</div>
              <div className="stat-label">Site owners</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <CreditCard size={18} />
                </div>
              </div>
              <div className="stat-value">{data.activeSubs}</div>
              <div className="stat-label">Active subscriptions</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <MapPin size={18} />
                </div>
              </div>
              <div className="stat-value">{data.sites}</div>
              <div className="stat-label">Chantiers (sites)</div>
            </div>
          </div>

          <div className="stats-grid stats-grid--4">
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <Users size={18} />
                </div>
              </div>
              <div className="stat-value">{data.engineers}</div>
              <div className="stat-label">Field engineers ({data.activeEngineers} active)</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <KeyRound size={18} />
                </div>
              </div>
              <div className="stat-value">{data.keysAvailable}</div>
              <div className="stat-label">Keys available ({data.keysUsed} used)</div>
            </div>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Recent owner requests</h2>
              <Link to="/platform/requests" className="btn btn-secondary">
                View all
              </Link>
            </div>
            <div className="panel__body" style={{ padding: 0 }}>
              {data.recentRequests.length === 0 ? (
                <p className="muted" style={{ padding: '1rem 1.35rem' }}>
                  No requests yet.
                </p>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Company</th>
                        <th>Email</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recentRequests.map((r) => (
                        <tr key={r.id}>
                          <td>
                            <strong>{r.fullName}</strong>
                          </td>
                          <td>{r.companyName}</td>
                          <td>{r.email}</td>
                          <td>
                            <StatusBadge status={r.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Subscriptions</h2>
              <Link to="/platform/subscriptions" className="btn btn-secondary">
                Manage
              </Link>
            </div>
            <div className="panel__body" style={{ padding: 0 }}>
              {data.subscriptions.length === 0 ? (
                <p className="muted" style={{ padding: '1rem 1.35rem' }}>
                  No subscriptions yet.
                </p>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Owner</th>
                        <th>Company</th>
                        <th>Plan</th>
                        <th>Seats</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.subscriptions.slice(0, 5).map((s) => (
                        <tr key={s.id}>
                          <td>
                            <strong>{s.ownerName}</strong>
                          </td>
                          <td>{s.companyName}</td>
                          <td>{s.planName}</td>
                          <td>{s.seats}</td>
                          <td>
                            <StatusBadge status={s.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default PlatformOverview
