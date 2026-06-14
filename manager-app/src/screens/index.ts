import { makePlaceholder } from './Placeholder';

export { LoginScreen } from './LoginScreen';
export { DashboardScreen } from './DashboardScreen';
export { TenantSearchScreen } from './TenantSearchScreen';
export { TenantDetailScreen } from './TenantDetailScreen';
export { DelinquencyScreen } from './DelinquencyScreen';
export { LeadsScreen } from './LeadsScreen';
export { LeadDetailScreen } from './LeadDetailScreen';
export { ReservationDetailScreen } from './ReservationDetailScreen';
export { RentalDetailScreen } from './RentalDetailScreen';
export { AccessScreen } from './AccessScreen';
export { MoreScreen } from './MoreScreen';
export { NotificationSettingsScreen } from './NotificationSettingsScreen';

/* Screens not yet built — More-menu destinations not covered by the Phase 1 handoff. */
export const PaymentsScreen = makePlaceholder('Payments', 'Payments — coming next.', { back: true });
export const FacilitiesScreen = makePlaceholder('Facilities', 'Facility management — coming next.', { back: true });
export const SettingsScreen = makePlaceholder('Settings', 'App settings — coming next.', { back: true });
