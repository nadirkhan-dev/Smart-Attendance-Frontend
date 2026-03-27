import { Clock, TrendingUp, CircleCheckBig } from "lucide-react";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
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

export default function RequestShiftChangeTab({
	onCancel,
	onSubmitted,
}: RequestShiftChangeTabProps) {
	const [selectedShift, setSelectedShift] = useState<ShiftUi | null>(null);
	const [effectiveDate, setEffectiveDate] = useState("");
	const [reason, setReason] = useState("");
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
								className="w-full bg-white border border-gray-200 rounded-xl p-4"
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
							className={`w-full text-left bg-white border rounded-xl p-4 transition-all ${
								shift.active === false
									? "border-gray-200 opacity-60 cursor-not-allowed"
									: selectedShift?.id === shift.id
										? "border-black "
										: "border-gray-200 hover:border-gray-300"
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
				<input
					type="date"
					value={effectiveDate}
					onChange={(e) => setEffectiveDate(e.target.value)}
					className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700   "
				/>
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
					className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 resize-none focus:outline-none  focus:black focus:border-transparent"
				/>
				<div className="flex justify-between text-xs text-gray-400">
					<span>Be specific to help HR review your request</span>
					<span>{reason.length}/500</span>
				</div>
			</div>

			{/* Info Banner */}
			<div className="flex items-start gap-3 bg-white  border-gray-200  border rounded-xl p-4">
				<Clock className="w-4 h-4 mt-0.5" />
				<div>
					<p className="text-sm font-semibold ">
						Your request will be reviewed by HR
					</p>
					<p className="text-xs  mt-0.5">
						Estimated review time: 2-3 business days. You'll be notified via
						email once your request is processed.
					</p>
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
