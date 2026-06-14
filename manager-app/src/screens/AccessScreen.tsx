/* Screen 11 — Access & Gate Status. */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppHeader,
  Card,
  Icon,
  ModalSheet,
  SectionLabel,
  StatusBadge,
} from '../components';
import { accessEvents, controllers } from '../data/mockData';
import type { AccessEvent } from '../data/types';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const GATE_REASONS = ['Emergency', 'Tenant Lockout', 'Maintenance', 'Testing', 'Other'];
const EVENT_DOT: Record<AccessEvent['type'], string> = {
  entry: C.green,
  denied: C.red,
  manual: C.amber,
  offline: C.red,
  online: C.green,
};

function eventTitle(e: AccessEvent): { text: string; color: string; bold: boolean } {
  switch (e.type) {
    case 'entry':
      return { text: `${e.person} — ${e.entity} entry`, color: C.inkBlack, bold: false };
    case 'denied':
      return { text: `${e.person} — ${e.entity} access DENIED`, color: C.red, bold: true };
    case 'manual':
      return {
        text: `Manual open by ${e.person} — ${e.note.split('—')[1]?.trim() || ''}`,
        color: C.inkBlack,
        bold: false,
      };
    case 'offline':
      return { text: `${e.entity} went offline`, color: C.red, bold: true };
    case 'online':
      return { text: `${e.entity} restored`, color: C.green, bold: false };
    default:
      return { text: '', color: C.inkBlack, bold: false };
  }
}

export function AccessScreen() {
  const navigation = useNavigation<Nav>();
  const [showConfirm, setShowConfirm] = useState(false);
  const [reason, setReason] = useState('');
  const [opened, setOpened] = useState(false);

  const handleConfirm = () => {
    if (!reason) return;
    setOpened(true);
    setShowConfirm(false);
    setReason('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader title="Access & Gate" showBack onBack={() => navigation.goBack()} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Offline alert */}
        <Card style={styles.offlineCard}>
          <View style={styles.offlineRow}>
            <View style={styles.offlineIcon}>
              <Icon name="wifi" size={18} color={C.red} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.offlineKicker}>GATE OFFLINE</Text>
              <Text style={styles.offlineTitle}>Home Avenue — Main Entrance</Text>
              <Text style={styles.offlineSub}>Offline 12 min · Last updated 2:47 PM today</Text>
            </View>
          </View>
        </Card>

        {/* Controllers */}
        <SectionLabel>Controllers</SectionLabel>
        {controllers.map((c) => (
          <Card key={c.id}>
            <View style={styles.ctrlRow}>
              <View style={styles.ctrlLeft}>
                <View
                  style={[styles.ctrlDot, { backgroundColor: c.status === 'online' ? C.green : C.red }]}
                />
                <View>
                  <Text style={styles.ctrlName}>{c.name}</Text>
                  <Text style={styles.ctrlSeen}>Last updated: {c.lastSeen}</Text>
                </View>
              </View>
              <StatusBadge status={c.status} label={c.status === 'online' ? 'Online' : 'Offline'} />
            </View>
          </Card>
        ))}

        {/* Manual gate open */}
        <SectionLabel>Manual Gate Open</SectionLabel>
        <Card style={{ marginBottom: 16 }}>
          {opened && (
            <View style={styles.successBanner}>
              <Icon name="check" size={16} color={C.green} />
              <Text style={styles.successText}>Gate opened successfully — action logged</Text>
            </View>
          )}
          <Pressable style={styles.openBtn} onPress={() => setShowConfirm(true)}>
            <Icon name="unlock" size={18} color={C.white} />
            <Text style={styles.openBtnText}>Open Main Gate</Text>
          </Pressable>
          <Text style={styles.openFine}>Requires reason · Will be logged with your name</Text>
        </Card>

        {/* Recent events */}
        <SectionLabel>Recent Events</SectionLabel>
        <Card noPad>
          {accessEvents.map((e, i) => {
            const t = eventTitle(e);
            return (
              <View
                key={i}
                style={[styles.evtRow, { borderBottomWidth: i < accessEvents.length - 1 ? 1 : 0 }]}
              >
                <View style={[styles.evtDot, { backgroundColor: EVENT_DOT[e.type] || C.mute }]} />
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.evtText, { color: t.color, fontWeight: t.bold ? '600' : '400' }]}
                  >
                    {t.text}
                  </Text>
                  {!!e.note && e.type !== 'manual' && <Text style={styles.evtNote}>{e.note}</Text>}
                </View>
                <Text style={styles.evtTime}>{e.time}</Text>
              </View>
            );
          })}
        </Card>

        {/* Tenant lookup */}
        <SectionLabel>Tenant Access Lookup</SectionLabel>
        <Card style={{ marginBottom: 24 }}>
          <Pressable
            style={styles.lookup}
            onPress={() => navigation.navigate('Main', { screen: 'Tenants' })}
          >
            <Icon name="search" size={16} color={C.mute} />
            <Text style={styles.lookupText}>Search tenant for lockout status…</Text>
          </Pressable>
        </Card>
      </ScrollView>

      {/* Confirmation sheet */}
      {showConfirm && (
        <ModalSheet
          title="Open Main Gate"
          onClose={() => {
            setShowConfirm(false);
            setReason('');
          }}
        >
          <View style={styles.sheetBody}>
            <View style={styles.warnBox}>
              <Icon name="warning" size={16} color={C.amber} />
              <Text style={styles.warnText}>
                This action will be logged with your name, timestamp, and reason.
              </Text>
            </View>
            <Text style={styles.reasonLabel}>Select a reason:</Text>
            <View style={styles.reasonList}>
              {GATE_REASONS.map((r) => {
                const sel = reason === r;
                return (
                  <Pressable
                    key={r}
                    onPress={() => setReason(r)}
                    style={[
                      styles.reasonRow,
                      { backgroundColor: sel ? C.cyanSoft : C.mist, borderColor: sel ? C.cyan : C.line },
                    ]}
                  >
                    <View
                      style={[
                        styles.radio,
                        { borderColor: sel ? C.cyan : C.lineStrong, backgroundColor: sel ? C.cyan : 'transparent' },
                      ]}
                    />
                    <Text style={[styles.reasonText, { fontWeight: sel ? '600' : '400' }]}>{r}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Pressable
              onPress={handleConfirm}
              disabled={!reason}
              style={[styles.confirmBtn, { backgroundColor: reason ? C.red : '#D1D5DB' }]}
            >
              <Text style={styles.confirmText}>Confirm — Open Gate</Text>
            </Pressable>
          </View>
        </ModalSheet>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  scroll: { flex: 1 },
  content: { padding: 12 },

  offlineCard: { backgroundColor: C.redSoft, borderColor: 'rgba(220,38,38,0.2)', marginBottom: 16 },
  offlineRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  offlineIcon: {
    width: 36,
    height: 36,
    borderRadius: 99,
    backgroundColor: 'rgba(220,38,38,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineKicker: { fontFamily: FF.poppinsBold, fontSize: 12, color: C.red, letterSpacing: 0.6, marginBottom: 4 },
  offlineTitle: { ...satoshi('600'), fontWeight: '600', fontSize: 15, color: C.inkBlack },
  offlineSub: { ...satoshi('400'), fontSize: 13, color: C.slate, marginTop: 3 },

  ctrlRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ctrlLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  ctrlDot: { width: 10, height: 10, borderRadius: 5 },
  ctrlName: { ...satoshi('600'), fontWeight: '600', fontSize: 15, color: C.inkBlack },
  ctrlSeen: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute, marginTop: 2 },

  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.greenSoft,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  successText: { ...satoshi('600'), fontWeight: '600', fontSize: 13, color: C.green },
  openBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: C.indigo,
    borderRadius: 10,
    paddingVertical: 13,
  },
  openBtnText: { fontFamily: FF.poppinsBold, fontSize: 14, color: C.white },
  openFine: { ...satoshi('400'), fontSize: 12, color: C.mute, marginTop: 8, textAlign: 'center' },

  evtRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderBottomColor: C.line,
  },
  evtDot: { width: 8, height: 8, borderRadius: 4, marginTop: 5 },
  evtText: { ...satoshi('400'), fontSize: 13 },
  evtNote: { ...satoshi('400'), fontSize: 12, color: C.mute, marginTop: 1 },
  evtTime: { fontFamily: FF.poppinsRegular, fontSize: 11, color: C.mute, marginTop: 1 },

  lookup: {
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
  lookupText: { ...satoshi('400'), fontSize: 14, color: C.mute },

  sheetBody: { paddingHorizontal: 16, paddingBottom: 28 },
  warnBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: C.amberSoft,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  warnText: { ...satoshi('500'), fontSize: 13, color: '#92660A', flex: 1 },
  reasonLabel: { ...satoshi('600'), fontWeight: '600', fontSize: 14, color: C.inkBlack, marginBottom: 10 },
  reasonList: { gap: 8, marginBottom: 20 },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderRadius: 10,
  },
  radio: { width: 17, height: 17, borderRadius: 99, borderWidth: 2 },
  reasonText: { ...satoshi('400'), fontSize: 14, color: C.inkBlack },
  confirmBtn: { paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  confirmText: { fontFamily: FF.poppinsBold, fontSize: 15, color: C.white },
});
