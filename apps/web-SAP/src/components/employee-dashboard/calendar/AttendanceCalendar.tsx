import { useMemo, useState } from "react";
import {
	ChevronLeft,
	ChevronRight,
	Download,
	Clock,
	FileText,
	X,
} from "lucide-react";
import toast from "react-hot-toast";
import Button from "../../common/Button";
import Skeleton from "../../common/Skeleton";
import { useAttendanceCalendar } from "../../../store/employee-dashboard/calendar/calendar.store";
import { useProfileQuery } from "../../../store/employee-dashboard/profile/profile.store";

/* ---------------- Types ---------------- */
type AttendanceDay = {
	date: string;
	status: "on-time" | "late" | "wfh" | "absent";
	checkIn?: string;
	checkOut?: string;
	dailyReport?: string;
};

/* ---------------- Status UI ---------------- */
const statusConfig: Record<
	AttendanceDay["status"],
	{ label: string; color: string }
> = {
	"on-time": { label: "Present", color: "bg-primary" },
	late: { label: "Late", color: "bg-orange-500" },
	wfh: { label: "WFH", color: "bg-blue-500" },
	absent: { label: "Absent", color: "bg-red-500" },
};

/* ---------------- Normalizer ---------------- */
function normalizeAttendanceCalendar(apiData: any[]): AttendanceDay[] {
	return apiData.map((item) => {
		const date = new Date(item.checkInTime);
		const yyyy = date.getFullYear();
		const mm = String(date.getMonth() + 1).padStart(2, "0");
		const dd = String(date.getDate()).padStart(2, "0");

		return {
			date: `${yyyy}-${mm}-${dd}`, // always YYYY-MM-DD
			status: item.workFromHome
				? "wfh"
				: item.status === "LATE"
					? "late"
					: item.status === "ABSENT"
						? "absent"
						: "on-time",
			checkIn: item.checkInTime,
			checkOut: item.checkOutTime,
			dailyReport: item.notes,
		};
	});
}

/* ---------------- Time Formatter ---------------- */
const formatTime = (iso: string) =>
	new Date(iso).toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit",
	});

function CalendarSkeleton() {
	return (
		<div className="bg-gray-50" aria-busy="true">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
				<div className="space-y-2">
					<Skeleton className="h-6 w-56" />
					<Skeleton className="h-4 w-64" />
				</div>
				<Skeleton className="h-10 w-full sm:w-48 rounded-lg" />
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				<div className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
					<div className="flex items-center justify-between sm:justify-center mb-6">
						<Skeleton className="h-9 w-9 rounded-lg" />
						<Skeleton className="h-6 w-44" />
						<Skeleton className="h-9 w-9 rounded-lg" />
					</div>

					<div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
						{Array.from({ length: 7 }).map((_, index) => (
							<Skeleton key={index} className="h-4 w-full rounded-md" />
						))}
					</div>

					<div className="grid grid-cols-7 gap-1 sm:gap-2">
						{Array.from({ length: 35 }).map((_, index) => (
							<Skeleton
								key={index}
								className="aspect-square w-full rounded-xl"
							/>
						))}
					</div>

					<div className="flex flex-wrap justify-center gap-4 mt-6">
						{Array.from({ length: 4 }).map((_, index) => (
							<div key={index} className="flex items-center gap-2">
								<Skeleton className="h-3 w-3 rounded-full" />
								<Skeleton className="h-4 w-16" />
							</div>
						))}
					</div>
				</div>

				<div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
					<div className="space-y-3">
						<Skeleton className="h-6 w-40" />
						<Skeleton className="h-4 w-28" />
						<Skeleton className="h-4 w-44" />
						<Skeleton className="h-24 w-full rounded-xl" />
					</div>
				</div>
			</div>
		</div>
	);
}

export default function AttendanceCalendar() {
	const today = new Date();
	const [currentMonth, setCurrentMonth] = useState(today.getMonth());
	const [currentYear] = useState(today.getFullYear());
	const [selectedDate, setSelectedDate] = useState("");

	const { data: profile } = useProfileQuery();
	const joinDateUTC = profile ? new Date(profile.createdAt) : today;

	const { data, isLoading, error } = useAttendanceCalendar(
		currentYear,
		currentMonth + 1
	);

	const normalizedData = useMemo(
		() => (data ? normalizeAttendanceCalendar(data) : []),
		[data]
	);

	const twoMonthsAgo = new Date(today);
	twoMonthsAgo.setMonth(today.getMonth() - 2);

	const earliestAllowedDate =
		joinDateUTC < twoMonthsAgo ? twoMonthsAgo : joinDateUTC;

	const minMonth = earliestAllowedDate.getMonth();
	const minYear = earliestAllowedDate.getFullYear();

	const canGoPrev =
		currentYear > minYear ||
		(currentYear === minYear && currentMonth > minMonth);

	const monthData = useMemo(() => {
		return normalizedData.filter((d) => {
			const [y, m] = d.date.split("-").map(Number);
			return y === currentYear && m === currentMonth + 1;
		});
	}, [normalizedData, currentMonth, currentYear]);

	const isCurrentMonthComplete = useMemo(() => {
		const realToday = new Date();

		// Only block navigation for real current month
		if (
			currentYear !== realToday.getFullYear() ||
			currentMonth !== realToday.getMonth()
		) {
			return true;
		}

		const todayDay = realToday.getDate();

		const requiredDays = Array.from({ length: todayDay }, (_, i) => i + 1);
		const attendedDays = monthData.map((d) => Number(d.date.split("-")[2]));

		return requiredDays.every((day) => attendedDays.includes(day));
	}, [monthData, currentMonth, currentYear]);

	const selectedDay = useMemo(
		() => monthData.find((d) => d.date === selectedDate) || null,
		[monthData, selectedDate]
	);

	const monthNames = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];

	const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
	const firstDay = new Date(currentYear, currentMonth, 1).getDay();
	const days = [
		...Array(firstDay).fill(null),
		...Array.from({ length: daysInMonth }, (_, i) => i + 1),
	];

	if (isLoading) return <CalendarSkeleton />;

	return (
		<div className="bg-gray-50 ">
			{/* HEADER */}
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
				<div>
					<h2 className="text-xl font-semibold">Attendance Calendar</h2>
					<p className="text-sm text-gray-500">Track your monthly attendance</p>
				</div>
				<Button variant="dark" className="w-full sm:w-auto">
					<Download className="w-4 h-4" />
					Download Summary
				</Button>
			</div>

			{error && (
				<p className="text-red-500 mb-4 text-center">
					{(error as Error).message}
				</p>
			)}

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* CALENDAR */}
				<div className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
					{/* Month Nav */}
					<div className="flex items-center justify-between sm:justify-center mb-6">
						<button
							disabled={!canGoPrev}
							onClick={() => {
								if (!canGoPrev) {
									toast.error("You cannot go before your joining date");
									return;
								}
								setCurrentMonth((m) => (m === 0 ? 11 : m - 1));
							}}
							className={`${!canGoPrev ? "opacity-30 cursor-not-allowed" : ""}`}
						>
							<ChevronLeft />
						</button>

						<h3 className="text-lg font-semibold min-w-[180px] text-center">
							{monthNames[currentMonth]} {currentYear}
						</h3>

						<button
							onClick={() => {
								if (!isCurrentMonthComplete) {
									toast.error("Please complete this month’s attendance first");
									return;
								}
								setCurrentMonth((m) => (m === 11 ? 0 : m + 1));
							}}
						>
							<ChevronRight />
						</button>
					</div>

					{/* Week Days */}
					<div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
						{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
							<div
								key={d}
								className="text-center text-xs sm:text-sm text-gray-500"
							>
								{d}
							</div>
						))}
					</div>

					{/* Days */}
					<div className="grid grid-cols-7 gap-1 sm:gap-2">
						{days.map((day, index) => {
							if (!day) return <div key={index} />;

							const dateString = `${currentYear}-${String(
								currentMonth + 1
							).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

							const dayData = monthData.find((d) => d.date === dateString);

							return (
								<button
									key={dateString}
									onClick={() => dayData && setSelectedDate(dateString)}
									className={`aspect-square rounded-xl border text-xs sm:text-sm
                    flex flex-col items-center justify-center
                    ${dayData ? "hover:bg-gray-50" : "text-gray-300"}
                    ${
											selectedDate === dateString
												? "border-dark bg-teal-50"
												: "border-gray-200"
										}
                  `}
								>
									<span>{day}</span>
									{dayData && (
										<span
											className={`w-2 h-2 rounded-full mt-1 ${statusConfig[dayData.status].color}`}
										/>
									)}
								</button>
							);
						})}
					</div>

					{/* Legend */}
					<div className="flex flex-wrap justify-center gap-4 mt-6 text-xs sm:text-sm">
						{Object.entries(statusConfig).map(([key, cfg]) => (
							<div key={key} className="flex items-center gap-2">
								<span className={`w-3 h-3 rounded-full ${cfg.color}`} />
								<span className="text-gray-600">{cfg.label}</span>
							</div>
						))}
					</div>
				</div>

				{/* DETAILS */}
				<div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm ">
					{selectedDay ? (
						<div className="animate-[fadeSlideDown_.25s_ease-out]">
							<div className="flex justify-between items-center mb-4 ">
								<h3 className="text-lg font-semibold">{selectedDay.date}</h3>
								<button
									className="cursor-pointer"
									onClick={() => setSelectedDate("")}
								>
									<X />
								</button>
							</div>

							<div className="mb-4">
								<span className="text-sm text-gray-500">Status</span>
								<div className="flex items-center gap-2 mt-1">
									<span
										className={`w-2 h-2 rounded-full ${statusConfig[selectedDay.status].color}`}
									/>
									<span>{statusConfig[selectedDay.status].label}</span>
								</div>
							</div>

							{selectedDay.checkIn && (
								<div className="space-y-3">
									<Info
										icon={Clock}
										label="Check In"
										value={formatTime(selectedDay.checkIn)}
									/>
									{selectedDay.checkOut && (
										<Info
											icon={Clock}
											label="Check Out"
											value={formatTime(selectedDay.checkOut)}
										/>
									)}
								</div>
							)}

							{selectedDay.dailyReport && (
								<div className="mt-4 bg-gray-50 p-4 rounded-xl">
									<div className="flex items-center gap-2 mb-1">
										<FileText className="w-4 h-4" />
										<span className="text-sm font-medium">Daily Report</span>
									</div>
									<p className="text-sm text-gray-600">
										{selectedDay.dailyReport}
									</p>
								</div>
							)}
						</div>
					) : (
						<p className="text-sm text-gray-500 text-center">
							Select a date to view details
						</p>
					)}
				</div>
			</div>
		</div>
	);
}

/* ---------------- Helper ---------------- */
function Info({
	icon: Icon,
	label,
	value,
}: {
	icon: React.ComponentType<{ className?: string }>;
	label: string;
	value: string;
}) {
	return (
		<div>
			<div className="flex items-center gap-2 text-sm text-gray-500">
				<Icon className="w-4 h-4" />
				{label}
			</div>
			<p className="ml-6 text-sm font-medium">{value}</p>
		</div>
	);
}
