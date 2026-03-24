type StepEventType = "STEP_IN" | "STEP_OUT";

type AttendanceStatusApiLike = {
	checkInTime?: unknown;
	checkOutTime?: unknown;
	checkedOutTime?: unknown;
	checkOutAt?: unknown;
	checkedOut?: unknown;
	entries?: unknown;
};

type AttendanceEntryLike = {
	type?: unknown;
	timestamp?: unknown;
	createdAt?: unknown;
};

const formatHms = (ms: number) => {
	const totalSeconds = Math.max(0, Math.floor(ms / 1000));
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	const hh = String(hours).padStart(2, "0");
	const mm = String(minutes).padStart(2, "0");
	const ss = String(seconds).padStart(2, "0");
	return `${hh}:${mm}:${ss}`;
};

const getCheckOutTime = (raw: AttendanceStatusApiLike) => {
	if (typeof raw?.checkOutTime === "string") return raw.checkOutTime;
	if (typeof raw?.checkedOutTime === "string") return raw.checkedOutTime;
	if (typeof raw?.checkOutAt === "string") return raw.checkOutAt;
	return undefined;
};

/**
 * Derives total break duration (STEP_OUT -> STEP_IN) for the current day/session.
 * - Ignores STEP_IN events before the first STEP_OUT.
 * - When currently stepped out, counts until `nowMs` (or checkout time if checked out).
 * - Returns "-" when there is no valid check-in and no step events.
 */
export const deriveTodayBreakDuration = (
	raw: AttendanceStatusApiLike,
	nowMs: number = Date.now()
) => {
	const now = new Date(nowMs);
	if (Number.isNaN(now.getTime())) return "-";

	const startOfToday = new Date(nowMs);
	startOfToday.setHours(0, 0, 0, 0);
	const startOfTodayMs = startOfToday.getTime();

	const checkInTime =
		typeof raw?.checkInTime === "string" ? raw.checkInTime : undefined;
	const checkInMs = checkInTime ? Date.parse(checkInTime) : Number.NaN;
	const hasCheckIn = !Number.isNaN(checkInMs);
	const sessionStartMs = hasCheckIn
		? Math.max(checkInMs, startOfTodayMs)
		: startOfTodayMs;

	const isCheckedOut = Boolean(raw?.checkedOut);
	const checkOutTime = getCheckOutTime(raw);
	const checkOutMs = checkOutTime ? Date.parse(checkOutTime) : Number.NaN;
	const hasCheckOut = !Number.isNaN(checkOutMs);
	const sessionEndMs = isCheckedOut
		? hasCheckOut
			? checkOutMs
			: nowMs
		: nowMs;

	const rawEntries: AttendanceEntryLike[] = Array.isArray(raw?.entries)
		? (raw.entries as AttendanceEntryLike[])
		: [];

	const events = rawEntries
		.map((e) => {
			if (!e) return undefined;
			const stamp =
				typeof e.timestamp === "string"
					? e.timestamp
					: typeof e.createdAt === "string"
						? e.createdAt
						: undefined;
			if (!stamp) return undefined;

			const ms = Date.parse(stamp);
			if (Number.isNaN(ms)) return undefined;
			if (ms < sessionStartMs) return undefined;
			if (isCheckedOut && hasCheckOut && ms >= checkOutMs) return undefined;

			const type = e.type;
			if (type !== "STEP_IN" && type !== "STEP_OUT") return undefined;
			return { type: type as StepEventType, ms };
		})
		.filter(Boolean)
		.sort((a, b) => (a!.ms as number) - (b!.ms as number));

	if (!hasCheckIn && events.length === 0) return "-";

	let totalBreakMs = 0;
	let breakStartMs: number | undefined;
	let sawStepOut = false;

	for (const ev of events) {
		if (ev!.type === "STEP_OUT") {
			sawStepOut = true;
			if (breakStartMs === undefined) breakStartMs = ev!.ms;
			continue;
		}

		// STEP_IN
		if (!sawStepOut) continue;
		if (breakStartMs === undefined) continue;

		totalBreakMs += Math.max(0, ev!.ms - breakStartMs);
		breakStartMs = undefined;
	}

	if (breakStartMs !== undefined) {
		totalBreakMs += Math.max(0, sessionEndMs - breakStartMs);
	}

	return formatHms(totalBreakMs);
};
