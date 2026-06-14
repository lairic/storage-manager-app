import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { C } from '../theme/colors';
import { FF } from '../theme/typography';
import { Icon, type IconName } from './Icon';

export function QBtn({
  icon,
  label,
  onPress,
  primary,
  danger,
  small,
}: {
  icon?: IconName;
  label?: string;
  onPress?: () => void;
  primary?: boolean;
  danger?: boolean;
  small?: boolean;
}) {
  const bg = primary ? C.cyan : danger ? C.redSoft : C.mist;
  const fg = primary ? C.white : danger ? C.red : C.slate;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, paddingVertical: small ? 7 : 9, paddingHorizontal: small ? 11 : 13 },
        pressed && styles.pressed,
      ]}
    >
      {icon && <Icon name={icon} size={15} color={fg} />}
      {label && (
        <Text style={[styles.label, { color: fg, fontSize: small ? 12 : 13 }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: 8,
    flex: 1,
    minWidth: 0,
  },
  pressed: { opacity: 0.75 },
  label: { fontFamily: FF.poppinsSemiBold },
});
