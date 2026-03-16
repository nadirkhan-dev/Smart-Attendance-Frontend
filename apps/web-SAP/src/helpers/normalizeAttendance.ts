import { AttendanceStatusData } from "../components/employee-dashboard/types/attendanceStatus";

export function normalizeAttendanceStatus(api: any): AttendanceStatusData {
	type AttendanceEntry = { type?: unknown; timestamp?: unknown };

	const entries: AttendanceEntry[] = Array.isArray(api?.entries)
		? api.entries
		: [];

	const getLatestTimestamp = (entryType: "STEP_IN" | "STEP_OUT") => {
		let latest: string | undefined;
		let latestMs = -Infinity;

		for (const entry of entries) {
			if (entry?.type !== entryType) continue;
			if (typeof entry.timestamp !== "string") continue;

			const ms = Date.parse(entry.timestamp);
			if (Number.isNaN(ms)) continue;
			if (ms <= latestMs) continue;

			latestMs = ms;
			latest = entry.timestamp;
		}

		return latest;
	};

	return {
		attendanceStatus: api?.checkedOut
			? "checked-out"
			: api?.checkedIn
				? "checked-in"
				: "not-started",

		checkInTime: api?.checkInTime ?? undefined,
		stepInTime: getLatestTimestamp("STEP_IN"),
		stepOutTime: getLatestTimestamp("STEP_OUT"),
		location: api?.checkInLocation ?? "Main Office",
		isSteppedOut: Boolean(api?.isSteppedOut),
	};
}
