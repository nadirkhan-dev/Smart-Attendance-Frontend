import { create } from "zustand";
import type { AuthUser } from "./auth.type";

interface PersistedAuth {
	user: AuthUser | null;
	accessToken: string | null;
	refreshToken: string | null;
}

const KEY = "webSAP_auth_v1";

export interface AuthState extends PersistedAuth {
	setSession: (payload: PersistedAuth) => void;
	setUser: (user: AuthUser) => void;
	clearSession: () => void;
}

function loadFromStorage(): PersistedAuth | null {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return null;
		return JSON.parse(raw) as PersistedAuth;
	} catch {
		return null;
	}
}

export const useAuthStore = create<AuthState>((set) => {
	const cached = loadFromStorage();

	return {
		user: cached?.user ?? null,
		refreshToken: cached?.refreshToken ?? null,
		accessToken: cached?.accessToken ?? null,

		setSession: ({ user, accessToken, refreshToken }) => {
			const next: PersistedAuth = { user, accessToken, refreshToken };
			localStorage.setItem(KEY, JSON.stringify(next));
			set(next);
		},

		setUser: (user) =>
			set((state) => {
				const next = { ...state, user };
				localStorage.setItem(KEY, JSON.stringify(next));
				return next;
			}),

		clearSession: () => {
			try {
				localStorage.removeItem(KEY);
			} catch {
				// ignore storage failures (blocked/disabled storage)
			}
			set({ user: null, accessToken: null, refreshToken: null });
		},
	};
});
