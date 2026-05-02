import { env } from '../config/env.js'
import { api } from '../services/api.js'
import { useAsyncData } from '../hooks/useAsyncData.js'
import { mockTransactions } from '../data/mockData.js'
import { Card, PageHeader, DataTable, StatCard, Badge } from '../components/ui.jsx'

function categoryVariant(c) {
  if (c === 'Donation') return 'success'
  if (c === 'Expense') return 'warn'
  return 'default'
}

export function FinancePage() {
  const { data: txs, loading, error } = useAsyncData(
    'finance-tx',
    async () => {
      if (env.useMockData) return mockTransactions
      return api.finance.transactions()
    },
    [env.useMockData],
  )

  const { data: summary } = useAsyncData(
    'finance-sum',
    async () => {
      if (env.useMockData) {
        const donations = mockTransactions.filter((t) => t.category === 'Donation').reduce((a, t) => a + t.amount, 0)
        const expenses = mockTransactions.filter((t) => t.category === 'Expense').reduce((a, t) => a + t.amount, 0)
        return { donations, expenses, net: donations - expenses }
      }
      return api.finance.summary()
    },
    [env.useMockData],
  )

  const sum = summary || { donations: 0, expenses: 0, net: 0 }

  return (
    <div>
      <PageHeader
        title="Financial management"
        subtitle="Donations, expenses, procurement — full audit trail and RBAC enforced server-side."
      />
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="form-error">{String(error.message || error)}</p>}

      <div className="stat-grid">
        <StatCard label="Donations (sample)" value={sum.donations?.toLocaleString?.() ?? String(sum.donations)} />
        <StatCard label="Expenses (sample)" value={sum.expenses?.toLocaleString?.() ?? String(sum.expenses)} />
        <StatCard label="Net (sample)" value={sum.net?.toLocaleString?.() ?? String(sum.net)} />
      </div>

      <Card title="Recent transactions">
        <DataTable
          empty="No transactions."
          columns={[
            { key: 'id', label: 'ID' },
            {
              key: 'category',
              label: 'Category',
              render: (v) => <Badge variant={categoryVariant(v)}>{v}</Badge>,
            },
            {
              key: 'amount',
              label: 'Amount',
              render: (v) => v.toLocaleString(),
            },
            { key: 'party', label: 'Description / party' },
            {
              key: 'at',
              label: 'When',
              render: (v) => new Date(v).toLocaleString(),
            },
          ]}
          rows={txs || []}
        />
      </Card>
    </div>
  )
}
