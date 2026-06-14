import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';
import { Icon } from './Icon';

export function AppHeader({
  title,
  showBack,
  onBack,
  onSearch,
  onBell,
  badgeCount = 0,
  showAvatar = true,
  initials = 'RL',
}: {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  onSearch?: () => void;
  onBell?: () => void;
  badgeCount?: number;
  showAvatar?: boolean;
  initials?: string;
}) {
  return (
    <View style={styles.header}>
      {showBack ? (
        <Pressable onPress={onBack} style={styles.back} hitSlop={6}>
          <Icon name="chevL" size={22} color={C.cyan} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
      ) : (
        <Image
          source={require('../../assets/qs-logo-mark.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      )}
      <Text style={[styles.title, { marginLeft: showBack ? 2 : 8 }]} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.actions}>
        {onSearch && (
          <Pressable onPress={onSearch} style={styles.iconBtn} hitSlop={6}>
            <Icon name="search" size={22} color={C.slate} />
          </Pressable>
        )}
        {onBell !== undefined && (
          <Pressable onPress={onBell} style={styles.iconBtn} hitSlop={6}>
            <Icon name="bell" size={22} color={C.slate} />
            {badgeCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badgeCount}</Text>
              </View>
            )}
          </Pressable>
        )}
        {showAvatar && (
          <Pressable style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
    minHeight: 52,
    gap: 4,
  },
  back: { flexDirection: 'row', alignItems: 'center', paddingRight: 6, paddingVertical: 4 },
  backText: { ...satoshi('500'), fontSize: 15, color: C.cyanDark },
  logo: { width: 28, height: 28 },
  title: { flex: 1, ...satoshi('700'), fontSize: 17, color: C.inkBlack },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  iconBtn: { padding: 6 },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 15,
    height: 15,
    backgroundColor: C.red,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: C.white,
    paddingHorizontal: 2,
  },
  badgeText: { fontFamily: FF.poppinsBold, fontSize: 9, color: C.white },
  avatar: {
    backgroundColor: C.indigo,
    width: 32,
    height: 32,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
  },
  avatarText: { fontFamily: FF.poppinsBold, fontSize: 12, color: C.white },
});
