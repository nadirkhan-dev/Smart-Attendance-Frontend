import { useEffect } from "react";
import { useAuthStore } from "./auth.store";
import { authApi } from "./auth.api";

export function useAuthInit() {
  const { user, accessToken, refreshToken, setSession, clearSession } =
    useAuthStore();

  useEffect(() => {
    // if accessToken already exists, no need to refresh
    if (accessToken) return;

    // if missing stored session, do nothing
    if (!refreshToken || !user) return;

    authApi
      .refresh(refreshToken)
      .then((res) => {
        setSession({
          user,
          accessToken: res.accessToken,
          refreshToken: res.refreshToken ?? refreshToken,
        });
      })
      .catch(() => {
        clearSession();
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
