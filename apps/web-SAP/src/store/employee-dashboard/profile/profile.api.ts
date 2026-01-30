import { api } from "../../api/axios";
import type {
	ChangePasswordRequest,
	ChangePasswordResponse,
	ProfileResponse,
	ProfileUser,
	UpdateProfileRequest,
	UpdateProfileResponse,
} from "./profile.types";

// ----------------- Fetch Profile -----------------
export const fetchProfileApi = async (): Promise<ProfileUser> => {
	const res = await api.get<ProfileResponse>("/api/users/me");
	return res.data.data;
};

// ----------------- Update Profile (name, contact) -----------------
export const updateProfileApi = async (
	body: UpdateProfileRequest
): Promise<ProfileUser> => {
	const res = await api.put<UpdateProfileResponse>("/api/users/me", body);
	return res.data.data;
};

// ----------------- Change Password -----------------
export const changePasswordApi = async (
	body: ChangePasswordRequest
): Promise<ChangePasswordResponse> => {
	const res = await api.put<ChangePasswordResponse>(
		"/api/users/me/password",
		body
	);
	return res.data;
};
