import { useState } from 'react'
import { env } from '../config/env.js'
import { api } from '../services/api.js'
import { mockEmergencies } from '../data/mockData.js'
import { Card, PageHeader, DataTable, Badge } from '../components/ui.jsx'

const DISASTER_TYPES = ['Flood', 'Earthquake', 'Fire', 'Storm', 'Other']
const SEVERITY = ['Low', 'Medium', 'High', 'Critical']

export function EmergenciesPage() {
  const [rows, setRows] = useState(mockEmergencies)
  const [filter, setFilter] = useState('')
  const [form, setForm] = useState({
    location: '',
    type: 'Flood',
    severity: 'Medium',
  })
  const [msg, setMsg] = useState('')

  const filtered = rows.filter(
    (r) =>
      !filter ||
      r.id.toLowerCase().includes(filter.toLowerCase()) ||
      r.location.toLowerCase().includes(filter.toLowerCase()),
  )

  async function onSubmit(e) {
    e.preventDefault()
    setMsg('')
    const reportedAt = new Date().toISOString()
    const payload = { ...form, reportedAt }

    if (env.useMockData) {
      const id = `ER-${1000 + rows.length + 1}`
      setRows([{ id, ...payload, status: 'Open' }, ...rows])
      setForm({ location: '', type: 'Flood', severity: 'Medium' })
      setMsg('Report queued locally — replace with POST /emergencies.')
      return
    }

    try {
      const created = await api.emergencies.create(payload)
      setRows([created, ...rows])
      setForm({ location: '', type: 'Flood', severity: 'Medium' })
      setMsg('Report submitted.')
    } catch (err) {
      setMsg(err.message || 'Failed to submit')
    }
  }

  return (
    <div>
      <PageHeader
        title="Emergency reporting"
        subtitle="High-frequency intake — backend should index location, type, and timestamps."
      />

      <div className="grid-2">
        <Card title="New report">
          <form onSubmit={onSubmit} className="stack">
            <label className="field">
              <span>Location of incident</span>
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="District, landmark, coordinates"
                required
              />
            </label>
            <div className="field-row">
              <label className="field">
                <span>Disaster type</span>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  {DISASTER_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Severity</span>
                <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>
                  {SEVERITY.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="field-hint">Time of report is captured automatically (server should use DB clock).</p>
            <button type="submit" className="btn btn-primary">
              Submit report
            </button>
            {msg && <p className="form-success">{msg}</p>}
          </form>
        </Card>

        <Card title="Filters">
          <label className="field">
            <span>Search id or location</span>
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="e.g. Harbor" />
          </label>
          <p className="field-hint">
            Prioritization rules (severity × proximity) belong in the service layer and SQL.
          </p>
        </Card>
      </div>

      <Card title="Active queue">
        <DataTable
          empty="No emergency reports."
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'location', label: 'Location' },
            { key: 'type', label: 'Type' },
            { key: 'severity', label: 'Severity', render: (v) => <Badge variant={v === 'Critical' ? 'danger' : 'default'}>{v}</Badge> },
            { key: 'status', label: 'Status' },
            {
              key: 'reportedAt',
              label: 'Reported',
              render: (v) => new Date(v).toLocaleString(),
            },
          ]}
          rows={filtered}
        />
      </Card>
    </div>
  )
}
