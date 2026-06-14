/* Temporary placeholder for screens not yet built in this phase.
 * Each gets replaced as the corresponding handoff screen is implemented. */
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../components';
import { C } from '../theme/colors';
import { satoshi } from '../theme/typography';

export function makePlaceholder(title: string, subtitle: string, opts?: { back?: boolean }) {
  return function PlaceholderScreen() {
    const navigation = useNavigation<any>();
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader
          title={title}
          showBack={opts?.back}
          onBack={() => navigation.goBack()}
          showAvatar={!opts?.back}
        />
        <View style={styles.body}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.sub}>{subtitle}</Text>
        </View>
      </SafeAreaView>
    );
  };
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.mist },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 8 },
  title: { ...satoshi('700'), fontSize: 20, color: C.inkBlack },
  sub: { ...satoshi('400'), fontSize: 14, color: C.mute, textAlign: 'center', lineHeight: 21 },
});
