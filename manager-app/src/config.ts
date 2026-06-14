/* Runtime configuration.
 *
 * Set EXPO_PUBLIC_API_URL (e.g. in a .env file or EAS env) to point the app at the
 * Next.js backend-for-frontend. When it's unset, the app runs in DEV_AUTH mode:
 * any non-empty email/password logs you in against the bundled mock data, so the
 * UI is fully testable without a live QuikStor connection.
 *
 * Once the backend `/api/mobile/login` endpoint exists, set EXPO_PUBLIC_API_URL and
 * dev mode turns off automatically. */

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

/** No backend configured → use the local dev login + mock data. */
export const DEV_AUTH = API_BASE_URL.length === 0;
