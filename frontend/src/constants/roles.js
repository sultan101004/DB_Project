/** Role ids used in routes, API payloads, and RBAC checks (mirror backend enums). */
export const ROLE_IDS = {
  ADMIN: 'admin',
  OPERATOR: 'operator',
  FIELD: 'field',
  WAREHOUSE: 'warehouse',
  FINANCE: 'finance',
}

export const ROLE_LABELS = {
  [ROLE_IDS.ADMIN]: 'Administrator',
  [ROLE_IDS.OPERATOR]: 'Emergency Operator',
  [ROLE_IDS.FIELD]: 'Field Officer',
  [ROLE_IDS.WAREHOUSE]: 'Warehouse Manager',
  [ROLE_IDS.FINANCE]: 'Finance Officer',
}

/** Navigation + feature access: which roles can see each area. */
export const ROUTE_ACCESS = {
  '/': [ROLE_IDS.ADMIN, ROLE_IDS.OPERATOR, ROLE_IDS.FIELD, ROLE_IDS.WAREHOUSE, ROLE_IDS.FINANCE],
  '/emergencies': [ROLE_IDS.ADMIN, ROLE_IDS.OPERATOR, ROLE_IDS.FIELD, ROLE_IDS.WAREHOUSE],
  '/teams': [ROLE_IDS.ADMIN, ROLE_IDS.OPERATOR, ROLE_IDS.FIELD],
  '/resources': [ROLE_IDS.ADMIN, ROLE_IDS.OPERATOR, ROLE_IDS.FIELD, ROLE_IDS.WAREHOUSE, ROLE_IDS.FINANCE],
  '/hospitals': [ROLE_IDS.ADMIN, ROLE_IDS.OPERATOR, ROLE_IDS.FIELD],
  '/finance': [ROLE_IDS.ADMIN, ROLE_IDS.FINANCE],
  '/approvals': [ROLE_IDS.ADMIN, ROLE_IDS.OPERATOR, ROLE_IDS.FIELD, ROLE_IDS.WAREHOUSE, ROLE_IDS.FINANCE],
  '/reports': [ROLE_IDS.ADMIN, ROLE_IDS.OPERATOR, ROLE_IDS.FIELD, ROLE_IDS.WAREHOUSE, ROLE_IDS.FINANCE],
  '/audit': [ROLE_IDS.ADMIN, ROLE_IDS.FINANCE],
}

export function canAccessRoute(pathname, roleId) {
  const allowed = ROUTE_ACCESS[pathname]
  if (!allowed) return true
  return allowed.includes(roleId)
}
