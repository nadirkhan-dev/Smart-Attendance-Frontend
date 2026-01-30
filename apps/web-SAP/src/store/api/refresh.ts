import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

export const refreshApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});
