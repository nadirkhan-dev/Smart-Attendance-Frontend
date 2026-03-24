type AttendanceEntry = {
	id: string;
	type: "STEP_IN" | "STEP_OUT";
	timestamp: string;
};

type AttendanceStatusApi = {
	checkInTime?: string;
	checkOutTime?: string;
	checkedOutTime?: string;
	checkOutAt?: string;
	checkedOut?: boolean;
	entries?: AttendanceEntry[];
};

export function deriveRecentActivity(api: AttendanceStatusApi) {
	const entries = Array.isArray(api?.entries) ? api.entries : [];

	const logs: any[] = [];

	const formatTime = (d: Date) =>
		d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

	const formatDate = (d: Date) =>
		d.toLocaleDateString([], {
			month: "short",
			day: "numeric",
			year: "numeric",
		});

	const formatDuration = (ms: number) => {
		const totalSeconds = Math.max(0, Math.floor(ms / 1000));
		const hours = Math.floor(totalSeconds / 3600);
		const minutes = Math.floor((totalSeconds % 3600) / 60);
		const seconds = totalSeconds % 60;

		const hh = String(hours).padStart(2, "0");
		const mm = String(minutes).padStart(2, "0");
		const ss = String(seconds).padStart(2, "0");
		return `${hh}:${mm}:${ss}`;
	};

	const pushLog = (
		id: string,
		label: string,
		timestamp: string,
		duration: string
	) => {
		const t = new Date(timestamp);
		if (Number.isNaN(t.getTime())) return;

		logs.push({
			id,
			date: formatDate(t),
			timeRange: `${label} at ${formatTime(t)}`,
			duration,
			status: "On Time",
			_timestamp: t.getTime(),
		});
	};

	const checkOutTime =
		typeof api?.checkOutTime === "string"
			? api.checkOutTime
			: typeof api?.checkedOutTime === "string"
				? api.checkedOutTime
				: typeof api?.checkOutAt === "string"
					? api.checkOutAt
					: undefined;

	const isCheckedOut = Boolean(api?.checkedOut);
	const checkOutMs =
		typeof checkOutTime === "string" ? Date.parse(checkOutTime) : Number.NaN;
	const hasValidCheckOutMs = !Number.isNaN(checkOutMs);

	type ActivityType = "CHECK_IN" | "STEP_IN" | "STEP_OUT" | "CHECK_OUT";
	type Activity = {
		id: string;
		type: ActivityType;
		timestamp: string;
		_ms: number;
	};

	const activities: Activity[] = [];

	const checkInStartMs =
		typeof api?.checkInTime === "string"
			? Date.parse(api.checkInTime)
			: Number.NaN;
	const hasValidCheckInStart = !Number.isNaN(checkInStartMs);

	if (typeof api?.checkInTime === "string") {
		const ms = Date.parse(api.checkInTime);
		if (!Number.isNaN(ms)) {
			activities.push({
				id: "check-in",
				type: "CHECK_IN",
				timestamp: api.checkInTime,
				_ms: ms,
			});
		}
	}

	if (typeof checkOutTime === "string") {
		const ms = Date.parse(checkOutTime);
		if (!Number.isNaN(ms) && (!hasValidCheckInStart || ms >= checkInStartMs)) {
			activities.push({
				id: "check-out",
				type: "CHECK_OUT",
				timestamp: checkOutTime,
				_ms: ms,
			});
		}
	}

	// Step In / Out as individual entries (ignore initial STEP_IN until first STEP_OUT)
	const stepEntries = entries
		.map((entry) => {
			if (!entry || typeof entry.timestamp !== "string") return undefined;
			const ms = Date.parse(entry.timestamp);
			if (Number.isNaN(ms)) return undefined;
			if (hasValidCheckInStart && ms < checkInStartMs) return undefined;
			// When checked out, do not show step events at/after the explicit checkout time.
			if (isCheckedOut && hasValidCheckOutMs && ms >= checkOutMs)
				return undefined;
			return { entry, ms };
		})
		.filter(Boolean)
		.sort((a, b) => (a!.ms as number) - (b!.ms as number));

	let sawStepOut = false;
	for (const item of stepEntries) {
		const entry = item!.entry;
		const ms = item!.ms;

		if (entry.type === "STEP_OUT") {
			sawStepOut = true;
			activities.push({
				id: `step-out-${entry.id}`,
				type: "STEP_OUT",
				timestamp: entry.timestamp,
				_ms: ms,
			});
			continue;
		}

		if (entry.type === "STEP_IN") {
			if (!sawStepOut) continue;
			activities.push({
				id: `step-in-${entry.id}`,
				type: "STEP_IN",
				timestamp: entry.timestamp,
				_ms: ms,
			});
		}
	}

	activities.sort((a, b) => a._ms - b._ms);

	const checkIn = activities.find((a) => a.type === "CHECK_IN");
	const checkOut = activities.find((a) => a.type === "CHECK_OUT");
	const fixedNowMs = isCheckedOut
		? hasValidCheckOutMs
			? checkOutMs
			: (checkOut?._ms ??
				(activities.length
					? activities[activities.length - 1]!._ms
					: Date.now()))
		: Date.now();
	const findNext = (fromIndex: number, allowed: ActivityType[]) => {
		for (let i = fromIndex + 1; i < activities.length; i++) {
			if (allowed.includes(activities[i]!.type)) return activities[i]!;
		}
		return undefined;
	};

	for (let i = 0; i < activities.length; i++) {
		const a = activities[i]!;

		if (a.type === "CHECK_IN") {
			const end = findNext(i, ["STEP_IN", "STEP_OUT", "CHECK_OUT"]);
			const endMs = end?._ms ?? fixedNowMs;
			pushLog(a.id, "Check In", a.timestamp, formatDuration(endMs - a._ms));
			continue;
		}

		if (a.type === "STEP_IN") {
			const end = findNext(i, ["STEP_OUT", "CHECK_OUT", "STEP_IN"]);
			const endMs = end?._ms ?? fixedNowMs;
			pushLog(a.id, "Step In", a.timestamp, formatDuration(endMs - a._ms));
			continue;
		}

		if (a.type === "STEP_OUT") {
			const end = findNext(i, ["STEP_IN", "CHECK_OUT", "STEP_OUT"]);
			const endMs = end?._ms ?? fixedNowMs;
			pushLog(a.id, "Step Out", a.timestamp, formatDuration(endMs - a._ms));
			continue;
		}

		if (a.type === "CHECK_OUT") {
			const durationMs = checkIn ? a._ms - checkIn._ms : Number.NaN;
			pushLog(
				a.id,
				"Check Out",
				a.timestamp,
				Number.isNaN(durationMs) ? "-" : formatDuration(durationMs)
			);
		}
	}

	// newest first
	return logs
		.sort((a, b) => (b._timestamp as number) - (a._timestamp as number))
		.map(({ _timestamp, ...rest }) => rest);
}
