import { AttendanceStatusData } from "../components/employee-dashboard/types/attendanceStatus";

export function normalizeAttendanceStatus(api: any): AttendanceStatusData {
	type AttendanceEntry = { type?: unknown; timestamp?: unknown };

	const entries: AttendanceEntry[] = Array.isArray(api?.entries)
		? api.entries
		: [];

	const checkInStartMs =
		typeof api?.checkInTime === "string"
			? Date.parse(api.checkInTime)
			: Number.NaN;
	const hasValidCheckInStart = !Number.isNaN(checkInStartMs);

	const sorted = entries
		.map((entry) => {
			if (!entry || typeof entry.timestamp !== "string") return undefined;
			const ms = Date.parse(entry.timestamp);
			if (Number.isNaN(ms)) return undefined;
			if (hasValidCheckInStart && ms < checkInStartMs) return undefined;
			return { entry, ms };
		})
		.filter(Boolean)
		.sort((a, b) => (a!.ms as number) - (b!.ms as number));

	let stepOutTime: string | undefined;
	let stepOutMs = -Infinity;
	let stepInTime: string | undefined;
	let stepInMs = -Infinity;

	let sawStepOut = false;
	for (const item of sorted) {
		const entry = item!.entry;
		const ms = item!.ms as number;

		if (entry.type === "STEP_OUT") {
			sawStepOut = true;
			if (ms > stepOutMs) {
				stepOutMs = ms;
				stepOutTime = entry.timestamp as string;
			}
			continue;
		}

		if (entry.type === "STEP_IN") {
			if (!sawStepOut) continue;
			if (ms > stepInMs) {
				stepInMs = ms;
				stepInTime = entry.timestamp as string;
			}
		}
	}

	return {
		attendanceStatus: api?.checkedOut
			? "checked-out"
			: api?.checkedIn
				? "checked-in"
				: "not-started",

		checkInTime: api?.checkInTime ?? undefined,
		stepInTime,
		stepOutTime,
		location: api?.checkInLocation ?? "Main Office",
		isSteppedOut: Boolean(api?.isSteppedOut),
	};
}
