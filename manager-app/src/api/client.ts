/* Thin fetch wrapper around the Next.js backend-for-frontend.
 *
 * Attaches the app session token as a Bearer header and normalizes errors. The
 * 401 TOKEN_EXPIRED contract mirrors the existing web app (`src/app/api/*`); the
 * caller (React Query / AuthContext) decides whether to trigger the reconnect UX. */
import { API_BASE_URL } from '../config';

export class ApiError extends Error {
  status: number;
  code?: string;
  constructor(status: number, message: string, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export async function apiFetch<T>(
  path: string,
  opts: { token?: string; method?: string; body?: unknown; headers?: Record<string, string> } = {}
): Promise<T> {
  const { token, method = 'GET', body, headers = {} } = opts;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data: any = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: text };
    }
  }

  if (!res.ok) {
    throw new ApiError(res.status, data?.error || res.statusText, data?.code);
  }
  return data as T;
}
