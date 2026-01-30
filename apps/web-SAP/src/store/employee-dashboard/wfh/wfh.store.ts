import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { wfhApi } from "./wfh.api";
import type { CreateWfhRequest } from "./wfh.type";

export const wfhKeys = {
	me: ["wfh", "me"] as const,
};

export function useMyWfhRequests() {
	return useQuery({
		queryKey: wfhKeys.me,
		queryFn: wfhApi.listMyRequests,
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});
}

export function useCreateWfh() {
	const qc = useQueryClient();

	return useMutation({
		mutationFn: (body: CreateWfhRequest) => wfhApi.create(body),
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: wfhKeys.me });
		},
	});
}
