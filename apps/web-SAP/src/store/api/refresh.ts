import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");
const NORMALIZED_BASE_URL = BASE_URL?.replace(/\/api$/i, "");

export const refreshApi = axios.create({
	baseURL: NORMALIZED_BASE_URL,
	withCredentials: true,
	headers: { "Content-Type": "application/json" },
});
