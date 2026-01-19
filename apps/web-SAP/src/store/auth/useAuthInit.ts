// src/store/auth/auth.init.ts
import { useEffect } from "react";
import { authApi } from "./auth.api";
import { useAuthStore } from "./auth.store";

export function useAuthInit() {
  const setUser = useAuthStore((s) => s.setUser);
  const accessToken = useAuthStore((s) => s.accessToken);

  useEffect(() => {
    if (!accessToken) return;

    let cancelled = false;

    (async () => {
      try {
        const me = await authApi.me();
        if (!cancelled) setUser(me);
      } catch {
        // Silent fail, token may be invalid
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [accessToken, setUser]);
}
