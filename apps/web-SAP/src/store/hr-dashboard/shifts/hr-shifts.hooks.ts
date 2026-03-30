import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { hrShiftsApi } from "./hr-shifts.api";
import type {
	CreateHrShiftInput,
	HrShift,
	UpdateHrShiftInput,
} from "./hr-shifts.type";

export const useHrShiftStats = () =>
	useQuery({
		queryKey: ["hr-shift-stats"],
		queryFn: () => hrShiftsApi.stats(),
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});

export const useHrShifts = (params: { activeOnly?: boolean } = {}) =>
	useQuery({
		queryKey: ["hr-shifts", params],
		queryFn: () => hrShiftsApi.listAll(params),
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});

export const useCreateHrShift = () => {
	const qc = useQueryClient();

	return useMutation({
		mutationFn: (input: CreateHrShiftInput) => hrShiftsApi.create(input),
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["hr-shifts"] });
			qc.invalidateQueries({ queryKey: ["hr-shift-stats"] });
		},
	});
};

export const useUpdateHrShift = () => {
	const qc = useQueryClient();

	const formatMinutesDuration = (value: unknown) => {
		const minutes = Number(value);
		if (!Number.isFinite(minutes) || minutes <= 0) return "";
		const h = Math.floor(minutes / 60);
		const m = Math.round(minutes % 60);
		if (m === 0) return `${h}h`;
		return `${h}h ${m}`;
	};

	return useMutation({
		mutationFn: ({
			id,
			input,
		}: {
			id: string | number;
			input: UpdateHrShiftInput;
		}) => hrShiftsApi.update(id, input),
		onMutate: async ({ id, input }) => {
			await qc.cancelQueries({ queryKey: ["hr-shifts"] });

			const snapshots = qc.getQueriesData<HrShift[]>({
				queryKey: ["hr-shifts"],
			});

			qc.setQueriesData<HrShift[]>({ queryKey: ["hr-shifts"] }, (previous) => {
				if (!previous) return previous;
				const isDefaultUpdate =
					typeof (input as any).isDefault === "boolean"
						? Boolean((input as any).isDefault)
						: null;

				return previous.map((s) =>
					String(s.id) === String(id)
						? {
								...s,
								name: input.name ?? s.name,
								type: (input as any).type ?? s.type,
								branch: (input as any).locationName ?? s.branch,
								timeStart: input.startTime ?? s.timeStart,
								timeEnd: input.endTime ?? s.timeEnd,
								duration:
									typeof (input as any).durationMinutes === "number"
										? formatMinutesDuration((input as any).durationMinutes)
										: s.duration,
								employees:
									typeof (input as any).employeeCount === "number"
										? (input as any).employeeCount
										: s.employees,
								status:
									typeof (input as any).active === "boolean"
										? (input as any).active
											? "Active"
											: "Inactive"
										: s.status,
								active:
									typeof (input as any).active === "boolean"
										? Boolean((input as any).active)
										: s.active,
								isDefault:
									isDefaultUpdate === null ? s.isDefault : isDefaultUpdate,
							}
						: isDefaultUpdate === true
							? { ...s, isDefault: false }
							: s
				);
			});

			return { snapshots };
		},
		onError: (_error, _variables, context) => {
			for (const [key, data] of context?.snapshots ?? []) {
				qc.setQueryData(key, data);
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["hr-shifts"] });
			qc.invalidateQueries({ queryKey: ["hr-shift-stats"] });
		},
	});
};

export const useDeleteHrShift = () => {
	const qc = useQueryClient();

	return useMutation({
		mutationFn: (id: string | number) => hrShiftsApi.delete(id),
		onMutate: async (id) => {
			await qc.cancelQueries({ queryKey: ["hr-shifts"] });

			const snapshots = qc.getQueriesData<HrShift[]>({
				queryKey: ["hr-shifts"],
			});

			qc.setQueriesData<HrShift[]>({ queryKey: ["hr-shifts"] }, (previous) => {
				if (!previous) return previous;
				return previous.filter((s) => String(s.id) !== String(id));
			});

			return { snapshots };
		},
		onError: (_error, _variables, context) => {
			for (const [key, data] of context?.snapshots ?? []) {
				qc.setQueryData(key, data);
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["hr-shift-stats"] });
		},
		// Backend appears to soft-delete (mark as inactive). Avoid refetching here,
		// otherwise the "deleted" shift can immediately reappear as Inactive.
	});
};
