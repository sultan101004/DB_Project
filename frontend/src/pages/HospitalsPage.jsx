import { env } from '../config/env.js'
import { api } from '../services/api.js'
import { useAsyncData } from '../hooks/useAsyncData.js'
import { mockHospitals } from '../data/mockData.js'
import { Card, PageHeader, DataTable, Badge } from '../components/ui.jsx'

function loadVariant(load) {
  if (load === 'Critical') return 'danger'
  if (load === 'High') return 'warn'
  return 'default'
}

export function HospitalsPage() {
  const { data: rows, loading, error } = useAsyncData(
    'hospitals',
    async () => {
      if (env.useMockData) return mockHospitals
      return api.hospitals.list()
    },
    [env.useMockData],
  )

  return (
    <div>
      <PageHeader
        title="Hospital coordination"
        subtitle="Real-time bed capacity; assignment and escalation rules live in the database and services."
      />
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="form-error">{String(error.message || error)}</p>}
      <Card title="Hospitals">
        <DataTable
          empty="No hospital records."
          columns={[
            { key: 'name', label: 'Hospital' },
            { key: 'bedsFree', label: 'Beds free' },
            { key: 'admitted', label: 'Admitted' },
            { key: 'critical', label: 'Critical cases' },
            {
              key: 'load',
              label: 'Load',
              render: (v) => <Badge variant={loadVariant(v)}>{v}</Badge>,
            },
          ]}
          rows={rows || []}
        />
      </Card>
    </div>
  )
}
