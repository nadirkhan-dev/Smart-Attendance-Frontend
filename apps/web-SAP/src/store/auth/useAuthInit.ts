import { useEffect } from "react";
import { authApi } from "./auth.api";
import { useAuthStore } from "./auth.store";

export function useAuthInit() {
  const { user, refreshToken, setUser } = useAuthStore();

  useEffect(() => {
    if (!refreshToken || !user) return;

    authApi
      .me()
      .then((me) => setUser({ ...user, ...me }))
      .catch(() => {});
  }, [refreshToken]);
}
