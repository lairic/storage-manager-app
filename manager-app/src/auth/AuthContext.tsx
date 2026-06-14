/* Auth state for the app shell.
 *
 * - DEV_AUTH mode (no EXPO_PUBLIC_API_URL set): any non-empty email/password signs
 *   you in against the bundled mock data — lets the UI be tested without QuikStor.
 * - Live mode: POSTs credentials to the backend `/api/mobile/login`, which exchanges
 *   them for a QuikStor token and returns an app session token.
 *
 * The session persists in expo-secure-store, so the app auto-logs-in on relaunch
 * (handoff: "remember auth state"). */
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../api/client';
import { DEV_AUTH } from '../config';
import { clearSession, loadSession, saveSession, type Session } from './session';

interface AuthValue {
  /** True while restoring a persisted session on launch. */
  initializing: boolean;
  authed: boolean;
  session: Session | null;
  /** Throws on failure; the Login screen surfaces the message. */
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
}

const AuthCtx = createContext<AuthValue | null>(null);

interface LoginResponse {
  token: string;
  name?: string;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [initializing, setInitializing] = useState(true);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    loadSession()
      .then(setSession)
      .finally(() => setInitializing(false));
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      initializing,
      authed: !!session,
      session,
      signIn: async (email, password) => {
        if (!email || !password) {
          throw new Error('Please enter your email and password.');
        }
        let next: Session;
        if (DEV_AUTH) {
          // Dev login: accept any credentials, run on mock data.
          await new Promise((r) => setTimeout(r, 600));
          next = { token: 'dev', email, name: 'R. Lee' };
        } else {
          const res = await apiFetch<LoginResponse>('/api/mobile/login', {
            method: 'POST',
            body: { email, password },
          });
          next = { token: res.token, email, name: res.name };
        }
        await saveSession(next);
        setSession(next);
      },
      signOut: () => {
        clearSession();
        setSession(null);
      },
    }),
    [initializing, session]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
