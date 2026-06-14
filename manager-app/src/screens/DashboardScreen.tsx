/* Screen 02 — Today Dashboard (Home). */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AlertBanner,
  AppHeader,
  Card,
  Icon,
  MetricCard,
  ProgressBar,
  SectionLabel,
  Skeleton,
} from '../components';
import { useDashboard, useFacilities } from '../data/hooks';
import type { Facility } from '../data/types';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';
import { FacilitySwitcher } from './FacilitySwitcher';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

type Nav = NativeStackNavigationProp<RootStackParamList>;

const money = (n: number) =>
  n >= 1000 ? `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `$${n.toLocaleString()}`;

export function DashboardScreen() {
  const navigation = useNavigation<Nav>();
  const [facilityId, setFacilityId] = useState('home-ave');
  const [showFacility, setShowFacility] = useState(false);
  const [alertDismissed, setAlertDismissed] = useState(false);

  const facilitiesQuery = useFacilities();
  const facilities = facilitiesQuery.data ?? [];

  // Default to the first non-portfolio facility once the list loads.
  const selected: Facility | undefined = useMemo(() => {
    if (facilities.length === 0) return undefined;
    return (
      facilities.find((f) => f.id === facilityId) ??
      facilities.find((f) => f.id !== 'all') ??
      facilities[0]
    );
  }, [facilities, facilityId]);

  const dash = useDashboard(selected);

  const now = new Date();
  const today = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`;

  const goTenants = () => navigation.navigate('Main', { screen: 'Tenants' });
  const goLeads = () => navigation.navigate('Main', { screen: 'Leads' });
  const goDelinquency = () => navigation.navigate('Main', { screen: 'Delinquency' });
  const goMore = () => navigation.navigate('Main', { screen: 'More' });
  const goAccess = () => navigation.navigate('Access');

  const facName = selected?.name ?? 'Loading…';
  const facAlert = !!selected?.alert;
  const d = dash.data;

  const refreshing = facilitiesQuery.isRefetching || dash.isRefetching;
  const onRefresh = () => {
    facilitiesQuery.refetch();
    dash.refetch();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="QuikStor" onSearch={goTenants} onBell={() => {}} badgeCount={3} />

      {/* Facility chip */}
      <View style={styles.chipWrap}>
        <Pressable
          style={styles.chip}
          onPress={() => setShowFacility(true)}
          disabled={facilities.length === 0}
        >
          <View style={[styles.chipDot, { backgroundColor: facAlert ? C.orange : C.green }]} />
          <Text style={styles.chipText}>{facName}</Text>
          <Icon name="chevD" size={14} color={C.mute} />
        </Pressable>
        <Text style={styles.date}>{today}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={C.cyan} />}
      >
        {/* Alert banner */}
        {facAlert && !alertDismissed && (
          <AlertBanner
            msg="Gate controller offline — 12 min ago"
            onPress={goAccess}
            onDismiss={() => setAlertDismissed(true)}
            type="warning"
          />
        )}

        {dash.isError ? (
          <DashboardError onRetry={() => dash.refetch()} />
        ) : dash.isLoading || !d ? (
          <DashboardSkeleton />
        ) : (
          <>
            {/* Today */}
            <SectionLabel>Today</SectionLabel>
            <View style={styles.grid}>
              <MetricCard value={String(d.moveIns)} label="Move-ins" onPress={goTenants} />
              <MetricCard value={String(d.moveOuts)} label="Move-outs" onPress={goTenants} />
            </View>
            <View style={styles.grid}>
              <MetricCard
                value={String(d.onlineRentals)}
                label="Online Rentals"
                onPress={goLeads}
                trend={d.onlineRentals > 0 ? 'new today' : undefined}
                trendDir={d.onlineRentals > 0 ? 'up' : undefined}
              />
              <MetricCard value={String(d.reservations)} label="Reservations" onPress={goLeads} />
            </View>

            {/* Financial */}
            <SectionLabel>Financial</SectionLabel>
            <View style={styles.single}>
              <MetricCard
                value={money(d.collectedToday)}
                label="Collected Today"
                trend={d.collectedTrend}
                trendDir={d.collectedTrend ? 'up' : undefined}
                onPress={goMore}
              />
            </View>
            <View style={styles.grid}>
              <MetricCard
                value={money(d.delinquentBalance)}
                label="Delinquent Balance"
                trend={`${d.delinquentAccounts} account${d.delinquentAccounts === 1 ? '' : 's'}`}
                trendDir="down"
                onPress={goDelinquency}
                dark
              />
              <MetricCard
                value={String(d.failedAutopay)}
                label="Failed Autopay"
                trend="this month"
                trendDir="down"
                onPress={goDelinquency}
              />
            </View>

            {/* Occupancy */}
            <SectionLabel>Occupancy</SectionLabel>
            <View style={styles.single}>
              <Card>
                <View style={styles.occHeader}>
                  <Text style={styles.occPct}>{d.occupancyPct}%</Text>
                  <Text style={styles.occFraction}>
                    {d.occupied} / {d.totalUnits} units
                  </Text>
                </View>
                <ProgressBar value={d.occupied} max={d.totalUnits || 1} />
                <Text style={styles.occSub}>
                  {d.availableToday} unit{d.availableToday === 1 ? '' : 's'} available to rent today
                </Text>
              </Card>
            </View>

            {/* Leads */}
            <SectionLabel action="View all" onAction={goLeads}>
              Leads
            </SectionLabel>
            <View style={styles.single}>
              <Card onPress={goLeads}>
                <View style={styles.rowBetween}>
                  <View>
                    <Text style={styles.cardTitle}>{d.leadsNeedFollowup} need follow-up</Text>
                    {d.overdueFollowups > 0 && (
                      <Text style={styles.overdue}>⚠ {d.overdueFollowups} overdue follow-up</Text>
                    )}
                  </View>
                  <Icon name="chevR" size={20} color={C.mute} />
                </View>
              </Card>
            </View>

            {/* Access */}
            <SectionLabel action="View" onAction={goAccess}>
              Access
            </SectionLabel>
            <View style={styles.single}>
              <Card onPress={goAccess}>
                <View style={styles.accessRow}>
                  <View
                    style={[styles.accessDot, { backgroundColor: d.gateOnline ? C.green : C.red }]}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>
                      Gate Status:{' '}
                      <Text style={{ color: d.gateOnline ? C.green : C.red }}>
                        {d.gateOnline ? 'ONLINE' : 'OFFLINE'}
                      </Text>
                    </Text>
                    <Text style={styles.accessSub}>
                      Last open: {d.lastGateOpen} · Last updated 2:47 PM
                    </Text>
                  </View>
                  <Icon name="chevR" size={20} color={C.mute} />
                </View>
              </Card>
            </View>
          </>
        )}
      </ScrollView>

      {showFacility && selected && (
        <FacilitySwitcher
          facilities={facilities}
          onClose={() => setShowFacility(false)}
          onSelect={(f) => setFacilityId(f.id)}
          currentId={selected.id}
        />
      )}
    </SafeAreaView>
  );
}

function DashboardSkeleton() {
  return (
    <View style={{ paddingTop: 8 }}>
      <SectionLabel>Today</SectionLabel>
      <View style={styles.grid}>
        <Skeleton height={72} radius={12} style={{ flex: 1 }} />
        <Skeleton height={72} radius={12} style={{ flex: 1 }} />
      </View>
      <View style={styles.grid}>
        <Skeleton height={72} radius={12} style={{ flex: 1 }} />
        <Skeleton height={72} radius={12} style={{ flex: 1 }} />
      </View>
      <SectionLabel>Financial</SectionLabel>
      <View style={styles.single}>
        <Skeleton height={72} radius={12} />
      </View>
      <View style={styles.grid}>
        <Skeleton height={72} radius={12} style={{ flex: 1 }} />
        <Skeleton height={72} radius={12} style={{ flex: 1 }} />
      </View>
      <SectionLabel>Occupancy</SectionLabel>
      <View style={styles.single}>
        <Skeleton height={86} radius={12} />
      </View>
    </View>
  );
}

function DashboardError({ onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.single}>
      <Card style={{ marginTop: 8 }}>
        <View style={styles.errorRow}>
          <Icon name="alert" size={20} color={C.red} />
          <Text style={styles.errorText}>Couldn't load dashboard data.</Text>
        </View>
        <Pressable style={styles.retryBtn} onPress={onRetry}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  chipWrap: {
    backgroundColor: C.white,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: C.mist,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 99,
    paddingVertical: 6,
    paddingLeft: 10,
    paddingRight: 12,
  },
  chipDot: { width: 7, height: 7, borderRadius: 4 },
  chipText: { fontFamily: FF.poppinsSemiBold, fontSize: 13, color: C.inkBlack },
  date: { ...satoshi('400'), fontSize: 13, color: C.mute, marginTop: 6 },
  scroll: { flex: 1 },
  grid: { flexDirection: 'row', gap: 8, paddingHorizontal: 12, paddingBottom: 8 },
  single: { paddingHorizontal: 12, paddingBottom: 4 },
  occHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 },
  occPct: { fontFamily: FF.poppinsBold, fontSize: 28, color: C.inkBlack },
  occFraction: { fontFamily: FF.poppinsRegular, fontSize: 12, color: C.mute },
  occSub: { ...satoshi('400'), fontSize: 13, color: C.mute, marginTop: 8 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardTitle: { fontFamily: FF.satoshi, fontWeight: '600', fontSize: 15, color: C.inkBlack },
  overdue: { ...satoshi('500'), fontSize: 13, color: C.orange, marginTop: 3 },
  accessRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  accessDot: { width: 10, height: 10, borderRadius: 5 },
  accessSub: { ...satoshi('400'), fontSize: 13, color: C.mute, marginTop: 2 },
  errorRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  errorText: { ...satoshi('500'), fontSize: 14, color: C.inkBlack, flex: 1 },
  retryBtn: { backgroundColor: C.cyan, borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  retryText: { fontFamily: FF.poppinsSemiBold, fontSize: 14, color: C.white },
});
