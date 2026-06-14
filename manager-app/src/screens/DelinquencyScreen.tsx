/* Screen 10 — Delinquency. */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Card, Icon, QBtn, StatusBadge } from '../components';
import { tenants } from '../data/mockData';
import type { StatusKey } from '../theme/statusMap';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const STAGES = ['All', 'Stage 1', 'Stage 2', 'Lien'] as const;
const STAGE_KEYS = ['all', 'stage1', 'stage2', 'lien'] as const;
const STAGE_DOT: Record<string, string> = { stage1: C.amber, stage2: C.orange, lien: C.red };

export function DelinquencyScreen() {
  const navigation = useNavigation<Nav>();
  const [stageIdx, setStageIdx] = useState(0);

  const delinqTenants = tenants.filter((t) => t.status === 'delinquent' || t.status === 'overlocked');
  const visible =
    stageIdx === 0 ? delinqTenants : delinqTenants.filter((t) => t.stage === STAGE_KEYS[stageIdx]);
  const totalOwed = delinqTenants.reduce((s, t) => s + t.balance, 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader
        title="Delinquency"
        onSearch={() => navigation.navigate('Main', { screen: 'Tenants' })}
        onBell={() => {}}
        badgeCount={3}
      />

      {/* Summary + stage tabs */}
      <View style={styles.summaryBlock}>
        <View style={styles.summaryRow}>
          <View>
            <Text style={styles.summaryLabel}>Total owed</Text>
            <Text style={[styles.summaryValue, { color: C.red }]}>${totalOwed.toLocaleString()}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.summaryLabel}>{delinqTenants.length} accounts</Text>
            <Text style={[styles.summaryValue, { color: C.inkBlack }]}>{delinqTenants.length}</Text>
          </View>
        </View>
        <View style={styles.tabs}>
          {STAGES.map((s, i) => {
            const on = stageIdx === i;
            return (
              <Pressable
                key={s}
                onPress={() => setStageIdx(i)}
                style={[styles.tab, { borderBottomColor: on ? C.cyan : 'transparent' }]}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: on ? C.cyan : C.mute, fontFamily: on ? FF.poppinsBold : FF.poppinsMedium },
                  ]}
                >
                  {s}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {visible.length === 0 && (
          <View style={styles.empty}>
            <View style={styles.emptyCircle}>
              <Icon name="check" size={28} color={C.green} />
            </View>
            <Text style={styles.emptyTitle}>No accounts in this stage</Text>
            <Text style={styles.emptySub}>Great work keeping delinquency low</Text>
          </View>
        )}

        {visible.map((t) => {
          const stage = (t.stage || 'stage1') as StatusKey;
          const dotColor = STAGE_DOT[stage] || C.amber;
          const locked = t.accessStatus === 'locked';
          return (
            <Card key={t.id} onPress={() => navigation.navigate('TenantDetail', { tenantId: t.id })}>
              <View style={styles.cardTop}>
                <View style={[styles.stageDot, { backgroundColor: dotColor }]} />
                <View style={styles.cardBody}>
                  <View style={styles.nameRow}>
                    <Text style={styles.name}>{t.name}</Text>
                    <StatusBadge status={stage} />
                  </View>
                  <Text style={styles.unitLine}>
                    {t.unit} · {t.size}
                  </Text>
                  <View style={styles.amountRow}>
                    <Text style={styles.due}>${t.balance} due</Text>
                    <Text style={styles.pastDue}>{t.daysPastDue}d past due</Text>
                  </View>
                  <Text style={styles.gateLine}>
                    Gate:{' '}
                    {locked ? (
                      <Text style={styles.gateLocked}>🔒 Locked</Text>
                    ) : (
                      <Text style={styles.gateActive}>✓ Active</Text>
                    )}
                    {' · '}Last contact: Jun 9
                  </Text>
                </View>
                <Icon name="chevR" size={18} color={C.mute} />
              </View>
              <View style={styles.actions}>
                <QBtn icon="phone" label="Call" onPress={() => {}} />
                <QBtn label="Pay Link" onPress={() => {}} primary />
                <QBtn icon="dots" onPress={() => {}} small />
              </View>
            </Card>
          );
        })}
        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  summaryBlock: {
    backgroundColor: C.white,
    paddingHorizontal: 16,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  summaryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { fontFamily: FF.poppinsRegular, fontSize: 12, color: C.mute },
  summaryValue: { fontFamily: FF.poppinsBold, fontSize: 20 },
  tabs: { flexDirection: 'row' },
  tab: { paddingVertical: 10, paddingHorizontal: 14, borderBottomWidth: 2 },
  tabText: { fontSize: 13 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 12, paddingTop: 8 },

  empty: { alignItems: 'center', paddingVertical: 56, paddingHorizontal: 24, gap: 12 },
  emptyCircle: {
    width: 52,
    height: 52,
    borderRadius: 99,
    backgroundColor: C.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { ...satoshi('700'), fontSize: 17, color: C.inkBlack },
  emptySub: { ...satoshi('400'), fontSize: 14, color: C.mute },

  cardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 10 },
  stageDot: { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  cardBody: { flex: 1, minWidth: 0 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap', marginBottom: 3 },
  name: { ...satoshi('700'), fontSize: 15, color: C.inkBlack },
  unitLine: { fontFamily: FF.poppinsRegular, fontSize: 12, color: C.mute, marginBottom: 5 },
  amountRow: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  due: { fontFamily: FF.poppinsBold, fontSize: 14, color: C.red },
  pastDue: { fontFamily: FF.poppinsSemiBold, fontSize: 12, color: C.orange },
  gateLine: { ...satoshi('400'), fontSize: 13, color: C.mute, marginTop: 3 },
  gateLocked: { color: C.red, fontWeight: '600' },
  gateActive: { color: C.green, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 8 },
});
