import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from 'recharts'
import { env } from '../config/env.js'
import { api } from '../services/api.js'
import { useAsyncData } from '../hooks/useAsyncData.js'
import {
  mockEmergencies,
  mockIncidentsBySeverity,
  mockIncidentsOverTime,
} from '../data/mockData.js'
import { Card, PageHeader, StatCard } from '../components/ui.jsx'

const PIE_COLORS = ['#0d9488', '#f59e0b', '#ef4444', '#7c3aed']

export function DashboardPage() {
  const { data, error } = useAsyncData(
    'dashboard',
    async () => {
      if (env.useMockData) {
        return {
          open: mockEmergencies.filter((e) => e.status !== 'Completed').length,
          critical: mockEmergencies.filter((e) => e.severity === 'Critical').length,
          teamsActive: 12,
          lowStock: 2,
        }
      }
      return api.reports.dashboard()
    },
    [env.useMockData],
  )

  const stats = useMemo(
    () => data || { open: 0, critical: 0, teamsActive: 0, lowStock: 0 },
    [data],
  )

  return (
    <div>
      <PageHeader
        title="Operations dashboard"
        subtitle="KPIs and live incident load — connect your reporting API for production data."
      />
      {error && <p className="form-error">{String(error.message || error)}</p>}
      <div className="stat-grid">
        <StatCard label="Open reports" value={String(stats.open)} hint="Excludes completed" />
        <StatCard label="Critical incidents" value={String(stats.critical)} />
        <StatCard label="Teams in field" value={String(stats.teamsActive)} />
        <StatCard label="Low-stock SKUs" value={String(stats.lowStock)} hint="Threshold alerts" />
      </div>
      <div className="grid-2">
        <Card title="Incidents by severity (24h)">
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Tooltip />
                <Legend />
                <Pie data={mockIncidentsBySeverity} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90}>
                  {mockIncidentsBySeverity.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title="Report volume (simulated stream)">
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={mockIncidentsOverTime}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="t" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#0d9488" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <Card title="Hot zones (bar)">
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={[
                { zone: 'North', n: 34 },
                { zone: 'Harbor', n: 52 },
                { zone: 'Uptown', n: 28 },
                { zone: 'West', n: 19 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="zone" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="n" fill="#0f766e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
