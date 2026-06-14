import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { STATUS_MAP, type StatusKey } from '../theme/statusMap';
import { FF } from '../theme/typography';

export function StatusBadge({
  status,
  label,
  size = 'sm',
}: {
  status: StatusKey;
  label?: string;
  size?: 'sm' | 'lg';
}) {
  const s = STATUS_MAP[status] || STATUS_MAP.active;
  const lg = size === 'lg';
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: s.bg, paddingVertical: lg ? 4 : 2, paddingHorizontal: lg ? 10 : 7 },
      ]}
    >
      <Text style={[styles.text, { color: s.text, fontSize: lg ? 13 : 11 }]}>
        {label || s.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderRadius: 999, alignSelf: 'flex-start' },
  text: { fontFamily: FF.poppinsSemiBold, lineHeight: undefined },
});
