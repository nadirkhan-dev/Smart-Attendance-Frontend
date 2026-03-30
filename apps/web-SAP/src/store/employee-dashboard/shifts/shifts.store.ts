import { useQuery } from "@tanstack/react-query";
import { shiftRequestsApi } from "./shifts.api";

export type ShiftUi = {
	id: string;
	altIds?: string[];
	name: string;
	time: string;
	active?: boolean;
	note?: string | null;
	duration?: string | null;
};

export type ShiftRequestStatus = "pending" | "approved" | "rejected";

export type ShiftRequestUi = {
	id: string | number;
	status: ShiftRequestStatus;
	requestedOn: string;
	from: { name: string; time: string };
	to: { name: string; time: string };
	effectiveFrom: string;
	hrFeedback?: string;
};

export const shiftRequestKeys = {
	all: ["shift-requests", "me"] as const,
	shifts: ["shifts", "available"] as const,
};

function toStatus(value: unknown): ShiftRequestStatus {
	const normalized = String(value ?? "")
		.trim()
		.toLowerCase()
		.replace(/_/g, "-");
	if (normalized === "approved") return "approved";
	if (normalized === "rejected") return "rejected";
	return "pending";
}

function safeText(value: unknown, fallback = ""): string {
	if (typeof value === "string") return value;
	if (typeof value === "number") return String(value);
	return fallback;
}

function pickList(payload: unknown): any[] {
	if (Array.isArray(payload)) return payload;
	if (payload && typeof payload === "object") {
		const obj = payload as Record<string, unknown>;
		if (Array.isArray(obj["items"])) return obj["items"] as any[];
		if (Array.isArray(obj["rows"])) return obj["rows"] as any[];
		if (Array.isArray(obj["data"])) return obj["data"] as any[];
	}
	return [];
}

function normalizeShiftRequest(item: any): ShiftRequestUi {
	const createdAt =
		item?.requestedOn ??
		item?.requestedAt ??
		item?.createdAt ??
		item?.updatedAt ??
		new Date().toISOString();

	const effectiveFrom =
		item?.effectiveFrom ??
		item?.effectiveDate ??
		item?.effectiveOn ??
		item?.startDate ??
		item?.date ??
		item?.requestedDate ??
		"";

	const fromName =
		item?.from?.name ??
		item?.currentShift?.name ??
		item?.currentShiftName ??
		"";
	const fromTime =
		item?.from?.time ??
		item?.currentShift?.time ??
		item?.currentShiftTime ??
		"";

	const toName =
		item?.to?.name ??
		item?.requestedShift?.name ??
		item?.requestedShiftName ??
		"";
	const toTime =
		item?.to?.time ??
		item?.requestedShift?.time ??
		item?.requestedShiftTime ??
		"";

	return {
		id: item?.id ?? item?._id ?? item?.requestId ?? createdAt,
		status: toStatus(item?.status),
		requestedOn: safeText(createdAt),
		from: { name: safeText(fromName), time: safeText(fromTime) },
		to: { name: safeText(toName), time: safeText(toTime) },
		effectiveFrom: safeText(effectiveFrom),
		hrFeedback: safeText(
			item?.hrFeedback ?? item?.hr_comment ?? item?.comment ?? item?.feedback
		),
	};
}

export function useMyShiftRequests() {
	return useQuery({
		queryKey: shiftRequestKeys.all,
		queryFn: () => shiftRequestsApi.listMyRequests(),
		select: (raw) => {
			const payload =
				raw?.data?.data ??
				raw?.data?.data?.data ??
				raw?.data ??
				raw?.items ??
				raw;
			return pickList(payload).map(normalizeShiftRequest);
		},
		staleTime: 1000 * 30,
		gcTime: 1000 * 60 * 5,
		refetchOnWindowFocus: false,
		refetchOnMount: true,
	});
}

function normalizeShift(item: any): ShiftUi {
	const isUuid = (value: string) =>
		/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
			value
		);

	// Prefer explicit shift identifiers; do NOT scan arbitrary nested UUIDs because
	// those can include unrelated ids (org/user/etc), which breaks POST /shift-requests.
	const candidateIdsRaw = [
		item?.id,
		item?._id,
		item?.uuid,
		item?.shift?.id,
		item?.shift?.uuid,
		item?.shiftId,
		item?.shift?.shiftId,
		item?.requestedShiftId,
	];

	const candidateIds = candidateIdsRaw
		.map((v) => (v ? String(v).trim() : ""))
		.filter(Boolean);

	const uuidIds = Array.from(new Set(candidateIds)).filter(isUuid);
	const id = uuidIds[0] ?? "";
	const name = String(
		item?.shift?.name ?? item?.name ?? item?.title ?? item?.shiftName ?? "Shift"
	);

	const start =
		item?.shift?.startTime ??
		item?.startTime ??
		item?.startsAt ??
		item?.start ??
		item?.from ??
		null;
	const end =
		item?.shift?.endTime ??
		item?.endTime ??
		item?.endsAt ??
		item?.end ??
		item?.to ??
		null;

	const time =
		typeof item?.time === "string"
			? item.time
			: start && end
				? `${start} - ${end}`
				: "";

	return {
		id,
		altIds: uuidIds.slice(1),
		name,
		time,
		active: Boolean(item?.shift?.active ?? item?.active ?? true),
		note: item?.shift?.note ?? item?.note ?? null,
		duration: item?.shift?.duration ?? item?.duration ?? null,
	};
}

export function useAvailableShifts() {
	return useQuery({
		queryKey: shiftRequestKeys.shifts,
		queryFn: () => shiftRequestsApi.listAvailableShifts(),
		select: (raw) => {
			const payload =
				raw?.data?.data ??
				raw?.data?.data?.data ??
				raw?.data ??
				raw?.items ??
				raw;
			return pickList(payload)
				.map(normalizeShift)
				.filter((s: ShiftUi) => Boolean(s.id));
		},
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});
}
