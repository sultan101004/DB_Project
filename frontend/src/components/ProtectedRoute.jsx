import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth-context.js'
import { canAccessRoute } from '../constants/roles.js'

export function ProtectedRoute({ children }) {
  const { user, ready } = useAuth()
  const location = useLocation()

  if (!ready) {
    return (
      <div className="app-loading">
        <span className="spinner" aria-hidden />
        Loading…
      </div>
    )
  }

  if (!user?.token) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (!canAccessRoute(location.pathname, user.roleId)) {
    return <Navigate to="/" replace />
  }

  return children
}
