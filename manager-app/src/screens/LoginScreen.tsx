/* Screen 01 — Login (QuikStor credentials only). */
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '../components';
import { useAuth } from '../auth/AuthContext';
import { C } from '../theme/colors';
import { FF, satoshi } from '../theme/typography';

export function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const onSignIn = async () => {
    if (!email || !pass) {
      setErr('Please enter your email and password.');
      return;
    }
    setLoading(true);
    setErr('');
    try {
      await signIn(email, pass);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Sign in failed. Please try again.');
      setLoading(false);
    }
    // On success the auth state flips and this screen unmounts; no need to reset loading.
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Image
          source={require('../../assets/qs-logo-line.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Sign in to QuikStor</Text>
        <Text style={styles.subtitle}>Use your QuikStor account credentials</Text>

        {!!err && (
          <View style={styles.errorBox}>
            <Icon name="alert" size={15} color={C.red} />
            <Text style={styles.errorText}>{err}</Text>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            placeholderTextColor={C.mute}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />
        </View>

        <View style={[styles.field, { marginBottom: 24 }]}>
          <View style={styles.passLabelRow}>
            <Text style={styles.label}>Password</Text>
            <Pressable hitSlop={6}>
              <Text style={styles.forgot}>Forgot password?</Text>
            </Pressable>
          </View>
          <TextInput
            value={pass}
            onChangeText={setPass}
            placeholder="••••••••"
            placeholderTextColor={C.mute}
            secureTextEntry
            style={styles.input}
            onSubmitEditing={onSignIn}
            returnKeyType="go"
          />
        </View>

        <Pressable
          onPress={onSignIn}
          disabled={loading}
          style={[styles.button, { backgroundColor: loading ? '#9CA3AF' : C.cyan }]}
        >
          {loading ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={C.white} size="small" />
              <Text style={styles.buttonText}>Signing in…</Text>
            </View>
          ) : (
            <Text style={styles.buttonText}>Sign In</Text>
          )}
        </Pressable>

        <Text style={styles.help}>
          Having trouble? Contact your QuikStor account administrator.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.white },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 48,
    paddingBottom: 32,
    paddingHorizontal: 28,
  },
  // QuikStor horizontal lockup is 230×40 (5.75:1); keep aspect ratio.
  logo: { width: 196, height: 34, marginBottom: 36 },
  title: { ...satoshi('700'), fontSize: 22, color: C.inkBlack, textAlign: 'center', marginBottom: 8 },
  subtitle: {
    ...satoshi('400'),
    fontSize: 14,
    color: C.mute,
    textAlign: 'center',
    marginBottom: 36,
    lineHeight: 22,
  },
  errorBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.redSoft,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  errorText: { ...satoshi('400'), fontSize: 13, color: C.red, flex: 1 },
  field: { width: '100%', marginBottom: 10 },
  label: { fontFamily: FF.poppinsSemiBold, fontSize: 12, color: C.slate, marginBottom: 6 },
  passLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  forgot: { ...satoshi('500'), fontSize: 13, color: C.cyanDark },
  input: {
    width: '100%',
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: C.line,
    borderRadius: 10,
    ...satoshi('400'),
    fontSize: 15,
    color: C.inkBlack,
    backgroundColor: C.white,
  },
  button: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  buttonText: { fontFamily: FF.poppinsBold, fontSize: 15, color: C.white },
  help: {
    marginTop: 24,
    ...satoshi('400'),
    fontSize: 13,
    color: C.mute,
    textAlign: 'center',
    lineHeight: 22,
  },
});
