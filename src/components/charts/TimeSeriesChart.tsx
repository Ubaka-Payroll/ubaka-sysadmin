import React from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

type Series = {
  key: string
  label: string
  color: string
}

type TimeSeriesChartProps = {
  data: Array<Record<string, unknown>>
  series: Series[]
  unit?: string
  height?: number
}

function formatTime(value: unknown) {
  if (typeof value !== 'string') return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
}

const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({ data, series, unit = '', height = 220 }) => (
  <ResponsiveContainer width="100%" height={height}>
    <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
      <defs>
        {series.map((s) => (
          <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={s.color} stopOpacity={0.35} />
            <stop offset="95%" stopColor={s.color} stopOpacity={0} />
          </linearGradient>
        ))}
      </defs>
      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
      <XAxis
        dataKey="t"
        tickFormatter={formatTime}
        tick={{ fill: 'var(--text-faint)', fontSize: 12 }}
        axisLine={{ stroke: 'var(--border)' }}
        tickLine={false}
        minTickGap={40}
      />
      <YAxis
        tick={{ fill: 'var(--text-faint)', fontSize: 12 }}
        axisLine={false}
        tickLine={false}
        width={40}
        unit={unit}
      />
      <Tooltip
        labelFormatter={(value) => new Date(value as string).toLocaleString()}
        contentStyle={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          fontSize: 13,
        }}
      />
      {series.map((s) => (
        <Area
          key={s.key}
          type="monotone"
          dataKey={s.key}
          name={s.label}
          stroke={s.color}
          fill={`url(#grad-${s.key})`}
          strokeWidth={2}
          connectNulls
          isAnimationActive={false}
        />
      ))}
    </AreaChart>
  </ResponsiveContainer>
)

export default TimeSeriesChart
