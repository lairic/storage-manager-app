/* QuikStor Manager App — data shapes (derived from the handoff mock data). */
import type { StatusKey } from '../theme/statusMap';

export interface Facility {
  id: string;
  name: string;
  occupancy: number;
  status: 'active' | 'alert';
  alert: string | null;
  units?: number;
  occupied?: number;
  revenue_today?: number;
  revenue_mtd?: number;
  delinq_balance?: number;
  failed_autopay?: number;
  // Present in live mode — needed to address the QuikStor API per facility.
  companyCode?: string;
  facilityCode?: string;
}

/** Mobile-shaped aggregate for the Today Dashboard (Screen 02). */
export interface DashboardData {
  moveIns: number;
  moveOuts: number;
  onlineRentals: number;
  reservations: number;
  collectedToday: number;
  collectedTrend?: string;
  delinquentBalance: number;
  delinquentAccounts: number;
  failedAutopay: number;
  occupancyPct: number;
  occupied: number;
  totalUnits: number;
  availableToday: number;
  leadsNeedFollowup: number;
  overdueFollowups: number;
  gateOnline: boolean;
  lastGateOpen: string;
}

export interface TenantUnit {
  id: string;
  number: string;
  size: string;
  rate: number;
  balance: number;
  status: StatusKey;
  autopay: boolean;
  autpayCard: string | null;
  accessStatus: 'active' | 'locked';
  gateCode: string;
  lastEntry: string;
  movedIn: string;
  paidThrough: string;
  daysPastDue?: number;
  stage?: StatusKey;
  facility: string;
}

export interface TenantDoc {
  name: string;
  date: string;
  type: 'lease' | 'id' | 'insurance' | 'lien' | 'other';
}

export interface TenantNote {
  text: string;
  date: string;
  user: string;
}

export interface Tenant {
  id: string;
  name: string;
  initials: string;
  phone: string;
  email: string;
  status: StatusKey;
  totalBalance: number;
  unit: string;
  size: string;
  balance: number;
  accessStatus: 'active' | 'locked';
  daysPastDue: number | null;
  stage: StatusKey | null;
  facility: string;
  units: TenantUnit[];
  documents: TenantDoc[];
  notes: TenantNote[];
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  size: string;
  date: string;
  source: string;
  status: StatusKey;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  size: string;
  created: string;
  moveIn: string;
  expires: string;
  rate: number;
  source: string;
  status: StatusKey;
  urgent: boolean;
}

export interface OnlineRental {
  id: string;
  name: string;
  unit: string;
  size: string;
  facility: string;
  date: string;
  source: string;
  promo: string;
  payment: 'paid' | 'pending';
  lease: 'signed' | 'pending';
  access: 'active' | 'pending';
}

export interface AccessEvent {
  time: string;
  type: 'entry' | 'denied' | 'manual' | 'offline' | 'online';
  entity: string | null;
  person: string | null;
  note: string;
}

export interface Controller {
  id: string;
  name: string;
  status: 'online' | 'offline';
  lastSeen: string;
}

export interface ActivityItem {
  date: string;
  event: string;
  icon: string;
}
