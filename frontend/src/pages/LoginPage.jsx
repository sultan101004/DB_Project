import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth-context.js'
import { ROLE_IDS, ROLE_LABELS } from '../constants/roles.js'
import { env } from '../config/env.js'

const ROLE_OPTIONS = [
  { id: ROLE_IDS.ADMIN, label: ROLE_LABELS[ROLE_IDS.ADMIN] },
  { id: ROLE_IDS.OPERATOR, label: ROLE_LABELS[ROLE_IDS.OPERATOR] },
  { id: ROLE_IDS.FIELD, label: ROLE_LABELS[ROLE_IDS.FIELD] },
  { id: ROLE_IDS.WAREHOUSE, label: ROLE_LABELS[ROLE_IDS.WAREHOUSE] },
  { id: ROLE_IDS.FINANCE, label: ROLE_LABELS[ROLE_IDS.FINANCE] },
]

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [email, setEmail] = useState('user@example.com')
  const [password, setPassword] = useState('')
  const [roleId, setRoleId] = useState(ROLE_IDS.OPERATOR)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login({ email, password, roleId })
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message || 'Sign in failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="app-brand app-brand-center">
          <span className="app-brand-mark" aria-hidden />
          <div>
            <strong>SDR-MIS</strong>
            <small>Smart Disaster Response</small>
          </div>
        </div>
        <h1 className="login-title">Sign in</h1>
        <p className="login-hint">
          {env.useMockData
            ? 'Mock mode: choose a role to preview RBAC. Wire VITE_API_BASE_URL and set VITE_USE_MOCK_DATA=false to use your API.'
            : 'Your credentials are sent to the configured API; map /auth/login in your backend.'}
        </p>
        <form onSubmit={onSubmit} className="login-form">
          <label className="field">
            <span>Work email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </label>
          <label className="field">
            <span>Role (required in mock mode)</span>
            <select value={roleId} onChange={(e) => setRoleId(e.target.value)}>
              {ROLE_OPTIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}
