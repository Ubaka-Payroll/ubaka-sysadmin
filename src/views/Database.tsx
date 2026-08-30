import React from 'react'
import { Alert, LoadingState, EmptyState, Pill } from '../components/ui'
import { usePolling } from '../hooks/usePolling'
import { fetchDatabase, fetchRedis } from '../services/api'
import { formatBytes, formatMs } from '../lib/format'

const Database: React.FC = () => {
  const db = usePolling(fetchDatabase, 15_000)
  const redis = usePolling(fetchRedis, 15_000)

  if (db.loading && !db.data) return <LoadingState label="Loading database metrics…" />

  return (
    <div className="stack-gap">
      {db.error && <Alert variant="error" message={db.error} actionLabel="Retry" onAction={db.refetch} />}

      {db.data && (
        <>
          <div className="stats-grid stats-grid--4">
            <div className="stat-card">
              <div className="stat-value">{formatBytes(db.data.sizeBytes)}</div>
              <div className="stat-label">Database size</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{db.data.activeConnections}</div>
              <div className="stat-label">Active connections</div>
            </div>
            <div className="stat-card">
              <div className="stat-value stat-value--sm">
                {db.data.pool.total} total / {db.data.pool.idle} idle / {db.data.pool.waiting} waiting
              </div>
              <div className="stat-label">Connection pool</div>
            </div>
            <div className="stat-card">
              <div className="stat-value stat-value--sm">
                {redis.data ? (
                  <Pill
                    tone={
                      redis.data.status === 'ok'
                        ? 'ok'
                        : redis.data.status === 'error'
                          ? 'bad'
                          : 'muted'
                    }
                    label={redis.data.status.replace('_', ' ')}
                  />
                ) : (
                  '—'
                )}
              </div>
              <div className="stat-label">Redis / cache</div>
            </div>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Long-running queries</h2>
            </div>
            <div className="panel__body" style={{ padding: db.data.longRunningQueries.length ? 0 : undefined }}>
              {db.data.longRunningQueries.length === 0 ? (
                <EmptyState title="No long-running queries" description="Everything is running fast." />
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>PID</th>
                        <th>Duration</th>
                        <th>Query</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.data.longRunningQueries.map((q) => (
                        <tr key={q.pid}>
                          <td>{q.pid}</td>
                          <td>{formatMs(q.durationSec * 1000)}</td>
                          <td className="muted" style={{ maxWidth: 480, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {q.query}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {redis.data?.status === 'ok' && (
            <div className="panel">
              <div className="panel__head">
                <h2 className="panel__title">Redis details</h2>
              </div>
              <div className="panel__body">
                <div className="info-grid">
                  <div className="info-item">
                    <span className="muted">Used memory</span>
                    <div>{formatBytes(redis.data.usedMemoryBytes)}</div>
                  </div>
                  <div className="info-item">
                    <span className="muted">Connected clients</span>
                    <div>{redis.data.connectedClients ?? '—'}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Database
