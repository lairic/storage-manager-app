import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { C, SHADOW } from '../theme/colors';
import { FF } from '../theme/typography';

export function MetricCard({
  value,
  label,
  trend,
  trendDir,
  onPress,
  dark,
  sub,
}: {
  value: string;
  label: string;
  trend?: string;
  trendDir?: 'up' | 'down';
  onPress?: () => void;
  dark?: boolean;
  sub?: string;
}) {
  const trendColor =
    trendDir === 'up' ? C.green : trendDir === 'down' ? C.red : C.mute;

  const baseStyle = [
    styles.card,
    { backgroundColor: dark ? C.indigo : C.white, borderColor: dark ? 'transparent' : C.line },
  ];

  const body = (
    <>
      <Text style={[styles.value, { color: dark ? C.white : C.inkBlack }]}>{value}</Text>
      <Text style={[styles.label, { color: dark ? 'rgba(255,255,255,0.6)' : C.mute }]}>
        {label}
      </Text>
      {(trend || sub) && (
        <View style={styles.trendRow}>
          {trendDir === 'up' && <Text style={[styles.trend, { color: trendColor }]}>↑ </Text>}
          {trendDir === 'down' && <Text style={[styles.trend, { color: trendColor }]}>↓ </Text>}
          <Text style={[styles.trend, { color: trendColor }]}>{trend || sub}</Text>
        </View>
      )}
    </>
  );

  if (!onPress) {
    return <View style={baseStyle}>{body}</View>;
  }
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [baseStyle, pressed && styles.pressed]}
    >
      {body}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 12,
    ...SHADOW.card,
  },
  pressed: { opacity: 0.75 },
  value: {
    fontFamily: FF.poppinsBold,
    fontSize: 28,
    lineHeight: 30,
    letterSpacing: -0.56,
  },
  label: { fontFamily: FF.poppinsMedium, fontSize: 11, marginTop: 5 },
  trendRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  trend: { fontFamily: FF.poppinsSemiBold, fontSize: 11 },
});
