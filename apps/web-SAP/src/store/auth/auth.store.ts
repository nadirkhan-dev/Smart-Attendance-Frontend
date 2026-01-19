import { create } from "zustand";
import type { AuthUser } from "./auth.type";

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;

  setSession: (payload: { user: AuthUser; accessToken: string; refreshToken: string | null }) => void;
  setUser: (user: AuthUser) => void;
  clearSession: () => void;
};

const KEY = "webSAP_auth_v1";

function load(): Pick<AuthState, "user" | "accessToken" | "refreshToken"> | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);

    if (
      parsed &&
      typeof parsed === "object" &&
      "user" in parsed &&
      "accessToken" in parsed &&
      "refreshToken" in parsed
    ) {
      return parsed as Pick<AuthState, "user" | "accessToken" | "refreshToken">;
    }

    return null;
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>((set) => {
  const cached = load();

  return {
    user: cached?.user ?? null,
    accessToken: cached?.accessToken ?? null,
    refreshToken: cached?.refreshToken ?? null,

    setSession: ({ user, accessToken, refreshToken }) => {
      const next = { user, accessToken, refreshToken };
      localStorage.setItem(KEY, JSON.stringify(next));
      set(() => next);
    },

    setUser: (user) => {
      set((state) => {
        const next = { ...state, user };
        localStorage.setItem(KEY, JSON.stringify(next));
        return next;
      });
    },

    clearSession: () => {
      localStorage.removeItem(KEY);
      set(() => ({ user: null, accessToken: null, refreshToken: null }));
    },
  };
});
