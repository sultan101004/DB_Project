import { useCallback, useMemo, useState } from 'react'
import { env } from '../config/env.js'
import { ROLE_LABELS } from '../constants/roles.js'
import { api } from '../services/api.js'
import { mockUserForRole } from '../data/mockData.js'
import { AuthContext } from './auth-context.js'

const STORAGE_KEY = 'sdr_auth'

function readSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function initialUser() {
  const s = readSession()
  return s?.token && s?.roleId ? s : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(initialUser)
  const ready = true

  const login = useCallback(async ({ email, password, roleId }) => {
    if (env.useMockData) {
      const u = { ...mockUserForRole(roleId), email, roleLabel: ROLE_LABELS[roleId] }
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(u))
      setUser(u)
      return u
    }

    const data = await api.login({ email, password })
    const rid = data.user?.roleId ?? data.roleId
    const u = {
      id: data.user?.id ?? data.id,
      name: data.user?.name ?? data.name ?? email,
      email: data.user?.email ?? email,
      roleId: rid,
      roleLabel: data.user?.roleLabel ?? ROLE_LABELS[rid] ?? String(rid ?? ''),
      token: data.token ?? data.accessToken,
    }
    if (!u.token) throw new Error('Invalid login response: missing token')
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(u))
    setUser(u)
    return u
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      ready,
      login,
      logout,
      isAuthenticated: Boolean(user?.token),
    }),
    [user, ready, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
