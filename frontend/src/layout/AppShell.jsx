import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth-context.js'
import { ROUTE_ACCESS } from '../constants/roles.js'

const NAV_ORDER = [
  { to: '/', label: 'Dashboard' },
  { to: '/emergencies', label: 'Emergencies' },
  { to: '/teams', label: 'Rescue teams' },
  { to: '/resources', label: 'Resources' },
  { to: '/hospitals', label: 'Hospitals' },
  { to: '/finance', label: 'Finance' },
  { to: '/approvals', label: 'Approvals' },
  { to: '/reports', label: 'MIS reports' },
  { to: '/audit', label: 'Audit log' },
]

export function AppShell() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const links = NAV_ORDER.filter((item) => {
    const allowed = ROUTE_ACCESS[item.to]
    if (!allowed) return true
    return allowed.includes(user.roleId)
  })

  return (
    <div className="app-shell">
      <aside className="app-sidebar" aria-label="Main">
        <div className="app-brand">
          <span className="app-brand-mark" aria-hidden />
          <div>
            <strong>SDR-MIS</strong>
            <small>Disaster response</small>
          </div>
        </div>
        <nav className="app-nav">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className="app-nav-link">
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="app-sidebar-footer">
          <p className="app-user">
            {user.name}
            <span>{user.roleLabel}</span>
          </p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              logout()
              navigate('/login', { replace: true })
            }}
          >
            Sign out
          </button>
        </div>
      </aside>
      <div className="app-main">
        <header className="app-topbar">
          <h1 className="app-page-title">Smart Disaster Response</h1>
          <span className="app-badge-live" title="Connect WebSocket or polling to your API for live updates">
            Near real-time (demo)
          </span>
        </header>
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
