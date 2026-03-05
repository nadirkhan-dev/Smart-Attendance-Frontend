import { Role } from "../../types/roles";

/* ========================= AUTH USER ========================= */
export interface AuthUser {
	id: string;
	email: string;
	role: Role;
	name?: string | null;
	createdAt: string;
}

/* ========================= LOGIN ========================= */
export interface LoginRequest {
	email: string;
	password: string;
}

/**
 * Backend may return:
 * 1) flat response
 * 2) wrapped in { success, data }
 */
export type LoginResponse =
	| {
			accessToken: string;
			refreshToken: string;
			user: AuthUser;
	  }
	| {
			success: boolean;
			data: {
				accessToken: string;
				refreshToken: string;
				user: AuthUser;
			};
	  };

/* ========================= NORMALIZED LOGIN ========================= */
export interface NormalizedLoginResponse {
	accessToken: string;
	refreshToken: string | null;
	user: AuthUser;
}

/* ========================= REFRESH ========================= */
export interface RefreshRequest {
	refreshToken: string;
}

export interface RefreshResponse {
	accessToken: string;
	refreshToken?: string;
	user: AuthUser;
}

/* ========================= LOGOUT ========================= */
export interface LogoutResponse {
	success: boolean;
	message?: string;
}

/* ========================= ME ========================= */
export interface MeResponse {
	id: string;
	email: string;
	role: Role;
	name?: string | null;
}

export interface ForgotPasswordRequest {
	email: string;
}

export interface ForgotPasswordResponse {
	message: string;
}

export interface ResetPasswordRequest {
	token: string;
	password: string;
}
