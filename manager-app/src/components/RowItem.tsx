import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';
import { Icon, type IconName } from './Icon';

export function RowItem({
  icon,
  label,
  onPress,
  danger,
  right,
  value,
}: {
  icon?: IconName;
  label: string;
  onPress?: () => void;
  danger?: boolean;
  right?: React.ReactNode;
  value?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {icon && <Icon name={icon} size={20} color={danger ? C.red : C.slate} />}
      <Text style={[styles.label, { color: danger ? C.red : C.inkBlack }]}>{label}</Text>
      {value && <Text style={styles.value}>{value}</Text>}
      {right ?? <Icon name="chevR" size={18} color={C.mute} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
    gap: 14,
  },
  pressed: { backgroundColor: C.mist },
  label: { flex: 1, ...satoshi('500'), fontSize: 15 },
  value: { fontFamily: FF.poppinsRegular, fontSize: 13, color: C.mute },
});
