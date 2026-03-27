import {
	Calendar,
	ChevronLeft,
	ChevronRight,
	Clock,
	TrendingUp,
	CircleCheckBig,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
	addMonths,
	eachDayOfInterval,
	endOfMonth,
	endOfWeek,
	format,
	isSameDay,
	isSameMonth,
	isToday,
	parseISO,
	startOfMonth,
	startOfWeek,
	subMonths,
} from "date-fns";
import toast from "react-hot-toast";
import Button from "../../common/Button";
import { shiftRequestsApi } from "../../../store/employee-dashboard/shifts/shifts.api";
import {
	shiftRequestKeys,
	type ShiftUi,
	useAvailableShifts,
} from "../../../store/employee-dashboard/shifts/shifts.store";
import Skeleton from "../../common/Skeleton";
import { useProfileQuery } from "../../../store/employee-dashboard/profile/profile.store";

type RequestShiftChangeTabProps = {
	onCancel: () => void;
	onSubmitted?: () => void;
};

const weekDayLabels = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function RequestShiftChangeTab({
	onCancel,
	onSubmitted,
}: RequestShiftChangeTabProps) {
	const [selectedShift, setSelectedShift] = useState<ShiftUi | null>(null);
	const [effectiveDate, setEffectiveDate] = useState("");
	const [isCalendarOpen, setIsCalendarOpen] = useState(false);
	const [calendarMonth, setCalendarMonth] = useState(() => new Date());
	const [reason, setReason] = useState("");
	const calendarRef = useRef<HTMLDivElement | null>(null);
	const qc = useQueryClient();

	const profileQuery = useProfileQuery();
	const shiftsQuery = useAvailableShifts();

	const currentShift = profileQuery.data?.shift ?? null;
	const currentShiftTime =
		currentShift?.startTime && currentShift?.endTime
			? `${currentShift.startTime} - ${currentShift.endTime}`
			: "—";
	const currentShiftLocation =
		currentShift?.locationName ?? profileQuery.data?.organization?.name ?? "—";

	const availableShiftOptions = (shiftsQuery.data ?? []).filter(
		(s) => !currentShift?.id || s.id !== currentShift.id
	);
	const selectedDate = useMemo(
		() => (effectiveDate ? parseISO(effectiveDate) : null),
		[effectiveDate]
	);
	const calendarDays = useMemo(() => {
		const monthStart = startOfMonth(calendarMonth);
		const monthEnd = endOfMonth(calendarMonth);
		const gridStart = startOfWeek(monthStart);
		const gridEnd = endOfWeek(monthEnd);
		return eachDayOfInterval({ start: gridStart, end: gridEnd });
	}, [calendarMonth]);

	useEffect(() => {
		if (!selectedDate || Number.isNaN(selectedDate.getTime())) return;
		setCalendarMonth(selectedDate);
	}, [selectedDate]);

	useEffect(() => {
		if (!isCalendarOpen) return;

		const handleOutsideClick = (event: MouseEvent) => {
			if (
				calendarRef.current &&
				!calendarRef.current.contains(event.target as Node)
			) {
				setIsCalendarOpen(false);
			}
		};

		document.addEventListener("mousedown", handleOutsideClick);
		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
		};
	}, [isCalendarOpen]);

	const submitMutation = useMutation({
		mutationFn: async () => {
			if (!selectedShift) throw new Error("Please select a shift");

			const tryIds = [selectedShift.id, ...(selectedShift.altIds ?? [])].filter(
				Boolean
			);

			let lastError: unknown = null;
			for (const requestedShiftId of tryIds) {
				try {
					return await shiftRequestsApi.create({
						requestedShiftId,
						reason: reason.trim(),
					});
				} catch (err) {
					lastError = err;
					const message = err instanceof Error ? err.message : "";
					if (message.toLowerCase().includes("requested shift not found")) {
						continue;
					}
					throw err;
				}
			}

			throw lastError instanceof Error
				? lastError
				: new Error("Requested shift not found");
		},
		onSuccess: () => {
			toast.success("Shift change request submitted");
			void qc.invalidateQueries({ queryKey: shiftRequestKeys.all });
			setSelectedShift(null);
			setEffectiveDate("");
			setReason("");
			onSubmitted?.();
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : "Request failed");
		},
	});

	const canSubmit = Boolean(
		selectedShift && effectiveDate && reason.trim() && !submitMutation.isPending
	);

	return (
		<div className="space-y-4">
			<div>
				<h3 className="text-base font-semibold text-gray-900">
					Request Shift Change
				</h3>
				<p className="text-sm text-gray-500">
					Submit a request to change your current shift
				</p>
			</div>

			{/* Current Shift Info */}
			<div className="bg-white border border-gray-200 rounded-xl p-4">
				<p className="text-xs text-gray-400 mb-2">Current Shift</p>
				<div className="flex items-center justify-between">
					<div>
						{profileQuery.isLoading ? (
							<div className="space-y-2">
								<Skeleton className="h-5 w-32" />
								<Skeleton className="h-4 w-40" />
							</div>
						) : (
							<>
								<p className="text-base font-semibold text-gray-800">
									{currentShift?.name ?? "—"}
								</p>
								<div className="flex items-center gap-1.5 mt-1 text-sm text-gray-500">
									<Clock className="w-4 h-4" />
									{currentShiftTime}
								</div>
							</>
						)}
					</div>
					<span className="text-sm text-gray-500">
						{profileQuery.isLoading ? (
							<Skeleton className="h-4 w-24" />
						) : (
							currentShiftLocation
						)}
					</span>
				</div>
			</div>

			{/* Select New Shift */}
			<div className="space-y-2">
				<p className="text-sm font-medium text-gray-700">
					Select New Shift <span className="text-red-500">*</span>
				</p>
				{shiftsQuery.isLoading ? (
					<div className="space-y-3" aria-busy="true">
						{Array.from({ length: 2 }).map((_, index) => (
							<div
								key={index}
								className="w-full bg-white border border-gray-200 rounded-xl p-4 "
							>
								<div className="space-y-2">
									<Skeleton className="h-4 w-40" />
									<Skeleton className="h-3 w-56" />
								</div>
							</div>
						))}
					</div>
				) : shiftsQuery.isError ? (
					<p className="text-xs text-red-500">
						{shiftsQuery.error instanceof Error
							? shiftsQuery.error.message
							: "Failed to load shifts"}
					</p>
				) : availableShiftOptions.length === 0 ? (
					<p className="text-xs text-gray-500">
						No alternate shifts available.
					</p>
				) : (
					availableShiftOptions.map((shift) => (
						<button
							key={shift.id}
							type="button"
							disabled={shift.active === false}
							onClick={() => {
								if (shift.active === false) return;
								setSelectedShift(shift);
							}}
							className={` w-full text-left border rounded-xl p-4 transition-all
  							${
									shift.active === false
										? "border-gray-200 opacity-60 cursor-not-allowed bg-white"
										: selectedShift?.id === shift.id
											? "cursor-pointer bg-gray-300 border-black"
											: "cursor-pointer bg-white hover:bg-gray-100 border-gray-200 hover:border-gray-300"
								}`}
						>
							<div className="flex items-center justify-between gap-3 mb-1">
								<p className="text-sm font-semibold text-gray-800">
									{shift.name}
								</p>
								{shift.active === false && (
									<span className="text-xs font-semibold px-2 py-1 rounded-full bg-gray-100 text-gray-600">
										Inactive
									</span>
								)}
							</div>
							<div className="flex items-center gap-3 text-sm text-gray-500">
								<span className="flex items-center gap-1">
									<Clock className="w-4 h-4" />
									{shift.time || "—"}
								</span>
								{shift.note && (
									<span className="text-gray-400">{shift.note}</span>
								)}
								{shift.duration && (
									<span className="flex items-center gap-1">
										<TrendingUp className="w-4 h-4" />
										{shift.duration}
									</span>
								)}
							</div>
						</button>
					))
				)}
			</div>

			{/* Effective Date */}
			<div className="space-y-1.5">
				<label className="text-sm font-medium text-gray-700">
					Effective Date <span className="text-red-500">*</span>
				</label>
				<p className="text-xs text-gray-400">
					When should this change take effect?
				</p>
				<div className="relative" ref={calendarRef}>
					<button
						type="button"
						onClick={() => setIsCalendarOpen((open) => !open)}
						className="cursor-pointer hover:bg-gray-200 flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700"
					>
						<span className={effectiveDate ? "text-gray-700" : "text-gray-400"}>
							{selectedDate ? format(selectedDate, "MM/dd/yyyy") : "mm/dd/yyyy"}
						</span>
						<Calendar className="h-4 w-4 text-gray-500" />
					</button>

					{isCalendarOpen && (
						<div className="absolute right-0 z-20 mt-2 w-80 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl">
							<div className="mb-4 flex items-center justify-between">
								<button
									type="button"
									onClick={() =>
										setCalendarMonth((month) => subMonths(month, 1))
									}
									className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
								>
									<ChevronLeft className="h-4 w-4" />
								</button>
								<p className="text-sm font-semibold text-gray-900">
									{format(calendarMonth, "MMMM yyyy")}
								</p>
								<button
									type="button"
									onClick={() =>
										setCalendarMonth((month) => addMonths(month, 1))
									}
									className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
								>
									<ChevronRight className="h-4 w-4" />
								</button>
							</div>

							<div className="mb-2 grid grid-cols-7 gap-1">
								{weekDayLabels.map((label) => (
									<div
										key={label}
										className="py-2 text-center text-xs font-medium text-gray-400"
									>
										{label}
									</div>
								))}
							</div>

							<div className="grid grid-cols-7 gap-1">
								{calendarDays.map((day) => {
									const isSelected =
										selectedDate && isSameDay(day, selectedDate);
									const isCurrentMonth = isSameMonth(day, calendarMonth);

									return (
										<button
											key={day.toISOString()}
											type="button"
											onClick={() => {
												setEffectiveDate(format(day, "yyyy-MM-dd"));
												setIsCalendarOpen(false);
											}}
											className={`flex h-10 items-center justify-center rounded-xl text-sm cursor-pointer transition ${
												isSelected
													? "bg-black font-semibold text-white"
													: isCurrentMonth
														? "text-gray-700 hover:bg-gray-100"
														: "text-gray-300 hover:bg-gray-50"
											}`}
										>
											<span
												className={
													!isSelected && isToday(day)
														? "rounded-full px-2 py-0.5 text-black ring-1 ring-gray-300"
														: ""
												}
											>
												{format(day, "d")}
											</span>
										</button>
									);
								})}
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Reason for Change */}
			<div className="space-y-1.5">
				<label className="text-sm font-medium text-gray-700">
					Reason for Change <span className="text-red-500">*</span>
				</label>
				<textarea
					rows={4}
					maxLength={500}
					value={reason}
					onChange={(e) => setReason(e.target.value)}
					placeholder="Please provide a reason for this shift change request (e.g., personal commitments, health reasons, transportation...)"
					className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 resize-none focus:ring-1  focus:black "
				/>
				<div className="flex justify-between text-xs text-gray-400">
					<span>Be specific to help HR review your request</span>
					<span>{reason.length}/500</span>
				</div>
			</div>

			{/* Cancel / Submit */}
			<div className="flex gap-3 pb-4 ">
				<Button type="button" onClick={onCancel} variant="secondary">
					Cancel
				</Button>
				<Button
					type="button"
					disabled={!canSubmit || submitMutation.isPending}
					variant="dark"
					onClick={() => {
						if (!selectedShift) return;
						submitMutation.mutate();
					}}
				>
					<CircleCheckBig className="w-4 h-4" />
					{submitMutation.isPending ? "Submitting..." : "Submit Request"}
				</Button>
			</div>
		</div>
	);
}
