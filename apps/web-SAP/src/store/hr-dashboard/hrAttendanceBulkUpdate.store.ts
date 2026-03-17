// store/hr-dashboard/hrAttendance.store.ts
import {
	useMutation,
	useQueryClient,
	UseMutationResult,
} from "@tanstack/react-query";
import { api } from "../api/axios";
import toast from "react-hot-toast";

export interface BulkUpdatePayload {
	userIds: string[];
	updates: {
		department?: string;
		location?: string;
		status?: "Present" | "Absent" | "Late" | "Missing Checkout";
	};
}

export const useBulkUpdateAttendance = (): UseMutationResult<
	any,
	unknown,
	BulkUpdatePayload
> => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (payload: BulkUpdatePayload) => {
			if (!payload.userIds.length) {
				throw new Error("No users selected");
			}
			if (
				!payload.updates.department &&
				!payload.updates.location &&
				!payload.updates.status
			) {
				throw new Error("Nothing to update");
			}
			const res = await api.post("/api/users/bulk-update", payload);
			return res.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["attendance-table"] });
		},
		onError: (error: any) => {
			console.error("Bulk update failed:", error);
			toast.error(error?.message || "Failed to update users");
		},
	});
};
