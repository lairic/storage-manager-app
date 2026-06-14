/* React Navigation param lists for the QuikStor Manager App. */
import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Home: undefined;
  Tenants: undefined;
  Leads: undefined;
  Delinquency: undefined;
  More: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<TabParamList>;
  TenantDetail: { tenantId: string };
  LeadDetail: { leadId: string };
  ReservationDetail: { reservationId: string };
  RentalDetail: { rentalId: string };
  Access: undefined;
  NotificationSettings: undefined;
  Payments: undefined;
  Facilities: undefined;
  Settings: undefined;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
