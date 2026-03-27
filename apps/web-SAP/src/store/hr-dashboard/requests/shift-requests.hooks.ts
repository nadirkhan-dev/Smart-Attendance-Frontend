import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { shiftRequestsApi } from "./shift-requests.api";

export const useShiftRequests = (params?: {
	status?: string;
	page?: number;
	limit?: number;
}) =>
	useQuery({
		queryKey: ["shift-requests", params],
		queryFn: () => shiftRequestsApi.listAll(params),
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: true,
	});

export const useReviewShiftRequest = () => {
	const qc = useQueryClient();

	return useMutation({
		mutationFn: ({
			id,
			status,
			hrFeedback,
		}: {
			id: string;
			status: "APPROVED" | "REJECTED";
			hrFeedback?: string;
		}) => shiftRequestsApi.review(id, { status, hrFeedback }),
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["shift-requests"] });
			// Combined list view also includes WFH requests; keep it in sync.
			qc.invalidateQueries({ queryKey: ["hr-requests"] });
		},
	});
};
