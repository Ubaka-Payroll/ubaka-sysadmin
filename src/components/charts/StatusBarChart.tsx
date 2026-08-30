import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts'
import type { StatusBuckets } from '../../types'

const COLORS: Record<keyof StatusBuckets, string> = {
  '2xx': 'var(--green)',
  '3xx': 'var(--sky)',
  '4xx': 'var(--amber)',
  '5xx': 'var(--rose)',
}

const StatusBarChart: React.FC<{ buckets: StatusBuckets; height?: number }> = ({
  buckets,
  height = 180,
}) => {
  const data = (Object.keys(buckets) as Array<keyof StatusBuckets>).map((key) => ({
    name: key,
    count: buckets[key],
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
        <XAxis
          dataKey="name"
          tick={{ fill: 'var(--text-faint)', fontSize: 12 }}
          axisLine={{ stroke: 'var(--border)' }}
          tickLine={false}
        />
        <YAxis tick={{ fill: 'var(--text-faint)', fontSize: 12 }} axisLine={false} tickLine={false} width={32} />
        <Tooltip
          contentStyle={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            fontSize: 13,
          }}
        />
        <Bar dataKey="count" radius={[6, 6, 0, 0]} isAnimationActive={false}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={COLORS[entry.name as keyof StatusBuckets]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export default StatusBarChart
