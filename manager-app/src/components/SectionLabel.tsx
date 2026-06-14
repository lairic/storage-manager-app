import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { C } from '../theme/colors';
import { FF } from '../theme/typography';

export function SectionLabel({
  children,
  action,
  onAction,
}: {
  children: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{children}</Text>
      {action && (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={styles.action}>{action}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 14,
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  label: {
    fontFamily: FF.poppinsBold,
    fontSize: 11,
    letterSpacing: 0.88,
    textTransform: 'uppercase',
    color: C.mute,
  },
  action: { fontFamily: FF.poppinsSemiBold, fontSize: 13, color: C.cyanDark },
});
