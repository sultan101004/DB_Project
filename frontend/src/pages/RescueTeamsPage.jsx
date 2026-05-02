import { env } from '../config/env.js'
import { api } from '../services/api.js'
import { useAsyncData } from '../hooks/useAsyncData.js'
import { mockTeams } from '../data/mockData.js'
import { Card, PageHeader, DataTable, Badge } from '../components/ui.jsx'

function statusVariant(s) {
  if (s === 'Available') return 'success'
  if (s === 'Busy' || s === 'Assigned') return 'warn'
  return 'default'
}

export function RescueTeamsPage() {
  const { data: rows, loading, error } = useAsyncData(
    'teams',
    async () => {
      if (env.useMockData) return mockTeams
      return api.teams.list()
    },
    [env.useMockData],
  )

  return (
    <div>
      <PageHeader
        title="Rescue team management"
        subtitle="Statuses: Available → Assigned → Busy → Completed. Assignments are transactional with inventory or incident updates on the server."
      />
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="form-error">{String(error.message || error)}</p>}
      <Card title="Teams">
        <DataTable
          empty="No teams."
          columns={[
            { key: 'id', label: 'Team' },
            { key: 'type', label: 'Type' },
            { key: 'location', label: 'Current location' },
            {
              key: 'status',
              label: 'Status',
              render: (v) => <Badge variant={statusVariant(v)}>{v}</Badge>,
            },
            {
              key: 'lastUpdate',
              label: 'Last update',
              render: (v) => new Date(v).toLocaleString(),
            },
          ]}
          rows={rows || []}
        />
      </Card>
    </div>
  )
}
