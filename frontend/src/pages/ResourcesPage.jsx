import { env } from '../config/env.js'
import { api } from '../services/api.js'
import { useAsyncData } from '../hooks/useAsyncData.js'
import { mockInventory, mockWarehouses } from '../data/mockData.js'
import { Card, PageHeader, DataTable, Badge } from '../components/ui.jsx'

export function ResourcesPage() {
  const { data: inventory, loading, error } = useAsyncData(
    'inventory',
    async () => {
      if (env.useMockData) return mockInventory
      return api.resources.list()
    },
    [env.useMockData],
  )

  const lowStock = (inventory || []).filter((i) => i.qty < i.threshold)

  return (
    <div>
      <PageHeader
        title="Resource & warehouse management"
        subtitle="Warehouse-wise stock; triggers should keep dispatched vs consumed in sync with ledger tables."
      />
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="form-error">{String(error.message || error)}</p>}

      <div className="stat-grid">
        <Card title="Warehouses" className="card-flat">
          <ul className="plain-list">
            {mockWarehouses.map((w) => (
              <li key={w.id}>
                <strong>{w.name}</strong> — {w.region}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Threshold alerts" className="card-flat">
          {lowStock.length === 0 ? (
            <p className="muted">No low-stock alerts.</p>
          ) : (
            <ul className="plain-list">
              {lowStock.map((i) => (
                <li key={i.sku}>
                  <Badge variant="danger">Low</Badge> {i.name} ({i.warehouse}): {i.qty} / min {i.threshold}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card title="Inventory">
        <DataTable
          empty="No inventory rows."
          columns={[
            { key: 'sku', label: 'SKU' },
            { key: 'name', label: 'Item' },
            { key: 'warehouse', label: 'Warehouse' },
            { key: 'qty', label: 'Qty' },
            {
              key: 'threshold',
              label: 'Status',
              render: (t, row) =>
                row.qty < t ? <Badge variant="danger">Below threshold</Badge> : <Badge variant="success">OK</Badge>,
            },
          ]}
          rows={inventory || []}
        />
      </Card>
    </div>
  )
}
