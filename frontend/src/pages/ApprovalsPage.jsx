import { useState } from 'react'
import { env } from '../config/env.js'
import { api } from '../services/api.js'
import { mockApprovals } from '../data/mockData.js'
import { Card, PageHeader, DataTable, Badge } from '../components/ui.jsx'

export function ApprovalsPage() {
  const [rows, setRows] = useState(mockApprovals)

  async function decide(id, decision) {
    if (env.useMockData) {
      setRows((prev) =>
        prev.map((r) => (r.id === id ? { ...r, state: decision === 'approve' ? 'Approved' : 'Rejected' } : r)),
      )
      return
    }
    await api.approvals.decide(id, { decision })
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, state: decision === 'approve' ? 'Approved' : 'Rejected' } : r)),
    )
  }

  const pending = rows.filter((r) => r.state === 'Pending')

  return (
    <div>
      <PageHeader
        title="Approval workflows"
        subtitle="Pending → authorized approve/reject → execution. Persist history in the database for compliance."
      />

      <div className="stat-grid">
        <Card title="Queue" className="card-flat">
          <p className="stat-inset">
            <strong>{pending.length}</strong> pending
          </p>
        </Card>
      </div>

      <Card title="Requests">
        <DataTable
          empty="No approval items."
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'type', label: 'Type' },
            { key: 'requester', label: 'Requester' },
            { key: 'detail', label: 'Detail' },
            {
              key: 'state',
              label: 'State',
              render: (v) => (
                <Badge variant={v === 'Pending' ? 'warn' : v === 'Approved' ? 'success' : 'danger'}>{v}</Badge>
              ),
            },
            {
              key: '__actions',
              label: 'Actions',
              render: (_, row) =>
                row.state === 'Pending' ? (
                  <span className="row-actions">
                    <button type="button" className="btn btn-sm btn-primary" onClick={() => decide(row.id, 'approve')}>
                      Approve
                    </button>
                    <button type="button" className="btn btn-sm btn-ghost" onClick={() => decide(row.id, 'reject')}>
                      Reject
                    </button>
                  </span>
                ) : (
                  <span className="muted">—</span>
                ),
            },
          ]}
          rows={rows}
        />
      </Card>
    </div>
  )
}
