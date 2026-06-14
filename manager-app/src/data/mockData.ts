/* QuikStor Manager App — mock data (ported verbatim from app-data.jsx).
 * Replace with real QuikStor API calls during integration (handoff step 12). */
import type {
  AccessEvent,
  ActivityItem,
  Controller,
  Facility,
  Lead,
  OnlineRental,
  Reservation,
  Tenant,
} from './types';

export const facilities: Facility[] = [
  { id: 'all', name: 'All Facilities', occupancy: 89, status: 'active', alert: null },
  { id: 'home-ave', name: 'Home Avenue Storage', occupancy: 91, status: 'alert', alert: 'Gate controller offline', units: 250, occupied: 228, revenue_today: 4280, revenue_mtd: 18400, delinq_balance: 12000, failed_autopay: 3 },
  { id: 'valley', name: 'Valley Center Units', occupancy: 78, status: 'alert', alert: 'Gate controller offline', units: 180, occupied: 140, revenue_today: 2100, revenue_mtd: 14200, delinq_balance: 18000, failed_autopay: 5 },
  { id: 'westside', name: 'Westside Storage', occupancy: 88, status: 'active', alert: null, units: 120, occupied: 106, revenue_today: 1900, revenue_mtd: 9200, delinq_balance: 8000, failed_autopay: 0 },
];

export const tenants: Tenant[] = [
  {
    id: 't1', name: 'Sarah Mitchell', initials: 'SM',
    phone: '(555) 123-4567', email: 'sarah@example.com',
    status: 'active', totalBalance: 0,
    unit: 'B-102', size: '10×10 Climate', balance: 0,
    accessStatus: 'active', daysPastDue: null, stage: null, facility: 'home-ave',
    units: [
      { id: 'u1a', number: 'B-102', size: '10×10 Climate Controlled', rate: 89, balance: 0, status: 'active', autopay: true, autpayCard: 'Visa ••••4521', accessStatus: 'active', gateCode: '4521', lastEntry: '2h ago', movedIn: 'Jan 12, 2026', paidThrough: 'Jul 1, 2026', facility: 'Home Avenue Storage' },
    ],
    documents: [
      { name: 'Lease Agreement', date: 'Jan 12, 2026', type: 'lease' },
      { name: "Driver's License", date: 'Jan 12, 2026', type: 'id' },
      { name: 'Insurance Certificate', date: 'Feb 1, 2026', type: 'insurance' },
    ],
    notes: [
      { text: 'Called re: upcoming rate increase. Tenant asked about price match.', date: 'Jun 10, 2026', user: 'R. Lee' },
      { text: 'Lease renewed for 12 months at $89/mo.', date: 'Jan 12, 2026', user: 'System' },
    ],
  },
  {
    id: 't2', name: 'Michael Rivera', initials: 'MR',
    phone: '(555) 987-6543', email: 'michael@email.com',
    status: 'delinquent', totalBalance: 330,
    unit: 'A-201', size: '10×20', balance: 240,
    accessStatus: 'locked', daysPastDue: 45, stage: 'stage2', facility: 'home-ave',
    units: [
      { id: 'u2a', number: 'A-201', size: '10×20', rate: 145, balance: 240, status: 'delinquent', autopay: false, autpayCard: null, accessStatus: 'locked', gateCode: '7832', lastEntry: '45d ago', movedIn: 'Mar 5, 2025', paidThrough: 'Apr 1, 2026', daysPastDue: 45, stage: 'stage2', facility: 'Home Avenue Storage' },
      { id: 'u2b', number: 'A-215', size: '5×5', rate: 65, balance: 90, status: 'delinquent', autopay: false, autpayCard: null, accessStatus: 'locked', gateCode: '7832', lastEntry: '45d ago', movedIn: 'Mar 5, 2025', paidThrough: 'Apr 1, 2026', daysPastDue: 30, stage: 'stage1', facility: 'Home Avenue Storage' },
    ],
    documents: [
      { name: 'Lease Agreement — A-201', date: 'Mar 5, 2025', type: 'lease' },
      { name: 'Lease Agreement — A-215', date: 'Mar 5, 2025', type: 'lease' },
      { name: "Driver's License", date: 'Mar 5, 2025', type: 'id' },
    ],
    notes: [
      { text: "Tenant says he'll pay by end of week. Has not followed through — escalating to Stage 2.", date: 'Jun 1, 2026', user: 'R. Lee' },
      { text: 'Left voicemail. No response.', date: 'May 18, 2026', user: 'R. Lee' },
      { text: 'Late fee waiver denied — second occurrence.', date: 'Apr 10, 2026', user: 'Manager' },
    ],
  },
  {
    id: 't3', name: 'Jennifer Liu', initials: 'JL',
    phone: '(555) 234-5678', email: 'jennifer@email.com',
    status: 'active', totalBalance: 0,
    unit: 'C-105', size: '5×10', balance: 0,
    accessStatus: 'active', daysPastDue: null, stage: null, facility: 'home-ave',
    units: [
      { id: 'u3a', number: 'C-105', size: '5×10', rate: 65, balance: 0, status: 'active', autopay: true, autpayCard: 'Mastercard ••••8831', accessStatus: 'active', gateCode: '3319', lastEntry: '3d ago', movedIn: 'Sep 20, 2025', paidThrough: 'Jul 1, 2026', facility: 'Home Avenue Storage' },
    ],
    documents: [{ name: 'Lease Agreement', date: 'Sep 20, 2025', type: 'lease' }],
    notes: [],
  },
  {
    id: 't4', name: 'Tom Stevens', initials: 'TS',
    phone: '(555) 456-7890', email: 'tom@email.com',
    status: 'delinquent', totalBalance: 89,
    unit: 'D-301', size: '10×10', balance: 89,
    accessStatus: 'active', daysPastDue: 15, stage: 'stage1', facility: 'home-ave',
    units: [
      { id: 'u4a', number: 'D-301', size: '10×10', rate: 89, balance: 89, status: 'delinquent', autopay: true, autpayCard: 'Visa ••••5521', accessStatus: 'active', gateCode: '5521', lastEntry: '16d ago', movedIn: 'Jun 1, 2025', paidThrough: 'May 1, 2026', daysPastDue: 15, stage: 'stage1', facility: 'Home Avenue Storage' },
    ],
    documents: [
      { name: 'Lease Agreement', date: 'Jun 1, 2025', type: 'lease' },
      { name: "Driver's License", date: 'Jun 1, 2025', type: 'id' },
    ],
    notes: [
      { text: 'Autopay failed — card declined. Sent email to update card.', date: 'Jun 5, 2026', user: 'System' },
    ],
  },
  {
    id: 't5', name: 'Karen Patel', initials: 'KP',
    phone: '(555) 567-8901', email: 'karen@email.com',
    status: 'overlocked', totalBalance: 450,
    unit: 'B-205', size: '10×30', balance: 450,
    accessStatus: 'locked', daysPastDue: 75, stage: 'lien', facility: 'valley',
    units: [
      { id: 'u5a', number: 'B-205', size: '10×30', rate: 185, balance: 450, status: 'overlocked', autopay: false, autpayCard: null, accessStatus: 'locked', gateCode: '2291', lastEntry: '62d ago', movedIn: 'Jan 15, 2025', paidThrough: 'Mar 1, 2026', daysPastDue: 75, stage: 'lien', facility: 'Valley Center Units' },
    ],
    documents: [
      { name: 'Lease Agreement', date: 'Jan 15, 2025', type: 'lease' },
      { name: 'Lien Notice', date: 'Jun 1, 2026', type: 'lien' },
    ],
    notes: [
      { text: 'Lien notice mailed. No response after 30 days.', date: 'Jun 1, 2026', user: 'Manager' },
      { text: 'Overlocked as of 62 days past due.', date: 'Apr 15, 2026', user: 'System' },
    ],
  },
  {
    id: 't6', name: 'David Williams', initials: 'DW',
    phone: '(555) 678-9012', email: 'david@email.com',
    status: 'pendingOut', totalBalance: 0,
    unit: 'A-104', size: '10×10', balance: 0,
    accessStatus: 'active', daysPastDue: null, stage: null, facility: 'home-ave',
    units: [
      { id: 'u6a', number: 'A-104', size: '10×10', rate: 89, balance: 0, status: 'pendingOut', autopay: true, autpayCard: 'Amex ••••3312', accessStatus: 'active', gateCode: '6612', lastEntry: '1d ago', movedIn: 'Aug 3, 2025', paidThrough: 'Jun 30, 2026', facility: 'Home Avenue Storage' },
    ],
    documents: [
      { name: 'Lease Agreement', date: 'Aug 3, 2025', type: 'lease' },
      { name: 'Move-Out Notice', date: 'Jun 10, 2026', type: 'other' },
    ],
    notes: [
      { text: 'Tenant gave 30-day notice. Move-out scheduled Jun 30.', date: 'Jun 10, 2026', user: 'R. Lee' },
    ],
  },
];

export const leads: Lead[] = [
  { id: 'l1', name: 'Michael R.', phone: '•••-4521', size: '10×10', date: 'Jun 10', source: 'Phone', status: 'overdue' },
  { id: 'l2', name: 'Jennifer L.', phone: '•••-7832', size: '10×20', date: 'Jun 12', source: 'Website', status: 'new' },
  { id: 'l3', name: 'David W.', phone: '•••-9213', size: '5×5', date: 'Jun 13', source: 'Google Ad', status: 'contacted' },
  { id: 'l4', name: 'Patricia M.', phone: '•••-4401', size: '10×30', date: 'Jun 14', source: 'Website', status: 'new' },
];

export const reservations: Reservation[] = [
  { id: 'r1', name: 'Michael Rivera', phone: '(555) 987-6543', email: 'michael@email.com', size: '10×20', created: 'Jun 14', moveIn: 'Jun 21, 2026', expires: 'Jun 17', rate: 139, source: 'Google Ad', status: 'new', urgent: true },
  { id: 'r2', name: 'Lisa Chen', phone: '(555) 345-6789', email: 'lisa@email.com', size: '10×10', created: 'Jun 13', moveIn: 'Jun 20, 2026', expires: 'Jun 19', rate: 89, source: 'Website', status: 'contacted', urgent: false },
];

export const onlineRentals: OnlineRental[] = [
  { id: 'or1', name: 'Sarah Mitchell', unit: 'B-102', size: '10×10 Climate Controlled', facility: 'Home Avenue Storage', date: 'Jun 14, 2026', source: 'Website', promo: 'SUMMER10 (−10%)', payment: 'paid', lease: 'signed', access: 'active' },
];

export const accessEvents: AccessEvent[] = [
  { time: '2:32 PM', type: 'entry', entity: 'B-102', person: 'Sarah M.', note: '' },
  { time: '2:29 PM', type: 'denied', entity: 'A-201', person: 'Michael R.', note: 'Overlocked — access denied' },
  { time: '2:15 PM', type: 'manual', entity: null, person: 'R. Lee', note: 'Manual open — Emergency' },
  { time: '1:58 PM', type: 'entry', entity: 'C-105', person: 'Jennifer L.', note: '' },
  { time: '1:44 PM', type: 'entry', entity: 'D-301', person: 'Tom S.', note: '' },
  { time: '12:30 PM', type: 'offline', entity: 'Main Entrance', person: null, note: 'Controller went offline' },
  { time: '12:18 PM', type: 'online', entity: 'Main Entrance', person: null, note: 'Controller restored' },
];

export const controllers: Controller[] = [
  { id: 'c1', name: 'Main Entrance', status: 'offline', lastSeen: '2:47 PM today' },
  { id: 'c2', name: 'Exit Gate', status: 'online', lastSeen: 'just now' },
];

export const activityLog: ActivityItem[] = [
  { date: 'Jun 14', event: 'Payment received — $89', icon: 'pay' },
  { date: 'Jun 14', event: 'Gate entry — B-102', icon: 'key' },
  { date: 'Jun 10', event: 'Note added by R. Lee', icon: 'note' },
  { date: 'Jun 1', event: 'Autopay processed — $89', icon: 'pay' },
  { date: 'May 14', event: 'Payment received — $89', icon: 'pay' },
];

export const AppData = {
  facilities,
  tenants,
  leads,
  reservations,
  onlineRentals,
  accessEvents,
  controllers,
  activityLog,
};
