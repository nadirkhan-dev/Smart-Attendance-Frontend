import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { isAxiosError } from "axios";
import { login as loginApi } from "@/api/auth.api";
import {
  clearAuthStorage,
  getStoredToken,
  getStoredUser,
  setStoredToken,
  setStoredRefreshToken,
  setStoredUser,
  type AuthUser,
} from "@/lib/auth-storage";

interface LoginInput {
  email: string;
  password: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => getStoredToken());
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());

  const login = async ({ email, password }: LoginInput) => {
    try {
      const result = await loginApi({ email, password });
      setStoredToken(result.token);
      if (result.refreshToken) {
        setStoredRefreshToken(result.refreshToken);
      }
      setStoredUser(result.user);
      setToken(result.token);
      setUser(result.user);
    } catch (error) {
      if (isAxiosError(error)) {
        const message =
          (error.response?.data as { message?: string } | undefined)?.message ||
          "Login failed";
        throw new Error(message);
      }
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("Login failed");
    }
  };

  const logout = () => {
    clearAuthStorage();
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [user, token],
  );

  useEffect(() => {
    const onLogout = () => logout();
    window.addEventListener("auth:logout", onLogout);
    return () => window.removeEventListener("auth:logout", onLogout);
  }, []);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
