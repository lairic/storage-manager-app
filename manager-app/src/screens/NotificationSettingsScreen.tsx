/* Screen 13 — Notification Settings. */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Icon, Toggle } from '../components';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Channel = 'push' | 'email' | 'sms';

interface NotifItem {
  label: string;
  channels: Channel[];
  on: boolean;
  threshold?: string;
  afterHours?: boolean;
}

const NOTIF_DATA: { title: string; items: NotifItem[] }[] = [
  {
    title: 'Rentals & Reservations',
    items: [
      { label: 'Online rental completed', channels: ['push'], on: true },
      { label: 'Online reservation created', channels: ['push'], on: true },
    ],
  },
  {
    title: 'Payments',
    items: [
      { label: 'Failed autopay', channels: ['push'], on: true, threshold: '$50+' },
      { label: 'Payment received', channels: [], on: false },
    ],
  },
  {
    title: 'Access',
    items: [
      { label: 'Gate / controller offline', channels: ['push'], on: true },
      { label: 'Manual gate open', channels: ['push'], on: true, afterHours: true },
    ],
  },
  {
    title: 'Delinquency',
    items: [
      { label: 'Account reaches Stage 2', channels: ['push'], on: true },
      { label: 'Lien notice filed', channels: ['push', 'email'], on: true },
    ],
  },
  {
    title: 'Leads',
    items: [
      { label: 'New lead received', channels: ['push'], on: true },
      { label: 'Follow-up overdue', channels: ['push'], on: true },
    ],
  },
];

const CHANNELS: Channel[] = ['push', 'email', 'sms'];

export function NotificationSettingsScreen() {
  const navigation = useNavigation<Nav>();
  const [expanded, setExpanded] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true, 3: false, 4: false });
  const [prefs, setPrefs] = useState<Record<string, boolean>>(() => {
    const p: Record<string, boolean> = {};
    NOTIF_DATA.forEach((s, si) => s.items.forEach((item, ii) => (p[`${si}-${ii}`] = item.on)));
    return p;
  });

  const togglePref = (key: string) => setPrefs((p) => ({ ...p, [key]: !p[key] }));
  const toggleSection = (i: number) => setExpanded((e) => ({ ...e, [i]: !e[i] }));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Notification Settings" showBack onBack={() => navigation.goBack()} />

      {/* Facility picker */}
      <View style={styles.facilityBar}>
        <Text style={styles.facilityLabel}>Facility:</Text>
        <Pressable style={styles.facilityChip}>
          <Text style={styles.facilityChipText}>All Facilities</Text>
          <Icon name="chevD" size={13} color={C.mute} />
        </Pressable>
      </View>

      <ScrollView style={styles.scroll}>
        {NOTIF_DATA.map((section, si) => (
          <View key={si}>
            <Pressable
              onPress={() => toggleSection(si)}
              style={[styles.sectionHeader, { marginTop: si === 0 ? 0 : 8 }]}
            >
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Icon name={expanded[si] ? 'chevD' : 'chevR'} size={18} color={C.mute} />
            </Pressable>

            {expanded[si] &&
              section.items.map((item, ii) => {
                const key = `${si}-${ii}`;
                const on = prefs[key];
                return (
                  <View key={ii} style={styles.item}>
                    <View style={[styles.itemTop, { marginBottom: on ? 8 : 0 }]}>
                      <Text style={styles.itemLabel}>{item.label}</Text>
                      <Toggle value={on} onChange={() => togglePref(key)} />
                    </View>
                    {on && (
                      <View style={styles.channelRow}>
                        {CHANNELS.map((ch) => {
                          const active = item.channels.includes(ch);
                          return (
                            <View
                              key={ch}
                              style={[
                                styles.channelPill,
                                { backgroundColor: active ? C.cyanSoft : C.mist, borderColor: active ? C.cyan : C.line },
                              ]}
                            >
                              <View
                                style={[styles.channelDot, { backgroundColor: active ? C.cyan : C.lineStrong }]}
                              />
                              <Text
                                style={[styles.channelText, { color: active ? C.cyanDark : C.mute }]}
                              >
                                {ch}
                              </Text>
                            </View>
                          );
                        })}
                        {!!item.threshold && (
                          <Text style={styles.extra}>Threshold: {item.threshold}</Text>
                        )}
                        {item.afterHours && <Text style={styles.extra}>After-hours only ✓</Text>}
                      </View>
                    )}
                  </View>
                );
              })}
          </View>
        ))}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  facilityBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.white,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  facilityLabel: { ...satoshi('400'), fontSize: 14, color: C.slate },
  facilityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: C.mist,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 99,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  facilityChipText: { fontFamily: FF.poppinsSemiBold, fontSize: 12, color: C.inkBlack },
  scroll: { flex: 1 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.line,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  sectionTitle: { flex: 1, ...satoshi('700'), fontSize: 15, color: C.inkBlack },
  item: {
    backgroundColor: C.white,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  itemTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  itemLabel: { ...satoshi('500'), fontSize: 14, color: C.inkBlack, flex: 1, paddingRight: 12, lineHeight: 20 },
  channelRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' },
  channelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: 99,
    paddingVertical: 3,
    paddingHorizontal: 9,
  },
  channelDot: { width: 5, height: 5, borderRadius: 3 },
  channelText: { fontFamily: FF.poppinsSemiBold, fontSize: 11, textTransform: 'capitalize' },
  extra: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute },
});
