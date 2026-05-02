/** Demo dataset for UI and viva when `VITE_USE_MOCK_DATA` or no API URL is set. */

export const mockIncidentsBySeverity = [
  { name: 'Low', value: 42 },
  { name: 'Medium', value: 128 },
  { name: 'High', value: 56 },
  { name: 'Critical', value: 19 },
]

export const mockIncidentsOverTime = [
  { t: '00:00', count: 12 },
  { t: '04:00', count: 8 },
  { t: '08:00', count: 45 },
  { t: '12:00', count: 62 },
  { t: '16:00', count: 38 },
  { t: '20:00', count: 22 },
]

export const mockEmergencies = [
  { id: 'ER-1001', location: 'North District, Block 4', type: 'Flood', severity: 'High', status: 'Dispatching', reportedAt: '2026-05-02T08:12:00Z' },
  { id: 'ER-1002', location: 'Harbor Zone', type: 'Fire', severity: 'Critical', status: 'In progress', reportedAt: '2026-05-02T08:45:00Z' },
  { id: 'ER-1003', location: 'Uptown Shelter', type: 'Earthquake', severity: 'Medium', status: 'Open', reportedAt: '2026-05-02T09:01:00Z' },
]

export const mockTeams = [
  { id: 'T-01', type: 'Medical', location: 'Central Depot', status: 'Busy', lastUpdate: '2026-05-02T09:10:00Z' },
  { id: 'T-02', type: 'Fire', location: 'Harbor Zone', status: 'Assigned', lastUpdate: '2026-05-02T08:50:00Z' },
  { id: 'T-03', type: 'Rescue', location: 'North District', status: 'Available', lastUpdate: '2026-05-02T07:30:00Z' },
]

export const mockWarehouses = [
  { id: 'WH-1', name: 'Central', region: 'Metro' },
  { id: 'WH-2', name: 'Northern Hub', region: 'North' },
]

export const mockInventory = [
  { sku: 'FD-100', name: 'Food packs', warehouse: 'Central', qty: 1200, threshold: 200 },
  { sku: 'WT-20', name: 'Water (L)', warehouse: 'Central', qty: 8500, threshold: 1000 },
  { sku: 'MD-55', name: 'Emergency kits', warehouse: 'Northern Hub', qty: 45, threshold: 80 },
]

export const mockHospitals = [
  { id: 'H-A', name: 'City General', bedsFree: 32, admitted: 214, critical: 18, load: 'High' },
  { id: 'H-B', name: 'Riverside Medical', bedsFree: 8, admitted: 156, critical: 9, load: 'Critical' },
]

export const mockTransactions = [
  { id: 'TX-9001', category: 'Donation', amount: 50000, party: 'Aid Foundation', at: '2026-05-01T12:00:00Z' },
  { id: 'TX-9002', category: 'Expense', amount: 12000, party: 'Relief convoy fuel', at: '2026-05-02T06:00:00Z' },
  { id: 'TX-9003', category: 'Procurement', amount: 28000, party: 'Bulk water', at: '2026-05-02T08:00:00Z' },
]

export const mockApprovals = [
  { id: 'APR-1', type: 'Resource distribution', requester: 'Field Officer A', state: 'Pending', detail: '500 water units → Harbor Zone' },
  { id: 'APR-2', type: 'Rescue deployment', requester: 'Operator', state: 'Pending', detail: 'Team T-03 → North District' },
  { id: 'APR-3', type: 'Financial', requester: 'Finance', state: 'Approved', detail: 'Emergency procurement cap raise' },
]

export const mockAudit = [
  { id: 1, actor: 'operator@mis.gov', action: 'UPDATE', entity: 'Emergency ER-1002', at: '2026-05-02T08:46:00Z' },
  { id: 2, actor: 'warehouse@mis.gov', action: 'INSERT', entity: 'Dispatch D-501', at: '2026-05-02T08:30:00Z' },
  { id: 3, actor: 'admin@mis.gov', action: 'APPROVE', entity: 'Approval APR-3', at: '2026-05-02T08:15:00Z' },
]

export const mockUserForRole = (roleId) => ({
  id: 'demo-user',
  name: 'Demo User',
  email: 'user@example.com',
  roleId,
  token: 'mock-jwt',
})
