import React, { useState } from 'react'
import { Alert, LoadingState } from '../components/ui'
import { usePolling } from '../hooks/usePolling'
import { fetchRequestMetrics, fetchHistory } from '../services/api'
import TimeSeriesChart from '../components/charts/TimeSeriesChart'
import StatusBarChart from '../components/charts/StatusBarChart'
import { formatMs } from '../lib/format'
import type { HistoryRange } from '../types'

const RANGES: HistoryRange[] = ['1h', '24h', '7d']

const Traffic: React.FC = () => {
  const [range, setRange] = useState<HistoryRange>('1h')
  const { data, loading, error, refetch } = usePolling(fetchRequestMetrics, 5_000)
  const history = usePolling(() => fetchHistory(range), 60_000, [range])

  if (loading && !data) return <LoadingState label="Loading traffic…" />

  return (
    <div className="stack-gap">
      {error && <Alert variant="error" message={error} actionLabel="Retry" onAction={refetch} />}

      {data && (
        <>
          <div className="stats-grid stats-grid--4">
            <div className="stat-card">
              <div className="stat-value">{data.ratePerMin}/min</div>
              <div className="stat-label">Request rate</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{data.activeRequests}</div>
              <div className="stat-label">Active requests</div>
            </div>
            <div className="stat-card">
              <div className="stat-value stat-value--sm">
                {formatMs(data.p50Ms)} / {formatMs(data.p95Ms)} / {formatMs(data.p99Ms)}
              </div>
              <div className="stat-label">Latency p50 / p95 / p99</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {data.statusBuckets['4xx'] + data.statusBuckets['5xx']}
              </div>
              <div className="stat-label">Errors (last {data.windowSec}s)</div>
            </div>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Status codes (last {data.windowSec}s)</h2>
            </div>
            <div className="panel__body">
              <StatusBarChart buckets={data.statusBuckets} />
            </div>
          </div>
        </>
      )}

      <div className="panel">
        <div className="panel__head">
          <h2 className="panel__title">Request history</h2>
          <div className="toolbar">
            {RANGES.map((r) => (
              <button
                key={r}
                type="button"
                className={`btn ${range === r ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setRange(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="panel__body">
          {history.data && history.data.length > 0 ? (
            <TimeSeriesChart
              data={history.data}
              series={[
                { key: 'requestCount', label: 'Requests/min', color: 'var(--sky)' },
                { key: 'errorCount', label: 'Errors/min', color: 'var(--rose)' },
              ]}
            />
          ) : (
            <p className="muted">Collecting history — check back in a few minutes.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Traffic
