import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider.jsx'
import { useAuth } from './context/auth-context.js'
import { ProtectedRoute } from './components/ProtectedRoute.jsx'
import { AppShell } from './layout/AppShell.jsx'
import { LoginPage } from './pages/LoginPage.jsx'
import { DashboardPage } from './pages/DashboardPage.jsx'
import { EmergenciesPage } from './pages/EmergenciesPage.jsx'
import { RescueTeamsPage } from './pages/RescueTeamsPage.jsx'
import { ResourcesPage } from './pages/ResourcesPage.jsx'
import { HospitalsPage } from './pages/HospitalsPage.jsx'
import { FinancePage } from './pages/FinancePage.jsx'
import { ApprovalsPage } from './pages/ApprovalsPage.jsx'
import { ReportsPage } from './pages/ReportsPage.jsx'
import { AuditPage } from './pages/AuditPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'

function LoginGate() {
  const { user, ready } = useAuth()
  if (!ready) {
    return (
      <div className="app-loading">
        <span className="spinner" aria-hidden />
        Loading…
      </div>
    )
  }
  if (user?.token) {
    return <Navigate to="/" replace />
  }
  return <LoginPage />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginGate />} />
          <Route
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<DashboardPage />} />
            <Route path="/emergencies" element={<EmergenciesPage />} />
            <Route path="/teams" element={<RescueTeamsPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/hospitals" element={<HospitalsPage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/approvals" element={<ApprovalsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/audit" element={<AuditPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
