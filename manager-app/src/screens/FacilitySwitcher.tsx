/* Screen 03 — Facility Switcher (bottom sheet). */
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Icon, ModalSheet } from '../components';
import type { Facility } from '../data/types';
import { C } from '../theme/colors';
import { FF } from '../theme/typography';

export function FacilitySwitcher({
  facilities,
  onClose,
  onSelect,
  currentId,
}: {
  facilities: Facility[];
  onClose: () => void;
  onSelect: (f: Facility) => void;
  currentId: string;
}) {
  const [q, setQ] = useState('');
  const facs = facilities.filter((f) => f.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <ModalSheet title="Select Facility" onClose={onClose}>
      <View style={styles.searchWrap}>
        <View style={styles.search}>
          <Icon name="search" size={16} color={C.mute} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search facilities…"
            placeholderTextColor={C.mute}
            style={styles.searchInput}
          />
        </View>
      </View>
      <ScrollView style={styles.list} keyboardShouldPersistTaps="handled">
        {facs.map((f, i) => {
          const sel = f.id === currentId;
          const isAlert = f.status === 'alert';
          return (
            <Pressable
              key={f.id}
              onPress={() => {
                onSelect(f);
                onClose();
              }}
              style={[
                styles.row,
                { backgroundColor: sel ? C.cyanSoft : 'transparent', borderTopWidth: i > 0 ? 1 : 0 },
              ]}
            >
              <View
                style={[
                  styles.dot,
                  { borderColor: sel ? C.cyan : C.lineStrong, backgroundColor: sel ? C.cyan : 'transparent' },
                ]}
              />
              <View style={styles.rowText}>
                <Text style={styles.name}>{f.name}</Text>
                {f.id !== 'all' ? (
                  <Text style={[styles.sub, { color: isAlert ? C.orange : C.mute }]}>
                    Occupancy {f.occupancy}% ·{' '}
                    {isAlert ? (
                      <Text style={styles.alertText}>⚠ Alert</Text>
                    ) : (
                      'Active'
                    )}
                  </Text>
                ) : (
                  <Text style={styles.sub}>All facilities · Portfolio view</Text>
                )}
              </View>
            </Pressable>
          );
        })}
        <View style={{ height: 20 }} />
      </ScrollView>
    </ModalSheet>
  );
}

const styles = StyleSheet.create({
  searchWrap: { paddingHorizontal: 16, paddingBottom: 10 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.mist,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: C.line,
  },
  searchInput: { flex: 1, fontFamily: FF.satoshi, fontSize: 14, color: C.inkBlack, padding: 0 },
  list: { flexGrow: 0 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    gap: 14,
    borderTopColor: C.line,
  },
  dot: { width: 14, height: 14, borderRadius: 7, borderWidth: 2 },
  rowText: { flex: 1 },
  name: { fontFamily: FF.satoshi, fontWeight: '600', fontSize: 15, color: C.inkBlack },
  sub: { fontFamily: FF.poppinsRegular, fontSize: 12, color: C.mute, marginTop: 2 },
  alertText: { color: C.orange, fontFamily: FF.poppinsBold },
});
