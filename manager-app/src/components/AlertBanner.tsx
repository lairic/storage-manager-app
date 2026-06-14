import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { C } from '../theme/colors';
import { satoshi } from '../theme/typography';
import { Icon } from './Icon';

type BannerType = 'warning' | 'error' | 'info';

const COLORS: Record<BannerType, [string, string]> = {
  warning: [C.amberSoft, '#92660A'],
  error: [C.redSoft, C.red],
  info: [C.cyanSoft, C.cyanDark],
};

export function AlertBanner({
  msg,
  onPress,
  onDismiss,
  type = 'warning',
}: {
  msg: string;
  onPress?: () => void;
  onDismiss?: () => void;
  type?: BannerType;
}) {
  const [bg, txt] = COLORS[type] || COLORS.warning;
  return (
    <Pressable onPress={onPress} style={[styles.banner, { backgroundColor: bg }]}>
      <Icon name="alert" size={16} color={txt} />
      <Text style={[styles.msg, { color: txt }]}>{msg}</Text>
      {onDismiss && (
        <Pressable onPress={onDismiss} hitSlop={8} style={styles.dismiss}>
          <Icon name="close" size={16} color={txt} />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
    gap: 8,
  },
  msg: { flex: 1, ...satoshi('500'), fontSize: 13 },
  dismiss: { padding: 2 },
});
