import { api } from "../../api/axios";
import type {
	CreateHrShiftInput,
	HrShift,
	HrShiftStatus,
	HrShiftStats,
	HrShiftType,
	UpdateHrShiftInput,
} from "./hr-shifts.type";

type ListAllParams = {
	activeOnly?: boolean;
};

function toHrShiftStats(input: any): HrShiftStats {
	const totalShifts =
		input?.totalShifts ??
		input?.total ??
		input?.totalCount ??
		input?.total_shifts ??
		input?.total_count ??
		input?.shiftsTotal ??
		0;
	const activeShifts =
		input?.activeShifts ??
		input?.active ??
		input?.activeCount ??
		input?.active_shifts ??
		input?.active_count ??
		input?.shiftsActive ??
		0;
	const totalEmployees =
		input?.totalEmployees ??
		input?.employees ??
		input?.employeesTotal ??
		input?.totalEmployee ??
		input?.total_employees ??
		input?.employees_count ??
		input?.totalEmployeesCount ??
		input?.total_employees_count ??
		0;

	return {
		totalShifts: Number(totalShifts) || 0,
		activeShifts: Number(activeShifts) || 0,
		totalEmployees: Number(totalEmployees) || 0,
	};
}

function inferShiftTypeFromName(value: unknown): HrShiftType | null {
	const name = String(value ?? "").trim().toLowerCase();
	if (!name) return null;
	if (name.includes("morning")) return "Morning";
	if (name.includes("evening")) return "Evening";
	if (name.includes("night")) return "Night";
	if (name.includes("flex")) return "Flexible";
	return null;
}

function normalizeShiftType(value: unknown, shiftName?: unknown): HrShiftType {
	const inferred = inferShiftTypeFromName(shiftName);
	switch (String(value ?? "")) {
		case "Morning":
		case "Evening":
		case "Night":
		case "Flexible":
			return value as HrShiftType;
		default:
			return inferred ?? "Flexible";
	}
}

function normalizeShiftStatus(value: unknown): HrShiftStatus {
	const asString = String(value);
	if (asString === "Active" || asString === "Inactive") return asString;
	if (typeof value === "boolean") return value ? "Active" : "Inactive";
	return "Active";
}

function formatMinutesDuration(value: unknown): string {
	const minutes = Number(value);
	if (!Number.isFinite(minutes) || minutes <= 0) return "";
	const h = Math.floor(minutes / 60);
	const m = Math.round(minutes % 60);
	if (m === 0) return `${h}h`;
	return `${h}h ${m}`;
}

function durationFromTimes(start: unknown, end: unknown): string {
	const startStr = typeof start === "string" ? start : "";
	const endStr = typeof end === "string" ? end : "";
	if (!startStr || !endStr) return "";

	const matchStart = startStr.match(/^(\d{1,2}):(\d{2})/);
	const matchEnd = endStr.match(/^(\d{1,2}):(\d{2})/);
	if (!matchStart || !matchEnd) return "";

	const startMinutes = Number(matchStart[1]) * 60 + Number(matchStart[2]);
	const endMinutes = Number(matchEnd[1]) * 60 + Number(matchEnd[2]);
	if (!Number.isFinite(startMinutes) || !Number.isFinite(endMinutes)) return "";

	const diff = endMinutes - startMinutes;
	if (diff <= 0) return "";
	return formatMinutesDuration(diff);
}

function toHrShift(input: any): HrShift {
	const id = input?.id ?? input?._id ?? input?.shiftId ?? input?.uuid ?? "";
	const name =
		input?.name ?? input?.shiftName ?? input?.title ?? "Untitled Shift";
	const branch =
		input?.branch?.name ??
		input?.branch ??
		input?.locationName ??
		input?.location ??
		input?.office ??
		"";
	const start =
		input?.timeStart ??
		input?.startTime ??
		input?.start_time ??
		input?.from ??
		"";
	const end =
		input?.timeEnd ?? input?.endTime ?? input?.end_time ?? input?.to ?? "";
	const duration =
		input?.duration ??
		input?.shiftDuration ??
		formatMinutesDuration(
			input?.durationMinutes ??
				input?.duration_minutes ??
				input?.durationMins ??
				undefined
		) ??
		durationFromTimes(start, end) ??
		"";
	const employees =
		input?.employees ??
		input?.employeeCount ??
		input?._count?.users ??
		input?.employeesAssigned ??
		input?.assignedEmployees ??
		input?.assignedEmployeesCount ??
		0;
	const status = input?.status ?? input?.active ?? input?.isActive ?? "Active";
	const type = input?.type ?? input?.shiftType ?? "Flexible";
	const isDefault =
		input?.isDefault ??
		input?.is_default ??
		input?.default ??
		input?.defaultShift ??
		input?.isDefaultShift ??
		false;
	const breakDurationMinutes =
		input?.breakDurationMinutes ??
		input?.break_duration_minutes ??
		input?.breakMinutes ??
		undefined;
	const lateThresholdMinutes =
		input?.lateThresholdMinutes ??
		input?.late_threshold_minutes ??
		input?.lateMinutes ??
		undefined;

	const normalizedStatus = normalizeShiftStatus(status);

	return {
		id,
		name,
		type: normalizeShiftType(type, name),
		isDefault: Boolean(isDefault),
		active: normalizedStatus === "Active",
		branch: String(branch ?? "") || "Main Office",
		timeStart: String(start ?? ""),
		timeEnd: String(end ?? ""),
		duration: String(duration ?? ""),
		employees: Number(employees) || 0,
		status: normalizedStatus,
		breakDurationMinutes:
			breakDurationMinutes === undefined
				? undefined
				: Number(breakDurationMinutes),
		lateThresholdMinutes:
			lateThresholdMinutes === undefined
				? undefined
				: Number(lateThresholdMinutes),
	};
}

function unwrapArray(payload: any): any[] {
	const maybe =
		payload?.data?.data?.data ??
		payload?.data?.data ??
		payload?.data ??
		payload?.results ??
		payload?.items ??
		payload;
	return Array.isArray(maybe) ? maybe : [];
}

function unwrapItem(payload: any): any {
	return (
		payload?.data?.data?.data ??
		payload?.data?.data ??
		payload?.data ??
		payload?.result ??
		payload?.item ??
		payload
	);
}

export const hrShiftsApi = {
	stats: async (): Promise<HrShiftStats> => {
		const res = await api.get("/api/shifts/stats");
		return toHrShiftStats(unwrapItem(res.data));
	},

	listAll: async (params: ListAllParams = {}): Promise<HrShift[]> => {
		const res = await api.get("/api/shifts", {
			params: {
				activeOnly: params.activeOnly,
			},
		});

		return unwrapArray(res.data).map(toHrShift);
	},

	create: async (input: CreateHrShiftInput): Promise<HrShift> => {
		const res = await api.post("/api/shifts", input);
		return toHrShift(unwrapItem(res.data));
	},

	update: async (
		id: string | number,
		input: UpdateHrShiftInput
	): Promise<HrShift> => {
		const res = await api.patch(`/api/shifts/${id}`, input);
		return toHrShift(unwrapItem(res.data));
	},

	delete: async (id: string | number): Promise<void> => {
		await api.delete(`/api/shifts/${id}`);
	},
};
