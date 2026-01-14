import { create } from "zustand";
import type { AuthUser } from "./auth.type";

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;

  setSession: (payload: { user: AuthUser; accessToken: string; refreshToken: string | null }) => void;
  clearSession: () => void;
};

const KEY = "webSAP_auth_v1";

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Pick<AuthState, "user" | "accessToken" | "refreshToken">) : null;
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

    setSession: ({ user, accessToken, refreshToken }) =>
      set(() => {
        const next = { user, accessToken, refreshToken };
        localStorage.setItem(KEY, JSON.stringify(next));
        console.log("token in store:", useAuthStore.getState().accessToken);
console.log("token in localStorage:", localStorage.getItem("webSAP_auth_v1"));

        return next;
        
      }),

    clearSession: () =>
      set(() => {
        localStorage.removeItem(KEY);
        return { user: null, accessToken: null, refreshToken: null };
      }),
  };
});
