import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { C, SHADOW } from '../theme/colors';

export function Card({
  children,
  onPress,
  style,
  noPad,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  noPad?: boolean;
}) {
  const inner = [styles.card, noPad && styles.noPad, style];
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [inner, pressed && styles.pressed]}>
        {children}
      </Pressable>
    );
  }
  return <View style={inner}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 8,
    overflow: 'hidden',
    ...SHADOW.card,
  },
  noPad: { paddingVertical: 0, paddingHorizontal: 0 },
  pressed: { opacity: 0.7 },
});
