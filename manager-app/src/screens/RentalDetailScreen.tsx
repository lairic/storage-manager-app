/* Screen 09 — Online Rental Detail. */
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Card, Icon, QBtn, RowItem, SectionLabel, type IconName } from '../components';
import { onlineRentals } from '../data/mockData';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type RentalRoute = RouteProp<RootStackParamList, 'RentalDetail'>;

const ACTIONS: [string, IconName][] = [
  ['View Tenant Profile', 'person'],
  ['Send Lease Link', 'note'],
  ['View Unit', 'tasks'],
];

export function RentalDetailScreen() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<RentalRoute>();
  const r = onlineRentals.find((x) => x.id === params?.rentalId) || onlineRentals[0];

  const checks: [string, string, string][] = [
    ['Payment', r.payment, 'paid'],
    ['Lease', r.lease, 'signed'],
    ['Access', r.access, 'active'],
  ];
  const details: [string, string][] = [
    ['Move-in', r.date],
    ['Source', r.source],
    ['Promotion', r.promo],
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Online Rental" showBack onBack={() => navigation.goBack()} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Card style={styles.hero}>
          <Text style={styles.heroKicker}>New Rental</Text>
          <Text style={styles.heroFacility}>{r.facility}</Text>
          <Text style={styles.heroUnit}>Unit {r.unit}</Text>
          <Text style={styles.heroSize}>{r.size}</Text>
        </Card>

        <SectionLabel>Tenant</SectionLabel>
        <Card>
          <Text style={styles.tenantName}>{r.name}</Text>
          <Text style={styles.contactLine}>📞 (555) 123-4567</Text>
          <Text style={[styles.contactLine, { marginBottom: 12 }]}>✉ sarah@example.com</Text>
          <View style={styles.actions}>
            <QBtn icon="phone" label="Call" onPress={() => {}} />
            <QBtn icon="sms" label="Text" onPress={() => {}} />
            <QBtn icon="mail" label="Email" onPress={() => {}} />
          </View>
        </Card>

        <SectionLabel>Status</SectionLabel>
        <Card>
          {checks.map(([k, v, g], i) => {
            const ok = v === g;
            return (
              <View
                key={k}
                style={[styles.statusRow, { borderBottomWidth: i < checks.length - 1 ? 1 : 0 }]}
              >
                <Text style={styles.statusKey}>{k}</Text>
                <View style={styles.statusVal}>
                  <View style={[styles.statusIcon, { backgroundColor: ok ? C.greenSoft : C.amberSoft }]}>
                    <Icon name={ok ? 'check' : 'warning'} size={12} color={ok ? C.green : C.amber} />
                  </View>
                  <Text style={[styles.statusText, { color: ok ? C.green : C.orange }]}>{v}</Text>
                </View>
              </View>
            );
          })}
        </Card>

        <SectionLabel>Rental Details</SectionLabel>
        <Card>
          {details.map(([k, v]) => (
            <View key={k} style={styles.kvRow}>
              <Text style={styles.kvKey}>{k}</Text>
              <Text style={styles.kvVal}>{v}</Text>
            </View>
          ))}
        </Card>

        <SectionLabel>Actions</SectionLabel>
        <Card noPad style={{ marginBottom: 24 }}>
          {ACTIONS.map(([label, icon]) => (
            <RowItem key={label} icon={icon} label={label} onPress={() => {}} />
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  scroll: { flex: 1 },
  content: { padding: 12 },
  hero: { backgroundColor: C.indigo, borderColor: 'transparent', marginBottom: 16 },
  heroKicker: {
    fontFamily: FF.poppinsBold,
    fontSize: 11,
    color: 'rgba(255,255,255,0.45)',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  heroFacility: { ...satoshi('400'), fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 4 },
  heroUnit: { fontFamily: FF.poppinsBold, fontSize: 22, color: C.white },
  heroSize: { ...satoshi('400'), fontSize: 14, color: C.cyanLight, marginTop: 4 },

  tenantName: { ...satoshi('700'), fontSize: 16, color: C.inkBlack, marginBottom: 8 },
  contactLine: { ...satoshi('400'), fontSize: 13, color: C.slate, marginBottom: 3 },
  actions: { flexDirection: 'row', gap: 8 },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomColor: C.line,
  },
  statusKey: { ...satoshi('400'), fontSize: 14, color: C.inkBlack },
  statusVal: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  statusIcon: { width: 20, height: 20, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  statusText: { fontFamily: FF.poppinsSemiBold, fontSize: 13, textTransform: 'capitalize' },

  kvRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  kvKey: { ...satoshi('400'), fontSize: 14, color: C.mute },
  kvVal: { ...satoshi('500'), fontSize: 14, color: C.inkBlack },
});
