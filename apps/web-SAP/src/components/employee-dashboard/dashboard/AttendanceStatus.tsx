import { useEffect, useState, useRef } from "react";
import { MapPin, Clock, LogOut, Play, Pause, Loader2 } from "lucide-react";
import { format } from "date-fns";
import toast from "react-hot-toast";
import type { AttendanceStatusData } from "../types/attendanceStatus";
import Button from "../../common/Button";
import DailyReportModal from "./DailyReportModal";

interface Props {
	data: AttendanceStatusData;
	onCheckIn: () => void;
	onCheckOut: () => void;
	onStepIn: () => void;
	onStepOut: () => void;
}

export default function AttendanceStatus({
	data,
	onCheckIn,
	onCheckOut,
	onStepIn,
	onStepOut,
}: Props) {
	const [timeElapsed, setTimeElapsed] = useState("00:00:00");
	const [showReportModal, setShowReportModal] = useState(false);

	const [stepLoading, setStepLoading] = useState(false);
	const [checkLoading, setCheckLoading] = useState(false);

	const prevIsSteppedOut = useRef(data.isSteppedOut);
	const prevAttendanceStatus = useRef(data.attendanceStatus);

	const today = format(new Date(), "EEEE, MMMM d");
	const currentTime = format(new Date(), "hh:mm a");

	const isCheckedIn = data.attendanceStatus === "checked-in";
	const isCheckedOut = data.attendanceStatus === "checked-out";
	const isSteppedOut = data.isSteppedOut;

	const formatStamp = (stamp?: string) => {
		if (!stamp) return "—";
		const d = new Date(stamp);
		if (Number.isNaN(d.getTime())) return "—";
		return format(d, "hh:mm a");
	};

	const getLatestStep = ():
		| { action: "Step In" | "Step Out"; timestamp: string }
		| undefined => {
		const inMs = data.stepInTime ? Date.parse(data.stepInTime) : Number.NaN;
		const outMs = data.stepOutTime ? Date.parse(data.stepOutTime) : Number.NaN;

		const validIn = !Number.isNaN(inMs);
		const validOut = !Number.isNaN(outMs);

		if (!validIn && !validOut) return undefined;
		if (validIn && !validOut && data.stepInTime)
			return { action: "Step In", timestamp: data.stepInTime };
		if (!validIn && validOut && data.stepOutTime)
			return { action: "Step Out", timestamp: data.stepOutTime };
		if (!data.stepInTime || !data.stepOutTime) return undefined;

		return inMs >= outMs
			? { action: "Step In", timestamp: data.stepInTime }
			: { action: "Step Out", timestamp: data.stepOutTime };
	};

	const latestStep = getLatestStep();
	const statusLabel =
		latestStep?.action ?? (isSteppedOut ? "Step Out" : "Checked In");
	const sinceTimestamp = latestStep?.timestamp ?? data.checkInTime;

	useEffect(() => {
		if (prevIsSteppedOut.current !== isSteppedOut) {
			setStepLoading(false);
			prevIsSteppedOut.current = isSteppedOut;
		}
	}, [isSteppedOut]);

	useEffect(() => {
		if (prevAttendanceStatus.current !== data.attendanceStatus) {
			setCheckLoading(false);
			prevAttendanceStatus.current = data.attendanceStatus;
		}
	}, [data.attendanceStatus]);

	useEffect(() => {
		if (!isCheckedIn || !sinceTimestamp) return;

		const startMs = Date.parse(sinceTimestamp);
		if (Number.isNaN(startMs)) return;

		const tick = () => {
			const diffMs = Math.max(0, Date.now() - startMs);
			const totalSeconds = Math.floor(diffMs / 1000);

			const hours = Math.floor(totalSeconds / 3600);
			const minutes = Math.floor((totalSeconds % 3600) / 60);
			const seconds = totalSeconds % 60;

			const hh = String(hours).padStart(2, "0");
			const mm = String(minutes).padStart(2, "0");
			const ss = String(seconds).padStart(2, "0");

			setTimeElapsed(`${hh}:${mm}:${ss}`);
		};

		tick();
		const interval = setInterval(tick, 1000);

		return () => clearInterval(interval);
	}, [sinceTimestamp, isCheckedIn]);

	const handleStepOut = () => {
		setStepLoading(true);
		onStepOut();
	};

	const handleStepIn = () => {
		setStepLoading(true);
		onStepIn();
	};

	const handleCheckIn = () => {
		setCheckLoading(true);
		onCheckIn();
	};

	const handleCheckOut = () => {
		if (isSteppedOut) {
			toast.error("Please step in first before checking out.");
			return;
		}

		setCheckLoading(true);
		onCheckOut();
	};

	const handleCheckOutClick = () => {
		if (isSteppedOut) {
			toast.error("Please step in first before checking out.");
			return;
		}

		setShowReportModal(true);
	};

	return (
		<>
			<div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
				{/* HEADER */}
				<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
					<div>
						<h2 className="text-lg font-medium">Attendance Status</h2>
						<p className="text-sm text-gray-600 mt-1">Today - {today}</p>
					</div>

					<div className="sm:text-right">
						<p className="text-sm text-gray-600">Current Time</p>
						<p className="text-xl sm:text-2xl font-bold">{currentTime}</p>
					</div>
				</div>

				{isCheckedIn ? (
					<>
						{/* STATUS + ACTIONS */}
						<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
							<div>
								<p className="text-xl font-semibold">{statusLabel}</p>
								<p className="text-sm text-gray-600">
									Since {formatStamp(sinceTimestamp)}
								</p>
							</div>

							{/* BUTTONS */}
							<div className="flex flex-col min-[425px]:flex-row gap-2 w-full sm:w-auto">
								{!isSteppedOut ? (
									<Button
										variant="primary"
										onClick={handleStepOut}
										disabled={stepLoading}
									>
										{stepLoading ? (
											<Loader2 className="w-4 h-4 animate-spin" />
										) : (
											<Pause className="w-4 h-4" />
										)}
										{stepLoading ? "Stepping Out..." : "Step Out"}
									</Button>
								) : (
									<Button
										variant="orange"
										onClick={handleStepIn}
										disabled={stepLoading}
									>
										{stepLoading ? (
											<Loader2 className="w-4 h-4 animate-spin" />
										) : (
											<Play className="w-4 h-4" />
										)}
										{stepLoading ? "Stepping In..." : "Step In"}
									</Button>
								)}

								<Button
									variant="dark"
									onClick={handleCheckOutClick}
									disabled={checkLoading}
								>
									{checkLoading ? (
										<Loader2 className="w-4 h-4 animate-spin" />
									) : (
										<LogOut className="w-4 h-4" />
									)}
									{checkLoading ? "Checking Out..." : "Check Out"}
								</Button>
							</div>
						</div>

						{/* META INFO */}
						<div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-600">
							<div className="flex items-center gap-1">
								<MapPin className="w-4 h-4" />
								<span>{data.location}</span>
							</div>

							<div className="flex items-center gap-1">
								<Clock className="w-4 h-4" />
								<span>{timeElapsed} elapsed</span>
							</div>
						</div>
					</>
				) : isCheckedOut ? (
					<div className="py-6 text-center text-gray-500">
						You already checked out today.
					</div>
				) : (
					<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-6">
						<div>
							<p className="text-lg font-medium text-gray-700">
								Start your work
							</p>
							<p className="text-sm text-gray-500">
								Check in to begin tracking
							</p>
						</div>

						<Button
							variant="primary"
							onClick={handleCheckIn}
							disabled={checkLoading}
						>
							{checkLoading ? (
								<Loader2 className="w-4 h-4 animate-spin" />
							) : (
								<Play className="w-4 h-4" />
							)}
							{checkLoading ? "Checking In..." : "Check In"}
						</Button>
					</div>
				)}
			</div>

			<DailyReportModal
				isOpen={showReportModal}
				onClose={() => setShowReportModal(false)}
				onSubmit={() => {
					setShowReportModal(false);
					handleCheckOut();
				}}
				onSkip={() => {
					setShowReportModal(false);
					handleCheckOut();
				}}
			/>
		</>
	);
}
