import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { C } from '../theme/colors';
import { FF } from '../theme/typography';

export function Divider({ label }: { label?: string }) {
  return (
    <View style={styles.row}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 4, gap: 10 },
  label: {
    fontFamily: FF.poppinsBold,
    fontSize: 11,
    color: C.mute,
    textTransform: 'uppercase',
    letterSpacing: 0.66,
  },
  line: { flex: 1, height: 1, backgroundColor: C.line },
});
