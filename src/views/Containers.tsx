import React from 'react'
import { Boxes } from 'lucide-react'
import { Alert, LoadingState, EmptyState, Pill } from '../components/ui'
import { usePolling } from '../hooks/usePolling'
import { fetchContainers } from '../services/api'
import { formatBytes, formatPercent, formatDateTime } from '../lib/format'

function stateTone(state: string): 'ok' | 'warn' | 'bad' | 'muted' {
  if (state === 'running') return 'ok'
  if (state === 'restarting' || state === 'paused') return 'warn'
  if (state === 'exited' || state === 'dead') return 'bad'
  return 'muted'
}

const Containers: React.FC = () => {
  const { data, loading, error, refetch } = usePolling(fetchContainers, 30_000)

  if (loading && !data) return <LoadingState label="Loading containers…" />

  return (
    <div className="stack-gap">
      {error && <Alert variant="error" message={error} actionLabel="Retry" onAction={refetch} />}

      {data && !data.available && (
        <Alert
          variant="error"
          message={
            data.error
              ? `Docker metrics unavailable: ${data.error}`
              : 'Docker metrics unavailable — set DOCKER_PROXY_URL on the backend to enable container monitoring.'
          }
        />
      )}

      {data && data.available && data.containers.length === 0 && (
        <EmptyState icon={<Boxes size={32} />} title="No containers found" />
      )}

      {data && data.available && data.containers.length > 0 && (
        <div className="panel">
          <div className="panel__head">
            <h2 className="panel__title">Containers</h2>
          </div>
          <div className="panel__body" style={{ padding: 0 }}>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Image</th>
                    <th>State</th>
                    <th>CPU</th>
                    <th>Memory</th>
                    <th>Restarts</th>
                    <th>Started</th>
                  </tr>
                </thead>
                <tbody>
                  {data.containers.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <strong>{c.name}</strong>
                      </td>
                      <td className="muted">{c.image}</td>
                      <td>
                        <Pill tone={stateTone(c.state)} label={c.status} />
                      </td>
                      <td>{formatPercent(c.cpuPercent)}</td>
                      <td>
                        {c.memUsageBytes != null
                          ? `${formatBytes(c.memUsageBytes)}${
                              c.memPercent != null ? ` (${formatPercent(c.memPercent)})` : ''
                            }`
                          : '—'}
                      </td>
                      <td>{c.restartCount}</td>
                      <td className="muted">{formatDateTime(c.startedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Containers
