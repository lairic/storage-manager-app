/* QuikStor Manager App — status -> color/label map (mirrors STATUS_MAP). */

export type StatusKey =
  | 'vacant'
  | 'occupied'
  | 'reserved'
  | 'delinquent'
  | 'overlocked'
  | 'maintenance'
  | 'unrentable'
  | 'pendingIn'
  | 'pendingOut'
  | 'active'
  | 'new'
  | 'contacted'
  | 'overdue'
  | 'stage1'
  | 'stage2'
  | 'lien'
  | 'offline'
  | 'online';

export const STATUS_MAP: Record<StatusKey, { bg: string; text: string; label: string }> = {
  vacant: { bg: '#F3F4F6', text: '#6B7280', label: 'Vacant' },
  occupied: { bg: '#DCFCE7', text: '#15803D', label: 'Occupied' },
  reserved: { bg: '#FEF9C3', text: '#854D0E', label: 'Reserved' },
  delinquent: { bg: '#FFEDD5', text: '#9A3412', label: 'Delinquent' },
  overlocked: { bg: '#FEE2E2', text: '#DC2626', label: 'Overlocked' },
  maintenance: { bg: '#EDE9FE', text: '#7C3AED', label: 'Maintenance' },
  unrentable: { bg: '#E5E7EB', text: '#374151', label: 'Unrentable' },
  pendingIn: { bg: '#DBEAFE', text: '#1D4ED8', label: 'Pending Move-In' },
  pendingOut: { bg: '#CCFBF1', text: '#0F766E', label: 'Pending Move-Out' },
  active: { bg: '#DCFCE7', text: '#15803D', label: 'Active' },
  new: { bg: '#DBEAFE', text: '#1D4ED8', label: 'New' },
  contacted: { bg: '#DCFCE7', text: '#15803D', label: 'Contacted' },
  overdue: { bg: '#FFEDD5', text: '#9A3412', label: 'Follow-up Overdue' },
  stage1: { bg: '#FEF9C3', text: '#854D0E', label: 'Stage 1' },
  stage2: { bg: '#FFEDD5', text: '#9A3412', label: 'Stage 2' },
  lien: { bg: '#FEE2E2', text: '#DC2626', label: 'Lien' },
  offline: { bg: '#FEE2E2', text: '#DC2626', label: 'Offline' },
  online: { bg: '#DCFCE7', text: '#15803D', label: 'Online' },
};
