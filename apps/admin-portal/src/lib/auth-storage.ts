export const AUTH_TOKEN_KEY = "accessToken";
export const AUTH_REFRESH_TOKEN_KEY = "refreshToken";
export const AUTH_USER_KEY = "authUser";
export const LEGACY_AUTH_STORE_KEY = "webSAP_auth_v1";

export interface AuthUser {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
}

interface LegacyAuthStore {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
}

function readLegacyStore(): LegacyAuthStore | null {
  try {
    const raw = localStorage.getItem(LEGACY_AUTH_STORE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as LegacyAuthStore;
  } catch {
    return null;
  }
}

function writeLegacyStore(patch: Partial<LegacyAuthStore>) {
  const current = readLegacyStore() ?? {
    user: null,
    accessToken: null,
    refreshToken: null,
  };
  const next = { ...current, ...patch };
  localStorage.setItem(LEGACY_AUTH_STORE_KEY, JSON.stringify(next));
}

export function getStoredToken() {
  const direct =
    localStorage.getItem(AUTH_TOKEN_KEY) ||
    localStorage.getItem("token") ||
    localStorage.getItem("jwt");

  if (direct) return direct;
  return readLegacyStore()?.accessToken ?? null;
}

export function setStoredToken(token: string) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  writeLegacyStore({ accessToken: token });
}

export function clearStoredToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem("token");
  localStorage.removeItem("jwt");
  writeLegacyStore({ accessToken: null });
}

export function getStoredRefreshToken() {
  return (
    localStorage.getItem(AUTH_REFRESH_TOKEN_KEY) ||
    readLegacyStore()?.refreshToken ||
    null
  );
}

export function setStoredRefreshToken(token: string) {
  localStorage.setItem(AUTH_REFRESH_TOKEN_KEY, token);
  writeLegacyStore({ refreshToken: token });
}

export function clearStoredRefreshToken() {
  localStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
  writeLegacyStore({ refreshToken: null });
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(AUTH_USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function setStoredUser(user: AuthUser) {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  writeLegacyStore({ user });
}

export function clearStoredUser() {
  localStorage.removeItem(AUTH_USER_KEY);
  writeLegacyStore({ user: null });
}

export function clearAuthStorage() {
  clearStoredToken();
  clearStoredRefreshToken();
  clearStoredUser();
}
