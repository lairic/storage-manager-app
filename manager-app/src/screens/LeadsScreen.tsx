/* Screen 06 — Leads & Reservations (4 tabs: Leads · Reservations · Online Rentals · Overdue). */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Card, Icon, QBtn, StatusBadge } from '../components';
import { leads, onlineRentals, reservations } from '../data/mockData';
import type { Lead, OnlineRental, Reservation } from '../data/types';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const TABS = ['Leads', 'Reservations', 'Online Rentals', 'Overdue'] as const;

type OverdueItem =
  | ({ itemType: 'Lead' } & Lead)
  | ({ itemType: 'Reservation' } & Reservation);

export function LeadsScreen() {
  const navigation = useNavigation<Nav>();
  const [tabIdx, setTabIdx] = useState(0);

  const overdueMixed: OverdueItem[] = [
    ...leads.filter((l) => l.status === 'overdue').map((l) => ({ ...l, itemType: 'Lead' as const })),
    ...reservations.filter((r) => r.urgent).map((r) => ({ ...r, itemType: 'Reservation' as const })),
  ];
  const overdueLeadCount = overdueMixed.filter((x) => x.itemType === 'Lead').length;
  const counts = [leads.length, reservations.length, onlineRentals.length, overdueMixed.length];

  const openLead = (id: string) => navigation.navigate('LeadDetail', { leadId: id });
  const openReservation = (id: string) =>
    navigation.navigate('ReservationDetail', { reservationId: id });
  const openRental = (id: string) => navigation.navigate('RentalDetail', { rentalId: id });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader
        title="Leads & Reservations"
        onSearch={() => navigation.navigate('Main', { screen: 'Tenants' })}
        onBell={() => {}}
        badgeCount={3}
      />

      {/* Tabs */}
      <View style={styles.tabsWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
          {TABS.map((t, i) => {
            const on = tabIdx === i;
            return (
              <Pressable
                key={t}
                onPress={() => setTabIdx(i)}
                style={[styles.tab, { borderBottomColor: on ? C.cyan : 'transparent' }]}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: on ? C.cyan : C.mute, fontFamily: on ? FF.poppinsBold : FF.poppinsMedium },
                  ]}
                >
                  {t}
                </Text>
                {t === 'Overdue' && overdueMixed.length > 0 && (
                  <View style={styles.tabBadge}>
                    <Text style={styles.tabBadgeText}>{overdueMixed.length}</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Overdue banner on Leads tab */}
        {tabIdx === 0 && overdueLeadCount > 0 && (
          <View style={styles.overdueBanner}>
            <Icon name="warning" size={16} color={C.amber} />
            <Text style={styles.overdueBannerText}>
              {overdueLeadCount} lead{overdueLeadCount > 1 ? 's' : ''} with overdue follow-up
            </Text>
          </View>
        )}

        {counts[tabIdx] === 0 && (
          <View style={styles.empty}>
            <Icon name="star" size={44} color={C.line} />
            <Text style={styles.emptyTitle}>No {TABS[tabIdx].toLowerCase()}</Text>
            <Text style={styles.emptySub}>New ones will appear here</Text>
          </View>
        )}

        {/* Leads */}
        {tabIdx === 0 && leads.map((l) => <LeadCard key={l.id} lead={l} onOpen={() => openLead(l.id)} />)}

        {/* Reservations */}
        {tabIdx === 1 &&
          reservations.map((r) => (
            <ReservationCard key={r.id} res={r} onOpen={() => openReservation(r.id)} />
          ))}

        {/* Online Rentals */}
        {tabIdx === 2 &&
          onlineRentals.map((r) => <RentalCard key={r.id} rental={r} onOpen={() => openRental(r.id)} />)}

        {/* Overdue (mixed) */}
        {tabIdx === 3 &&
          overdueMixed.map((item) => (
            <OverdueCard
              key={`${item.itemType}-${item.id}`}
              item={item}
              onOpen={() =>
                item.itemType === 'Lead' ? openLead(item.id) : openReservation(item.id)
              }
            />
          ))}

        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function LeadCard({ lead: l, onOpen }: { lead: Lead; onOpen: () => void }) {
  const overdue = l.status === 'overdue';
  return (
    <Card onPress={onOpen}>
      <View style={styles.cardTopRow}>
        <View style={{ flex: 1 }}>
          {overdue && (
            <View style={styles.flagRow}>
              <Icon name="warning" size={12} color={C.red} />
              <Text style={styles.flagText}>FOLLOW-UP OVERDUE</Text>
            </View>
          )}
          <View style={styles.nameRow}>
            <Text style={styles.name}>{l.name}</Text>
            <StatusBadge status={l.status} />
          </View>
          <Text style={styles.meta}>
            {l.size} · {l.date} · {l.source}
          </Text>
          <Text style={styles.phone}>📞 {l.phone}</Text>
        </View>
        <Icon name="chevR" size={18} color={C.mute} />
      </View>
      <View style={styles.actions}>
        <QBtn icon="phone" label="Call" onPress={() => {}} primary={overdue} />
        <QBtn icon="sms" label="Text" onPress={() => {}} />
        <QBtn icon="note" label="Log Note" onPress={onOpen} />
      </View>
    </Card>
  );
}

function ReservationCard({ res: r, onOpen }: { res: Reservation; onOpen: () => void }) {
  return (
    <Card onPress={onOpen}>
      <View style={[styles.cardTopRow, { marginBottom: 8 }]}>
        <View style={{ flex: 1 }}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{r.name}</Text>
            <StatusBadge status={r.status} />
            {r.urgent && <StatusBadge status="overdue" label="Expires Soon" />}
          </View>
          <Text style={styles.meta}>
            {r.size} · Move-in {r.moveIn}
          </Text>
          <Text style={[styles.expires, { color: r.urgent ? C.red : C.orange }]}>
            Expires {r.expires}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.rate}>${r.rate}/mo</Text>
          <View style={{ marginTop: 6 }}>
            <Icon name="chevR" size={16} color={C.mute} />
          </View>
        </View>
      </View>
      <View style={styles.actions}>
        <QBtn icon="phone" label="Call" onPress={() => {}} />
        <QBtn label="Convert" onPress={() => {}} primary />
      </View>
    </Card>
  );
}

function RentalCard({ rental: r, onOpen }: { rental: OnlineRental; onOpen: () => void }) {
  const checks: [string, string, string][] = [
    ['payment', r.payment, 'paid'],
    ['lease', r.lease, 'signed'],
    ['access', r.access, 'active'],
  ];
  return (
    <Card onPress={onOpen}>
      <View style={[styles.cardTopRow, { marginBottom: 6 }]}>
        <View>
          <View style={[styles.nameRow, { marginBottom: 4 }]}>
            <Text style={styles.name}>{r.name}</Text>
            <StatusBadge status="active" label="New Rental" />
          </View>
          <Text style={styles.meta}>
            Unit {r.unit} · {r.facility}
          </Text>
          <Text style={[styles.meta, { marginTop: 1 }]}>{r.date}</Text>
        </View>
        <Icon name="chevR" size={18} color={C.mute} />
      </View>
      <View style={styles.checksRow}>
        {checks.map(([k, v, g]) => {
          const ok = v === g;
          return (
            <View key={k} style={styles.checkItem}>
              <Icon name={ok ? 'check' : 'alert'} size={13} color={ok ? C.green : C.orange} />
              <Text style={[styles.checkText, { color: ok ? C.green : C.orange }]}>{k}</Text>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

function OverdueCard({ item, onOpen }: { item: OverdueItem; onOpen: () => void }) {
  const isLead = item.itemType === 'Lead';
  const detail = isLead ? item.source : item.moveIn;
  return (
    <Card onPress={onOpen} style={styles.overdueCard}>
      <View style={styles.overdueHead}>
        <Icon name="warning" size={13} color={C.red} />
        <Text style={styles.flagText}>FOLLOW-UP OVERDUE</Text>
        <View
          style={[
            styles.typePill,
            { backgroundColor: isLead ? C.blueSoft : C.violetSoft },
          ]}
        >
          <Text style={[styles.typePillText, { color: isLead ? C.blue : C.violet }]}>
            {item.itemType}
          </Text>
        </View>
      </View>
      <Text style={[styles.name, { marginBottom: 2 }]}>{item.name}</Text>
      <Text style={[styles.meta, { marginBottom: 10 }]}>
        {item.size} · {detail}
      </Text>
      <View style={styles.actions}>
        <QBtn icon="phone" label="Call" onPress={() => {}} primary />
        <QBtn icon="sms" label="Text" onPress={() => {}} />
        <QBtn icon="note" label="Log Note" onPress={() => {}} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  tabsWrap: { backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.line },
  tabsRow: { paddingHorizontal: 12 },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 2,
  },
  tabText: { fontSize: 13 },
  tabBadge: { backgroundColor: C.redSoft, borderRadius: 99, paddingHorizontal: 6, paddingVertical: 1 },
  tabBadgeText: { fontFamily: FF.poppinsBold, fontSize: 10, color: C.red },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 12, paddingTop: 8 },

  overdueBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.amberSoft,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  overdueBannerText: { ...satoshi('500'), fontSize: 13, color: '#92660A', fontWeight: '600' },

  empty: { alignItems: 'center', paddingVertical: 56, paddingHorizontal: 24, gap: 12 },
  emptyTitle: { ...satoshi('700'), fontSize: 17, color: C.inkBlack },
  emptySub: { ...satoshi('400'), fontSize: 14, color: C.mute },

  cardTopRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 },
  flagRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 5 },
  flagText: { fontFamily: FF.poppinsBold, fontSize: 10, color: C.red, letterSpacing: 0.4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 },
  name: { ...satoshi('700'), fontSize: 15, color: C.inkBlack },
  meta: { fontFamily: FF.poppinsRegular, fontSize: 12, color: C.mute },
  phone: { ...satoshi('400'), fontSize: 13, color: C.slate, marginTop: 4 },
  expires: { ...satoshi('500'), fontSize: 13, fontWeight: '600', marginTop: 4 },
  rate: { fontFamily: FF.poppinsBold, fontSize: 15, color: C.inkBlack },
  actions: { flexDirection: 'row', gap: 8 },

  checksRow: { flexDirection: 'row', gap: 12, marginTop: 4 },
  checkItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  checkText: { fontFamily: FF.poppinsSemiBold, fontSize: 11, textTransform: 'capitalize' },

  overdueCard: { borderLeftWidth: 3, borderLeftColor: C.red },
  overdueHead: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  typePill: { marginLeft: 'auto', borderRadius: 99, paddingHorizontal: 8, paddingVertical: 2 },
  typePillText: { fontFamily: FF.poppinsSemiBold, fontSize: 11 },
});
