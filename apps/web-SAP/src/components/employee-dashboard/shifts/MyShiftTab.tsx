import { Clock, MapPin, FileText } from "lucide-react";
import Button from "../../common/Button";
import Skeleton from "../../common/Skeleton";
import { useProfileQuery } from "../../../store/employee-dashboard/profile/profile.store";
import { useMyShiftRequests } from "../../../store/employee-dashboard/shifts/shifts.store";
import type { UserShift } from "../../../store/employee-dashboard/profile/profile.types";
type MyShiftTabProps = {
	onRequestShiftChange: () => void;
};

function formatDurationMinutes(totalMinutes: number) {
	const hours = Math.floor(totalMinutes / 60);
	const minutes = totalMinutes % 60;
	return `${hours}h ${minutes}m`;
}

function getShiftDurationMinutes(shift: UserShift): number | null {
	const parse = (value: string) => {
		const [hoursText, minutesText] = value.split(":");
		if (!hoursText || !minutesText) return null;
		const hours = Number(hoursText);
		const minutes = Number(minutesText);
		if (Number.isNaN(hours) || Number.isNaN(minutes)) return null;
		return hours * 60 + minutes;
	};

	const start = parse(shift.startTime);
	const end = parse(shift.endTime);
	if (start === null || end === null) return null;

	let diff = end - start;
	if (diff < 0) diff += 24 * 60;
	return diff;
}

function MyShiftSkeleton() {
	return (
		<div className="space-y-4" aria-busy="true">
			<div className="space-y-2">
				<Skeleton className="h-5 w-40" />
				<Skeleton className="h-4 w-56" />
			</div>

			<div className="rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4">
				<div className="flex items-start justify-between mb-4">
					<Skeleton className="h-8 w-44" />
					<Skeleton className="h-7 w-20 rounded-full" />
				</div>
				<div className="space-y-2">
					<Skeleton className="h-4 w-36" />
					<Skeleton className="h-4 w-40" />
				</div>
				<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
					{Array.from({ length: 4 }).map((_, index) => (
						<div key={index} className="bg-white rounded-xl p-4 shadow-sm">
							<Skeleton className="h-3 w-20" />
							<Skeleton className="mt-2 h-4 w-16" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default function MyShiftTab({ onRequestShiftChange }: MyShiftTabProps) {
	const { data: profile, isLoading, isError, error } = useProfileQuery();
	const { data: requests = [] } = useMyShiftRequests();
	const hasPendingShiftRequest = requests.some(
		(request) => request.status === "pending"
	);

	if (isLoading) return <MyShiftSkeleton />;
	if (isError) {
		return (
			<div className="rounded-2xl border border-gray-100 bg-white p-5 text-sm text-red-500">
				{error instanceof Error ? error.message : "Failed to load profile"}
			</div>
		);
	}

	const shift = profile?.shift ?? null;
	if (!shift) {
		return (
			<div className="space-y-4">
				<div>
					<h3 className="text-base font-semibold text-gray-900">
						My Current Shift
					</h3>
					<p className="text-sm text-gray-500">Your active shift assignment</p>
				</div>
				<div className="rounded-2xl border border-gray-100 bg-white p-6 text-sm text-gray-500">
					No shift assigned yet.
				</div>
			</div>
		);
	}

	const durationMinutes = getShiftDurationMinutes(shift);
	const durationLabel = durationMinutes
		? formatDurationMinutes(durationMinutes)
		: "—";
	const breakLabel =
		typeof shift.breakDurationMinutes === "number"
			? `${shift.breakDurationMinutes} minutes`
			: "—";
	const daysLabel = Array.isArray(shift.daysOfWeek)
		? shift.daysOfWeek.join(", ")
		: "—";
	const locationLabel = shift.locationName ?? "—";
	const locationTypeLabel = shift.locationType ?? "—";
	const timeLabel =
		shift.startTime && shift.endTime
			? `${shift.startTime} - ${shift.endTime}`
			: "—";

	return (
		<div className="space-y-4">
			<div>
				<h3 className="text-base font-semibold text-gray-900">
					My Current Shift
				</h3>
				<p className="text-sm text-gray-500">Your active shift assignment</p>
			</div>

			{/* Shift Card */}
			<div className="rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4 ">
				<div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
					<h4 className="text-xl font-bold wrap-break-word sm:text-2xl">
						{shift.name}
					</h4>
					<span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white">
						<span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
						Active
					</span>
				</div>
				<div className="flex flex-col gap-1 mb-5 text-sm ">
					<div className="flex items-start gap-2">
						<Clock className="h-4 w-4 shrink-0 mt-0.5" />
						<span className="wrap-break-word">{timeLabel}</span>
					</div>
					<div className="flex items-start gap-2">
						<MapPin className="h-4 w-4 shrink-0 mt-0.5" />
						<span className="wrap-break-word">{locationLabel}</span>
					</div>
				</div>
				<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
					{[
						{ label: "Start Time", value: shift.startTime ?? "—" },
						{ label: "End Time", value: shift.endTime ?? "—" },
						{ label: "Duration", value: durationLabel },
						{ label: "Location", value: locationTypeLabel },
					].map((item) => (
						<div key={item.label} className="bg-white rounded-xl p-4 shadow-sm">
							<p className="text-xs text-gray-500 mb-1">{item.label}</p>
							<p className="text-sm font-semibold text-gray-800">
								{item.value}
							</p>
						</div>
					))}
				</div>
			</div>

			{/* Shift Details */}
			<div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
				<h4 className="text-sm font-semibold text-gray-800">Shift Details</h4>
				<div className="divide-y divide-gray-100">
					{[
						{
							label: "Break Allowances",
							value: breakLabel,
						},
						{ label: "Days of Week", value: daysLabel },
						{
							label: "Location Requirements",
							value: shift.locationRequirements ?? "—",
						},
					].map((item) => (
						<div
							key={item.label}
							className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:items-start sm:justify-between sm:gap-4"
						>
							<span className="text-gray-500">{item.label}</span>
							<span className="font-medium text-gray-800 wrap-break-word sm:max-w-[60%] sm:text-right">
								{item.value}
							</span>
						</div>
					))}
				</div>
			</div>

			{/* Pending Notice */}
			{hasPendingShiftRequest && (
				<div className="flex items-start gap-3 rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4 text-amber-600">
					<Clock className="w-4 h-4 mt-0.5" />
					<div>
						<p className="text-sm font-semibold">Shift Change Pending</p>
						<p className="text-xs text-black">
							You have a pending shift change request under review.
						</p>
					</div>
				</div>
			)}

			{/* CTA Button & clicks to requestChange tab */}
			<Button
				type="button"
				variant="dark"
				onClick={onRequestShiftChange}
				className="w-full justify-center sm:ml-auto sm:w-auto"
			>
				<FileText className="w-4 h-4 mt-0.5" />
				Request Shift Change
			</Button>
		</div>
	);
}
