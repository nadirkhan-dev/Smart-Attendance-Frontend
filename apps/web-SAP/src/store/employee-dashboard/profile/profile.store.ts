import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
	fetchProfileApi,
	updateProfileApi,
	updateProfileAvatarApi,
} from "./profile.api";
import { useAuthStore } from "../../auth/auth.store";
import type { UpdateProfileRequest } from "./profile.types";

export const PROFILE_KEY = ["profile-me"];

export const useProfileQuery = () =>
	useQuery({
		queryKey: PROFILE_KEY,
		queryFn: fetchProfileApi,
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});

export const useUpdateProfileMutation = () => {
	const qc = useQueryClient();

	return useMutation({
		mutationFn: (body: UpdateProfileRequest) => updateProfileApi(body),
		onSuccess: (updated) => {
			qc.setQueryData(PROFILE_KEY, updated);

			const auth = useAuthStore.getState();
			if (auth.user) {
				auth.setUser({ ...auth.user, name: updated.name });
			}

			qc.invalidateQueries({ queryKey: PROFILE_KEY });
		},
	});
};

export const useUpdateProfileAvatarMutation = () => {
	const qc = useQueryClient();

	return useMutation({
		mutationFn: (file: File) => updateProfileAvatarApi(file),
		onSuccess: (updated) => {
			qc.setQueryData(PROFILE_KEY, updated);

			const auth = useAuthStore.getState();
			if (auth.user && updated.name) {
				auth.setUser({ ...auth.user, name: updated.name });
			}

			qc.invalidateQueries({ queryKey: PROFILE_KEY });
		},
	});
};
