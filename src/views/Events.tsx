import React, { useState } from 'react'
import { ScrollText } from 'lucide-react'
import { Alert, LoadingState, EmptyState, Pill } from '../components/ui'
import { usePolling } from '../hooks/usePolling'
import { fetchEvents } from '../services/api'
import { formatDateTime } from '../lib/format'
import type { LogEvent } from '../types'

const LEVELS: Array<LogEvent['level'] | 'ALL'> = ['ALL', 'ERROR', 'WARN', 'INFO', 'DEBUG']

function levelTone(level: LogEvent['level']): 'ok' | 'warn' | 'bad' | 'muted' {
  if (level === 'ERROR') return 'bad'
  if (level === 'WARN') return 'warn'
  if (level === 'INFO') return 'ok'
  return 'muted'
}

const Events: React.FC = () => {
  const [level, setLevel] = useState<LogEvent['level'] | 'ALL'>('ALL')
  const { data, loading, error, refetch } = usePolling(
    () => fetchEvents(level === 'ALL' ? undefined : level),
    10_000,
    [level],
  )

  return (
    <div className="stack-gap">
      {error && <Alert variant="error" message={error} actionLabel="Retry" onAction={refetch} />}

      <div className="panel">
        <div className="panel__head">
          <h2 className="panel__title">Recent events</h2>
          <div className="toolbar">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                className={`btn ${level === l ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setLevel(l)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="panel__body" style={{ padding: 0 }}>
          {loading && !data ? (
            <LoadingState label="Loading events…" />
          ) : !data || data.length === 0 ? (
            <EmptyState icon={<ScrollText size={32} />} title="No events" description="Nothing logged recently." />
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Level</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((event, idx) => (
                    <tr key={`${event.timestamp}-${idx}`}>
                      <td className="muted">{formatDateTime(event.timestamp)}</td>
                      <td>
                        <Pill tone={levelTone(event.level)} label={event.level} />
                      </td>
                      <td>{event.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Events
