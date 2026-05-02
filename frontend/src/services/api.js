import { env } from '../config/env.js'

/**
 * HTTP client for your backend. Replace or extend methods as your API grows.
 * Expects JSON responses; sends JSON body when body is an object.
 */
function getStoredToken() {
  try {
    const raw = sessionStorage.getItem('sdr_auth')
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed?.token ?? null
  } catch {
    return null
  }
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, headers = {}, signal, skipAuth = false } = options
  const url = `${env.apiBaseUrl}${path.startsWith('/') ? path : `/${path}`}`

  const finalHeaders = { ...headers }
  if (body !== undefined && body !== null && typeof body === 'object' && !(body instanceof FormData)) {
    finalHeaders['Content-Type'] = 'application/json'
  }

  if (!skipAuth) {
    const token = getStoredToken()
    if (token) finalHeaders.Authorization = `Bearer ${token}`
  }

  const res = await fetch(url, {
    method,
    headers: finalHeaders,
    body:
      body !== undefined && body !== null && typeof body === 'object' && !(body instanceof FormData)
        ? JSON.stringify(body)
        : body,
    signal,
  })

  const text = await res.text()
  let data
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = text
  }

  if (!res.ok) {
    const err = new Error((data && data.message) || res.statusText || 'Request failed')
    err.status = res.status
    err.data = data
    throw err
  }

  return data
}

/** Resource-oriented helpers — align paths with your server. */
export const api = {
  health: () => apiRequest('/health', { skipAuth: true }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload, skipAuth: true }),
  me: () => apiRequest('/auth/me'),
  emergencies: { list: (q) => apiRequest(`/emergencies${q || ''}`), create: (b) => apiRequest('/emergencies', { method: 'POST', body: b }) },
  teams: { list: (q) => apiRequest(`/rescue-teams${q || ''}`) },
  resources: { list: (q) => apiRequest(`/resources${q || ''}`) },
  hospitals: { list: (q) => apiRequest(`/hospitals${q || ''}`) },
  finance: { summary: () => apiRequest('/finance/summary'), transactions: (q) => apiRequest(`/finance/transactions${q || ''}`) },
  approvals: { list: (q) => apiRequest(`/approvals${q || ''}`), decide: (id, b) => apiRequest(`/approvals/${id}`, { method: 'PATCH', body: b }) },
  audit: { list: (q) => apiRequest(`/audit-logs${q || ''}`) },
  reports: { dashboard: (q) => apiRequest(`/reports/dashboard${q || ''}`) },
}
