import axios from "axios";
import { useAuthStore } from "../../store/auth/auth.store";

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

if (!BASE_URL) {
  throw new Error(
    "[API] VITE_API_BASE_URL is missing.\n" +
      "1) Create .env.local in the root\n" +
      "2) Add: VITE_API_BASE_URL=http://localhost:8000\n" +
      "3) Restart dev server"
  );
}

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token && config.headers) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});
