import { api } from "../api/axios";

export async function registerFcmToken(token: string) {
	await api.post("/api/fcm/register", { token });
}
