import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
	fetchProfileApi,
	updateProfileApi,
	updateProfileAvatarApi,
} from "./profile.api";
import { useAuthStore } from "../../auth/auth.store";
import { useHrEmployeesStore } from "../../hr-dashboard/hrEmployees.store";
import { isHr } from "../../../services/roles.utils";
import type { AttendanceRecord } from "../../hr-dashboard/hrAttendance.store";
import type { ProfileUser, UpdateProfileRequest } from "./profile.types";
import { useUploadThing } from "../../../utils/uploadthing"; // ✅ FIXED IMPORT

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

		onMutate: async (body) => {
			await qc.cancelQueries({ queryKey: PROFILE_KEY });

			const previous = qc.getQueryData<ProfileUser>(PROFILE_KEY);

			qc.setQueryData<ProfileUser>(PROFILE_KEY, (current) => {
				const base = current ?? previous;
				return base ? { ...base, ...body } : base;
			});

			const auth = useAuthStore.getState();

			if (auth.user && body.name?.trim()) {
				auth.setUser({ ...auth.user, name: body.name });

				if (isHr(auth.user.role)) {
					useHrEmployeesStore.setState((state) => ({
						employees: state.employees.map((employee) =>
							String(employee.id) === String(auth.user?.id)
								? { ...employee, name: body.name }
								: employee
						),
					}));

					qc.setQueryData<AttendanceRecord[]>(
						["attendance-table"],
						(previousRows) => {
							if (!Array.isArray(previousRows)) return previousRows;
							return previousRows.map((row) =>
								String(row.id) === String(auth.user?.id)
									? { ...row, name: body.name }
									: row
							);
						}
					);
				}
			}

			return { previous };
		},

		onError: (_error, _body, context) => {
			if (context?.previous) {
				qc.setQueryData(PROFILE_KEY, context.previous);

				const auth = useAuthStore.getState();
				if (auth.user) {
					auth.setUser({
						...auth.user,
						name: context.previous.name,
					});
				}
			}
		},

		onSuccess: (updated) => {
			qc.setQueryData(PROFILE_KEY, updated);

			const auth = useAuthStore.getState();
			if (auth.user) {
				auth.setUser({
					...auth.user,
					name: updated.name ?? auth.user.name,
					avatar: updated.profileImage ?? auth.user.avatar, // ✅ FIXED
				});
			}

			qc.invalidateQueries({ queryKey: ["attendance-status"] });
			qc.invalidateQueries({ queryKey: ["mobile-home-stats"] });
			qc.invalidateQueries({ queryKey: ["history"] });
			qc.invalidateQueries({ queryKey: ["attendance-calendar"] });
			qc.invalidateQueries({ queryKey: PROFILE_KEY });
		},
	});
};

export const useUpdateProfileAvatarMutation = () => {
	const qc = useQueryClient();

	const { startUpload } = useUploadThing("imageUploader", {
		headers: () => ({
			Authorization: `Bearer ${useAuthStore.getState().accessToken}`,
		}),
	}); // ✅ FIXED

	return useMutation({
		mutationFn: async (file: File) => {
			// ✅ Upload
			const res = await startUpload([file]);

			if (!res || !res[0]?.ufsUrl) {
				throw new Error("Upload failed");
			}

			const fileUrl = res[0].ufsUrl; // ✅ FIXED

			// ✅ Send to backend
			return updateProfileAvatarApi(fileUrl);
		},

		onSuccess: (updated) => {
			qc.setQueryData(PROFILE_KEY, updated);

			const auth = useAuthStore.getState();
			if (auth.user) {
				auth.setUser({
					...auth.user,
					avatar: updated.profileImage ?? auth.user.avatar, // ✅ FIXED
				});
			}

			if (auth.user && isHr(auth.user.role)) {
				void useHrEmployeesStore.getState().fetchEmployees({
					force: true,
					silent: true,
				});

				qc.invalidateQueries({ queryKey: ["attendance-table"] });
				void qc.refetchQueries({
					queryKey: ["attendance-table"],
					type: "active",
				});
			}

			qc.invalidateQueries({ queryKey: ["attendance-status"] });
			qc.invalidateQueries({ queryKey: ["mobile-home-stats"] });
			qc.invalidateQueries({ queryKey: ["history"] });
			qc.invalidateQueries({ queryKey: ["attendance-calendar"] });
			qc.invalidateQueries({ queryKey: PROFILE_KEY });
		},
	});
};
