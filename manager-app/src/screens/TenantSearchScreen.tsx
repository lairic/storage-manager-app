/* Screen 04 — Tenant Search. */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Card, Icon, SectionLabel, StatusBadge } from '../components';
import { tenants } from '../data/mockData';
import type { Tenant } from '../data/types';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;

function TenantRow({ tenant: t, onPress }: { tenant: Tenant; onPress: () => void }) {
  const bal = t.totalBalance || t.balance || 0;
  const flagged = t.status === 'delinquent' || t.status === 'overlocked';
  return (
    <Card onPress={onPress}>
      <View style={styles.rowTop}>
        <View style={[styles.avatar, { backgroundColor: flagged ? C.redSoft : C.indigo }]}>
          <Text style={[styles.avatarText, { color: flagged ? C.red : C.white }]}>{t.initials}</Text>
        </View>
        <View style={styles.rowBody}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{t.name}</Text>
            <StatusBadge status={t.status} />
          </View>
          <Text style={styles.meta}>
            <Text style={styles.metaStrong}>{t.units.length > 1 ? `${t.units.length} units` : t.unit}</Text>
            {' · '}
            {bal > 0 ? (
              <Text style={styles.due}>${bal} due</Text>
            ) : (
              <Text style={styles.current}>$0 due</Text>
            )}
          </Text>
        </View>
        <Icon name="chevR" size={18} color={C.mute} />
      </View>
    </Card>
  );
}

export function TenantSearchScreen() {
  const navigation = useNavigation<Nav>();
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    if (!q) return tenants;
    const needle = q.toLowerCase();
    return tenants.filter(
      (t) =>
        t.name.toLowerCase().includes(needle) ||
        t.unit.toLowerCase().includes(needle) ||
        t.phone.includes(q) ||
        t.units.some(
          (u) => u.gateCode.includes(q) || u.number.toLowerCase().includes(needle)
        )
    );
  }, [q]);

  const openTenant = (t: Tenant) =>
    navigation.navigate('TenantDetail', { tenantId: t.id });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Tenants" onBell={() => {}} badgeCount={3} />

      {/* Search + filters */}
      <View style={styles.searchBlock}>
        <View style={styles.search}>
          <Icon name="search" size={18} color={C.mute} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Name, unit, phone, gate code…"
            placeholderTextColor={C.mute}
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.searchInput}
          />
          {!!q && (
            <Pressable onPress={() => setQ('')} hitSlop={8}>
              <Icon name="close" size={16} color={C.mute} />
            </Pressable>
          )}
        </View>
        <View style={styles.chips}>
          {['Status ▾', 'Facility ▾'].map((f) => (
            <Pressable key={f} style={styles.chip}>
              <Text style={styles.chipText}>{f}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled">
        {!q && (
          <>
            <SectionLabel>Recently Viewed</SectionLabel>
            <View style={styles.list}>
              {tenants.slice(0, 2).map((t) => (
                <TenantRow key={t.id} tenant={t} onPress={() => openTenant(t)} />
              ))}
            </View>
            <SectionLabel>{`All Tenants (${tenants.length})`}</SectionLabel>
            <View style={styles.listBottom}>
              {tenants.map((t) => (
                <TenantRow key={t.id} tenant={t} onPress={() => openTenant(t)} />
              ))}
            </View>
          </>
        )}
        {!!q && filtered.length > 0 && (
          <>
            <SectionLabel>{`Results (${filtered.length})`}</SectionLabel>
            <View style={styles.listBottom}>
              {filtered.map((t) => (
                <TenantRow key={t.id} tenant={t} onPress={() => openTenant(t)} />
              ))}
            </View>
          </>
        )}
        {!!q && filtered.length === 0 && (
          <View style={styles.empty}>
            <Icon name="search" size={44} color={C.line} />
            <Text style={styles.emptyTitle}>No tenants found</Text>
            <Text style={styles.emptySub}>Try a different name, unit, or gate code</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  searchBlock: {
    backgroundColor: C.white,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.mist,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: C.line,
  },
  searchInput: { flex: 1, fontFamily: FF.satoshi, fontSize: 14, color: C.inkBlack, padding: 0 },
  chips: { flexDirection: 'row', gap: 8, marginTop: 10 },
  chip: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 99,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  chipText: { fontFamily: FF.poppinsSemiBold, fontSize: 12, color: C.slate },
  scroll: { flex: 1 },
  list: { paddingHorizontal: 12, paddingBottom: 4 },
  listBottom: { paddingHorizontal: 12, paddingBottom: 20 },
  rowTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: FF.poppinsBold, fontSize: 13 },
  rowBody: { flex: 1, minWidth: 0 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap', marginBottom: 3 },
  name: { ...satoshi('700'), fontSize: 15, color: C.inkBlack },
  meta: { fontFamily: FF.poppinsRegular, fontSize: 12, color: C.mute },
  metaStrong: { fontFamily: FF.poppinsSemiBold, color: C.slate },
  due: { color: C.red, fontFamily: FF.poppinsBold },
  current: { color: C.green },
  empty: { alignItems: 'center', paddingVertical: 56, paddingHorizontal: 24, gap: 12 },
  emptyTitle: { ...satoshi('700'), fontSize: 17, color: C.inkBlack },
  emptySub: { ...satoshi('400'), fontSize: 14, color: C.mute, textAlign: 'center' },
});
