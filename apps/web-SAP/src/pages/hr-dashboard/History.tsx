import { useMemo, useState } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";

type AttendanceStatus = "present" | "late" | "wfh" | "absent" | null;

type DayData = {
	date: number;
	status: AttendanceStatus;
};

type AttendanceRecord = {
	date: string;
	checkIn: string;
	checkOut: string;
	duration: string;
	location: string;
	status: "LATE" | "ON TIME" | "ABSENT";
};

const DOT_COLORS: Record<Exclude<AttendanceStatus, null>, string> = {
	present: "bg-emerald-500",
	late: "bg-amber-500",
	wfh: "bg-sky-400",
	absent: "bg-rose-500",
};

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

function initialsFromName(name: string) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	const letters =
		parts.length >= 2
			? `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`
			: `${parts[0]?.[0] ?? ""}`;
	return (letters || "U").toUpperCase();
}

function parseHistorySearch(rawSearch: unknown) {
	if (typeof rawSearch === "string") {
		const searchParameters = new URLSearchParams(rawSearch);
		return {
			employeeId: searchParameters.get("employeeId") ?? "",
			employeeName: searchParameters.get("employeeName") ?? "",
		};
	}

	if (rawSearch && typeof rawSearch === "object") {
		const searchRecord = rawSearch as Record<string, unknown>;
		const employeeIdValue = searchRecord["employeeId"];
		const employeeNameValue = searchRecord["employeeName"];
		const employeeId =
			typeof employeeIdValue === "string" ? employeeIdValue : "";
		const employeeName =
			typeof employeeNameValue === "string" ? employeeNameValue : "";
		return { employeeId, employeeName };
	}

	return {
		employeeId: "",
		employeeName: "",
	};
}

function toStatusDot(status: AttendanceRecord["status"]): AttendanceStatus {
	if (status === "ON TIME") return "present";
	if (status === "LATE") return "late";
	return "absent";
}

function getMonthOffset(year: number, monthIndex: number) {
	return new Date(year, monthIndex, 1).getDay();
}

function buildCalendarData(
	year: number,
	monthIndex: number,
	records: AttendanceRecord[]
): DayData[] {
	const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
	const statusByDay = new Map<number, AttendanceStatus>();

	for (const record of records) {
		const recordDate = new Date(record.date);
		if (Number.isNaN(recordDate.getTime())) continue;
		if (
			recordDate.getFullYear() !== year ||
			recordDate.getMonth() !== monthIndex
		)
			continue;
		statusByDay.set(recordDate.getDate(), toStatusDot(record.status));
	}

	const calendarDays: DayData[] = [];
	for (let day = 1; day <= daysInMonth; day += 1) {
		calendarDays.push({ date: day, status: statusByDay.get(day) ?? null });
	}
	return calendarDays;
}

const FALLBACK_RECORDS: AttendanceRecord[] = [
	{
		date: "Mar 24, 2026",
		checkIn: "09:56 PM",
		checkOut: "10:20 PM",
		duration: "0h 24m",
		location: "Main Office",
		status: "LATE",
	},
	{
		date: "Mar 16, 2026",
		checkIn: "01:28 AM",
		checkOut: "01:38 AM",
		duration: "0h 9m",
		location: "Main Office",
		status: "ON TIME",
	},
	{
		date: "Mar 13, 2026",
		checkIn: "11:20 PM",
		checkOut: "07:20 PM",
		duration: "20h 0m",
		location: "Main Office",
		status: "LATE",
	},
];

export default function HrHistory() {
	const router = useRouter();
	const rawSearch = useRouterState({
		select: (state) => state.location.search,
	});
	const { employeeId, employeeName } = useMemo(
		() => parseHistorySearch(rawSearch),
		[rawSearch]
	);

	// NOTE: Replace `FALLBACK_RECORDS` with API data once the backend endpoint is confirmed.
	const records = FALLBACK_RECORDS;

	// March 2026 UI from the provided design
	const year = 2026;
	const monthIndex = 2; // March (0-based)
	const monthLabel = "March 2026";

	const calendarData = useMemo(
		() => buildCalendarData(year, monthIndex, records),
		[monthIndex, records, year]
	);
	const monthOffset = useMemo(
		() => getMonthOffset(year, monthIndex),
		[monthIndex, year]
	);
	const leadingEmptyCellIndices = useMemo(() => {
		const indices: number[] = [];
		for (let index = 0; index < monthOffset; index += 1) indices.push(index);
		return indices;
	}, [monthOffset]);

	const [selectedDate, setSelectedDate] = useState<number>(24);
	const [activeTab, setActiveTab] = useState<
		"Overview" | "Attendance" | "Reports"
	>("Overview");

	const selectedRecord = useMemo(() => {
		const match = records.find((record) => {
			const recordDate = new Date(record.date);
			return (
				!Number.isNaN(recordDate.getTime()) &&
				recordDate.getFullYear() === year &&
				recordDate.getMonth() === monthIndex &&
				recordDate.getDate() === selectedDate
			);
		});

		if (!match) return null;
		return match;
	}, [monthIndex, records, selectedDate, year]);

	const detail = useMemo(() => {
		if (!selectedRecord) return null;
		const statusLabel =
			selectedRecord.status === "ON TIME"
				? "On Time"
				: selectedRecord.status === "LATE"
					? "Late"
					: "Absent";
		return { ...selectedRecord, statusLabel };
	}, [selectedRecord]);

	const displayName = employeeName || "Employee";
	const initials = initialsFromName(displayName);

	return (
		<div className="min-h-screen bg-slate-50 font-sans">
			<div className="mx-auto px-4 sm:px-6 py-8">
				{/* Header */}
				<div className="flex items-center gap-4 mb-6">
					<button
						type="button"
						onClick={() => router.history.back()}
						className="cursor-pointer flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors bg-white border border-slate-200 rounded-lg px-3 py-1.5 shadow-sm"
					>
						<svg
							className=" w-3.5 h-3.5"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M15 19l-7-7 7-7"
							/>
						</svg>
						Back
					</button>
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-semibold text-sm select-none">
							{initials}
						</div>
						<div>
							<h1 className="text-2xl font-semibold text-slate-800 tracking-tight">
								{displayName}
							</h1>
							{employeeId ? (
								<p className="text-xs text-slate-400 mt-0.5">
									ID: {employeeId}
								</p>
							) : null}
						</div>
					</div>
				</div>

				{/* Tabs */}
				<div className="border-b border-slate-200 mb-6 flex gap-6">
					{(["Overview", "Attendance", "Reports"] as const).map((tab) => (
						<button
							key={tab}
							onClick={() => setActiveTab(tab)}
							className={`pb-3 text-sm font-medium transition-colors ${
								activeTab === tab
									? "text-blue-800 border-b-2 border-blue-800"
									: "text-slate-400 hover:text-slate-600"
							}`}
							type="button"
						>
							{tab}
						</button>
					))}
				</div>

				{/* Main Grid */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
					{/* Calendar */}
					<div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
						<div className="flex items-center justify-center gap-6 mb-5">
							<button
								type="button"
								className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-500"
								disabled
								title="Month navigation not connected yet"
							>
								<svg
									className="w-4 h-4"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M15 19l-7-7 7-7"
									/>
								</svg>
							</button>
							<span className="text-base font-semibold text-slate-700 tracking-wide">
								{monthLabel}
							</span>
							<button
								type="button"
								className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-slate-500"
								disabled
								title="Month navigation not connected yet"
							>
								<svg
									className="w-4 h-4"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 5l7 7-7 7"
									/>
								</svg>
							</button>
						</div>

						<div className="grid grid-cols-7 mb-2">
							{DAYS_OF_WEEK.map((dayLabel) => (
								<div
									key={dayLabel}
									className="text-center text-xs font-medium text-slate-400 py-1"
								>
									{dayLabel}
								</div>
							))}
						</div>

						<div className="grid grid-cols-7 gap-1">
							{leadingEmptyCellIndices.map((index) => (
								<div key={`offset-${index}`} />
							))}
							{calendarData.map(({ date, status }) => {
								const isSelected = date === selectedDate;
								return (
									<button
										key={date}
										onClick={() => setSelectedDate(date)}
										type="button"
										className={`aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all group ${
											isSelected
												? "bg-slate-100 ring-1 ring-slate-300"
												: "hover:bg-slate-50"
										}`}
									>
										<span
											className={`text-sm font-medium ${
												isSelected
													? "text-slate-800"
													: status
														? "text-slate-700"
														: "text-slate-300"
											}`}
										>
											{date}
										</span>
										{status ? (
											<span
												className={`w-1.5 h-1.5 rounded-full mt-0.5 ${DOT_COLORS[status]}`}
											/>
										) : null}
									</button>
								);
							})}
						</div>

						<div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-slate-100">
							{(["Present", "Late", "WFH", "Absent"] as const).map((label) => {
								const key = label.toLowerCase() as Exclude<
									AttendanceStatus,
									null
								>;
								return (
									<div key={label} className="flex items-center gap-1.5">
										<span
											className={`w-2 h-2 rounded-full ${DOT_COLORS[key]}`}
										/>
										<span className="text-xs text-slate-500 font-medium">
											{label}
										</span>
									</div>
								);
							})}
						</div>
					</div>

					{/* Detail Panel */}
					<div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
						<h2 className="text-base font-semibold text-slate-700 mb-5">
							{detail?.date ??
								`${monthLabel.split(" ")[0]} ${selectedDate}, ${year}`}
						</h2>

						{detail ? (
							<>
								<div className="space-y-4">
									{[
										{ label: "Check-in", value: detail.checkIn },
										{ label: "Check-out", value: detail.checkOut },
										{ label: "Duration", value: detail.duration },
									].map(({ label, value }) => (
										<div key={label} className="flex items-start gap-3">
											<div className="mt-0.5 text-slate-400">
												<svg
													className="w-4 h-4"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<circle cx="12" cy="12" r="10" strokeWidth="1.5" />
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="1.5"
														d="M12 6v6l4 2"
													/>
												</svg>
											</div>
											<div>
												<p className="text-xs text-slate-400 font-medium">
													{label}
												</p>
												<p className="text-sm font-semibold text-slate-700 font-mono">
													{value}
												</p>
											</div>
										</div>
									))}

									<div className="flex items-start gap-3">
										<div className="mt-0.5 text-slate-400">
											<svg
												className="w-4 h-4"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="1.5"
													d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
												/>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="1.5"
													d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
												/>
											</svg>
										</div>
										<div>
											<p className="text-xs text-slate-400 font-medium">
												Location
											</p>
											<p className="text-sm font-semibold text-slate-700">
												{detail.location}
											</p>
										</div>
									</div>
								</div>

								<div className="mt-5 flex items-center gap-2">
									<span
										className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
											detail.status === "ON TIME"
												? "bg-emerald-50 text-emerald-700 border border-emerald-200"
												: detail.status === "LATE"
													? "bg-amber-50 text-amber-700 border border-amber-200"
													: "bg-rose-50 text-rose-700 border border-rose-200"
										}`}
									>
										{detail.statusLabel}
									</span>
								</div>
							</>
						) : (
							<p className="text-xs text-slate-400">No attendance record</p>
						)}
					</div>
				</div>

				{/* Records Table */}
				<div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
					<div className="overflow-x-auto">
						<table className="w-full">
							<thead>
								<tr className="border-b border-slate-100">
									{[
										"DATE",
										"CHECK IN",
										"CHECK OUT",
										"DURATION",
										"LOCATION",
										"STATUS",
									].map((headerLabel) => (
										<th
											key={headerLabel}
											className="text-left text-xs font-semibold text-slate-400 tracking-widest uppercase px-5 py-3.5"
										>
											{headerLabel}
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{records.map((record) => (
									<tr
										key={record.date}
										className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors"
									>
										<td className="px-5 py-3.5 text-sm text-slate-600 font-medium">
											{record.date}
										</td>
										<td className="px-5 py-3.5 text-sm text-slate-600 font-mono">
											{record.checkIn}
										</td>
										<td className="px-5 py-3.5 text-sm text-slate-600 font-mono">
											{record.checkOut}
										</td>
										<td className="px-5 py-3.5 text-sm text-slate-600 font-mono">
											{record.duration}
										</td>
										<td className="px-5 py-3.5 text-sm text-slate-600">
											{record.location}
										</td>
										<td className="px-5 py-3.5">
											<span
												className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ${
													record.status === "LATE"
														? "bg-amber-50 text-amber-700 border border-amber-200"
														: record.status === "ON TIME"
															? "bg-emerald-50 text-emerald-700 border border-emerald-200"
															: "bg-rose-50 text-rose-700 border border-rose-200"
												}`}
											>
												{record.status}
											</span>
										</td>
									</tr>
								))}
								{records.length === 0 ? (
									<tr>
										<td
											colSpan={6}
											className="px-5 py-10 text-center text-sm text-slate-400"
										>
											No attendance records found.
										</td>
									</tr>
								) : null}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	);
}
