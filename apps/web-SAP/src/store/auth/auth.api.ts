  import axios from "axios";
  import type { LoginRequest, LoginResponse, NormalizedLoginResponse } from "./auth.type";


  const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

  if (!BASE_URL) throw new Error("[API] VITE_API_BASE_URL missing");

  const axiosInstance = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
  });

  export class ApiError extends Error {
    status: number;
    body: unknown; 
    constructor(status: number, body: unknown) {
      super(`API Error ${status}`);
      this.status = status;
      this.body = body;
    }
  }

  function handleAxiosError(err: unknown): never {
    if (axios.isAxiosError(err)) throw new ApiError(err.response?.status ?? 500, err.response?.data ?? err.message);
    throw err;
  }

 
  function normalizeLoginResponse(res: LoginResponse): NormalizedLoginResponse {
    if ("user" in res) return { user: res.user, accessToken: res.accessToken, refreshToken: res.refreshToken ?? null };
    return { user: res.data.user, accessToken: res.data.accessToken, refreshToken: res.data.refreshToken ?? null };
  }

  export type RefreshResponse = { accessToken: string; refreshToken?: string | null };

  export const authApi = {
    login: async (body: LoginRequest): Promise<NormalizedLoginResponse> => {
      try {
        const res = await axiosInstance.post<LoginResponse>("/api/auth/login", body);
        return normalizeLoginResponse(res.data);
      } catch (err) {
        handleAxiosError(err);
      }
    },

    refresh: async (refreshToken: string): Promise<RefreshResponse> => {
      try {
        const res = await axiosInstance.post<RefreshResponse>("/api/auth/refresh", { refreshToken });
        return res.data;
      } catch (err) {
        handleAxiosError(err);
      }
    },

    logout: async (): Promise<{ success: boolean; message?: string }> => {
      try {
        const res = await axiosInstance.post("/api/auth/logout");
        return res.data;
      } catch (err) {
        handleAxiosError(err);
      }
    },


  };
