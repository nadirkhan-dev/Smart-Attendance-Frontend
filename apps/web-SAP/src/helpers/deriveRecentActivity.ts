type AttendanceEntry = {
	id: string;
	type: "STEP_IN" | "STEP_OUT";
	timestamp: string;
};

export function deriveRecentActivity(api: { entries?: AttendanceEntry[] }) {
	const entries = api?.entries;
	if (!Array.isArray(entries)) return [];

	const sorted = [...entries].sort(
		(a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
	);

	const logs: any[] = [];

	const formatTime = (d: Date) =>
		d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

	const formatDate = (d: Date) =>
		d.toLocaleDateString([], {
			month: "short",
			day: "numeric",
			year: "numeric",
		});

	// 1) Event logs
	for (const e of sorted) {
		const t = new Date(e.timestamp);
		logs.push({
			id: `event-${e.id}`,
			date: formatDate(t),
			timeRange: `${e.type === "STEP_IN" ? "Step In" : "Step Out"} at ${formatTime(t)}`,
			duration: "-",
			status: e.type === "STEP_OUT" ? "Break" : "Working",
		});
	}

	// 2) Session logs (pair in → out)
	for (let i = 0; i < sorted.length; i++) {
		const curr = sorted[i];
		const next = sorted[i + 1];

		if (curr?.type === "STEP_IN") {
			const inTime = new Date(curr.timestamp);
			const outTime =
				next && next.type === "STEP_OUT" ? new Date(next.timestamp) : null;

			const end = outTime ?? new Date();
			const mins = Math.floor((end.getTime() - inTime.getTime()) / 60000);
			const h = Math.floor(mins / 60);
			const m = mins % 60;

			logs.push({
				id: `session-${curr.id}`,
				date: formatDate(inTime),
				timeRange: outTime
					? `Step In ${formatTime(inTime)} - Step Out ${formatTime(outTime)}`
					: `Step In ${formatTime(inTime)} - Step Out --`,
				duration: `${h}h ${m}m`,
				status: "On Time",
			});
		}
	}

	return logs.reverse(); // newest first
}
