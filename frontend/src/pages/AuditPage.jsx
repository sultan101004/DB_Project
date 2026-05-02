import { env } from '../config/env.js'
import { api } from '../services/api.js'
import { useAsyncData } from '../hooks/useAsyncData.js'
import { mockAudit } from '../data/mockData.js'
import { Card, PageHeader, DataTable, Badge } from '../components/ui.jsx'

export function AuditPage() {
  const { data: rows, loading, error } = useAsyncData(
    'audit',
    async () => {
      if (env.useMockData) return mockAudit
      return api.audit.list()
    },
    [env.useMockData],
  )

  return (
    <div>
      <PageHeader
        title="Audit & monitoring"
        subtitle="Timestamped user actions and data changes — mirrors audit tables maintained by triggers."
      />
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="form-error">{String(error.message || error)}</p>}
      <Card title="Recent entries">
        <DataTable
          empty="No audit entries."
          columns={[
            { key: 'id', label: '#' },
            { key: 'actor', label: 'Actor' },
            {
              key: 'action',
              label: 'Action',
              render: (v) => <Badge variant="default">{v}</Badge>,
            },
            { key: 'entity', label: 'Entity' },
            {
              key: 'at',
              label: 'When',
              render: (v) => new Date(v).toLocaleString(),
            },
          ]}
          rows={rows || []}
        />
      </Card>
    </div>
  )
}
