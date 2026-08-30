import React from 'react'
import { Cpu, MemoryStick, HardDrive, Clock, Activity, Boxes, Database, Zap } from 'lucide-react'
import { Alert, LoadingState, Pill } from '../components/ui'
import { usePolling } from '../hooks/usePolling'
import { fetchOverview, fetchHistory } from '../services/api'
import TimeSeriesChart from '../components/charts/TimeSeriesChart'
import { formatPercent, formatUptime, formatMs } from '../lib/format'

const Overview: React.FC = () => {
  const { data, loading, error, refetch } = usePolling(fetchOverview, 10_000)
  const history = usePolling(() => fetchHistory('1h'), 60_000)

  if (loading && !data) return <LoadingState label="Loading overview…" />

  return (
    <div className="stack-gap">
      {error && <Alert variant="error" message={error} actionLabel="Retry" onAction={refetch} />}

      {data && (
        <>
          <div className="stats-grid stats-grid--4">
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <Cpu size={18} />
                </div>
              </div>
              <div className="stat-value">{formatPercent(data.host.cpuPercent)}</div>
              <div className="stat-label">CPU usage</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <MemoryStick size={18} />
                </div>
              </div>
              <div className="stat-value">{formatPercent(data.host.memPercent)}</div>
              <div className="stat-label">Memory usage</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <HardDrive size={18} />
                </div>
              </div>
              <div className="stat-value">{formatPercent(data.host.diskPercent)}</div>
              <div className="stat-label">Disk usage</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <Clock size={18} />
                </div>
              </div>
              <div className="stat-value stat-value--sm">{formatUptime(data.host.uptimeSec)}</div>
              <div className="stat-label">Server uptime</div>
            </div>
          </div>

          <div className="stats-grid stats-grid--4">
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <Activity size={18} />
                </div>
              </div>
              <div className="stat-value">{data.requests.ratePerMin}/min</div>
              <div className="stat-label">
                Requests · {data.requests.activeRequests} active · p95 {formatMs(data.requests.p95Ms)}
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <Boxes size={18} />
                </div>
              </div>
              <div className="stat-value stat-value--sm">
                <Pill tone={data.docker.status === 'ok' ? 'ok' : 'muted'} label={data.docker.status} />
              </div>
              <div className="stat-label">
                Docker · {data.docker.containerCount} containers
                {data.docker.unhealthyCount > 0 ? `, ${data.docker.unhealthyCount} unhealthy` : ''}
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <Database size={18} />
                </div>
              </div>
              <div className="stat-value stat-value--sm">
                <Pill tone={data.db.status === 'ok' ? 'ok' : 'bad'} label={data.db.status} />
              </div>
              <div className="stat-label">Database</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__top">
                <div className="stat-card__icon">
                  <Zap size={18} />
                </div>
              </div>
              <div className="stat-value stat-value--sm">
                <Pill
                  tone={
                    data.redis.status === 'ok' ? 'ok' : data.redis.status === 'error' ? 'bad' : 'muted'
                  }
                  label={data.redis.status.replace('_', ' ')}
                />
              </div>
              <div className="stat-label">Redis / cache</div>
            </div>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Resource usage (last hour)</h2>
            </div>
            <div className="panel__body">
              {history.data && history.data.length > 0 ? (
                <TimeSeriesChart
                  data={history.data}
                  unit="%"
                  series={[
                    { key: 'cpuPercent', label: 'CPU %', color: 'var(--accent)' },
                    { key: 'memPercent', label: 'Memory %', color: 'var(--sky)' },
                    { key: 'diskPercent', label: 'Disk %', color: 'var(--violet)' },
                  ]}
                />
              ) : (
                <p className="muted">Collecting history — check back in a few minutes.</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Overview
