/* Data source for live screens.
 *
 * DEV_AUTH mode (no backend): resolves from the bundled mock data with a small
 * simulated latency so loading/error/refetch paths are exercised.
 * Live mode: calls the Next.js backend-for-frontend and maps its responses (the
 * shapes mirror the web app's `/api/rollup` and `/api/dashboard`) to the
 * mobile-shaped types the screens consume. */
import { apiFetch } from '../api/client';
import { DEV_AUTH } from '../config';
import {
  facilities as mockFacilities,
  leads as mockLeads,
  onlineRentals as mockRentals,
  reservations as mockReservations,
  tenants as mockTenants,
} from './mockData';
import type { DashboardData, Facility } from './types';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ── Shapes returned by the existing web BFF endpoints (subset we read) ──────────
interface JournalReport {
  creditTotal: number;
  debitTotal: number;
}
interface Paginated {
  totalCount: number;
}
interface Occupancy {
  occupied: number;
  vacant: number;
  total: number;
}
interface FacilityDashboardData {
  companyCode: string;
  facilityCode: string;
  facilityName: string;
  revenue: JournalReport;
  moveIns: Paginated;
  moveOuts: Paginated;
  reservations: Paginated;
  occupancy?: Occupancy;
}
interface RollupResponse {
  facilities: FacilityDashboardData[];
}

// ── Facilities ──────────────────────────────────────────────────────────────
export async function fetchFacilities(token: string): Promise<Facility[]> {
  if (DEV_AUTH) {
    await delay(400);
    return mockFacilities;
  }
  const rollup = await apiFetch<RollupResponse>('/api/rollup', { token });
  const live: Facility[] = rollup.facilities.map((f) => {
    const total = f.occupancy?.total ?? 0;
    const occupied = f.occupancy?.occupied ?? 0;
    return {
      id: f.facilityCode,
      name: f.facilityName,
      occupancy: total > 0 ? Math.round((occupied / total) * 100) : 0,
      status: 'active',
      alert: null,
      units: total,
      occupied,
      companyCode: f.companyCode,
      facilityCode: f.facilityCode,
    };
  });
  // "All Facilities" portfolio entry first (owners/regional managers).
  return [{ id: 'all', name: 'All Facilities', occupancy: 0, status: 'active', alert: null }, ...live];
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export async function fetchDashboard(token: string, facility: Facility): Promise<DashboardData> {
  if (DEV_AUTH) {
    await delay(500);
    return buildMockDashboard(facility);
  }
  const qs = `?companyCode=${facility.companyCode}&facilityCode=${facility.facilityCode}`;
  const d = await apiFetch<FacilityDashboardData>(`/api/dashboard${qs}`, { token });
  const total = d.occupancy?.total ?? 0;
  const occupied = d.occupancy?.occupied ?? 0;
  return {
    moveIns: d.moveIns?.totalCount ?? 0,
    moveOuts: d.moveOuts?.totalCount ?? 0,
    onlineRentals: 0, // not in the dashboard endpoint yet (Phase C)
    reservations: d.reservations?.totalCount ?? 0,
    collectedToday: d.revenue?.creditTotal ?? 0,
    delinquentBalance: 0, // Phase C — needs ledger/aging
    delinquentAccounts: 0,
    failedAutopay: 0,
    occupancyPct: total > 0 ? Math.round((occupied / total) * 100) : 0,
    occupied,
    totalUnits: total,
    availableToday: Math.max(0, total - occupied),
    leadsNeedFollowup: 0, // Phase D — needs a leads API
    overdueFollowups: 0,
    gateOnline: true, // Phase D — needs gate/access API
    lastGateOpen: '—',
  };
}

function buildMockDashboard(facility: Facility): DashboardData {
  const reals = mockFacilities.filter((f) => f.id !== 'all');
  const isAll = facility.id === 'all';
  const scope = isAll ? reals : [facility];

  const sum = (pick: (f: Facility) => number) => scope.reduce((s, f) => s + pick(f), 0);
  const totalUnits = sum((f) => f.units ?? 0);
  const occupied = sum((f) => f.occupied ?? 0);
  const delinqTenants = mockTenants.filter(
    (t) =>
      (t.status === 'delinquent' || t.status === 'overlocked') &&
      (isAll || t.facility === facility.id)
  );

  return {
    moveIns: isAll ? 6 : 3,
    moveOuts: isAll ? 2 : 1,
    onlineRentals: mockRentals.length,
    reservations: mockReservations.length,
    collectedToday: sum((f) => f.revenue_today ?? 0),
    collectedTrend: isAll ? undefined : '+12% vs yesterday',
    delinquentBalance: sum((f) => f.delinq_balance ?? 0),
    delinquentAccounts: delinqTenants.length,
    failedAutopay: sum((f) => f.failed_autopay ?? 0),
    occupancyPct: totalUnits > 0 ? Math.round((occupied / totalUnits) * 100) : facility.occupancy,
    occupied,
    totalUnits,
    availableToday: Math.max(0, totalUnits - occupied),
    leadsNeedFollowup: mockLeads.length,
    overdueFollowups: mockLeads.filter((l) => l.status === 'overdue').length,
    gateOnline: scope.every((f) => f.status !== 'alert'),
    lastGateOpen: '2h ago',
  };
}
