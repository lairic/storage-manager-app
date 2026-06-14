/* Custom bottom tab bar matching the handoff BottomNav design. */
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, type IconName } from '../components/Icon';
import { C } from '../theme/colors';
import { FF } from '../theme/typography';

const TAB_META: Record<string, { icon: IconName; label: string }> = {
  Home: { icon: 'home', label: 'Home' },
  Tenants: { icon: 'users', label: 'Tenants' },
  Leads: { icon: 'star', label: 'Leads' },
  Delinquency: { icon: 'warning', label: 'Delinquency' },
  More: { icon: 'menu', label: 'More' },
};

const INACTIVE = '#9CA3AF';

export function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {state.routes.map((route, index) => {
        const meta = TAB_META[route.name];
        if (!meta) return null;
        const focused = state.index === index;
        const color = focused ? C.cyan : INACTIVE;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.tab}>
            <Icon name={meta.icon} size={22} color={color} />
            <Text style={[styles.label, { color, fontFamily: focused ? FF.poppinsBold : FF.poppinsMedium }]}>
              {meta.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingTop: 8,
    paddingBottom: 2,
    paddingHorizontal: 4,
  },
  label: { fontSize: 10 },
});
