/* Screen 08 — Reservation Detail. */
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Card, QBtn, RowItem, SectionLabel, type IconName } from '../components';
import { reservations } from '../data/mockData';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type ResRoute = RouteProp<RootStackParamList, 'ReservationDetail'>;

const ACTIONS: [string, IconName][] = [
  ['Mark Contacted', 'check'],
  ['Convert to Rental', 'key'],
  ['Send Rental Link', 'mail'],
  ['Log Note', 'note'],
];

export function ReservationDetailScreen() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<ResRoute>();
  const r = reservations.find((x) => x.id === params?.reservationId) || reservations[0];

  const details: [string, string][] = [
    ['Created', r.created],
    ['Expected Move-in', r.moveIn],
    ['Expires', r.expires],
    ['Quoted Rate', `$${r.rate}/mo`],
    ['Source', r.source],
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Reservation" showBack onBack={() => navigation.goBack()} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Card style={[styles.hero, { backgroundColor: r.urgent ? '#7F1D1D' : C.indigo }]}>
          <Text style={styles.heroKicker}>Reservation</Text>
          <Text style={styles.heroTitle}>{r.size} requested</Text>
          {r.urgent && <Text style={styles.heroWarn}>⚠ Expires {r.expires} — Act now</Text>}
        </Card>

        <SectionLabel>Prospect</SectionLabel>
        <Card>
          <Text style={styles.prospectName}>{r.name}</Text>
          <Text style={styles.contactLine}>📞 {r.phone}</Text>
          <Text style={[styles.contactLine, { marginBottom: 12 }]}>✉ {r.email}</Text>
          <View style={styles.actions}>
            <QBtn icon="phone" label="Call" onPress={() => {}} />
            <QBtn icon="sms" label="Text" onPress={() => {}} />
            <QBtn icon="mail" label="Email" onPress={() => {}} />
          </View>
        </Card>

        <SectionLabel>Reservation Details</SectionLabel>
        <Card>
          {details.map(([k, v]) => {
            const isExpires = k === 'Expires';
            return (
              <View key={k} style={styles.kvRow}>
                <Text style={styles.kvKey}>{k}</Text>
                <Text
                  style={[
                    styles.kvVal,
                    {
                      fontWeight: isExpires ? '700' : '400',
                      color: isExpires && r.urgent ? C.red : C.inkBlack,
                    },
                  ]}
                >
                  {v}
                  {isExpires && r.urgent ? ' ⚠' : ''}
                </Text>
              </View>
            );
          })}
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
  hero: { borderColor: 'transparent', marginBottom: 16 },
  heroKicker: {
    fontFamily: FF.poppinsBold,
    fontSize: 11,
    color: 'rgba(255,255,255,0.45)',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  heroTitle: { fontFamily: FF.poppinsBold, fontSize: 22, color: C.white },
  heroWarn: { fontFamily: FF.poppinsSemiBold, fontSize: 12, color: '#FCA5A5', marginTop: 6 },
  prospectName: { ...satoshi('700'), fontSize: 16, color: C.inkBlack, marginBottom: 8 },
  contactLine: { ...satoshi('400'), fontSize: 13, color: C.slate, marginBottom: 3 },
  actions: { flexDirection: 'row', gap: 8 },
  kvRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 6 },
  kvKey: { ...satoshi('400'), fontSize: 14, color: C.mute },
  kvVal: { ...satoshi('400'), fontSize: 14, color: C.inkBlack },
});
