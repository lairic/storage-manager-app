/* Persisted auth session, stored in the device secure enclave (expo-secure-store). */
import * as SecureStore from 'expo-secure-store';

const KEY = 'qs_session';

export interface Session {
  /** App session token (Bearer) issued by the backend, or 'dev' in dev mode. */
  token: string;
  email: string;
  /** Display name / initials for the header + profile, when known. */
  name?: string;
}

export async function loadSession(): Promise<Session | null> {
  try {
    const raw = await SecureStore.getItemAsync(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export async function saveSession(session: Session): Promise<void> {
  await SecureStore.setItemAsync(KEY, JSON.stringify(session));
}

export async function clearSession(): Promise<void> {
  await SecureStore.deleteItemAsync(KEY);
}
