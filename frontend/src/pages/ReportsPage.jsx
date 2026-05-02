import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, PageHeader } from '../components/ui.jsx'

const BY_REGION = [
  { region: 'North', incidents: 34, responseMin: 18 },
  { region: 'Harbor', incidents: 52, responseMin: 22 },
  { region: 'Uptown', incidents: 28, responseMin: 14 },
  { region: 'West', incidents: 19, responseMin: 25 },
]

export function ReportsPage() {
  const [region, setRegion] = useState('all')
  const data = region === 'all' ? BY_REGION : BY_REGION.filter((d) => d.region === region)

  return (
    <div>
      <PageHeader
        title="MIS reporting & analytics"
        subtitle="Drill-down filters map to SQL views and indexed columns for performance evaluation."
        actions={
          <label className="field inline">
            <span className="sr-only">Region</span>
            <select value={region} onChange={(e) => setRegion(e.target.value)}>
              <option value="all">All regions</option>
              {BY_REGION.map((r) => (
                <option key={r.region} value={r.region}>
                  {r.region}
                </option>
              ))}
            </select>
          </label>
        }
      />

      <div className="grid-2">
        <Card title="Incidents by region (sample)">
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="region" />
                <YAxis yAxisId="left" allowDecimals={false} />
                <YAxis yAxisId="right" orientation="right" allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="incidents" name="Incidents" fill="#0d9488" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="responseMin" name="Avg response (min)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card title="Report exports">
          <p className="muted">
            Connect endpoints such as <code className="inline-code">GET /reports/incidents</code> with query params for
            date range, severity, and region. Export buttons can call the same queries server-side (CSV/PDF).
          </p>
          <div className="stack tight">
            <button type="button" className="btn btn-ghost" disabled title="Wire to your API">
              Download CSV (stub)
            </button>
            <button type="button" className="btn btn-ghost" disabled title="Wire to your API">
              Schedule digest email (stub)
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}
