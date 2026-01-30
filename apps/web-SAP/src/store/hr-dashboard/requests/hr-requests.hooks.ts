import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { hrRequestsApi } from "./hr-requests.api";

export const useHrRequests = () =>
	useQuery({
		queryKey: ["hr-requests"],
		queryFn: hrRequestsApi.listAll,
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});

export const useUpdateHrRequestStatus = () => {
	const qc = useQueryClient();

	return useMutation({
		mutationFn: ({
			id,
			status,
			comment,
		}: {
			id: string;
			status: "APPROVED" | "REJECTED";
			comment?: string;
		}) => hrRequestsApi.updateStatus(id, status, comment),
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["hr-requests"] });
		},
	});
};
