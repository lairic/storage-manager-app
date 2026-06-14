/* Screen 12 — More Menu. */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Card, RowItem, SectionLabel, type IconName } from '../components';
import { useAuth } from '../auth/AuthContext';
import type { RootStackParamList } from '../navigation/types';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function MoreScreen() {
  const navigation = useNavigation<Nav>();
  const { signOut } = useAuth();

  const menuItems: { icon: IconName; label: string; onPress: () => void }[] = [
    { icon: 'pay', label: 'Payments', onPress: () => navigation.navigate('Payments') },
    { icon: 'key', label: 'Access & Gate', onPress: () => navigation.navigate('Access') },
    { icon: 'bell', label: 'Notification Settings', onPress: () => navigation.navigate('NotificationSettings') },
    { icon: 'tasks', label: 'Facilities', onPress: () => navigation.navigate('Facilities') },
    { icon: 'settings', label: 'Settings', onPress: () => navigation.navigate('Settings') },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader
        title="More"
        onSearch={() => navigation.navigate('Main', { screen: 'Tenants' })}
        onBell={() => {}}
        badgeCount={3}
      />
      <ScrollView style={styles.scroll}>
        {/* Profile */}
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>RL</Text>
          </View>
          <View>
            <Text style={styles.name}>R. Lee</Text>
            <Text style={styles.role}>Facility Manager</Text>
            <Text style={styles.facility}>Home Avenue Storage</Text>
          </View>
        </View>

        <SectionLabel>Tools</SectionLabel>
        <Card noPad style={styles.toolsCard}>
          {menuItems.map((item) => (
            <RowItem key={item.label} icon={item.icon} label={item.label} onPress={item.onPress} />
          ))}
        </Card>

        <SectionLabel>Account</SectionLabel>
        <View style={styles.signOutWrap}>
          <Pressable style={styles.signOut} onPress={signOut}>
            <Text style={styles.signOutText}>Sign Out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  scroll: { flex: 1 },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: C.white,
    padding: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 99,
    backgroundColor: C.indigo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: FF.poppinsBold, fontSize: 15, color: C.white },
  name: { ...satoshi('700'), fontSize: 16, color: C.inkBlack },
  role: { ...satoshi('400'), fontSize: 13, color: C.mute, marginTop: 2 },
  facility: { ...satoshi('400'), fontSize: 13, color: C.cyanDark, marginTop: 1 },
  toolsCard: { marginHorizontal: 12, marginBottom: 8 },
  signOutWrap: { paddingHorizontal: 12, paddingBottom: 24 },
  signOut: {
    paddingVertical: 13,
    backgroundColor: C.redSoft,
    borderWidth: 1,
    borderColor: 'rgba(220,38,38,0.2)',
    borderRadius: 12,
    alignItems: 'center',
  },
  signOutText: { fontFamily: FF.poppinsSemiBold, fontSize: 14, color: C.red },
});
