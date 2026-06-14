/* React Query hooks over the data source. */
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../auth/AuthContext';
import { fetchDashboard, fetchFacilities } from './source';
import type { Facility } from './types';

export function useFacilities() {
  const { session } = useAuth();
  return useQuery({
    queryKey: ['facilities'],
    queryFn: () => fetchFacilities(session!.token),
    enabled: !!session,
  });
}

export function useDashboard(facility: Facility | undefined) {
  const { session } = useAuth();
  return useQuery({
    queryKey: ['dashboard', facility?.id],
    queryFn: () => fetchDashboard(session!.token, facility!),
    enabled: !!session && !!facility,
  });
}
